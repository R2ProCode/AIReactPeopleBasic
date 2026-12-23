# People Desk

The React app has two pages, **People list** and **Add person**. Adding a person opens the list. Delete removes one row and Clear all removes every row.

People are held in React state only. Refreshing or closing the app resets the list.

## Run

From the solution directory:

```powershell
dotnet run --project AIReactPeopleBasic.Web
```

The ASP.NET Core development host starts Vite on http://localhost:3000. Open that address in a browser. The project installs npm dependencies during a Debug build if they are missing.

For a production build, run `dotnet publish AIReactPeopleBasic.Web -c Release`. The publish target builds the React app and includes it in the published site.
