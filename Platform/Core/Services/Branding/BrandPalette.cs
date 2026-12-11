namespace GenHTTP.Lambda.Services.Branding;

/// <summary>
/// The shades the pages draw an accent in, worked out so that what is written
/// in it can be read.
/// </summary>
/// <remarks>
/// An operator enters the colour of their house, and any colour may be one: a
/// yellow nobody can read on the light page, a navy that vanishes on the dark
/// one. So it is drawn as entered wherever it is a surface - a button, the
/// plate of the monogram - and as a lighter or a darker shade of itself where
/// it is text, no further from the colour than reading it takes: 4.5 to 1 on
/// the light page and on the dark one, as the WCAG asks for text, and more
/// where the platform's own purple has more. What is written on a button of
/// it is white or dark, whichever can be read.
///
/// Said here once, for every page and for the panel, which shows what a
/// colour will come to before it is saved.
/// </remarks>
public sealed record BrandPalette(BrandShades Light, BrandShades Dark)
{

    /// <summary>
    /// The light theme's page (<c>grey-50</c> of the kit), a shade darker than
    /// the white surfaces on it - so what reads on it reads on them.
    /// </summary>
    private static readonly BrandColor Paper = new(0xf8, 0xf5, 0xee);

    /// <summary>
    /// The dark theme's page (<c>ink-950</c> of the kit).
    /// </summary>
    private static readonly BrandColor Night = new(0x15, 0x13, 0x11);

    private const double Step = 0.01;

    #region Functionality

    /// <summary>
    /// The shades of an accent.
    /// </summary>
    /// <param name="accent">The colour as it was entered</param>
    public static BrandPalette Of(BrandColor accent) => new(OnPaper(accent), OnNight(accent));

    /// <summary>
    /// What can be read on a surface of a colour: white where that is enough,
    /// the dark of the pages otherwise - and black for the few between them,
    /// on which neither is.
    /// </summary>
    public static BrandColor InkOn(BrandColor surface)
    {
        if (surface.ContrastTo(BrandColor.White) >= 4.5)
        {
            return BrandColor.White;
        }

        return surface.ContrastTo(Night) >= 4.5 ? Night : BrandColor.Black;
    }

    private static BrandShades OnPaper(BrandColor accent)
    {
        var line = Until(accent, -Step, c => c.ContrastTo(Paper) >= 4.5);
        var text = Until(Shifted(line, -0.045), -Step, c => c.ContrastTo(Paper) >= 5.5);
        var deep = Until(Shifted(text, -0.06), -Step, c => c.ContrastTo(Paper) >= 7);

        // as entered, but for one so pale that a button of it would be a word on the page
        var fill = Until(accent, -Step, c => c.ContrastTo(Paper) >= 1.25);

        return new(Shifted(line, 0.16), line, text, deep, fill, Pressed(fill), InkOn(fill));
    }

    private static BrandShades OnNight(BrandColor accent)
    {
        var line = Until(accent, Step, c => c.ContrastTo(Night) >= 4.5);

        // the text of the dark theme, with room to spare for the raised
        // surfaces on the page, which are lighter than it
        var tint = Until(accent, Step, c => c.ContrastTo(Night) >= 6.5);

        var fill = Until(accent, Step, c => c.ContrastTo(Night) >= 3);

        // what the dark theme leaves to the shades of the light one is read on a dark page too
        return new(tint, line, line, line, fill, Pressed(fill), InkOn(fill));
    }

    /// <summary>
    /// The button under the pointer: a little darker - or lighter, where it is
    /// so dark that nobody would see a difference, or what is written on it
    /// would be harder to read.
    /// </summary>
    private static BrandColor Pressed(BrandColor fill)
    {
        var darker = Shifted(fill, -0.045);

        return PerceivedColor.Of(fill).Lightness >= 0.35 && InkOn(fill).ContrastTo(darker) >= 4.5 ? darker : Shifted(fill, 0.06);
    }

    private static BrandColor Shifted(BrandColor color, double lightness) => PerceivedColor.Of(color).Shifted(lightness).ToColor();

    /// <summary>
    /// The colour itself where it fits, or the first of its shades that does.
    /// </summary>
    private static BrandColor Until(BrandColor color, double step, Func<BrandColor, bool> fits)
    {
        if (fits(color))
        {
            return color;
        }

        var start = PerceivedColor.Of(color);

        var shade = color;

        for (var shift = step; start.Lightness + shift is >= 0 and <= 1; shift += step)
        {
            shade = start.Shifted(shift).ToColor();

            if (fits(shade))
            {
                break;
            }
        }

        return shade;
    }

    #endregion

}
