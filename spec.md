# Faculty Management System

## Current State
The app has a full faculty management backend with login, credentials, faculty CRUD, qualifications, bank details, and role-based access control. However, the in-memory `credentials` map starts empty on every canister startup, meaning no user can log in without first being manually seeded. The login page shows `admin / admin123` as demo credentials, but those credentials do not exist.

## Requested Changes (Diff)

### Add
- Seed a default admin credential (`username: "admin"`, `password: "admin123"`, `role: #admin`, `faculty_id: "ADMIN"`) at canister startup so the app is immediately usable after deploy.

### Modify
- Backend `main.mo`: add the default admin entry to the `credentials` map during actor initialization.

### Remove
- Nothing removed.

## Implementation Plan
1. Regenerate the Motoko backend (`main.mo`) with all existing functionality intact, plus a seeded default admin credential inserted into `credentials` at startup.
2. No frontend changes needed -- the login page already shows `admin / admin123` as the expected credentials.
3. Deploy.
