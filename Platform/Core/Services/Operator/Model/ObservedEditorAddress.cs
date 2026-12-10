namespace GenHTTP.Lambda.Services.Operator.Model;

/// <summary>
/// An address a lambda was changed from, with the range a block of it covers
/// and whether an active block already covers it.
/// </summary>
public sealed record ObservedEditorAddress(string Address, string Range, DateTime FirstSeen, DateTime LastSeen, bool Blocked);
