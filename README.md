# Customer Rewards Dashboard

A React-based web application that calculates and displays customer reward points based on transaction history over the last three months.

This project demonstrates React Hooks, Material UI (MUI), React Router, pagination, reusable components, and clean architecture practices.

---

## 📌 Business Requirement

A retailer offers a rewards program:

- 2 points for every dollar spent over $100 in a transaction
- 1 point for every dollar spent between $50 and $100
- 0 points for transactions below $50

### Example:

For a $120 transaction:

- 2 × $20 (above $100) = 40 points  
- 1 × $50 (between $50–$100) = 50 points  
- Total = 90 reward points

---

## 🚀 Features

- React Functional Components
- React Hooks (useState, useEffect)
- React Router for navigation
- Material UI (MUI) components
- Table pagination with rows-per-page selection
- Reusable Loader component
- Centralized constants for dynamic titles
- Clean folder structure
- Console logs and debugger support
- 50 mock transaction records

---

## 🏗️ Project Structure
src/ │ ├── components/ │  
     ├── Dashboard.js │   ├── CustomerSummary.js │   ├── MonthlyBreakdown.js │   ├── NavigationBar.js │   ├── Loader.js │ ├── constants/ │   └── appConstants.js │ ├── data/ │   └── mockTransactions.js │ ├── services/ │   └── rewardsService.js │ ├── utils/ │   ├── rewardCalculator.js │   ├── rewardHelper.js │   ├── paginationHelper.js │ ├── App.js ├── index.js └── index.css

---

## 🧠 Architecture Explanation

### 1️⃣ Business Logic Separation
- rewardCalculator.js → Contains reward calculation logic
- rewardHelper.js → Groups transactions per customer and per month
- paginationHelper.js → Handles generic pagination

### 2️⃣ UI Layer
- Built using Material UI components
- Tables with pagination
- Dynamic labels using constants file

### 3️⃣ Loader Handling
- Reusable Loader component
- Used on all pages
- Simulated API delay using setTimeout

---

## 📊 Pages

### Dashboard
- Displays total amount and total reward points per customer
- Pagination enabled

### Customer Summary
- Displays transaction-level reward calculation
- Pagination enabled

### Monthly Breakdown
- Displays reward points grouped by month
- Pagination enabled

---

## 🛠️ Tech Stack

- React (JavaScript)
- React Router DOM
- Material UI (MUI)
- Node.js
- npm

---

## ⚙️ Installation & Setup

### Clone Repository
git clone https://github.com/SaipavaniThupakula27/customer-rewards-dashboard.git� cd customer-rewards-dashboard

### Install Dependencies
npm install

### Run Application
npm start

Application runs at:

http://localhost:3000

---

## 🔍 Debug Support

- Console logs added for:
  - Reward calculation
  - Data preparation
  - Pagination
- Debugger statements included for development tracing

---

## 👩‍💻 Author

Saipavani Thupakula

---

## 📜 License

This project is for demonstration and learning purposes.
