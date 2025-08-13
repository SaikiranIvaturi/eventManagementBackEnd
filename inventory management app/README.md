# 🚀 Virtual Event Management Backend - README for N00bs

Welcome to your first Node.js backend project! This guide will walk you through EVERYTHING you need to know, from "what is Node.js?" to running a fully functional event management system. Don't worry if you're a complete beginner - we've got you covered! 

---

## 📚 What is This Project?

This is a **backend system** for managing virtual events. Think of it like the "brain" of an event website that:
- Lets people create accounts and log in securely
- Allows organizers to create, edit, and delete events
- Lets attendees register for events
- Sends email confirmations
- Keeps everything secure with passwords and authentication tokens

**Important:** This is ONLY the backend - you won't see any pretty web pages. This handles the data and logic behind the scenes.

---

## 🤔 What Do I Need to Know First?

### Key Terms (Don't Skip This!)

- **Node.js**: A way to run JavaScript on your computer (not just in web browsers)
- **npm**: Node Package Manager - downloads and manages code libraries
- **API**: Application Programming Interface - how different programs talk to each other
- **Backend**: The server-side code that handles data, security, and business logic
- **Frontend**: The user interface (website/app) that people actually see and interact with
- **Database**: Where data is permanently stored (we use memory instead for simplicity)
- **JWT**: JSON Web Token - a secure way to keep users logged in
- **bcrypt**: A library that safely encrypts passwords
- **Express**: A framework that makes building web servers easier
- **REST**: A style of API design using HTTP methods (GET, POST, PUT, DELETE)

### What This Project Does NOT Include

- ❌ No website or user interface
- ❌ No permanent database (data disappears when you stop the server)
- ❌ No styling or visual elements
- ❌ No deployment to the internet

---

## 🛠️ Prerequisites (What You Need Installed)

### 1. Install Node.js
1. Go to https://nodejs.org/
2. Download the "LTS" version (Long Term Support)
3. Run the installer and follow the prompts
4. **Test it works:**
   - Open Terminal (Mac/Linux) or Command Prompt (Windows)
   - Type: `node --version`
   - You should see something like `v18.17.0`
   - Type: `npm --version`
   - You should see something like `9.6.7`

### 2. Install a Code Editor (Optional but Recommended)
- **VS Code** (free): https://code.visualstudio.com/
- **Sublime Text**: https://www.sublimetext.com/
- **Atom**: https://atom.io/

### 3. Basic Terminal/Command Line Knowledge
You'll need to know how to:
- Navigate folders: `cd foldername`
- Go back one folder: `cd ..`
- List files: `ls` (Mac/Linux) or `dir` (Windows)
- See current location: `pwd` (Mac/Linux) or `cd` (Windows)

---

## 📁 Project Structure Explained

```
inventory management app/
├── node_modules/          ← Downloaded libraries (DON'T TOUCH)
├── test/
│   └── api.test.js       ← Automated tests for the API
├── .env                  ← Secret configuration (YOU MUST EDIT THIS)
├── index.js              ← Main server file (the heart of the app)
├── utils.js              ← Helper functions (like sending emails)
├── package.json          ← Project info and dependencies
└── README.md             ← This file you're reading!
```

---

## 🚀 Step-by-Step Setup (Follow Exactly!)

### Step 1: Download the Project
If you don't have the project files yet:
1. Download/clone this project to your computer
2. Open Terminal/Command Prompt
3. Navigate to the project folder:
   ```bash
   cd "path/to/inventory management app"
   ```

### Step 2: Install Dependencies
Dependencies are code libraries that our project needs to work.

```bash
npm install
```

**What this does:** Downloads all the required libraries listed in `package.json`
**Wait time:** 30-60 seconds (downloading lots of files)
**You'll see:** Lots of text scrolling by - this is normal!

### Step 3: Configure Environment Variables
Environment variables are secret settings that your app needs.

1. Open the `.env` file in your code editor
2. **IMPORTANT:** Replace the placeholder values:

```properties
# .env file for virtual event management backend
JWT_SECRET=mySuper$ecretKey123!@#
EMAIL_USER=youremail@gmail.com
EMAIL_PASS=yourAppPassword
```

