# EcoExplorer Authentication & Login Setup

## What's Been Created ✅

### 1. **Authentication Page** (`/src/app/auth/page.tsx`)

- Beautiful, responsive login/signup page
- **Email & Password Authentication**
  - Sign up with display name
  - Sign in with email/password
  - Password visibility toggle
  - Form validation and error handling
- **Google OAuth Single Sign-On**
  - One-click Google login
  - Automatic account creation on first sign-in
- Smooth animations with Framer Motion
- Mobile-optimized UI

### 2. **Logo Component** (`/src/components/ui/Logo.tsx`)

- Reusable logo component
- Multiple sizes: sm, md, lg, xl
- Optional text variant
- Gradient design matching app theme
- Can be used in headers, splash screens, etc.

### 3. **Logo SVG** (`/public/logo.svg`)

- High-quality SVG logo featuring Tala the Star
- Perfect for mobile app icons
- Scalable for any resolution
- Includes gradient and shadow effects

### 4. **Protected Route Component** (`/src/components/auth/ProtectedRoute.tsx`)

- Wrap pages to require authentication
- Automatic redirect to login for unauthenticated users
- Loading state handling

### 5. **Updated AuthProvider** (`/src/components/auth/AuthProvider.tsx`)

- Now exports AuthContext for advanced use
- Includes useAuth hook for easy access
- Full authentication methods ready:
  - `loginWithGoogle()`
  - `loginWithEmail(email, password)`
  - `signupWithEmail(email, password, displayName)`
  - `logout()`

### 6. **Setup Documentation**

- `FIREBASE_SETUP.md` - Complete Firebase configuration guide
- `.env.local.example` - Environment variables template

---

## Quick Start

### 1. **Copy Environment Variables**

```bash
# Copy the example file
cp .env.local.example .env.local

# Edit .env.local and add your Firebase credentials
```

### 2. **Get Firebase Web App ID**

- Go to [Firebase Console](https://console.firebase.google.com/)
- Select project: `eco-explore-f45dd`
- Go to Project Settings (⚙️ icon)
- Under "Your apps" section, click on the web app icon
- Copy the `appId` from the config
- Paste it in `.env.local` replacing `REPLACE_WITH_YOUR_WEB_APP_ID`

### 3. **Enable Google Sign-In**

- In Firebase Console → Authentication → Sign-in method
- Click "Google" and enable it
- Add authorized domains:
  - `localhost:3000` (development)
  - Your production domain (when deployed)

### 4. **Run the App**

```bash
npm run dev
```

### 5. **Access Authentication**

- Open browser to `http://localhost:3000/auth`
- Test email signup/login
- Test Google OAuth

---

## How to Use in Your App

### Protecting Pages (Require Authentication)

**Option 1: Use ProtectedRoute Component**

```tsx
// /src/app/lessons/page.tsx
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export default function LessonsPage() {
  return <ProtectedRoute>{/* Your lessons content */}</ProtectedRoute>;
}
```

**Option 2: Use useAuth Hook**

```tsx
"use client";

import { useAuth } from "@/components/auth/AuthProvider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function MyPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth");
    }
  }, [user, loading]);

  if (loading) return <div>Loading...</div>;

  return <div>Hello {user?.displayName}!</div>;
}
```

### Using the Logo

```tsx
import { Logo } from '@/components/ui/Logo';

// Just the icon
<Logo size="md" />

// With text
<Logo size="lg" withText />
```

### Using Authentication Methods

```tsx
"use client";

import { useAuth } from "@/components/auth/AuthProvider";

export default function MyComponent() {
  const { user, logout } = useAuth();

  return (
    <div>
      <p>Welcome, {user?.displayName}!</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

---

## File Structure

```
src/
├── app/
│   ├── auth/
│   │   └── page.tsx          # 🆕 Login/Signup page
│   ├── layout.tsx             # (already has AuthProvider)
│   └── ...existing pages
├── components/
│   ├── auth/
│   │   ├── AuthProvider.tsx   # ✏️ Updated with context export
│   │   ├── ProtectedRoute.tsx # 🆕 Route protection component
│   │   └── SyncHandler.tsx
│   └── ui/
│       ├── Logo.tsx           # 🆕 Logo component
│       └── ...other UI components
├── lib/
│   └── firebase.ts            # (already configured)
└── ...

public/
└── logo.svg                   # 🆕 App logo
```

---

## Features Implemented

✅ Email & Password Authentication
✅ Google OAuth Sign-In
✅ Automatic redirect for protected pages
✅ Beautiful, mobile-responsive UI
✅ Smooth animations
✅ Error handling and validation
✅ Loading states
✅ Password visibility toggle
✅ Display name customization
✅ Logout functionality
✅ Logo component system

---

## Environment Variables Explained

| Variable                                   | Source                                | Example                               |
| ------------------------------------------ | ------------------------------------- | ------------------------------------- |
| `NEXT_PUBLIC_FIREBASE_API_KEY`             | google-services.json                  | AIzaSyA2...                           |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`         | Firebase Console                      | eco-explore-f45dd.firebaseapp.com     |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID`          | google-services.json                  | eco-explore-f45dd                     |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`      | google-services.json                  | eco-explore-f45dd.firebasestorage.app |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | google-services.json (project_number) | 752596500158                          |
| `NEXT_PUBLIC_FIREBASE_APP_ID`              | Firebase Console (web app)            | 1:752596500158:web:...                |

---

## Next Steps

1. ✅ Copy `.env.local.example` to `.env.local` and fill in credentials
2. ✅ Get your Firebase Web App ID from Firebase Console
3. ✅ Enable Google Sign-In in Firebase Console
4. ✅ Test the auth page at `/auth`
5. ✅ Wrap protected pages with `<ProtectedRoute>`
6. ✅ Use the Logo component throughout your app
7. ✅ Customize colors/branding as needed

---

## Troubleshooting

**"Google sign-in failed" error:**

- Make sure your domain is in Firebase → Authentication → Settings → Authorized domains

**"Invalid API key" error:**

- Check that all env variables are correctly set in `.env.local`
- Restart your dev server after changing `.env.local`

**Users can access pages without logging in:**

- Wrap the page content with `<ProtectedRoute>` or check `user` with `useAuth()` hook

**Logo not showing:**

- Make sure `/public/logo.svg` exists
- Clear browser cache

---

## Support

For Firebase issues, see: [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)

Enjoy your new authentication system! 🎉
