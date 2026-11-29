# 🍽️ MessPulse
### Smart Hostel Mess Management & Analytics Platform

**Making hostel mess operations smarter, more efficient, and data-driven.**

MessPulse is a full-stack web application designed to streamline hostel mess management through centralized data management, interactive analytics, and operational insights. From tracking meal attendance and student feedback to monitoring food consumption, waste, and ingredient inventory, MessPulse brings the entire mess ecosystem into one unified platform.

Built with **React, Flask, and MySQL**, MessPulse transforms everyday mess operations into actionable insights.

---

## 👥 Team

| Team Member | Student ID |
|:---|:---:|
| **Ryan Kapoor** | 1024150188 |
| **Vihaan Mittal** | 1024150189 |
| **Mridul Sharma** | 1024150204 |

---

## ✨ Key Features

### 📊 1. Interactive Dashboard

A centralized overview of hostel mess performance, providing essential operational metrics at a glance.

**Key Performance Indicators**
- Total Students
- Total Meals
- Attendance Percentage
- Average Student Rating
- Total Food Waste (kg)

**Data Visualizations**
- Bar Chart — Waste per Dish
- Line Chart — Average Rating per Meal
- Doughnut Chart — Waste Distribution
- Top 5 Most Wasted Dishes

### 📈 2. Analytical Reports

Eight built-in reports designed to help analyze mess operations and identify areas for improvement.

| # | Report | Insights |
|:--:|---|---|
| 01 | Attendance per Meal | Meal participation trends |
| 02 | Hostel-wise Attendance % | Hostel-level comparisons |
| 03 | Average Rating per Meal | Student satisfaction |
| 04 | Total Waste per Dish | Dish-wise food waste |
| 05 | Waste Above 15% | High-waste identification |
| 06 | Prepared vs Consumed | Food utilization |
| 07 | Low Stock Ingredients | Inventory alerts below 10 |
| 08 | Absences per Student | Individual attendance patterns |

**Reporting capabilities**
- Real-time row filtering
- Sortable columns
- Pagination
- Automatically generated charts
- CSV export

### 🗄️ 3. Dynamic Database Management

Manage the underlying database through a centralized interface supporting all **14 database tables**.

- View, search, add, and delete records.
- Dynamic forms generated from database schema.
- ENUM fields rendered as dropdowns.
- Support for date and numeric inputs.
- Primary key identification.

**Supported Tables**

`Hostel` · `Student` · `Menu` · `Meal` · `Dish` · `MealDish` · `Attendance` · `Feedback` · `FoodPreparation` · `FoodConsumption` · `FoodWaste` · `Ingredient` · `DishIngredient` · `Inventory`

### 🎨 4. Adaptive Theme Experience

- Light and Dark themes.
- Automatic system theme detection.
- Manual theme switching.
- Consistent, responsive interface.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, JavaScript, Vite |
| Styling | CSS |
| Visualization | Chart.js, react-chartjs-2 |
| Backend | Python, Flask |
| Database | MySQL |
| Connectivity | mysql-connector-python |
| Version Control | Git, GitHub |

---

## 🏗️ Application Architecture

MessPulse follows a full-stack architecture in which the React frontend communicates with a Flask REST API, which retrieves and manages data stored in MySQL.

```text
              ┌──────────────────────┐
              │     React + Vite     │
              │      Frontend        │
              └──────────┬───────────┘
                         │
                         │ HTTP / REST API
                         ▼
              ┌──────────────────────┐
              │      Flask API       │
              │       Backend        │
              └──────────┬───────────┘
                         │
                         │ SQL Queries
                         ▼
              ┌──────────────────────┐
              │        MySQL         │
              │       Database       │
              └──────────────────────┘
```

---

## 📁 Project Structure

