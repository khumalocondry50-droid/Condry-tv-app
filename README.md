# Condry TV

Condry TV is an Expo/React Native TV entertainment app prototype for Android TV and Apple TV.

## Features

- TV-remote-friendly navigation
- Movies, live TV, sports, games, music, and watch-list screens
- Search and category filtering
- Demo remote controls
- Supabase database foundation

## Run locally

Requirements:

- Node.js 18 or newer
- Android Studio with an Android TV emulator, or Xcode on macOS

```bash
npm install
npm run web
```

For Android:

```bash
npm run android
```

For iOS/tvOS on macOS:

```bash
npm run ios
```

## Supabase

The database schema is available in `supabase/migrations/202612300001_initial_schema.sql`.
Apply it in a Supabase project through the SQL editor or Supabase CLI.

## Project status

The catalogue, search, watch-list, and remote interfaces are working demonstrations.
Playback, authentication, real TV device control, games, and paid subscriptions require
licensed providers and backend integration before production use.
