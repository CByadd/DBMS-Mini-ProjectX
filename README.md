# Blood Bank Management System

A full-stack web application designed to streamline the management of a blood bank. It connects blood donors with patients in need, tracks blood stock inventory, manages donations and blood requests, and provides insightful analytics for administrators.

## 🚀 Tech Stack

### Frontend
- **Framework**: React with Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Icons & UI**: Lucide React, Framer Motion, clsx, tailwind-merge
- **Data Visualization**: Recharts

### Backend
- **Environment**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs for password hashing

## ✨ Features

- **Role-Based Access Control**: Separate interfaces and permissions for `admin`, `donor`, and `patient`.
- **User Authentication**: Secure login and registration system using JWT.
- **Blood Stock Management**: Real-time tracking of blood groups (A+, O-, etc.) and available units.
- **Donation Tracking**: Donors can record their blood donations, and admins can monitor donation history.
- **Blood Requests**: Patients can request specific blood groups, and admins can approve or reject these requests based on available stock.
- **Admin Dashboard**: Comprehensive analytics showing total donors, pending requests, total donations, and real-time blood stock levels.

## 📂 Project Structure

The repository is divided into two main workspaces:

- `DBMS-MiniProject-Backend/`: Contains the Node.js Express server, Mongoose models, controllers, routes, and database configuration.
- `DBMS-MiniProject-FrontEnd/`: Contains the React Vite frontend application.

## 🛠️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed (v16 or higher recommended).
- A MongoDB cluster (e.g., MongoDB Atlas).

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd DBMS-MiniProject-Backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Ensure you have a `.env` file in the backend root with the following:
   ```env
   PORT=5000
   JWT_SECRET=your_jwt_secret_here
   NODE_ENV=development
   MONGO_URI=your_mongodb_connection_string
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```
   The backend will run on `http://localhost:5000`.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd DBMS-MiniProject-FrontEnd
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Ensure you have a `.env` file in the frontend root to connect to your backend:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`. Open this URL in your browser to view the application.

## 👨‍💻 Default Admin Account

If you ran the admin creation script, you can log in with the following default credentials to access the admin dashboard:
- **Email**: `admin@bloodbank.com`
- **Password**: `adminpassword`