```text
Messpluss/
└── hostel_mess_app/
    ├── app.py
    ├── hostel_mess.sql
    ├── seed_data.sql
    ├── generate_data.py
    ├── requirements.txt
    │
    ├── frontend/
    │   ├── src/
    │   │   ├── api.js
    │   │   ├── App.jsx
    │   │   ├── main.jsx
    │   │   ├── index.css
    │   │   ├── components/
    │   │   │   ├── Sidebar.jsx
    │   │   │   ├── RichTable.jsx
    │   │   │   ├── Charts.jsx
    │   │   │   └── ToastContainer.jsx
    │   │   └── pages/
    │   │       ├── Dashboard.jsx
    │   │       ├── Reports.jsx
    │   │       └── ManageData.jsx
    │   ├── index.html
    │   ├── package.json
    │   └── vite.config.js
    │
    └── static/
        └── index.html
```

---

## 🚀 Getting Started

Follow these steps to run MessPulse locally.

### Prerequisites

Ensure you have the following installed:

- [Python 3.x](https://www.python.org/downloads/)
- [Node.js and npm](https://nodejs.org/)
- [MySQL Server](https://dev.mysql.com/downloads/mysql/)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/ryank769/Messpluss.git
cd Messpluss
```

### 2. Configure the Database

Import the schema and sample data into MySQL:

```bash
mysql -u root -p < hostel_mess_app/hostel_mess.sql
mysql -u root -p hostel_mess < hostel_mess_app/seed_data.sql
```

Update the database connection configuration (`DB`) in `hostel_mess_app/app.py` with your local MySQL credentials.

### 3. Set Up the Backend

Create a Python virtual environment:

```bash
python -m venv .venv
```

**Windows PowerShell**
```powershell
.venv\Scripts\Activate.ps1
```

**macOS / Linux**
```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r hostel_mess_app/requirements.txt
```

### 4. Set Up the Frontend

Navigate to the frontend directory:

```bash
cd hostel_mess_app/frontend
```

Install dependencies:

```bash
npm install
```

Build the frontend:

```bash
npm run build
```

### 5. Launch MessPulse

**Production Mode**

From the project root:

```bash
python hostel_mess_app/app.py
```

Open:

```text
http://127.0.0.1:5000
```

**Development Mode**

Run the Flask backend in one terminal:

```bash
python hostel_mess_app/app.py
```

Run the React development server in another terminal:

```bash
cd hostel_mess_app/frontend
npm run dev
```

Open the Vite URL displayed in your terminal.

---

## 🔌 API Reference

MessPulse exposes REST API endpoints for dashboard analytics, reporting, and database operations.

| Method | Endpoint | Description |
|:---:|---|---|
| `GET` | `/api/dashboard` | Retrieve dashboard KPIs and chart data |
| `GET` | `/api/reports` | List available analytical reports |
| `GET` | `/api/report/<index>` | Execute a report and retrieve results |
| `GET` | `/api/schema/<table>` | Retrieve database column metadata |
| `GET` | `/api/table/<table>` | Fetch up to 500 records |
| `POST` | `/api/table/<table>` | Insert a database record |
| `DELETE` | `/api/table/<table>` | Delete a record using its primary key |

---

## 💡 Project Highlights

- **Centralized Management:** Manage hostel mess data through a unified interface.
- **Data-Driven Decisions:** Analyze attendance, satisfaction, consumption, and waste.
- **Food Waste Monitoring:** Identify dishes with high wastage and improve preparation planning.
- **Inventory Visibility:** Monitor ingredient stock levels and identify low-stock items.
- **Operational Analytics:** Convert database records into meaningful reports and visualizations.
- **Modern Interface:** Responsive dashboard with adaptive light and dark themes.

---

## 🤝 Contributors

Developed collaboratively by:

- **Ryan Kapoor** — 1024150188
- **Vihaan Mittal** — 1024150189
- **Mridul Sharma** — 1024150204

---

<div align="center">

### 🍽️ MessPulse
**Smarter Mess Management. Better Insights. Less Waste.**

*Built with React, Flask & MySQL.*

</div>
