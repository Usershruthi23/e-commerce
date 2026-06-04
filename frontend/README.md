# 🛒 MERN E-Commerce Web Application

A full-stack E-Commerce web application built using the MERN Stack (MongoDB, Express.js, React.js, Node.js).  
It allows users to browse products, manage cart, place orders, and includes an admin dashboard

## 🚀 Live Demo

- 🌐 Frontend (Vercel): https://your-frontend-live-link.vercel.app
- ⚙️ Backend (Render): https://your-backend-live-link.onrender.com
- 🗄️ Database: MongoDB Atlas Cloud

## 🚀 Features

### 👤 User Features
- User Registration & Login
- JWT Authentication
- Product Catalog
- Product Details Page
- Add / Update / Remove Cart Items
- Checkout System
- Order History
- Responsive UI

### 🛠️ Admin Features
- Add / Update / Delete Products
- Manage Orders
- Role-Based Access Control


## 🛠️ Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- Context API
- CSS3

### Backend
- Node.js
- Express.js
- JWT Authentication
- bcryptjs

### Database
- MongoDB Atlas
- Mongoose

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## 📂 Project Structure

e-commerce/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
└── README.md

## ⚙️ Installation

### Clone Repository
```bash
git clone https://github.com/Usershruthi23/e-commerce.git
cd e-commerce
````

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Run backend:

```bash
npm run dev
```


### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

http://localhost:5173

Backend runs on:

http://localhost:5000
```


## 🔗 API Endpoints

### Authentication

* POST `/api/auth/register`
* POST `/api/auth/login`

### Products

* GET `/api/products`
* GET `/api/products/:id`
* POST `/api/products`
* PUT `/api/products/:id`
* DELETE `/api/products/:id`

### Orders

* POST `/api/orders`
* GET `/api/orders`
* GET `/api/orders/my`


## 🧪 Testing Flow

* Register User
* Login User
* Browse Products
* Add to Cart
* Checkout Order
* View Order History

## 👩‍💻 Author

**GUDISE SHRUTHI**

GitHub: https://github.com/Usershruthi23

## 📄 License
This project is for learning and portfolio purposes.