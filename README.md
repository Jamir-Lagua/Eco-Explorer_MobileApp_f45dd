# EcoExplorer 🌍

An interactive educational mobile app built with Next.js and Capacitor that teaches users about ecosystems, habitats, and species through engaging lessons, interactive games, and AI-powered tutoring.

## 📱 Features

- **Interactive Lessons** - Learn about different ecosystems and species through structured lessons
- **Habitat Games** - Engage with educational games to reinforce learning
- **Species Information** - Explore detailed information about various species
- **Timeline Learning** - Interactive timelines for understanding ecological concepts
- **AI Tutor** - Get personalized tutoring powered by Google Generative AI
- **User Profiles** - Track learning progress and manage user accounts
- **Secure Authentication** - Email/password and Google OAuth login via Firebase
- **Mobile & Web** - Runs on Android devices via Capacitor and web browsers

## 🛠️ Tech Stack

- **Frontend Framework**: [Next.js 16](https://nextjs.org) with React 19
- **Mobile Framework**: [Capacitor 8](https://capacitorjs.com) for Android/iOS support
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com)
- **State Management**: [Zustand](https://zustand-demo.vercel.app/)
- **Authentication**: [Firebase](https://firebase.google.com)
- **AI Integration**: [Google Generative AI](https://ai.google.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev)
- **Language**: TypeScript

## 📋 Prerequisites

- Node.js 18+ and npm or yarn
- Java Development Kit (JDK) for Android builds
- Android SDK and Gradle (for Capacitor Android support)
- Firebase project with credentials configured

## 🚀 Getting Started

### Development Server

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the app.

### Build

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── page.tsx        # Home page
│   ├── auth/           # Authentication pages
│   ├── lessons/        # Lesson pages and details
│   ├── tutor/          # AI tutor pages
│   ├── profile/        # User profile pages
│   └── welcome/        # Welcome/onboarding pages
├── components/          # Reusable React components
│   ├── auth/           # Authentication related components
│   ├── lesson/         # Lesson content components
│   ├── audio/          # Audio player components
│   ├── layout/         # Layout components (nav, etc.)
│   └── ui/             # Generic UI components
├── hooks/              # Custom React hooks
├── lib/                # Utility functions and APIs
│   ├── firebase.ts     # Firebase configuration
│   ├── lessonData.ts   # Lesson data definitions
│   └── utils.ts        # Helper utilities
├── store/              # Zustand state management
└── styles/             # Global styles

android/                # Capacitor Android project
public/                 # Static assets
```

## 🔧 Configuration

### Firebase Setup

See [FIREBASE_SETUP.md](FIREBASE_SETUP.md) for detailed Firebase configuration instructions.

### Authentication

See [AUTH_SETUP_GUIDE.md](AUTH_SETUP_GUIDE.md) for authentication setup details.

### Environment Variables

Create a `.env.local` file in the root directory with:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id
```

## 📱 Building for Android

```bash
# Build web assets
npm run build

# Add/sync Android platform
npx cap add android
npx cap sync

# Open Android Studio
npx cap open android
```

See [BUILD_GUIDE.md](BUILD_GUIDE.md) or the Android configuration in `android/` directory for more details.

## 🧠 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zustand](https://github.com/pmndrs/zustand)

## 📄 Additional Guides

- [Presentation Guide](PRESENTATION_GUIDE.md)
- [Agents Documentation](AGENTS.md)

## 📝 License

This project is private and proprietary.

## 🤝 Contributing

For questions or suggestions about the project, please refer to the project documentation or contact the development team.
