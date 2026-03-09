# OAuth Credentials Setup Guide

This guide will walk you through creating the required OAuth credentials for Google and Facebook login integration.

## Prerequisites

Before you begin, you need:
- A Google Account (for Google OAuth)
- A Facebook Account (for Facebook OAuth)
- Admin access to your application project

---

## Google OAuth Setup

### Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click the project dropdown at the top of the page
3. Click "New Project"
4. Enter a name for your project (e.g., "FinanceAI")
5. Click "Create"

### Step 2: Configure OAuth Consent Screen

1. In the left sidebar, navigate to **APIs & Services** > **OAuth consent screen**
2. Select "External" as the user type
3. Fill in the required fields:
   - **App name**: Your app name (e.g., "FinanceAI")
   - **User support email**: Your email address
   - **Developer contact information**: Your email address
4. Click "Save and Continue"
5. You can skip the "Scopes" and "Test users" sections for now
6. Click "Back to Dashboard"

### Step 3: Create OAuth Credentials

1. In the left sidebar, navigate to **APIs & Services** > **Credentials**
2. Click "Create Credentials" and select "OAuth client ID"
3. Select "Web application" as the application type
4. Fill in the details:
   - **Name**: "FinanceAI Web App"
   - **Authorized JavaScript origins**: 
     - `http://localhost:3000`
   - **Authorized redirect URIs**:
     - `http://localhost:3000/api/auth/callback/google`
5. Click "Create"
6. Copy the **Client ID** and **Client Secret**

### Step 4: Add to Environment Variables

Add the credentials to your `frontend/.env.local` file:

```
GOOGLE_CLIENT_ID=your-client-id-here
GOOGLE_CLIENT_SECRET=your-client-secret-here
```

---

## Facebook OAuth Setup

### Step 1: Create a Facebook Developer Account

1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Click "My Apps" > "Create App"
3. Select "Consumer" as the app type
4. Enter an app name (e.g., "FinanceAI")
5. Click "Create App"

### Step 2: Configure Facebook Login

1. In the left sidebar, find "Add products to your app"
2. Find "Facebook Login" and click "Set up"
3. In the left sidebar under Facebook Login, click "Settings"

### Step 3: Configure OAuth Settings

1. In the "Valid OAuth Redirect URIs" field, add:
   - `http://localhost:3000/api/auth/callback/facebook`
2. In the "Deauthorize Callback URL" field, add:
   - `http://localhost:3000`
3. Scroll down and make sure "Client OAuth Login" is enabled
4. Click "Save Changes"

### Step 4: Get App Credentials

1. In the left sidebar, click **Settings** > **Basic**
2. You can see your **App ID** at the top of the page
3. Click "Show" next to **App Secret**
4. Copy the **App ID** and **App Secret**

### Step 5: Add to Environment Variables

Add the credentials to your `frontend/.env.local` file:

```
FACEBOOK_CLIENT_ID=your-facebook-app-id
FACEBOOK_CLIENT_SECRET=your-facebook-app-secret
```

---

## NextAuth Configuration

### Generate NEXTAUTH_SECRET

Run the following command in your terminal to generate a secure secret:

```bash
# On Windows (PowerShell)
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))

# On macOS/Linux
openssl rand -base64 32
```

Add it to your `frontend/.env.local`:

```
NEXTAUTH_SECRET=your-generated-secret
NEXTAUTH_URL=http://localhost:3000
```

---

## Complete Environment File Example

Your `frontend/.env.local` should look like this:

```env
# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-generated-secret-from-openssl

# Google OAuth
GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-your-client-secret

# Facebook OAuth
FACEBOOK_CLIENT_ID=1234567890123456
FACEBOOK_CLIENT_SECRET=your-facebook-app-secret

# API URL
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

---

## Troubleshooting

### Common Issues

1. **Redirect URI Mismatch**
   - Make sure the redirect URIs exactly match what's in your OAuth provider settings
   - Don't include trailing slashes

2. **Invalid Credentials**
   - Double-check that you've copied the credentials correctly
   - Make sure there are no extra spaces or characters

3. **App Not Published**
   - For Google: Your app needs to be published for production
   - For Facebook: Add test users or make the app public in App Review

### Testing Locally

After setting up the credentials:

1. Make sure you have installed dependencies: `npm install`
2. Start the development server: `npm run dev`
3. Go to `http://localhost:3000/login`
4. Click the Google or Facebook button
5. Complete the OAuth flow
6. You should be redirected to the dashboard

---

## Security Notes

1. **Never commit credentials**: Add `.env.local` to your `.gitignore`
2. **Use HTTPS in production**: OAuth requires HTTPS for production deployments
3. **Rotate secrets periodically**: Change your OAuth secrets regularly
4. **Limit permissions**: Only request the permissions you need

---

## Need Help?

If you encounter issues not covered here, check:
- [NextAuth.js Google Provider Docs](https://next-auth.js.org/providers/google)
- [NextAuth.js Facebook Provider Docs](https://next-auth.js.org/providers/facebook)
- [Google OAuth Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Facebook Login Documentation](https://developers.facebook.com/docs/facebook-login)
