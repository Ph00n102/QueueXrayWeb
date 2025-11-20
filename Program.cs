using Microsoft.AspNetCore.Components.Web;
using Microsoft.AspNetCore.Components.WebAssembly.Hosting;
using QueueXrayWeb;
using QueueXrayWeb.Services;

var builder = WebAssemblyHostBuilder.CreateDefault(args);
builder.RootComponents.Add<App>("#app");
builder.RootComponents.Add<HeadOutlet>("head::after");
builder.Services.AddScoped(sp => new HttpClient { BaseAddress = new Uri("http://172.16.200.202:8089/") });

// project จาก github https://github.com/coachnrm/OpNoteImageApi.git
builder.Services.AddHttpClient("OpNoteApi", client =>
{
    client.BaseAddress = new Uri("http://localhost:5286/");
});

builder.Services.AddHttpClient("BackEnd", client =>
{
    client.BaseAddress = new Uri("http://172.16.200.202:8089/");
    // client.BaseAddress = new Uri("http://localhost:5094/");
});

builder.Services.AddHttpClient("OpApi", client =>
{
    // client.BaseAddress = new Uri("http://10.134.50.175:8000/");
    client.BaseAddress = new Uri("http://localhost:5222/");
});

builder.Services.AddHttpClient("QueueApi", client =>
{
    // client.BaseAddress = new Uri("http://172.16.200.202:5041/");
    client.BaseAddress = new Uri("http://localhost:5221/");
});

builder.Services.AddHttpClient("MophApi", client =>
{
    client.BaseAddress = new Uri("http://10.134.50.175:8000/");
});
builder.Services.AddSingleton<QueueService>();

builder.Services.AddSingleton<QueueHubService>();
builder.Services.AddSingleton<DisplayHubService>();
builder.Services.AddSingleton<PrescriptionReceiptHubService>();

await builder.Build().RunAsync();
