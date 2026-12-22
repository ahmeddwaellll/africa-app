# African Schools

An app for finding schools and universities across Africa: browse by country and province, view school details and ask an AI assistant.

It comes as an Android app (Kotlin) and a web app (React).

![Web app school list](docs/screenshot.png)

## Project layout

```
android/   Android app
web/       Web app
docs/      Screenshot, code not yet split into files, older build setup
```

## Run the web app

```bash
cd web
npm install
npm run dev
```

## Status

Work in progress.

- **Web:** the school list uses sample data. Other screens are placeholders.
- **Android:** does not build yet. It still needs a manifest and its full dependencies, and part of the code is in `docs/unsorted-code.kt`.

## Built with

Kotlin, Jetpack Compose, Room, Retrofit, React, Material UI and Vite.
