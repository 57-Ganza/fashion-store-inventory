# Fashion Store Inventory System

A modern, full-stack web application for managing fashion store inventory with complete CRUD operations.

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)
![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)
![MySQL](https://img.shields.io/badge/MySQL-8.0-blue.svg)

## 🚀 Features

- **Product Management** - Add, view, edit, and delete products
- **Real-time Search** - Instant product search and filtering
- **Inventory Statistics** - Total products, inventory value, low stock alerts
- **Responsive Design** - Works on desktop and mobile devices
- **RESTful API** - Clean API architecture with Express.js
- **MySQL Database** - Persistent data storage with relationships

## 🛠️ Technologies Used

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)** - Client-side functionality

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MySQL2** - Database driver
- **CORS** - Cross-origin resource sharing

### Tools & Platforms
- **Git & GitHub** - Version control and collaboration
- **XAMPP** - Local development environment
- **VS Code** - Code editor

## 📦 Project Structure

\\\
fashion-store-inventory/
├── backend/
│   ├── server.js          # Main server file
│   ├── database/
│   │   └── connection.js  # Database configuration
│   └── routes/
│       └── products.js    # Product API routes
├── frontend/
│   ├── index.html         # Main application page
│   ├── style.css          # Styling
│   └── script.js          # Client-side logic
├── package.json           # Project dependencies
└── README.md             # Project documentation
\\\

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MySQL (XAMPP recommended)
- Git

### Installation

1. **Clone the repository**
   \\\ash
   git clone https://github.com/57-Ganza/fashion-store-inventory.git
   cd fashion-store-inventory
   \\\

2. **Install dependencies**
   \\\ash
   npm install
   \\\

3. **Set up the database**
   - Start XAMPP (Apache and MySQL)
   - Open phpMyAdmin at \http://localhost/phpmyadmin\
   - Create database and table:
   \\\sql
   CREATE DATABASE fashion_store;
   USE fashion_store;
   
   CREATE TABLE products (
       id INT AUTO_INCREMENT PRIMARY KEY,
       name VARCHAR(255) NOT NULL,
       category VARCHAR(100),
       price DECIMAL(10,2),
       quantity INT,
       size VARCHAR(50),
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   \\\

4. **Start the application**
   \\\ash
   # Development mode (with auto-restart)
   npm run dev
   
   # Or production mode
   npm start
   \\\

5. **Open the application**
   - Backend API: \http://localhost:3000\
   - Frontend: Open \rontend/index.html\ in your browser

## 📚 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | \/api/products\ | Get all products |
| POST | \/api/products\ | Create a new product |
| PUT | \/api/products/:id\ | Update a product |
| DELETE | \/api/products/:id\ | Delete a product |

## 🎯 Usage

1. **Add Products**: Use the form to add new fashion items
2. **View Inventory**: See all products in a clean table layout
3. **Search**: Use the search box to find products quickly
4. **Manage Stock**: Edit quantities or delete products as needed
5. **Monitor Stats**: Track total inventory value and low stock items

## 👨‍💻 Author

**Ganza Lucio Gianni**
- Email: luciogianni57@gmail.com
- GitHub: [57-Ganza](https://github.com/57-Ganza)

## 🙏 Acknowledgments

- Adventist University of Central Africa (AUCA)
- Software Engineering Program

---
*This project was developed as part of my software engineering portfolio.*
