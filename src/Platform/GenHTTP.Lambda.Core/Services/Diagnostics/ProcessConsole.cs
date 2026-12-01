using System.Text;

namespace GenHTTP.Lambda.Services.Diagnostics;

/// <summary>
/// The console of the process as a log integration writes to it: the one under
/// the tee, so what is written there is not handed to the log a second time as
/// output of the process.
/// </summary>
/// <remarks>
/// Every write takes the lock of <c>Console.Out</c> before the writer's own,
/// in the order the console takes them when the tee writes through (see
/// <see cref="ConsoleTee"/>). In the other order a print and a record waited
/// for each other for good. A line and what follows it - a stack trace - are
/// one write, so another thread's line never lands between them.
/// </remarks>
public sealed class ProcessConsole : TextWriter
{
    private readonly TextWriter _inner = ConsoleTee.Underlying;

    public override Encoding Encoding => _inner.Encoding;

    public override IFormatProvider FormatProvider => _inner.FormatProvider;

    public override void Write(char value)
    {
        lock (Console.Out)
        {
            _inner.Write(value);
        }
    }

    public override void Write(string? value)
    {
        lock (Console.Out)
        {
            _inner.Write(value);
        }
    }

    public override void Write(char[] buffer, int index, int count)
    {
        lock (Console.Out)
        {
            _inner.Write(buffer, index, count);
        }
    }

    public override void WriteLine(string? value)
    {
        lock (Console.Out)
        {
            _inner.WriteLine(value);
        }
    }

    public override void Flush()
    {
        lock (Console.Out)
        {
            _inner.Flush();
        }
    }

    // the console owns the streams; this only writes to them
    protected override void Dispose(bool disposing) { }

}
