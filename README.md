# MessPulse — Hostel Mess Management System

**MessPulse** is a full-stack web application for managing hostel mess operations, tracking meal attendance, student feedback, food preparation, consumption, waste, and ingredient inventory.

Built with a **React + Vite frontend** and a **Flask + MySQL backend**.

## Team Members

| Name | Student ID |
|---|---|
| Ryan Kapoor | 1024150188 |
| Vihaan Mittal | 1024150189 |
| Mridul Sharma | 1024150204 |

## Features

### 1. Dashboard

- Live KPI cards displaying:
  - Total Students
  - Total Meals
  - Attendance Percentage
  - Average Rating
  - Total Food Waste (kg)
- Interactive Chart.js visualizations:
  - Waste per Dish (Bar Chart)
  - Average Rating per Meal (Line Chart)
  - Waste Distribution (Doughnut Chart)
- Top 5 Most Wasted Dishes table.

### 2. Reports

Eight built-in analytical reports:

1. Attendance per Meal
2. Hostel-wise Attendance %
3. Average Rating per Meal
4. Total Waste per Dish
5. Waste above 15%
6. Prepared vs Consumed
7. Low Stock Ingredients (< 10)
8. Absences per Student

Additional functionality:
- Real-time row filtering.
- Sortable columns.
- Pagination.
- Automatically generated charts.
- CSV export.

### 3. Manage Data

- View, search, add, and delete records across all 14 database tables.
- Dynamic schema-driven forms.
- Support for ENUM dropdowns, dates, and numeric fields.
- Primary key indicators.

Supported database tables:

`Hostel`, `Student`, `Menu`, `Meal`, `Dish`, `MealDish`, `Attendance`, `Feedback`, `FoodPreparation`, `FoodConsumption`, `FoodWaste`, `Ingredient`, `DishIngredient`, `Inventory`.

### 4. Theme Support

- Light and Dark mode.
- Automatically detects system preference.
- Manual theme switching.

## Tech Stack

| Component | Technologies |
|---|---|
| Frontend | React 19, JavaScript, Vite |
| UI Styling | CSS |
| Data Visualization | Chart.js, react-chartjs-2 |
| Backend | Python, Flask |
| Database | MySQL |
| Database Connectivity | mysql-connector-python |
| Version Control | Git, GitHub |

## Project Structure

```text
Messpluss/
└── hostel_mess_app/
    ├── app.py                  # Flask API server
    ├── hostel_mess.sql         # Database schema and views
    ├── seed_data.sql           # Sample dataset
    ├── generate_data.py        # Synthetic data generator
    ├── requirements.txt        # Python dependencies
    │
    ├── frontend/
    │   ├── src/
    │   │   ├── api.js
    │   │   ├── App.jsx
    │   │   ├── main.jsx
    │   │   ├── index.css
    │   │   │
    │   │   ├── components/
    │   │   │   ├── Sidebar.jsx
    │   │   │   ├── RichTable.jsx
    │   │   │   ├── Charts.jsx
    │   │   │   └── ToastContainer.jsx
    │   │   │
    │   │   └── pages/
    │   │       ├── Dashboard.jsx
    │   │       ├── Reports.jsx
    │   │       └── ManageData.jsx
    │   │
    │   ├── index.html
    │   ├── package.json
    │   └── vite.config.js
    │
    └── static/
        └── index.html
```

## Setup and Installation

### Prerequisites

Make sure the following are installed:

- Python 3.x
- Node.js and npm
- MySQL Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ryank769/Messpluss.git
cd Messpluss
```

### 2. Database Setup (MySQL)

Import the database schema and sample data:

```bash
mysql -u root -p < hostel_mess_app/hostel_mess.sql
mysql -u root -p hostel_mess < hostel_mess_app/seed_data.sql
```

Update the database connection dictionary (`DB`) in `hostel_mess_app/app.py` according to your MySQL credentials.

### 3. Backend Setup (Python / Flask)

Create and activate a virtual environment:

```bash
python -m venv .venv
```

**Windows PowerShell:**

```powershell
.venv\Scripts\Activate.ps1
```

**macOS / Linux:**

```bash
source .venv/bin/activate
```

Install Python dependencies:

```bash
pip install -r hostel_mess_app/requirements.txt
```

### 4. Frontend Setup (React + Vite)

Navigate to the frontend directory:

```bash
cd hostel_mess_app/frontend
```

Install dependencies:

```bash
npm install
```

Build the React application:

```bash
npm run build
```

### 5. Run the Application

**Production Mode**

Flask serves the built React application from `frontend/dist`.

From the project root:

```bash
python hostel_mess_app/app.py
```

Open your browser:

```text
http://127.0.0.1:5000
```

**Development Mode**

Run the Flask backend in one terminal:

```bash
python hostel_mess_app/app.py
```

Run the Vite development server in another terminal:

```bash
cd hostel_mess_app/frontend
npm run dev
```

Use the local Vite URL displayed in your terminal.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard` | Summary KPIs, waste per dish, and meal ratings |
| GET | `/api/reports` | List available report titles |
| GET | `/api/report/<index>` | Execute and return report rows |
| GET | `/api/schema/<table>` | Retrieve column metadata for a table |
| GET | `/api/table/<table>` | Fetch up to 500 rows from a table |
| POST | `/api/table/<table>` | Insert a new row into a table |
| DELETE | `/api/table/<table>` | Delete a row using its primary key |

## Application Highlights

- Full-stack architecture combining React and Flask.
- Interactive operational dashboard.
- Data-driven analytical reporting.
- Dynamic database table management.
- Food waste monitoring and analysis.
- Inventory tracking.
- Responsive light and dark themes.

## Contributors

Developed collaboratively by:

- **Ryan Kapoor** — 1024150188
- **Vihaan Mittal** — 1024150189
- **Mridul Sharma** — 1024150204

---

**MessPulse — Making Hostel Mess Management Smarter Through Data.**
