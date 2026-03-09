# Third-Party Login Authentication Plan

## Overview
This plan outlines the implementation of Google and Facebook OAuth authentication using NextAuth.js for the AI Financial Management application.

## Current State Analysis

### Existing Authentication System
- **Frontend**: Mock authentication in login-form.tsx (no real backend integration)
- **Backend**: Express server with placeholder auth routes (status 501)
- **Database**: Prisma schema with User model containing email, passwordHash, firstName, lastName, role
- **State Management**: Zustand store for auth state with token persistence

### Technology Stack
- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Backend**: Express.js, Prisma, PostgreSQL
- **Auth**: NextAuth.js v4 (recommended for Next.js)

## Implementation Architecture

```mermaid
flowchart TD
    A[User clicks Google/Facebook Login] --> B[NextAuth OAuth Flow]
    B --> C{User has account?}
    C -->|Yes| D[Update session with user data]
    C -->|No| E[Create new user in database]
    D --> F[Redirect to dashboard]
    E --> F
```

## Step-by-Step Implementation

### Step 1: Update Prisma Schema
Add OAuth-specific fields to support social login users:
- Add `provider` field (enum: 'email', 'google', 'facebook')
- Add `providerId` field (unique identifier from OAuth provider)
- Make `passwordHash` optional for OAuth users
- Add unique constraint on [provider, providerId]

### Step 2: Set Up NextAuth.js Configuration
Create the NextAuth configuration file with:
- Google OAuth provider
- Facebook OAuth provider  
- Custom credentials provider (for existing email/password users)
- Session strategy (JWT)
- Callbacks for user data handling
- Prisma adapter for database

### Step 3: Create OAuth Credentials Guides
Document the process to create OAuth credentials:

#### Google OAuth Setup:
1. Go to Google Cloud Console
2. Create new project
3. Enable Google+ API / People API
4. Create OAuth 2.0 credentials
5. Set redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Copy Client ID and Client Secret

#### Facebook OAuth Setup:
1. Go to Facebook Developers Portal
2. Create new app (type: Consumer)
3. Add Facebook Login product
4. Set redirect URI: `http://localhost:3000/api/auth/callback/facebook`
5. Copy App ID and App Secret

### Step 4: Configure Environment Variables
Required environment variables:
```
# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-generated-secret

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Facebook OAuth
FACEBOOK_CLIENT_ID=your-facebook-app-id
FACEBOOK_CLIENT_SECRET=your-facebook-app-secret
```

### Step 5: Update Login Form UI
Modify login-form.tsx:
- Add Google login button with brand colors
- Add Facebook login button with brand colors
- Keep email/password form for existing users
- Add divider between methods

### Step 6: Create NextAuth API Routes
Create the following API routes:
- `/api/auth/[...nextauth]/route.ts` - Main NextAuth handler
- Custom sign-in page (use built-in NextAuth page)

### Step 7: Update Auth Store
Modify Zustand store to:
- Handle NextAuth session data
- Sync user organization data from database
- Manage token from NextAuth session

### Step 8: Update Auth Guard
Update auth-guard.tsx to:
- Check NextAuth session status
- Use NextAuth's getSession() for verification

## File Changes Summary

| File | Action | Description |
|------|--------|-------------|
| `backend/prisma/schema.prisma` | Modify | Add OAuth fields to User model |
| `frontend/src/app/api/auth/[...nextauth]/route.ts` | Create | NextAuth configuration |
| `frontend/src/components/auth/login-form.tsx` | Modify | Add OAuth buttons |
| `frontend/src/store/index.ts` | Modify | Handle OAuth session |
| `frontend/src/components/auth/auth-guard.tsx` | Modify | Use NextAuth session |
| `.env` | Modify | Add OAuth credentials |
| `.env.example` | Modify | Document OAuth variables |
| `frontend/package.json` | Modify | Add NextAuth.js dependency |

## Dependencies
```json
{
  "next-auth": "^4.x",
  "@next-auth/prisma-adapter": "^1.x"
}
```

## Security Considerations
1. Generate secure NEXTAUTH_SECRET using: `openssl rand -base64 32`
2. Never commit OAuth credentials to version control
3. Use environment variables for all secrets
4. Implement CSRF protection (NextAuth provides this by default)
5. Validate OAuth provider tokens server-side

## Migration Strategy
1. Existing email/password users will continue to work
2. New users can sign up via Google or Facebook
3. OAuth users will have empty passwordHash (optional field)
4. Users can potentially link multiple OAuth providers to one account (future enhancement)

## Testing Checklist
- [ ] Google OAuth flow works end-to-end
- [ ] Facebook OAuth flow works end-to-end
- [ ] Existing email/password login still works
- [ ] Session persists across page refreshes
- [ ] Logout clears session properly
- [ ] Error handling for OAuth failures
- [ ] Redirect to original page after login

## Timeline Estimate
- Prerequisites (OAuth credentials): User-dependent
- Implementation: 1-2 hours
- Testing: 30 minutes
