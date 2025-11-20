using System;

namespace QueueXrayWeb.Dtos;

public sealed record WardDto
{
    public string? ward1 { get; init; }
    public string? name { get; init; }
}
