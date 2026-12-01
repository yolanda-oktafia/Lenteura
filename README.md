# Lenteura

<p align="center"> \<strong>A smart platform for used cooking oil collection, monitoring, and digital value management.\</strong> \</p>

Lenteura is an integrated platform designed to make used cooking oil (UCO) collection more accessible, organized, and rewarding. By connecting users with smart collection stations, Lenteura transforms used cooking oil deposits into digital value while supporting station monitoring and collection operations.

The ecosystem consists of a user-facing application and an administrative dashboard for monitoring collection stations, maintenance conditions, and pickup requests.

---

## Overview

Lenteura provides a digital ecosystem for used cooking oil collection through **CuantaBox**, a smart collection station designed to measure deposited oil and convert its volume into digital balance.

Users can register, deposit used cooking oil, track their balance, locate nearby stations, and request door-to-door collection. Administrators and technicians can monitor station availability, device conditions, tank capacity, and collection requests through a web dashboard.

The platform aims to encourage sustainable waste management by providing a more convenient, transparent, and rewarding way to collect used cooking oil.

---

## System Ecosystem

### User Application

The user application provides access to deposit transactions, digital balance, collection stations, and pickup services.

**Features:**

- User registration and authentication
- Personal dashboard
- Deposit token / PIN
- Used cooking oil deposit workflow
- Volume measurement and balance conversion
- Digital wallet (Pocket)
- Transaction history
- Station locator
- Door-to-door pickup requests
- Balance withdrawal
- Promotional information
- Profile and application settings

### Admin & Technician Dashboard

The web dashboard supports operational monitoring and management of collection stations and pickup activities.

**Features:**

- Collection station availability
- Device condition monitoring
- Station status indicators
- Tank capacity monitoring
- Maintenance monitoring
- Pickup request overview
- Pickup request location and contact information
- Device tracking
- Operational coordination

---

## Key Features

| Feature                    | Description                                                              |
| -------------------------- | ------------------------------------------------------------------------ |
| **Dashboard**              | Overview of user activities, balance, and relevant information.          |
| **Pocket**                 | Digital balance interface for managing deposit rewards.                  |
| **Deposit Token**          | PIN or token used to identify and authorize deposit transactions.        |
| **Oil Deposit**            | Deposit workflow through the CuantaBox collection station.               |
| **Volume Measurement**     | Measures deposited used cooking oil volume.                              |
| **Balance Conversion**     | Converts measured oil volume into corresponding digital value.           |
| **Station Locator**        | Displays collection stations and helps users locate nearby facilities.   |
| **Activity History**       | Records deposit and account activities.                                  |
| **Withdraw**               | Provides access to digital balance withdrawal.                           |
| **Door-to-Door Pickup**    | Allows users to request used cooking oil collection from their location. |
| **Device Monitoring**      | Monitors the availability and condition of collection stations.          |
| **Maintenance Monitoring** | Identifies stations requiring maintenance or operational attention.      |

---

## Deposit Workflow

The CuantaBox deposit process is designed to provide a simple and structured transaction experience.

1. **Account Registration / Login**
   Users register or log in to their account.

2. **Deposit Identification**
   Users obtain their PIN or deposit token.

3. **Start Deposit**
   Users initiate the deposit process at the CuantaBox station.

4. **Pour Used Cooking Oil**
   Users pour used cooking oil into the designated container.

5. **Close the Station Door**
   Users complete the deposit process by closing the station door.

6. **Volume Measurement**
   The system measures the deposited oil volume.

7. **Balance Conversion**
   The measured volume is converted into digital balance.

8. **Transaction Result**
   Users review the deposit result and updated balance.

9. **Receipt Option**
   Users can choose whether to print a transaction receipt.

---

## Application Preview

### User Application

#### Dashboard

![User Dashboard](docs/images/user-dashboard.jpeg)

#### Authentication

![Authentication](docs/images/authentication.jpeg)

#### User Profile & Settings

![User Profile Settings](docs/images/user-profile-settings.jpeg)

#### Pocket

![User Pocket](docs/images/deposit-pocket.jpeg)

#### Activity History

![User Pocket History](docs/images/pocket-history.jpeg)

#### Station Locator

![User Station Map](docs/images/station-map.jpeg)

---

### Admin & Technician Dashboard

#### Monitoring Dashboard

![Admin Dashboard](docs/images/admin-dashboard.jpeg)

#### Station Monitoring

![Admin Station Monitoring](docs/images/station-monitoring.jpeg)

#### Pickup Request Management

![Admin Pickup Management](docs/images/pickup-management.jpeg)

#### Customers

![Admin Customers Management](docs/images/customers.jpeg)

---

## Technology Stack

### Frontend

- React
- Vite
- JavaScript
- HTML & CSS

### Backend

- Node.js
- REST API
- JavaScript

### Development Tools

- npm
- Git
- GitHub
- Visual Studio Code

---

## Project Structure

```text
Lenteura/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   └── app.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── package-lock.json
│
├── docs/
│   └── images/
│       └── application screenshots
│
├── .gitignore
├── package-lock.json
└── README.md
```

---

## Getting Started

Follow these steps to run Lenteura locally.

### Prerequisites

- Node.js
- npm

### 1. Clone the Repository

```bash
git clone https://github.com/yolanda-oktafia/Lenteura.git
cd Lenteura
```

### 2. Install Backend Dependencies

Open a terminal:

```bash
cd backend
npm install
```

### 3. Run the Backend

```bash
npm run dev
```

The backend API runs at:

```text
http://localhost:4000
```

### 4. Install Frontend Dependencies

Open another terminal from the project root:

```bash
cd frontend
npm install
```

### 5. Run the Frontend

```bash
npm run dev
```

The frontend development server runs at:

```text
http://localhost:5173
```

Open the frontend URL in your browser to access Lenteura.

---

## Development Notes

The current development version uses a mock data implementation for selected backend functionality.

Data stored in the in-memory mock store may reset when the backend server restarts. This implementation is intended for development, testing, and UI demonstration purposes.

---

## Project Goals

- Encourage responsible used cooking oil disposal.
- Provide accessible collection stations.
- Integrate smart collection devices with digital services.
- Simplify the deposit and measurement process.
- Convert deposited oil volume into digital value.
- Improve transparency and transaction tracking.
- Support station maintenance and operational monitoring.
- Facilitate door-to-door collection services.

---

## Project Status

Lenteura is currently under development.

The project includes a frontend application and backend API, with ongoing development focused on user deposit workflows, digital balance management, collection station monitoring, and pickup operations.

---

## Contributors

Developed as part of the **Lenteura project**.
