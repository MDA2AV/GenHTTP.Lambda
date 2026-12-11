/**
 * The look every bundle shares, as a preset: each bundle's tailwind.config.js
 * names it and lists its own sources with the kit's, so the classes the kit's
 * components use are in every bundle's stylesheet.
 *
 * @type {import('tailwindcss').Config}
 */

/*
 * Warm Craft Studio: an alabaster page, warm greys and a warm espresso dark
 * theme rather than the cool greys of a generic interface. The scale names
 * are the ones every component already references, so the whole platform -
 * the sites, the workspace, the editor and the panel - takes the warmth from
 * here rather than from its markup. What each step is for in the light theme,
 * and in the dark one where text is drawn in it:
 */
const grey = {
  50: '#f8f5ee', // the page (canvas)
  100: '#efeae0', // a secondary surface: bars, bands, hover
  200: '#e2dbd0', // a hairline between things; body text in the dark theme
  300: '#c9bfae', // the edge of an object or a field
  400: '#b0a79b', // placeholders and quiet marks; muted text in the dark theme
  500: '#807669', // muted text in either theme: about 4.1:1 on either page
  600: '#6b6257',
  700: '#5c554b', // muted text on the light page
  800: '#3a342d',
  900: '#1d1a17', // ink
};

/** A colour kept as a variable, as its channels - so an opacity can still be written behind it. */
const shade = (variable) => `rgb(var(${variable}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  theme: {
    // The radii are Tailwind's own: objects one presses or reads as a thing
    // are rounded (a button rounded-lg, a raised object rounded-xl), while the
    // editor's panels (.surface) keep their square edges.
    extend: {
      colors: {
        grey,
        // surfaces of the dark theme, darkest first: warm espresso, never a cold black
        ink: {
          950: '#151311', // the page (canvas)
          900: '#1f1c18', // a raised surface
          850: '#292520', // a secondary surface: bars, bands, hover
          800: '#342e28', // a hairline
          700: '#4c443b', // the edge of an object or a field
          600: '#6b6156',
        },
        // code and terminals, dark in both themes: an espresso block on the
        // alabaster page, a deeper one on the dark page
        espresso: {
          DEFAULT: '#1e1b18',
          deep: '#0e0c0b',
          fg: '#f3ede3',
          muted: '#a99f92',
        },
        // GenHTTP purple: the light tint carries the dark theme, where the
        // saturated one would not hold its contrast. Variables, since the
        // operator of a community installation may give it an accent of their
        // own: what they are is in index.css, and what theirs come to is
        // worked out by the server (Services/Branding/BrandPalette.cs).
        // fill, hover and ink are a button filled with the accent, under the
        // pointer, and what is written on it.
        accent: {
          400: shade('--accent-400'),
          500: shade('--accent-500'),
          600: shade('--accent-600'),
          700: shade('--accent-700'),
          fill: shade('--accent-fill'),
          hover: shade('--accent-hover'),
          ink: shade('--accent-ink'),
        },
        // the purple of the logo, for what is special rather than what is
        // interactive - the production tier - or the operator's second accent.
        // The accent is a purple too, so a tier badge is told from a link by
        // its shape (a badge, not a word) as much as by its colour.
        // The dark shade carries text on the light theme, the light one on
        // the dark theme; ink is what is written on 500.
        logo: {
          400: shade('--second-400'),
          500: shade('--second-500'),
          700: shade('--second-700'),
          ink: shade('--second-ink'),
        },
        // Google cyan, for the enterprise tier: an installation of its own
        // rather than a place on the shared one, so a colour of its own too
        enterprise: {
          400: '#78d9ec',
          500: '#12b5cb',
          700: '#007b83',
        },
        // the greys the light theme is drawn with, under both names in use
        slate: grey,
        // the remaining three brand colours, standing in for the status palette
        emerald: {
          50: '#e6f4ea',
          400: '#81c995',
          500: '#1e8e3e',
          600: '#188038',
          950: '#0d2b16',
        },
        red: {
          50: '#fce8e6',
          300: '#f6aea9',
          400: '#f28b82',
          500: '#d93025',
          600: '#c5221f',
          900: '#a50e0e',
          950: '#3c1614',
        },
        amber: {
          50: '#fef7e0',
          400: '#fdd663',
          500: '#f9ab00',
          600: '#e37400',
        },
        // Google pink, for what is neither the program nor written about it -
        // what the program is built from - so it is told apart from the four
        // kinds the brand colours already mark
        pink: {
          400: '#ff8bcb',
          500: '#e52592',
        },
      },
      letterSpacing: {
        // the large headline of a page, a shade tighter than a heading (tracking-tight)
        display: '-0.03em',
      },
      fontFamily: {
        /*
         * The stack the reference site uses: whatever the system draws its own
         * interface in, with Inter ahead of it for anyone who has it
         * (--font-system, in index.css, where Japanese and Korean name their
         * own). Nothing is fetched - a face downloaded before the first word
         * can be read is a poor trade for a page whose whole claim is speed -
         * unless the operator gave the installation a font: the page then
         * comes with it under the first name, which is nobody's otherwise.
         */
        sans: ['"Lambda Brand Text"', 'var(--font-system)'],
        mono: [
          'Geist Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco',
          'Consolas', 'Liberation Mono', 'Courier New', 'monospace',
        ],
      },
    },
  },
  plugins: [],
};
