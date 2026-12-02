# GenHTTP Lambda with Hetzner's models - experimental

The community edition with its build agent running on
[Hetzner's Inference API](https://docs.hetzner.com/de/ai/inference-api/)
rather than Anthropic's: the same images, the same Claude Code, talking to
Hetzner's Anthropic-compatible Messages API. Only the agent's configuration
differs - [docker-compose.yml](docker-compose.yml), between the lines marked
Hetzner. It is an experiment: everything below was checked against a stand-in
of the API, not against Hetzner itself.

```bash
cp .env.example .env    # then fill in the token and the agent's secret
docker compose up -d
```

In `.env`:

1. `HETZNER_INFERENCE_TOKEN` - a token of yours for Hetzner's Inference API
   (its documentation says where to make one);
2. `LAMBDA_AGENT_TOKEN` - any long random string: `openssl rand -hex 32`;
3. `DOCKER_GID` - the group of the docker socket: `getent group docker | cut -d: -f3`.

Open <http://localhost:8080/build> and ask for an app, and the panel at
<http://localhost:8080/admin> with the password `secure-password` (change it,
`LAMBDA_ADMIN_TOKEN`, before anybody else can reach the server). The panel's
**Build agent** section decides which models and efforts people may choose;
its **Integrations** section says that the builds run at Hetzner.

It needs the images of 0.13.0 or later, which `latest` is. To run images
built from a checkout instead, build both at its root and name them in `.env`
(`LAMBDA_IMAGE`, `LAMBDA_AGENT_IMAGE`):

```bash
docker build -t genhttp-lambda:dev -f src/Hosts/GenHTTP.Lambda.Community/Dockerfile .
docker build -t genhttp-lambda-agent:dev docker/claude-code
```

## The models

| Offered as    | At Hetzner              | Pictures | Window kept | Euros per million tokens: in, cached, out |
|---------------|-------------------------|----------|-------------|-------------------------------------------|
| GLM 5.3       | `zai-org/GLM-5.3`       | no       | 200,000     | 0.63, 0.158, 2.52                         |
| GLM 5.3 Flash | `zai-org/GLM-5.3-Flash` | yes      | 200,000     | 0.10, 0.025, 0.40                         |
| Kolibri 1     | `Aleph-Alpha/Kolibri-1` | no       | 262,144     | 0.07, 0.018, 0.28                         |

GLM 5.3 is the default, at high effort; the efforts offered are low, high and
max, which all three take (Hetzner makes Claude Code's medium and xhigh max on
the GLMs). The window is where Claude Code sums up the conversation so far: the
GLMs take a million tokens, but every step of a build pays for the whole
conversation, so this one keeps it at 200,000 - raise `context` in
`AGENT_MODELS` where builds need more. The prices are Hetzner's of December
2026; change them in `AGENT_MODELS` where they changed, since what a run cost
is reckoned from them.

Thinking is on, and what a model thinks counts towards the 32,000 tokens
Claude Code lets an answer take. At max effort an answer may run out of them;
`CLAUDE_CODE_MAX_OUTPUT_TOKENS` in the compose file gives it more.

## What works, and what does not

Works as with Anthropic: building and changing apps, everything the agent does
through the platform's tools, asking back, reading web pages (the proxy beside
it fetches them), handing files back, the efforts, the limits of a run, and
what a run cost - in euros.

- **No web search.** It is a tool of Anthropic's own server, which Hetzner
  has not: `AGENT_SEARCH` is `false`. The agent still reads pages whose
  address it knows or is given.
- **Pictures with GLM 5.3 Flash only.** On the others a build is told not to
  look at the pictures people attach, to put them into the app by their id,
  and to ask what they show where that matters. A PDF or an office document
  is read as its text on every model - but a scanned page in one comes as a
  picture: choose GLM 5.3 Flash for those.
- **Nothing goes to Anthropic**: the builds sign in at Hetzner with the token
  as a bearer token and nothing else; every model name Claude Code would use
  for its chores in the background is the chosen model; what it sends
  besides (telemetry, update checks) is switched off, and the proxy lets the
  builds reach `inference.hetzner.com` and nothing else.
- **What Hetzner does not take is not sent**: system messages in the middle
  of a conversation, a change of tools during one, Anthropic's context
  management (`CLAUDE_CODE_MODEL_CAPABILITIES`). Hetzner ignores
  `anthropic-beta`, so Anthropic's betas are not there either.

## When something goes wrong

The panel's **Build agent** section lists the newest runs and what ended
each, in Hetzner's words; the workspace tells the person in plain ones.

| What a run says | What it means |
|-----------------|---------------|
| could not sign in: *API Error: 401 - Hetzner refused the credential, or does not know the model …* | The token is wrong or revoked - or Hetzner no longer has that model: it answers both alike. The run ends at once rather than trying again. |
| waiting, rate-limited: *rate_limit (429), attempt 1 of 4* | More requests than Hetzner takes a minute. The run goes on by itself. |
| failed: *API Error: Request rejected (429) · … token limit exceeded* | The token's spending limit is reached - Hetzner answers it as a rate, so after four tries the run ends. Raise the limit at Hetzner, or wait for the next month. |
| failed with 504 | One answer took Hetzner longer than five minutes, its gateway's limit. It was tried again four times before. |
| failed with 413 | A request above 32 MB - a conversation with many large pictures. |

`docker compose logs agent` has a line per run, with what ended it in
Hetzner's words (`detail`) - the line to send along when reporting one.

## Checked against a stand-in only

This sample, with the agent's image built from this checkout, was run against
a stand-in of the API on the builds' network: Claude Code asks
`/v1/messages` with the bearer token and no other credential, the model's
name at Hetzner, `output_config.effort`, and without what
`CLAUDE_CODE_MODEL_CAPABILITIES` leaves out; a refused token ends a run after
one request, and the limit of a month after four tries more, each with the
words above. Whether Hetzner takes the rest is for the first real run to
show - and a lever where it does not:

- `?beta=true` on the address, which Claude Code always adds;
- `thinking: { type: "adaptive" }` - `CLAUDE_CODE_DISABLE_ADAPTIVE_THINKING=1`;
- `cache_control` on the conversation, for the cached price;
- a picture inside a tool's result, as GLM 5.3 Flash is shown one;
- how Hetzner counts cached tokens in `usage`: if its `input_tokens` count
  the cached ones too, the cost said is too high.

`node --test samples/hetzner/` checks this configuration as Docker Compose
reads it (CI runs it), without the internet and without a token.

## Removing it

Everything of this experiment is in this folder; deleting it, and the two
lines that point at it (`docs/reference.md`, `samples/community/README.md`),
removes it. The runner's settings it uses - another API, its token, the models - are the
runner's own (see "On another API" in
[the reference](../../docs/reference.md#the-build-agent)).
