# 🚗 BMW Internship Aptitude Test – Fullstack Web Application

This project was built as part of the BMW IT Internship Aptitude Test. It is a fullstack web application that demonstrates frontend and backend integration using React, AG Grid, ExpressJS, and MySQL.

---

## 📌 Project Features

- ✅ Generic AG Grid component with N-column support
- ✅ "Actions" column with **View** and **Delete**
- ✅ Detail page for individual rows
- ✅ **Search** functionality (backend-driven)
- ✅ **Advanced filtering**:
  - equals (=)
  - contains
  - starts with
  - ends with
  - is empty
  - greater than / less than / >= / <=
- ✅ Responsive design using **Material UI (MUI)**
- ✅ Full ExpressJS backend with REST API
- ✅ MySQL database with imported CSV data

---

## 🧱 Tech Stack

| Layer     | Technology                     |
|-----------|--------------------------------|
| Frontend | React.js, AG Grid, Material UI |
| Backend  | Node.js, Express.js             |
| Database | MySQL (via XAMPP / phpMyAdmin) |
| Tools    | VS Code, Postman, Git, XAMPP   |

---

## ⚙️ Setup Instructions

### 📁 Folder Structure

```
BMW_Fullstack_App/
├── client/     → React frontend
├── server/     → Express backend
├── database/   → electriccardata.sql and CSV file
```

---

### 1️⃣ Backend Setup

1. Go to the `server/` directory:
   ```bash
   cd server
   ```

2. Create `.env` file:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASS=
   DB_NAME=bmw_cars
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start backend server:
   ```bash
   npm start
   ```

---

### 2️⃣ MySQL Setup

1. Start XAMPP and enable MySQL
2. Use `phpMyAdmin` or terminal to create database:
   ```sql
   CREATE DATABASE bmw_cars;
   ```

3. Import `electriccardata.sql` or run in vscode terminal and load CSV data into `ElectricCarData` table

---

### 3️⃣ Frontend Setup

1. Go to the `client/` directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start frontend app:
   ```bash
   npm start
   ```

4. Open: [http://localhost:3000](http://localhost:3000)

---

## 📡 Backend API Routes

| Method | Route                        | Description               |
|--------|------------------------------|---------------------------|
| GET    | `/api/data`                  | Get all records           |
| GET    | `/api/data/:id`              | Get one record by ID      |
| DELETE | `/api/data/:id`              | Delete record by ID       |
| GET    | `/api/data/search/:term`     | Search Brand/Model        |
| POST   | `/api/data/filter`           | Filter with operators     |

---

## 🧪 Testing

- Test routes with Postman
- Use filters like `"starts with"` or `"is empty"`
- View, delete, and search records from UI

---

## 📦 Deliverables

- ✅ Frontend: AG Grid + React + MUI
- ✅ Backend: Express + MySQL
- ✅ Features: View, Delete, Search, Filter
- ✅ Documents: Presentation (PDF, PPT), README, Video Script
- ✅ GitHub Ready
