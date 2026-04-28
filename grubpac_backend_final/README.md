# Content Broadcasting System (Backend)

## Overview
Backend system where teachers upload subject-based content and principals approve it.
Approved content is broadcasted via a public API with subject-based rotation.

## Tech Stack
- Node.js, Express
- MySQL (Sequelize)
- JWT, bcrypt
- Multer (file upload)

## Setup
1. Copy env:
   cp .env.example .env
2. Update DB credentials in `.env`
3. Create DB:
   CREATE DATABASE grubpac;
4. Install:
   npm install
5. Run:
   npm run dev

## APIs
### Auth
- POST /auth/register
- POST /auth/login

### Content
- POST /content/upload (Teacher)
- GET /content/my (Teacher)
- GET /content/pending (Principal)
- POST /content/:id/approve (Principal)
- POST /content/:id/reject (Principal)
- GET /content/live/:teacherId?subject=Maths

## Scheduling Logic
- Only approved content is considered
- Must be within start_time and end_time
- Rotation per subject using duration
- index = floor(now / duration) % N

## Edge Cases
- No content → { message: "No content available" }
- Approved but not active → empty
- Invalid subject → empty

## Notes
- Content Slots & Schedule tables are modeled via `subject` + `duration` + time window
  (documented simplification for assignment)
