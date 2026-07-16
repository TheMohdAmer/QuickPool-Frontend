# 🚗 QuickPool Frontend

QuickPool is a ride-sharing web application that allows drivers to publish rides and passengers to search and book available trips. It also provides an admin panel to manage rides, bookings, users, and fare settings.

> **Note:** This repository contains only the frontend. The backend is being developed separately using Spring Boot.

---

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