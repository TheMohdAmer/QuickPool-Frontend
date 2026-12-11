<h1 align="center">🚗 QuickPoolRide</h1>

<p align="center">
QuickPoolRide is a ride-sharing application within the Quick Services platform. This workspace contains a React frontend and a Spring Boot REST API.
</p>

<p align="center">

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-purple?logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5.6-6DB33F?logo=springboot)
![Java](https://img.shields.io/badge/Java-21-ED8B00?logo=openjdk)

</p>

The platform currently supports Car Pooling. Tours n Travels, FarmHouse Bookings, and Courier & Parcel are shown as coming soon. A `USER` account can both book and offer rides; `ADMIN` accounts have access to administration pages.

---

## Current status

- The React frontend and Spring Boot backend are present in this workspace.
- The frontend integrates with REST endpoints under `/api`; protected calls use JWT bearer tokens.
- Car Pooling includes user ride and booking workflows plus admin pages for users, rides, bookings, and fares.
- The other three Quick Services offerings are placeholders and are not currently bookable.
- Payment processing is not currently implemented.

## Features

### Quick Services

- Sign in and register for a shared platform account.
- Browse the service home page; Car Pooling is available, with three other services marked coming soon.
- Use responsive desktop and mobile layouts.

### Car Pooling users

- Search for rides and view ride details.
- Offer, edit, and manage rides.
- Request seats, review bookings, and cancel bookings.
- Confirm booking requests for rides they offer.
- View current bookings and completed trips.
- View and update profile details.

### Administrators

- Manage users, rides, bookings, and fare settings.

## Application routes

| Route | Purpose | Access |
| --- | --- | --- |
| `/` | Services home after sign-in | Redirects guests to `/login`; admins go to `/admin` |
| `/login` | Sign in | Public |
| `/register` | Create a user account | Public |
| `/user` | Car Pooling home alias | Signed-in users |
| `/quickpoolride` | Car Pooling home | Signed-in users |
| `/tours-travels` | Tours n Travels coming-soon page | Signed-in users |
| `/farmhouse-bookings` | FarmHouse Bookings coming-soon page | Signed-in users |
| `/courier-parcel` | Courier & Parcel coming-soon page | Signed-in users |
| `/profile` | View or update profile | Signed-in users |
| `/rides/search` | Search rides | Signed-in users |
| `/rides/new` | Offer a ride | Signed-in users |
| `/rides` | Manage offered rides | Signed-in users |
| `/rides/bookings` | View and manage bookings | Signed-in users |
| `/rides/completed` | View completed trips | Signed-in users |
| `/admin` | Manage users | Admin |
| `/admin/rides` | Manage rides | Admin |
| `/admin/bookings` | Manage bookings | Admin |
| `/admin/fares` | Configure fares | Admin |

The account roles are `USER` and `ADMIN`. Users can act as both passengers and ride publishers; there is no separate driver account type.

## 📸 Application screenshots

### Quick Services and Car Pooling

<p align="center">
  <img src="./ScreenShots/Quick%20Services%20Landing%20Page.png" width="48%" alt="Quick Services landing page"/>
  <img src="./ScreenShots/QuickPoolRide%20Home.png" width="48%" alt="Car Pooling user dashboard"/>
</p>

### User profile and mobile layouts

<p align="center">
  <img src="./ScreenShots/User%20Profile%20Page.png" width="80%" alt="Quick Services user profile and navigation"/>
</p>

<p align="center">
  <img src="./ScreenShots/User%20Home%20Page%20Movile%20View.png" width="32%" alt="Quick Services home page on mobile"/>
  <img src="./ScreenShots/User%20Profile%20Page%20Mobile%20View.png" width="32%" alt="Quick Services profile page on mobile"/>
</p>

## Technology

- **Frontend:** React 19, Vite 8, JavaScript, React Router 7, Tailwind CSS 4.
- **Client/server state:** React Context for authentication and TanStack Query for API data.
- **HTTP and authentication:** Axios with JWT bearer-token support.
- **UI:** reusable local components, Lucide icons, and Sonner notifications.
- **Backend:** Java 21, Spring Boot 3.5.6, Spring Web, Spring Security, Spring Data JPA, Bean Validation, JJWT 0.12.7, and Springdoc OpenAPI.
- **Persistence and migrations:** MySQL and Flyway.

## Project structure

```text
frontend/
├── public/
├── ScreenShots/
├── src/
│   ├── components/       # Layout, ride card, and reusable UI components
│   ├── context/          # Authentication context
│   ├── lib/              # Axios API client and helpers
│   ├── pages/
│       ├── admin/
│       ├── auth/
│       ├── rides/
│       └── user/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── vite.config.js

backend/
├── src/main/java/        # Controllers, services, repositories, DTOs, security
└── src/main/resources/   # Application config and Flyway migrations

docs/
└── API_CONTRACT.md
```

## Prerequisites

- Node.js and npm.
- Java 21.
- MySQL configured for the backend.

## Run locally

Start the backend and frontend in separate terminals from the workspace root.

### Backend

```bash
cd backend
.\mvnw.cmd spring-boot:run
```

Configure the backend's MySQL connection and required JWT settings before starting it. The API contract uses `http://localhost:8086` as the backend base URL.

### Frontend

```bash
cd frontend
npm ci
npm run dev
```

The Vite development server is available at `http://localhost:5173`. It proxies `/api` requests to the backend.

Set `VITE_BACKEND_URL` if the backend runs at a different address. The default is `http://localhost:8086`.

## Validation

```bash
npm run lint
npm run build
```

The frontend package does not currently define a separate test script.

## API and implementation notes

- API prefix: `/api`; requests and responses use JSON.
- Public registration creates a `USER`; admin accounts are provisioned separately.
- JWTs are stored by the frontend and sent as `Authorization: Bearer <token>` on protected requests.
- The frontend development proxy and production API client use `VITE_BACKEND_URL` (default `http://localhost:8086`).
- See [`../docs/API_CONTRACT.md`](../docs/API_CONTRACT.md) for request and response details.

## Author

**Mohd Amer Khan**

- GitHub: https://github.com/TheMohdAmer

## License

No license file is currently included in this project.