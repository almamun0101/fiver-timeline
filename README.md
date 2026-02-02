# Firebase Authentication Next.js App (JavaScript/JSX Version)
## With Dual Database Storage (Firestore + Realtime Database)

A modern, secure authentication system built with Next.js 14, Firebase Authentication, and Tailwind CSS using **JavaScript and JSX**. This app provides Google Sign-In functionality with automatic user data storage in **BOTH Firestore AND Firebase Realtime Database**.

## 🚀 Features

- ✅ **Pure JavaScript/JSX** - No TypeScript required
- ✅ Google Sign-In authentication
- ✅ **Dual Database Storage** - Saves to both Firestore and Realtime Database
- ✅ Automatic user registration
- ✅ Protected routes with authentication guards
- ✅ Beautiful, responsive UI with Tailwind CSS
- ✅ User profile display with real-time data
- ✅ Secure logout functionality
- ✅ Environment variables for Firebase configuration

## 🗄️ Database Structure

### Firestore Database
```
users (collection)
  └── {userId} (document)
      ├── uid: string
      ├── email: string
      ├── displayName: string
      ├── photoURL: string
      ├── createdAt: timestamp
      └── lastLogin: timestamp
```

### Realtime Database
```
alluser (node)
  └── {userId} (node)
      ├── uid: string
      ├── email: string
      ├── displayName: string
      ├── photoURL: string
      ├── createdAt: ISO string
      └── lastLogin: ISO string
```

## 📋 Prerequisites

Before you begin, ensure you have:
- Node.js 18+ installed
- A Firebase project set up (you already have: `fiver-timeline`)
- Google Sign-In enabled in Firebase Authentication
- Both Firestore AND Realtime Database created

## 🔧 Firebase Setup

### Step 1: Enable Google Authentication
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **fiver-timeline**
3. Click **Authentication** → **Sign-in method**
4. Click on **Google** and enable it
5. Add your project support email
6. Save the changes

### Step 2: Create Firestore Database
1. In Firebase Console, go to **Firestore Database**
2. Click **Create database**
3. Choose **Production mode** (or test mode for development)
4. Select a location and click **Enable**
5. Go to **Rules** tab
6. Copy rules from `firestore.rules` file
7. Paste and click **Publish**

### Step 3: Create Realtime Database
1. In Firebase Console, go to **Realtime Database**
2. Click **Create Database**
3. Choose a location (e.g., `us-central1`)
4. Start in **locked mode** for security
5. Click **Enable**
6. Go to **Rules** tab
7. Copy rules from `realtime-database.rules.json` file
8. Paste and click **Publish**

### Step 4: Get Database URL
1. In Realtime Database section, look at the URL at the top
2. It should look like: `https://fiver-timeline-default-rtdb.firebaseio.com`
3. This is already configured in your `.env.local` file

## 🛠️ Installation

### 1. Extract the project files

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Variables

Your Firebase configuration is already set up in `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyCwYapD1_Z2lZ1OVasWZS2ef4nI7mvoXiw
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=fiver-timeline.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=fiver-timeline
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=fiver-timeline.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=690524938500
NEXT_PUBLIC_FIREBASE_APP_ID=1:690524938500:web:125b35d6cdbf05e8b13051
NEXT_PUBLIC_FIREBASE_DATABASE_URL=https://fiver-timeline-default-rtdb.firebaseio.com
```

✅ **Note**: The Database URL is added for Realtime Database support.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
firebase-auth-app/
├── app/
│   ├── home/
│   │   └── page.js             # Protected home page
│   ├── layout.js               # Root layout with AuthProvider
│   ├── page.js                 # Login page
│   └── globals.css             # Global styles
├── components/
│   ├── AuthPage.js             # Login/Signup component
│   └── HomePage.js             # Home dashboard component
├── context/
│   └── AuthContext.js          # Auth context (dual database logic)
├── lib/
│   └── firebase.js             # Firebase config (Firestore + Realtime DB)
├── .env.local                  # Environment variables (includes DB URL)
├── firestore.rules             # Firestore security rules
├── realtime-database.rules.json # Realtime Database security rules
├── package.json
├── tailwind.config.js
├── jsconfig.json
└── next.config.js
```

## 🔐 How It Works

### Authentication Flow with Dual Storage

1. **User Signs In** with Google
2. **Check if user exists** in Firestore
3. **If New User**:
   - Create document in Firestore `users` collection
   - Create node in Realtime Database `alluser` collection
   - Store: uid, email, displayName, photoURL, createdAt, lastLogin
4. **If Existing User**:
   - Update `lastLogin` in both databases
   - Ensure data exists in both places

### Why Dual Database Storage?

- **Firestore**: Better for complex queries, offline support, rich queries
- **Realtime Database**: Better for real-time sync, simple data, lower latency
- **Both**: Maximum flexibility and redundancy

## 🎯 Verify Data Storage

### Check Firestore:
1. Firebase Console → Firestore Database
2. Look for `users` collection
3. Find your user document by UID

### Check Realtime Database:
1. Firebase Console → Realtime Database
2. Look for `alluser` node
3. Find your user data by UID

## 🔒 Security Rules

### Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Realtime Database Rules
```json
{
  "rules": {
    "alluser": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🚀 Deploy

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add ALL environment variables (including DATABASE_URL)
4. Deploy!

## 🐛 Troubleshooting

### "Firebase App not initialized"
- Restart the development server: `npm run dev`

### "Unauthorized domain"
- Add your domain to Firebase Console → Authentication → Settings → Authorized domains

### "Permission denied" in Firestore
- Apply the rules from `firestore.rules` file

### "Permission denied" in Realtime Database
- Apply the rules from `realtime-database.rules.json` file
- Make sure Realtime Database is created

### "Database URL not found"
- Make sure `.env.local` includes `NEXT_PUBLIC_FIREBASE_DATABASE_URL`
- Verify the URL matches your Realtime Database URL in Firebase Console

## 🎯 Testing Checklist

- [ ] Google Sign-In enabled
- [ ] Firestore Database created
- [ ] Realtime Database created
- [ ] Firestore security rules applied
- [ ] Realtime Database security rules applied
- [ ] `.env.local` includes DATABASE_URL
- [ ] `npm install` completed
- [ ] `npm run dev` running
- [ ] Can sign in with Google
- [ ] User data appears in Firestore
- [ ] User data appears in Realtime Database

## 📝 License

This project is open source and available under the MIT License.

---

Built with ❤️ using Next.js, Firebase (Firestore + Realtime Database), JavaScript, and Tailwind CSS
