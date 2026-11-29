from datetime import date, datetime
from decimal import Decimal
import os
from flask import Flask, jsonify, request, send_from_directory
from werkzeug.exceptions import HTTPException
import mysql.connector

DB = dict(host='localhost', user='root', password='Ryan.kap123', database='hostel_mess')
TABLES = ['Hostel', 'Student', 'Menu', 'Meal', 'Dish', 'MealDish', 'Attendance', 'Feedback',
          'FoodPreparation', 'FoodConsumption', 'FoodWaste', 'Ingredient', 'DishIngredient', 'Inventory']

REPORTS = [
    ('Attendance per meal', """SELECT m.MealDate, m.MealType, SUM(a.AttendanceStatus='Present') AS Present,
        SUM(a.AttendanceStatus='Absent') AS Absent FROM Meal m JOIN Attendance a ON a.MealID=m.MealID
        GROUP BY m.MealID, m.MealDate, m.MealType"""),
    ('Hostel-wise attendance %', """SELECT h.HostelName, ROUND(100*SUM(a.AttendanceStatus='Present')/COUNT(*),2) AS AttendancePct
        FROM Hostel h JOIN Student s ON s.HostelID=h.HostelID JOIN Attendance a ON a.StudentID=s.StudentID
        GROUP BY h.HostelID, h.HostelName"""),
    ('Average rating per meal', """SELECT m.MealDate, m.MealType, ROUND(AVG(f.Rating),2) AS AvgRating
        FROM Meal m JOIN Feedback f ON f.MealID=m.MealID GROUP BY m.MealID, m.MealDate, m.MealType
        ORDER BY AvgRating DESC"""),
    ('Total waste per dish', """SELECT d.DishName, SUM(fw.QuantityWasted) AS TotalWaste FROM FoodWaste fw
        JOIN FoodPreparation fp ON fp.FoodPreparationID=fw.FoodPreparationID JOIN Dish d ON d.DishID=fp.DishID
        GROUP BY d.DishID, d.DishName ORDER BY TotalWaste DESC"""),
    ('Waste above 15%', "SELECT * FROM WasteReport WHERE WastePct > 15"),
    ('Prepared vs consumed', """SELECT d.DishName, SUM(fp.Quantity) AS Prepared, SUM(fc.Quantity) AS Consumed
        FROM FoodPreparation fp JOIN FoodConsumption fc ON fc.MealID=fp.MealID AND fc.DishID=fp.DishID
        JOIN Dish d ON d.DishID=fp.DishID GROUP BY d.DishID, d.DishName"""),
    ('Low stock ingredients (< 10)', """SELECT i.IngredientName, inv.CurrentQuantity FROM Inventory inv
        JOIN Ingredient i ON i.IngredientID=inv.IngredientID WHERE inv.CurrentQuantity < 10"""),
    ('Absences per student', """SELECT s.Name, COUNT(*) AS Absences FROM Student s JOIN Attendance a ON a.StudentID=s.StudentID
        WHERE a.AttendanceStatus='Absent' GROUP BY s.StudentID, s.Name ORDER BY Absences DESC"""),
]

DIST_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'frontend', 'dist')
app = Flask(__name__, static_folder=DIST_DIR, static_url_path='')


def clean(v):
    if isinstance(v, Decimal): return float(v)
    if isinstance(v, (date, datetime)): return v.isoformat()[:10]
    if isinstance(v, (bytes, bytearray)): return v.decode()
    return v


def q(sql, args=(), write=False):
    c = mysql.connector.connect(**DB)
    cur = c.cursor(dictionary=True)
    try:
        cur.execute(sql, args)
        if write:
            c.commit()
            return []
        return [{k: clean(v) for k, v in r.items()} for r in cur.fetchall()]
    finally:
        cur.close()
        c.close()


def cols(t):
    if t not in TABLES:
        raise ValueError('Unknown table')
    return q("""SELECT COLUMN_NAME AS name, DATA_TYPE AS type, COLUMN_KEY AS k, COLUMN_TYPE AS ct
                FROM information_schema.columns WHERE table_schema=%s AND table_name=%s
                ORDER BY ordinal_position""", (DB['database'], t))


@app.errorhandler(Exception)
def err(e):
    if isinstance(e, HTTPException): return e
    return jsonify(error=str(e)), 400


@app.get('/')
def home():
    return send_from_directory(DIST_DIR, 'index.html')


@app.get('/<path:path>')
def static_proxy(path):
    if path.startswith('api/'):
        return jsonify(error='Not found'), 404
    file_path = os.path.join(DIST_DIR, path)
    if os.path.isfile(file_path):
        return send_from_directory(DIST_DIR, path)
    return send_from_directory(DIST_DIR, 'index.html')


@app.get('/api/dashboard')
def dashboard():
    stats = q("""SELECT (SELECT COUNT(*) FROM Student) AS students, (SELECT COUNT(*) FROM Meal) AS meals,
        (SELECT COALESCE(ROUND(AVG(Rating),2),0) FROM Feedback) AS avg_rating,
        (SELECT COALESCE(SUM(QuantityWasted),0) FROM FoodWaste) AS waste_kg,
        (SELECT COALESCE(ROUND(100*SUM(AttendanceStatus='Present')/COUNT(*),1),0) FROM Attendance) AS attendance_pct""")[0]
    waste = q(REPORTS[3][1])
    ratings = q("""SELECT CONCAT(m.MealDate,' ',m.MealType) AS Meal, ROUND(AVG(f.Rating),2) AS AvgRating
        FROM Meal m JOIN Feedback f ON f.MealID=m.MealID GROUP BY m.MealID, m.MealDate, m.MealType ORDER BY m.MealDate, m.MealID""")
    return jsonify(stats=stats, waste=waste, ratings=ratings)


@app.get('/api/reports')
def reports():
    return jsonify([t for t, _ in REPORTS])


@app.get('/api/report/<int:i>')
def report(i):
    return jsonify(q(REPORTS[i][1]))


@app.get('/api/schema/<t>')
def schema(t):
    return jsonify(cols(t))


@app.get('/api/table/<t>')
def rows(t):
    cols(t)
    return jsonify(q(f"SELECT * FROM {t} LIMIT 500"))


@app.post('/api/table/<t>')
def add(t):
    names = [c['name'] for c in cols(t)]
    d = {k: v for k, v in request.json.items() if k in names and v != ''}
    q(f"INSERT INTO {t} ({','.join(d)}) VALUES ({','.join(['%s'] * len(d))})", list(d.values()), write=True)
    return jsonify(ok=True)


@app.delete('/api/table/<t>')
def delete(t):
    pk = [c['name'] for c in cols(t) if c['k'] == 'PRI']
    d = request.json
    q(f"DELETE FROM {t} WHERE " + ' AND '.join(f"{c}=%s" for c in pk), [d[c] for c in pk], write=True)
    return jsonify(ok=True)


if __name__ == '__main__':
    app.run(debug=True)
