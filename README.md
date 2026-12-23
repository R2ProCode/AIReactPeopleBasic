# People Desk

A small people directory built with React and ASP.NET Core. Add a person using the form, view the list, and delete individual entries or clear the list.

## Features

- Separate pages for adding people and viewing the list
- First name, last name, and age fields with input validation
- Delete individual people or clear all entries
- Responsive layout and an empty state when the list is empty

People are kept in React state only. Refreshing or closing the app resets the list. There is no database or people API.

## Project structure

```text
AIReactPeopleBasic.sln
AIReactPeopleBasic.Web/
  Program.cs                 ASP.NET Core host
  ClientApp/
    src/
      App.jsx                Routes and shared people state
      pages/                 Add Person and People List pages
      components/            Reusable UI components
      App.css                Application styles
    vite.config.js           Vite development configuration
    package.json             Frontend dependencies and scripts
```

## Prerequisites

- .NET 9 SDK
- Node.js and npm

## Run locally

From the solution directory, run

```powershell
dotnet run --project AIReactPeopleBasic.Web
```

Open [http://localhost:3000](http://localhost:3000). The ASP.NET Core development host starts Vite automatically. The project installs frontend dependencies during a Debug build if they are missing.

The current project launch profile uses [http://localhost:5255](http://localhost:5255) for ASP.NET Core and redirects its root URL to the frontend.

## Build and publish

Build the solution

```powershell
dotnet build AIReactPeopleBasic.sln
```

Publish the application

```powershell
dotnet publish AIReactPeopleBasic.Web -c Release
```

The publish target installs frontend dependencies, builds React, and includes the generated files in the published web application.

To build the frontend on its own, run

```powershell
cd AIReactPeopleBasic.Web/ClientApp
npm ci
npm run build
```
