# 🐾 PetPals - Pet Adoption & Donation Platform

## 🌐 Live URL

Frontend: [https://pet-adoption-d48ee.web.app/pets](https://pet-adoption-d48ee.web.app/pets)  
Backend: [https://b11-a12-server-1.onrender.com](https://b11-a12-server-1.onrender.com)

---

## 🎯 Project Purpose

PetPals is a full-stack pet adoption and donation platform that connects pet seekers with available pets. Users can also support pet care through donation campaigns managed by pet owners.

---

## 🚀 Key Features

- 🐶 **Pet Listings** — Browse adoptable pets by category, location, and name
- 📋 **Pet Details** — View individual pet info and request adoption
- 👤 **Authentication** — Login/Register using Email/Password or Google (via Firebase)
- ✍️ **Add/Update Pets** — Authenticated users can manage their own pets
- 📊 **User Dashboard** — View, update, and mark pets as adopted
- 💰 **Donation Campaigns** — Start, manage, and view donation campaigns
- 📈 **Infinite Scroll & Filtering** — Smooth UX for browsing campaigns
- 🧾 **Admin Controls** — Promote users to admin and manage platform users (backend feature)

---

## 🔧 Tech Stack

- **Frontend**: React, React Router, Tailwind CSS, Formik, React Icons
- **Authentication**: Firebase Auth
- **Image Upload**: imgbb API
- **Table/State**: TanStack Table, React Hooks
- **Backend**: Express.js, MongoDB (hosted on Render)

---

## 📦 NPM Packages Used

- `react`
- `react-router-dom`
- `firebase`
- `formik`
- `yup`
- `axios`
- `react-icons`
- `@tanstack/react-table`
- `tailwindcss`
- `clsx`
- `framer-motion` *(optional for animations)*

---

## 🔐 Environment Variables

Create a `.env.local` file and include:

```env
VITE_API_BASE_URL=https://b11-a12-server-1.onrender.com
VITE_IMGBB_API_KEY=your_imgbb_key_here
VITE_FIREBASE_API_KEY=your_firebase_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_project.firebaseapp.com
...
