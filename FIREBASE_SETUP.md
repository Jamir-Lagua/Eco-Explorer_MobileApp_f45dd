# Firebase & Google OAuth Setup

Based on your `google-services.json`, add these environment variables to your `.env.local` file:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyA2EyautfTTsbOTgM-Pqa0n832bFlF5Xbw
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=eco-explore-f45dd.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=eco-explore-f45dd
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=eco-explore-f45dd.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=752596500158
NEXT_PUBLIC_FIREBASE_APP_ID=1:752596500158:web:YOUR_WEB_APP_ID

# Google Generative AI (for Tutor feature)
NEXT_PUBLIC_GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key_here
```

## Setup Steps:

1. **Get Web App ID:**
   - Go to Firebase Console: https://console.firebase.google.com/
   - Select project: eco-explore-f45dd
   - Go to Project Settings
   - Under "Your apps" section, add a Web app if not already created
   - Copy the appId from the firebaseConfig shown there

2. **Enable Google Sign-In:**
   - In Firebase Console, go to Authentication → Sign-in method
   - Enable Google provider
   - Add your domain to authorized domains (localhost:3000 for dev, your production domain for prod)

3. **Configure Redirect URL:**
   - In Firebase Console → Authentication → Settings
   - Add authorized JavaScript origins:
     - `http://localhost:3000` (development)
     - Your production domain (when deployed)

4. **Update .env.local:**
   - Copy the template above
   - Replace placeholder values with your actual Firebase config
   - Keep API keys private (never commit to git)

## Files Created:

- `/src/app/auth/page.tsx` - Authentication page with Google SSO and Email/Password
- `/src/components/ui/Logo.tsx` - Reusable Logo component
- `/src/components/auth/AuthProvider.tsx` - Already set up with all auth methods

## Usage:

Navigate to `/auth` to see the login/signup page with:

- ✅ Email & Password Sign Up
- ✅ Email & Password Sign In
- ✅ Google OAuth Sign In
- ✅ Password visibility toggle
- ✅ Error handling

The app will automatically redirect authenticated users to the home page.
