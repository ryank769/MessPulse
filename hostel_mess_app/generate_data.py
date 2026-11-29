import random
from datetime import date, timedelta

random.seed(42)
N_STUDENTS, DAYS, END = 120, 30, date(2026, 11, 28)

FIRST = "Aman Riya Karan Simran Arjun Priya Rohit Neha Vikram Anjali Harsh Pooja Dev Sneha Kabir Isha Manav Tanvi Yash Meera".split()
LAST = "Sharma Singh Kaur Gupta Verma Mehta Jain Bansal Garg Arora Khanna Malhotra".split()
BRANCHES = ["ECE", "COE", "ME", "CE", "EE", "CHE"]

DISHES = {1: ("Aloo Paratha", "Breakfast", .20), 2: ("Poha", "Breakfast", .15), 3: ("Idli Sambar", "Breakfast", .20),
          4: ("Upma", "Breakfast", .15), 5: ("Dal Tadka", "Main", .15), 6: ("Rajma", "Main", .15),
          7: ("Paneer Masala", "Main", .12), 8: ("Mix Veg", "Main", .12), 9: ("Steamed Rice", "Main", .25),
          10: ("Roti", "Bread", .12), 11: ("Curd", "Side", .10), 12: ("Kadhi", "Main", .15),
          13: ("Chole", "Main", .15), 14: ("Gulab Jamun", "Dessert", .06), 15: ("Salad", "Side", .06)}

ING = {1: "Rice", 2: "Lentils", 3: "Paneer", 4: "Wheat Flour", 5: "Potato", 6: "Oil", 7: "Milk",
       8: "Semolina", 9: "Poha Flakes", 10: "Chickpeas", 11: "Mixed Vegetables", 12: "Sugar"}

DI = {1: [(4, .4), (5, .35), (6, .05)], 2: [(9, .4), (5, .2), (6, .03)], 3: [(1, .3), (2, .2), (6, .02)],
      4: [(8, .35), (11, .15), (6, .04)], 5: [(2, .25), (6, .03)], 6: [(10, .25), (6, .03)],
      7: [(3, .3), (6, .04)], 8: [(11, .5), (5, .1), (6, .04)], 9: [(1, .35)], 10: [(4, .45)],
      11: [(7, .9)], 12: [(7, .3), (2, .1), (6, .02)], 13: [(10, .3), (6, .03)], 14: [(7, .3), (12, .25), (4, .1)],
      15: [(11, .8)]}

BF = [[1, 11], [2], [3], [4], [1], [2, 11], [3]]
LM = [5, 6, 12, 13, 5, 6, 13]
DM = [7, 8, 7, 8, 7, 8, 7]


def menu_dishes(wd, mt):
    if mt == "Breakfast": return BF[wd]
    if mt == "Lunch": return [LM[wd], 9, 10, 11]
    return [DM[wd], 9, 10, 15] + ([14] if wd == 6 else [])


def q(v):
    return "NULL" if v is None else f"'{v}'" if isinstance(v, (str, date)) else str(v)


out = ["USE hostel_mess;", "SET FOREIGN_KEY_CHECKS=0;"]
out += [f"TRUNCATE TABLE {t};" for t in ["FoodWaste", "FoodConsumption", "FoodPreparation", "Feedback", "Attendance",
        "MealDish", "Inventory", "DishIngredient", "Ingredient", "Dish", "Meal", "Menu", "Student", "Hostel"]]
out.append("SET FOREIGN_KEY_CHECKS=1;")


def ins(table, rows):
    for i in range(0, len(rows), 500):
        chunk = rows[i:i + 500]
        out.append(f"INSERT INTO {table} VALUES\n" + ",\n".join("(" + ",".join(q(v) for v in r) + ")" for r in chunk) + ";")


hostels = [(1, "Hostel A", 250, "Mr. Sharma"), (2, "Hostel B", 200, "Mrs. Kaur"),
           (3, "Hostel C", 180, "Mr. Verma"), (4, "Hostel D", 220, "Mrs. Gupta")]
ins("Hostel", hostels)

students = []
for sid in range(1, N_STUDENTS + 1):
    h = random.choice(hostels)[0]
    students.append((sid, f"{random.choice(FIRST)} {random.choice(LAST)}", random.randint(1, 4),
                     random.choice(BRANCHES), f"{'ABCD'[h - 1]}-{random.randint(1, 3)}{random.randint(1, 30):02d}", h))
ins("Student", students)
ins("Menu", [(i,) for i in range(1, 8)])
ins("Dish", [(k, v[0], v[1]) for k, v in DISHES.items()])
ins("Ingredient", list(ING.items()))
ins("DishIngredient", [(d, i, qty) for d, lst in DI.items() for i, qty in lst])

meals, mealdish, att, fb, prep, cons, waste = [], [], [], [], [], [], []
mid = aid = fid = pid = cid = wid = 0
start = END - timedelta(days=DAYS - 1)
shows = {s[0]: random.uniform(.7, 1.0) for s in students}
base = {"Breakfast": .6, "Lunch": .9, "Dinner": .85}
comments = {5: ["Excellent", "Loved it"], 4: ["Good", "Tasty"], 3: ["Average", "Okay"], 2: ["Bland", "Too oily"], 1: ["Cold food", "Poor quality"]}

for n in range(DAYS):
    d = start + timedelta(days=n)
    wd = d.weekday()
    for mt in ["Breakfast", "Lunch", "Dinner"]:
        mid += 1
        meals.append((mid, d, mt, wd + 1))
        dishes = menu_dishes(wd, mt)
        mealdish += [(mid, x) for x in dishes]
        present = 0
        for s in students:
            aid += 1
            p = random.random() < base[mt] * shows[s[0]]
            present += p
            att.append((aid, s[0], mid, "Present" if p else "Absent"))
            if p and random.random() < .08:
                fid += 1
                r = random.choices([1, 2, 3, 4, 5], [5, 12, 25, 35, 23])[0]
                fb.append((fid, s[0], mid, r, random.choice(comments[r])))
        for x in dishes:
            pid += 1
            qty = round(present * DISHES[x][2] * random.uniform(1.0, 1.25), 2)
            eaten = round(qty * random.uniform(.78, .95), 2)
            prep.append((pid, mid, x, qty, d))
            cid += 1
            cons.append((cid, mid, x, eaten, d))
            wid += 1
            waste.append((wid, pid, round(qty - eaten, 2), random.choices(["Leftover", "Plate Waste", "Spoiled"], [60, 30, 10])[0]))

ins("Meal", meals)
ins("MealDish", mealdish)
ins("Attendance", att)
ins("Feedback", fb)
ins("FoodPreparation", prep)
ins("FoodConsumption", cons)
ins("FoodWaste", waste)
low = {3, 5}
ins("Inventory", [(i, i, round(random.uniform(4, 9) if i in low else random.uniform(30, 250), 2), END) for i in ING])

open("seed_data.sql", "w").write("\n".join(out) + "\n")
print(f"students={len(students)} meals={len(meals)} attendance={len(att)} feedback={len(fb)} prep={len(prep)}")
