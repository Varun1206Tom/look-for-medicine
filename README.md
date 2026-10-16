# 💊 Look For Medicine – Full Stack E-Pharmacy Platform

A full-stack medicine discovery and ordering platform built using **React.js**, **Node.js**, **Express.js**, and **MongoDB**.  
This application connects **customers** with **pharmacy/store owners** through a streamlined digital workflow for medicine browsing, inventory management, secure authentication, and online ordering.

---

## 🚀 Overview

**Look For Medicine** is designed to simplify the process of finding and ordering medicines online.

The platform is divided into **three major modules**:

- **Backend API**
- **Store Owner Module**
- **User Module**

It supports complete end-to-end flows including **authentication**, **medicine management**, **order placement**, **payment integration**, and **order tracking**.

---

## ✨ Key Features

- Separate modules for **Customers** and **Store Owners**
- **JWT-based authentication**
- **Email OTP verification** for secure signup/login
- **Medicine listing and inventory management**
- **Cart and checkout workflow**
- **Razorpay payment integration**
- **Order placement and tracking**
- **Role-based protected routes**
- Scalable modular full-stack architecture

---

## 👤 User Module Features

- User registration and login.
- OTP-based email verification.
- Browse and search medicines.
- Add medicines to cart.
- Place medicine orders.
- Make payments using Razorpay.
- View order history.
- Track placed orders.

---

## 🏪 Store Owner Module Features

- Store/pharmacy registration and login.
- OTP-based email verification.
- Manage store profile.
- Add new medicines.
- Edit medicine details.
- Delete medicine listings.
- Manage medicine inventory.
- View and process customer orders.

---

## ⚙️ Backend Features

- RESTful API architecture.
- JWT authentication and authorization.
- Role-based route protection.
- Email OTP verification system.
- MongoDB database integration.
- Razorpay payment gateway integration.
- Medicine and order management APIs.

---

## 🛠️ Tech Stack

### Frontend
- React.js.
- React Router.
- Axios.
- Bootstrap / HTML / CSS.

### Backend
- Node.js.
- Express.js.
- MongoDB.
- Mongoose.
- JWT.
- Nodemailer.
- Razorpay.

---

## 📁 Project Structure

```bash
Look-For-Medicine/
│
├── backend/          # Node.js + Express backend
├── storemodule/      # React app for store owners
├── usermodule/       # React app for customers
└── README.md
```

---

## 🔐 Authentication & Security

This project includes secure authentication mechanisms such as:

- JWT token-based authentication.
- Email OTP verification during signup/login.
- Protected routes for authenticated users.
- Separate access flows for:.
  - Customers.
  - Store Owners.

---

## 💳 Payment Integration

The platform uses **Razorpay** to enable secure online payment processing during checkout.

---

## 📦 Core Functional Modules

### Backend
- User Authentication.
- Store Authentication.
- OTP Verification.
- Medicine Management.
- Order Management.
- Payment Integration.

### Store Dashboard
- Medicine CRUD operations.
- Order management.
- Store profile management.

### User Application
- Medicine browsing.
- Cart and checkout.
- Order history.
- Order tracking.

---

## ⚡ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

> Replace the repository URL with your actual GitHub repository link.

---

## 🔧 Backend Setup

```bash
cd backend
npm install
npm start
```

### Backend Environment Variables

Create a `.env` file inside the `backend` folder and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

---

## 🏪 Store Module Setup

```bash
cd storemodule
npm install
npm start
```

Runs on:

```bash
http://localhost:3000
```

---

## 👤 User Module Setup

```bash
cd usermodule
npm install
npm start
```

Runs on:

```bash
http://localhost:3001
```

> You may need to change the port if both React apps are running at the same time.

---

## 🌐 API Integration

Both frontend applications communicate with the backend APIs for:

- Authentication
- Medicine listing
- Orders
- Payments
- Profile management

Make sure the backend server is running before starting the frontend applications.

---

## 📸 Screens / Functional Areas

This project includes UI flows for:

- Login / Signup
- OTP Verification
- Medicine Listing
- Store Dashboard
- Cart & Checkout
- Order Management
- Profile Management

> You can add screenshots here later to improve GitHub presentation.

Example:

```md
## Screenshots

### User Home Page
![User Home](./screenshots/user-home.png)

### Store Dashboard
![Store Dashboard](./screenshots/store-dashboard.png)
```

---

## 🎯 Why This Project?

This platform was built to solve a real-world problem by making medicine discovery and ordering more accessible and organized.

It helps:

- **Customers** find and order medicines easily
- **Pharmacy owners** manage stock and fulfill customer orders efficiently

This project can be extended into a larger **e-pharmacy or healthcare marketplace solution**.

---

## 🔮 Future Improvements

- Advanced medicine search filters
- Prescription upload feature
- Delivery tracking
- Admin panel
- Notification system
- AI-based medicine recommendations
- Nearby pharmacy locator
- Socket Implementation For Real Time Updates

---

## 👨‍💻 Author

**Varun Jangale**  
Frontend / Full Stack Developer

---

## 📄 License

This project is created for **learning, development, and portfolio purposes**.
