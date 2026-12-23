namespace AIReactPeopleBasic.Web;

public class Program
{
    public static void Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);
        var app = builder.Build();

        if (!app.Environment.IsDevelopment())
        {
            app.UseHsts();
        }

        app.UseStaticFiles();

        if (app.Environment.IsDevelopment())
        {
            var startInfo = new System.Diagnostics.ProcessStartInfo
            {
                FileName = "node",
                Arguments = "node_modules/vite/bin/vite.js",
                WorkingDirectory = Path.Combine(app.Environment.ContentRootPath, "ClientApp"),
                UseShellExecute = false
            };

            var viteProcess = System.Diagnostics.Process.Start(startInfo);
            app.Lifetime.ApplicationStopping.Register(() =>
            {
                if (viteProcess is { HasExited: false })
                {
                    viteProcess.Kill(true);
                }
                viteProcess?.Dispose();
            });

            app.MapGet("/", () => Results.Redirect("http://localhost:3000"));
        }

        app.MapFallbackToFile("index.html");
        app.Run();
    }
}