**⚠️ CRITICAL NOTES:**
- **JWT_SECRET**: Make this a random, complex string (letters, numbers, symbols)
- **EMAIL_USER**: Your Gmail address (for sending confirmation emails)
- **EMAIL_PASS**: NOT your regular Gmail password! You need an "App Password":
  1. Go to your Google Account settings
  2. Enable 2-Factor Authentication
  3. Generate an "App Password" for this project
  4. Use that 16-character password here

### Step 4: Start the Server
```bash
npm start
```

**What you should see:**
```
Server running on port 3000
```

**What this means:** Your backend is now running and listening for requests!

**If you see errors:** Check that you:
- Installed Node.js correctly
- Ran `npm install` successfully
- Set up your `.env` file properly

### Step 5: Test Everything Works
```bash
npm run test
```

**What you should see:**
```
✓ should register an attendee
✓ should register an organizer  
✓ should login attendee
✓ should login organizer
✓ organizer should create an event
✓ organizer should update the event
✓ attendee should register for the event
✓ organizer should delete the event

Test Suites: 1 passed, 1 total
Tests: 8 passed, 8 total
```

**🎉 If all tests pass, congratulations! Your backend is working perfectly!**

---

## 🔌 API Endpoints Explained (How to Use Your Backend)

Your backend provides these "endpoints" - think of them as different buttons you can press:

### User Authentication

#### Register a New User
- **URL:** `POST http://localhost:3000/register`
- **What it does:** Creates a new user account
- **Required data:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com", 
    "password": "Password123!",
    "role": "attendee"
  }
  ```
- **Role options:** `"attendee"` or `"organizer"`
- **Response:** Returns a JWT token for authentication
- **Email:** Sends a welcome email to the user

#### Login
- **URL:** `POST http://localhost:3000/login`
- **What it does:** Logs in an existing user
- **Required data:**
  ```json
  {
    "email": "john@example.com",
    "password": "Password123!"
  }
  ```
- **Response:** Returns a JWT token

### Event Management (Organizers Only)

#### Get All Events
- **URL:** `GET http://localhost:3000/events`
- **What it does:** Lists all events
- **Required:** Must be logged in (send JWT token)
- **Response:** Array of all events

#### Create New Event
- **URL:** `POST http://localhost:3000/events`
- **Who can use:** Only organizers
- **Required data:**
  ```json
  {
    "name": "Tech Conference 2025",
    "date": "2025-12-25",
    "time": "14:00", 
    "description": "Annual technology conference"
  }
  ```

#### Update Event
- **URL:** `PUT http://localhost:3000/events/1`
- **Who can use:** Only the organizer who created it
- **Required data:** Any fields you want to change
  ```json
  {
    "description": "Updated description"
  }
  ```

#### Delete Event
- **URL:** `DELETE http://localhost:3000/events/1`
- **Who can use:** Only the organizer who created it

### Event Registration (Attendees Only)

#### Register for Event
- **URL:** `POST http://localhost:3000/events/1/register`
- **Who can use:** Only attendees
- **What it does:** Signs up the attendee for the event
- **Email:** Sends confirmation email

---

## 🧪 Testing Your API (Using Tools)

Since this is just a backend, you need special tools to test it:

### Option 1: Postman (Recommended for Beginners)
1. Download Postman: https://www.postman.com/downloads/
2. Create a new request
3. Set the method (GET, POST, etc.)
4. Enter the URL (e.g., `http://localhost:3000/register`)
5. For POST requests, go to "Body" → "raw" → "JSON" and enter your data
6. For authenticated requests, go to "Headers" and add:
   - Key: `Authorization`
   - Value: `Bearer YOUR_JWT_TOKEN_HERE`

### Option 2: curl (Command Line)
```bash
# Register a user
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"Password123!","role":"attendee"}'

# Login
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"Password123!"}'
```

### Option 3: Browser (Limited)
Only works for GET requests:
- Open browser and go to `http://localhost:3000/events`
- You'll get an error because you're not authenticated, but it shows the server is running!

---

## 🐛 Troubleshooting (When Things Go Wrong)

### "node: command not found"
- **Problem:** Node.js isn't installed or not in your PATH
- **Solution:** Reinstall Node.js from https://nodejs.org/

### "npm: command not found"  
- **Problem:** npm didn't install with Node.js
- **Solution:** Reinstall Node.js, ensuring npm is included

