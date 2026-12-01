namespace GenHTTP.Lambda.Integrations.Logging;

/// <summary>
/// An exception, as text: what a record that came with one says about it.
/// </summary>
/// <remarks>
/// Text rather than the exception itself, so whatever keeps an event holds no
/// object of the platform's - nor a lambda's, which an exception may carry.
/// </remarks>
/// <param name="Type">The name of its type, such as <c>InvalidOperationException</c></param>
/// <param name="Message">Its message</param>
/// <param name="Detail">All of it as .NET writes it out: the stack trace, and the exceptions inside</param>
public sealed record LogError(string Type, string Message, string Detail)
{

    public static LogError Of(Exception exception) => new(exception.GetType().Name, exception.Message, exception.ToString());

}
