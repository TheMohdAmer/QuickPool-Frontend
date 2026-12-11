<h1 align="center">🚗 Car Pooling Frontend</h1>

<p align="center">
A ride-sharing web application built with <strong>React</strong> and <strong>Vite</strong>.
</p>



<p align="center">

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-7-purple?logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript)
![Shadcn UI](https://img.shields.io/badge/Shadcn-UI-black)

</p>




QuickPool is a multi-service platform featuring Car Pooling for shared rides, with Tours n Travels, FarmHouse Bookings, and Courier & Parcel services planned next. Users can access passenger and ride-publisher features from the same account, while admins manage rides, bookings, users, and fare settings.

> **Note:** This repository contains only the frontend. The backend is being developed separately using Spring Boot.

---

## 📸 Application Screenshots

### 🏠 Quick Services & Car Pooling

<p align="center">
  <img src="./ScreenShots/Quick%20Services%20Landing%20Page.png" width="48%" alt="Quick Services landing page"/>
  <img src="./ScreenShots/QuickPoolRide%20Home.png" width="48%" alt="Car Pooling user dashboard"/>
</p>

### 👤 User Profile

<p align="center">
  <img src="./ScreenShots/User%20Profile%20Page.png" width="80%" alt="Quick Services user profile and navigation"/>
</p>

### 📱 Mobile Views

<p align="center">
  <img src="./ScreenShots/User%20Home%20Page%20Movile%20View.png" width="32%" alt="Quick Services home page on mobile"/>
  <img src="./ScreenShots/User%20Profile%20Page%20Mobile%20View.png" width="32%" alt="Quick Services profile page on mobile"/>
</p>



## 🚀 Features

### User
- Register and log in once to use both passenger and ride-publisher features
- Search available rides
- Book rides
- View booking history
- Publish new rides
- Manage posted rides

### Admin
- Manage users
- Manage rides
- Manage bookings
- Configure fare settings

---

## 🛠️ Tech Stack

- React
- Vite
- React Router
- Reduxjs Toolkit
- Tanstack Query
- Tailwind CSS
- Shadcn UI
- Context API
- Axios

---

## 📂 Project Structure

```text
src/
├── components/
│   ├── ui/
│   ├── AppHeader.jsx
│   ├── ProtectedRoute.jsx
│   └── RideCard.jsx
│
├── context/
│   └── AuthContext.jsx
│
├── lib/
│   └── api.js
│
├── pages/
│   ├── admin/
│   ├── auth/
│   ├── rides/
│   ├── user/
│   ├── ServiceComingSoon.jsx
│   ├── ServicesHome.jsx
│   └── Landing.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/TheMohdAmer/QuickPool-Frontend.git
```

Move into the project

```bash
cd quickpool-frontend
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

Build for production

```bash
npm run build
```

---

## 📌 Current Status

- ✅ Frontend UI Completed
- ✅ Authentication Screens
- ✅ Driver Module
- ✅ Passenger Module
- ✅ Admin Module
- 🚧 Spring Boot Backend Under Development

---

## 🔮 Upcoming Features

- Spring Boot REST APIs
- JWT Authentication
- MySQL Database
- Ride Booking APIs
- User Management APIs
- Booking History
- Notifications
- Deployment

---

## 👨‍💻 Author

**Mohd Amer Khan**

- GitHub: https://github.com/TheMohdAmer

---

## 📄 License

This project is developed for learning and portfolio purposes.