### "Cannot find module"
- **Problem:** Dependencies aren't installed
- **Solution:** Run `npm install` in the project directory

### "EADDRINUSE: port 3000 already in use"
- **Problem:** Something else is using port 3000
- **Solution:** 
  - Kill the other process, or
  - Change the port in your `.env` file: `PORT=3001`

### "Registration error: Invalid login"
- **Problem:** Email settings in `.env` are wrong
- **Solution:** Double-check your Gmail app password setup

### "JWT_SECRET must have a value"
- **Problem:** Your `.env` file isn't set up correctly
- **Solution:** Make sure `.env` file exists and has `JWT_SECRET=something`

### Tests are failing
- **Problem:** Something is broken in the code
- **Solution:** 
  1. Make sure the server isn't already running (`npm start`)
  2. Check that `.env` file is properly configured
  3. Try stopping and restarting: Ctrl+C, then `npm start` again

### "Cannot connect" or "Network error"
- **Problem:** Server isn't running
- **Solution:** Make sure you ran `npm start` and see "Server running on port 3000"

---

## 📚 Understanding the Code (Optional Deep Dive)

### index.js - The Main Server File
```javascript
// Load environment variables from .env file
require('dotenv').config();

// Import required libraries
const express = require('express');        // Web framework
const bcrypt = require('bcrypt');          // Password encryption
const jwt = require('jsonwebtoken');       // Authentication tokens
const helmet = require('helmet');          // Security headers
const rateLimit = require('express-rate-limit'); // Prevent spam
```

### How Authentication Works
1. User registers → Password gets encrypted with bcrypt
2. User data stored in memory (the `users` array)
3. User logs in → Password compared with encrypted version
4. If correct → JWT token created and sent back
5. User sends token with future requests
6. Server verifies token → Allows or denies access

### How Role-Based Access Works
- Each user has a `role`: either `"organizer"` or `"attendee"`
- Middleware functions check the role before allowing actions
- Organizers can: create, update, delete events
- Attendees can: view events, register for events

### Data Storage (In-Memory)
```javascript
const users = [];   // All user accounts
const events = [];  // All events
```
**Important:** This data disappears when you stop the server!

---

## 🔒 Security Notes (Important!)

### What This Project Does for Security:
✅ Passwords are encrypted with bcrypt
✅ JWT tokens for authentication
✅ Input validation on all endpoints
✅ Rate limiting to prevent spam
✅ Security headers with Helmet
✅ Role-based access control

### What You Should Add for Production:
- ⚠️ HTTPS everywhere (never HTTP in production)
- ⚠️ Stronger JWT secret (64+ random characters)
- ⚠️ Token expiration and refresh
- ⚠️ Account lockout after failed attempts
- ⚠️ Email verification before account activation
- ⚠️ Password strength requirements
- ⚠️ Logging and monitoring
- ⚠️ Data validation and sanitization

---

## 🎯 Project Features Summary

### ✅ What Works Right Now:
- User registration and login
- Password encryption and JWT authentication  
- Role-based access (organizer vs attendee)
- Event creation, updating, and deletion (organizers only)
- Event registration (attendees only)
- Email notifications
- Input validation and security
- Comprehensive test suite
- Rate limiting and security headers

### 🔧 Technical Stack:
- **Runtime:** Node.js
- **Framework:** Express.js
- **Authentication:** JWT + bcrypt
- **Validation:** express-validator
- **Security:** helmet, express-rate-limit
- **Email:** nodemailer
- **Testing:** Jest + Supertest
- **Data Storage:** In-memory arrays

### 📊 API Endpoints:
- `POST /register` - Create new user account
- `POST /login` - Authenticate user
- `GET /events` - List all events
- `POST /events` - Create new event (organizers)
- `PUT /events/:id` - Update event (organizers)
- `DELETE /events/:id` - Delete event (organizers)
- `POST /events/:id/register` - Register for event (attendees)

---

## 📝 Final Notes

This project includes:

- **Professional-grade security** with encrypted passwords and JWT tokens
- **Role-based permissions** like real-world applications
- **Email integration** for user notifications
- **Comprehensive testing** to ensure everything works
- **Industry-standard code structure** you'll see in real companies

---

*Made with ❤️ for n00bs everywhere. Happy coding!* 🎉
