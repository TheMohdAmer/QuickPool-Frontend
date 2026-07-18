<h1 align="center">🚗 QuickPoolRide Frontend</h1>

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




QuickPool is a ride-sharing web application that allows drivers to publish rides and passengers to search and book available trips. It also provides an admin panel to manage rides, bookings, users, and fare settings. 

> **Note:** This repository contains only the frontend. The backend is being developed separately using Spring Boot.

---

## 📸 Application Screenshots

### 🏠 Landing Page & How It Works

<p align="center">
  <img src="./ScreenShots/QuickPoolRide_Landing_page.png" width="48%" alt="Landing Page"/>
  <img src="./ScreenShots/How_It_works_page.png" width="48%" alt="How It Works"/>
</p>

### 🔐 Login & Features

<p align="center">
  <img src="./ScreenShots/Login_Page.png" width="48%" alt="Login Page"/>
  <img src="./ScreenShots/Features_page.png" width="48%" alt="Features"/>
</p>



## 🚀 Features

### Passenger
- Register and Login
- Search available rides
- Book rides
- View booking history

### Driver
- Register and Login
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
│   ├── driver/
│   ├── passenger/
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