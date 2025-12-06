# Youth Soccer League Portal

A centralized league portal for a youth soccer league, built with Next.js 14+ and Firebase.

## Features

- **Public Views**:
  - **Home**: League announcements and quick links.
  - **Standings**: League table with points, goal difference, and form.
  - **Teams**: Browse all teams and view rosters.
  - **Players**: Detailed player profiles with stats and video links.
  - **Scout Search**: Filter players by position, team, and name.
- **Admin Dashboard**:
  - **Authentication**: Secure login for admins.
  - **Database Tools**: Seed the database with sample data.

## Tech Stack

- **Frontend**: Next.js (App Router), TypeScript, CSS Modules (with custom Design System).
- **Backend**: Firebase (Auth, Firestore).
- **Styling**: Custom CSS variables for a premium, responsive design.

## Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd soccer-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Firebase**:
   - Create a project in the [Firebase Console](https://console.firebase.google.com/).
   - Enable **Authentication** (Email/Password).
   - Enable **Firestore Database**.
   - Copy your Firebase config keys.
   - Create a `.env.local` file based on `env.example` and paste your keys.

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Seed the Database**:
   - Go to `http://localhost:3000/login` and sign in (create a user in Firebase Console first if needed, or use the sign-up flow if implemented).
   - Navigate to `/admin/seed` (or access via Admin Dashboard).
   - Click "Seed Database" to populate Firestore with sample teams and players.

## Project Structure

- `src/app`: Next.js App Router pages.
- `src/components`: Reusable UI components.
- `src/lib`: Firebase config and helper functions.
- `src/types`: TypeScript interfaces.
- `src/styles`: Global styles.

## Design System

The app uses a custom design system defined in `src/app/globals.css`, featuring:
- **Colors**: Royal Blue (`#2563eb`) and Emerald Green (`#10b981`) accents on a dark Slate background.
- **Typography**: "Outfit" font from Google Fonts.
- **Components**: Reusable classes for Cards, Buttons, and Badges.
