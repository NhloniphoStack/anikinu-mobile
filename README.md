# AniKinu Mobile

AniKinu is an anime discovery and tracking application built with React Native and Expo.

The mobile application allows users to explore anime, view anime details, and manage their personal anime list through a dedicated backend API.

## Features

- Browse anime from the AniKinu catalogue.
- Explore anime details.
- User authentication with Better Auth.
- Add and remove anime from your personal list.
- Fetch anime data from the AniKinu API.
- Native Android application support.

## Tech Stack

### Mobile

- React Native
- Expo
- Expo Router
- TypeScript
- NativeWind
- TanStack Query
- Better Auth

### Backend

- Node.js
- Express
- Better Auth
- PostgreSQL (Neon)

## Architecture

AniKinu Mobile communicates with a separately deployed Express backend.

The mobile backend shares the existing Neon PostgreSQL database with the AniKinu ecosystem.

```text
AniKinu Mobile (Expo)
        |
        v
AniKinu Mobile API
   (Express + Better Auth)
        |
        v
   Neon PostgreSQL
```

## Getting Started

### Prerequisites

- Node.js
- Git
- Expo development environment
- Android emulator or Android device

### Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate into the project:

```bash
cd anikinu-mobile
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npx expo start
```

Follow the Expo CLI instructions to run the application.

## Android Builds

AniKinu Mobile uses EAS Build for Android application builds.

Create a preview APK:

```bash
eas build --platform android --profile preview
```

For a production build:

```bash
eas build --platform android --profile production
```

## Backend

The application communicates with the separately deployed AniKinu Mobile API.

The backend handles authentication and provides the API endpoints consumed by the mobile application.

## Screenshots

### OnBoarding

![Anikinu Onboarding](./screenshots/IMG_2801.png)

### Home

![Anikinu Home](./screenshots/qemu-system-x86_64_muJfQJ9HOv.png)

### Anime Details

![Anime Details](./screenshots/qemu-system-x86_64_6weDQTsoKQ.png)

## User Profile

![Anime Profile](./screenshots/qemu-system-x86_64_D1nQjLAKNY.png)

## My List

![Anime List](./screenshots/qemu-system-x86_64_JKpjpN8Awt.png)

## Project Status

Currently under development.

## License

All rights reserved.
