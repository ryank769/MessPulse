# MessPulse — Hostel Mess Management System

**MessPulse** is a full-stack web application for managing hostel mess operations, tracking meal attendance, student feedback, food preparation/consumption/waste, and ingredient inventory. Built with a **React + Vite** frontend and a **Flask + MySQL** backend.

## Features

- **Dashboard**
  - Live KPI cards (Total Students, Total Meals, Attendance %, Avg Rating, Total Food Waste in kg)
  - Interactive **Chart.js** visualizations: Waste per Dish (Bar), Average Rating per Meal (Line), Waste Distribution (Doughnut)
  - Top 5 Most Wasted Dishes table
- **Reports**
  - 8 built-in analytical reports:
    1. Attendance per Meal
    2. Hostel-wise Attendance %
    3. Average Rating per Meal
    4. Total Waste per Dish
    5. Waste above 15%
    6. Prepared vs Consumed
    7. Low Stock Ingredients (`< 10`)
    8. Absences per Student
  - Real-time row filtering, sortable columns, pagination, auto-generated charts, and **CSV export**
- **Manage Data**
  - View, search, add, and delete records across all 14 database tables (`Hostel`, `Student`, `Menu`, `Meal`, `Dish`, `MealDish`, `Attendance`, `Feedback`, `FoodPreparation`, `FoodConsumption`, `FoodWaste`, `Ingredient`, `DishIngredient`, `Inventory`)
  - Dynamic schema-driven forms supporting `enum` dropdowns, dates, numbers, and primary key indicators
- **Theme Support**
  - Light and Dark mode toggle (auto-detects system preference)

## Tech Stack

- **Frontend**: React 19, Vite, Chart.js, `react-chartjs-2`
- **Backend**: Python, Flask, `mysql-connector-python`
- **Database**: MySQL (`hostel_mess`)

## Project Structure

```text
hostel_mess_app1/
├── hostel_mess_app/
│   ├── app.py              # Flask API server & static SPA serving
│   ├── hostel_mess.sql     # MySQL database schema & views
│   ├── seed_data.sql       # Sample dataset
│   ├── generate_data.py    # Script to generate synthetic seed data
│   ├── requirements.txt    # Python dependencies
│   └── frontend/           # React + Vite application
│       ├── src/
│       │   ├── api.js
│       │   ├── App.jsx
│       │   ├── index.css
│       │   ├── components/ # Sidebar, RichTable, Charts, ToastContainer
│       │   └── pages/      # Dashboard, Reports, ManageData
│       ├── index.html
│       ├── package.json
│       └── vite.config.js
└── README.md
```

## Setup & Running

### 1. Database Setup (MySQL)

Import the schema and seed data into MySQL:

```bash
mysql -u root -p < hostel_mess_app/hostel_mess.sql
mysql -u root -p hostel_mess < hostel_mess_app/seed_data.sql
```

Update the `DB` connection dictionary in `hostel_mess_app/app.py` if your MySQL credentials differ.

### 2. Backend Setup (Python / Flask)

```bash
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate

pip install -r hostel_mess_app/requirements.txt
```

### 3. Frontend Build (React + Vite)

```bash
cd hostel_mess_app/frontend
npm install
npm run build
```

### 4. Run the Application

- **Production mode** (Flask serves the built React app from `frontend/dist`):

  ```bash
  python hostel_mess_app/app.py
  ```

  Open `http://127.0.0.1:5000` in your browser.

- **Development mode** (Vite HMR + Flask API proxy):

  1. Start Flask in one terminal:
     ```bash
     python hostel_mess_app/app.py
     ```
  2. Start Vite in another terminal:
     ```bash
     cd hostel_mess_app/frontend
     npm run dev
     ```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/dashboard` | Summary KPIs, waste per dish, and meal ratings |
| `GET` | `/api/reports` | List of available report titles |
| `GET` | `/api/report/<index>` | Execute and return rows for report `<index>` |
| `GET` | `/api/schema/<table>` | Column metadata for `<table>` |
| `GET` | `/api/table/<table>` | Fetch up to 500 rows from `<table>` |
| `POST` | `/api/table/<table>` | Insert a new row into `<table>` |
| `DELETE` | `/api/table/<table>` | Delete a row by primary key from `<table>` |
