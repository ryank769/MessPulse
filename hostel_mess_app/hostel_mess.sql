DROP DATABASE IF EXISTS hostel_mess;
CREATE DATABASE hostel_mess;
USE hostel_mess;

CREATE TABLE Hostel (
    HostelID INT PRIMARY KEY,
    HostelName VARCHAR(50) NOT NULL,
    Capacity INT CHECK (Capacity > 0),
    Warden VARCHAR(50)
);

CREATE TABLE Student (
    StudentID INT PRIMARY KEY,
    Name VARCHAR(50) NOT NULL,
    Year INT CHECK (Year BETWEEN 1 AND 5),
    Branch VARCHAR(30),
    RoomNumber VARCHAR(10),
    HostelID INT NOT NULL,
    FOREIGN KEY (HostelID) REFERENCES Hostel(HostelID)
);

CREATE TABLE Menu (
    MenuID INT PRIMARY KEY
);

CREATE TABLE Meal (
    MealID INT PRIMARY KEY,
    MealDate DATE NOT NULL,
    MealType ENUM('Breakfast','Lunch','Snacks','Dinner') NOT NULL,
    MenuID INT NOT NULL,
    UNIQUE (MealDate, MealType),
    FOREIGN KEY (MenuID) REFERENCES Menu(MenuID)
);

CREATE TABLE Dish (
    DishID INT PRIMARY KEY,
    DishName VARCHAR(50) NOT NULL,
    Category VARCHAR(30)
);

CREATE TABLE MealDish (
    MealID INT,
    DishID INT,
    PRIMARY KEY (MealID, DishID),
    FOREIGN KEY (MealID) REFERENCES Meal(MealID),
    FOREIGN KEY (DishID) REFERENCES Dish(DishID)
);

CREATE TABLE Attendance (
    AttendanceID INT PRIMARY KEY,
    StudentID INT NOT NULL,
    MealID INT NOT NULL,
    AttendanceStatus ENUM('Present','Absent') NOT NULL,
    UNIQUE (StudentID, MealID),
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID),
    FOREIGN KEY (MealID) REFERENCES Meal(MealID)
);

CREATE TABLE Feedback (
    FeedbackID INT PRIMARY KEY,
    StudentID INT NOT NULL,
    MealID INT NOT NULL,
    Rating INT CHECK (Rating BETWEEN 1 AND 5),
    Comments VARCHAR(200),
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID),
    FOREIGN KEY (MealID) REFERENCES Meal(MealID)
);

CREATE TABLE FoodPreparation (
    FoodPreparationID INT PRIMARY KEY,
    MealID INT NOT NULL,
    DishID INT NOT NULL,
    Quantity DECIMAL(8,2) NOT NULL,
    PrepDate DATE NOT NULL,
    UNIQUE (MealID, DishID),
    FOREIGN KEY (MealID, DishID) REFERENCES MealDish(MealID, DishID)
);

CREATE TABLE FoodConsumption (
    ConsumptionID INT PRIMARY KEY,
    MealID INT NOT NULL,
    DishID INT NOT NULL,
    Quantity DECIMAL(8,2) NOT NULL,
    ConsumptionDate DATE NOT NULL,
    FOREIGN KEY (MealID, DishID) REFERENCES MealDish(MealID, DishID)
);

CREATE TABLE FoodWaste (
    WasteID INT PRIMARY KEY,
    FoodPreparationID INT NOT NULL UNIQUE,
    QuantityWasted DECIMAL(8,2) NOT NULL,
    WasteType ENUM('Leftover','Plate Waste','Spoiled') NOT NULL,
    FOREIGN KEY (FoodPreparationID) REFERENCES FoodPreparation(FoodPreparationID)
);

CREATE TABLE Ingredient (
    IngredientID INT PRIMARY KEY,
    IngredientName VARCHAR(50) NOT NULL
);

CREATE TABLE DishIngredient (
    DishID INT,
    IngredientID INT,
    QtyPerKg DECIMAL(6,3) NOT NULL,
    PRIMARY KEY (DishID, IngredientID),
    FOREIGN KEY (DishID) REFERENCES Dish(DishID),
    FOREIGN KEY (IngredientID) REFERENCES Ingredient(IngredientID)
);

CREATE TABLE Inventory (
    InventoryID INT PRIMARY KEY,
    IngredientID INT NOT NULL UNIQUE,
    CurrentQuantity DECIMAL(8,2) NOT NULL,
    LastUpdated DATE NOT NULL,
    FOREIGN KEY (IngredientID) REFERENCES Ingredient(IngredientID)
);

INSERT INTO Hostel VALUES
(1,'Hostel A',200,'Mr. Sharma'),
(2,'Hostel B',150,'Mrs. Kaur');

INSERT INTO Student VALUES
(101,'Aman',2,'ECE','A-101',1),
(102,'Riya',3,'COE','A-204',1),
(103,'Karan',1,'ECE','B-110',2),
(104,'Simran',4,'ME','B-215',2);

INSERT INTO Menu VALUES (1),(2);

INSERT INTO Meal VALUES
(1,'2026-11-25','Breakfast',1),
(2,'2026-11-25','Lunch',1),
(3,'2026-11-25','Dinner',2),
(4,'2026-11-26','Lunch',2);

INSERT INTO Dish VALUES
(1,'Aloo Paratha','Breakfast'),
(2,'Dal Tadka','Main'),
(3,'Steamed Rice','Main'),
(4,'Paneer Masala','Main'),
(5,'Roti','Bread');

INSERT INTO MealDish VALUES
(1,1),(2,2),(2,3),(2,5),(3,4),(3,5),(3,3),(4,2),(4,3);

INSERT INTO Attendance VALUES
(1,101,1,'Present'),(2,102,1,'Absent'),(3,103,1,'Present'),(4,104,1,'Present'),
(5,101,2,'Present'),(6,102,2,'Present'),(7,103,2,'Absent'),(8,104,2,'Present'),
(9,101,3,'Present'),(10,102,3,'Present'),(11,103,3,'Present'),(12,104,3,'Absent');

INSERT INTO Feedback VALUES
(1,101,1,4,'Hot and tasty'),
(2,103,1,3,'Bit oily'),
(3,102,2,5,'Great dal'),
(4,104,2,4,'Good'),
(5,101,3,2,'Paneer was cold'),
(6,103,3,3,'Average');

INSERT INTO FoodPreparation VALUES
(1,1,1,20.00,'2026-11-25'),
(2,2,2,25.00,'2026-11-25'),
(3,2,3,30.00,'2026-11-25'),
(4,2,5,15.00,'2026-11-25'),
(5,3,4,22.00,'2026-11-25'),
(6,3,5,15.00,'2026-11-25'),
(7,3,3,28.00,'2026-11-25');

INSERT INTO FoodConsumption VALUES
(1,1,1,17.50,'2026-11-25'),
(2,2,2,21.00,'2026-11-25'),
(3,2,3,26.00,'2026-11-25'),
(4,2,5,13.50,'2026-11-25'),
(5,3,4,16.00,'2026-11-25'),
(6,3,5,13.00,'2026-11-25'),
(7,3,3,22.00,'2026-11-25');

INSERT INTO FoodWaste VALUES
(1,1,2.50,'Leftover'),
(2,2,4.00,'Leftover'),
(3,3,4.00,'Plate Waste'),
(4,4,1.50,'Leftover'),
(5,5,6.00,'Leftover'),
(6,6,2.00,'Leftover'),
(7,7,6.00,'Spoiled');

INSERT INTO Ingredient VALUES
(1,'Rice'),(2,'Lentils'),(3,'Paneer'),(4,'Wheat Flour'),(5,'Potato'),(6,'Oil');

INSERT INTO DishIngredient VALUES
(1,4,0.400),(1,5,0.350),(1,6,0.050),
(2,2,0.250),(2,6,0.030),
(3,1,0.350),
(4,3,0.300),(4,6,0.040),
(5,4,0.450);

INSERT INTO Inventory VALUES
(1,1,120.00,'2026-11-25'),
(2,2,35.00,'2026-11-25'),
(3,3,8.50,'2026-11-25'),
(4,4,90.00,'2026-11-25'),
(5,5,6.00,'2026-11-25'),
(6,6,40.00,'2026-11-25');

CREATE VIEW WasteReport AS
SELECT d.DishName, m.MealDate, m.MealType, fp.Quantity AS Prepared,
       fw.QuantityWasted, fw.WasteType,
       ROUND(fw.QuantityWasted / fp.Quantity * 100, 2) AS WastePct
FROM FoodWaste fw
JOIN FoodPreparation fp ON fp.FoodPreparationID = fw.FoodPreparationID
JOIN Dish d ON d.DishID = fp.DishID
JOIN Meal m ON m.MealID = fp.MealID;

-- 1. Attendance per meal
SELECT m.MealDate, m.MealType,
       SUM(a.AttendanceStatus = 'Present') AS Present,
       SUM(a.AttendanceStatus = 'Absent') AS Absent
FROM Meal m JOIN Attendance a ON a.MealID = m.MealID
GROUP BY m.MealID, m.MealDate, m.MealType;

-- 2. Hostel-wise attendance percentage
SELECT h.HostelName,
       ROUND(100 * SUM(a.AttendanceStatus = 'Present') / COUNT(*), 2) AS AttendancePct
FROM Hostel h
JOIN Student s ON s.HostelID = h.HostelID
JOIN Attendance a ON a.StudentID = s.StudentID
GROUP BY h.HostelID, h.HostelName;

-- 3. Average rating per meal
SELECT m.MealDate, m.MealType, ROUND(AVG(f.Rating), 2) AS AvgRating
FROM Meal m JOIN Feedback f ON f.MealID = m.MealID
GROUP BY m.MealID, m.MealDate, m.MealType
ORDER BY AvgRating DESC;

-- 4. Total waste per dish
SELECT d.DishName, SUM(fw.QuantityWasted) AS TotalWaste
FROM FoodWaste fw
JOIN FoodPreparation fp ON fp.FoodPreparationID = fw.FoodPreparationID
JOIN Dish d ON d.DishID = fp.DishID
GROUP BY d.DishID, d.DishName
ORDER BY TotalWaste DESC;

-- 5. Dishes with waste above 15%
SELECT * FROM WasteReport WHERE WastePct > 15;

-- 6. Prepared vs consumed per dish
SELECT d.DishName, SUM(fp.Quantity) AS Prepared, SUM(fc.Quantity) AS Consumed
FROM FoodPreparation fp
JOIN FoodConsumption fc ON fc.MealID = fp.MealID AND fc.DishID = fp.DishID
JOIN Dish d ON d.DishID = fp.DishID
GROUP BY d.DishID, d.DishName;

-- 7. Low stock ingredients
SELECT i.IngredientName, inv.CurrentQuantity
FROM Inventory inv JOIN Ingredient i ON i.IngredientID = inv.IngredientID
WHERE inv.CurrentQuantity < 10;

-- 8. Ingredient requirement for a meal's preparation
SELECT i.IngredientName, ROUND(SUM(fp.Quantity * di.QtyPerKg), 2) AS Required
FROM FoodPreparation fp
JOIN DishIngredient di ON di.DishID = fp.DishID
JOIN Ingredient i ON i.IngredientID = di.IngredientID
WHERE fp.MealID = 2
GROUP BY i.IngredientID, i.IngredientName;

-- 9. Students who skipped the most meals
SELECT s.Name, COUNT(*) AS Absences
FROM Student s JOIN Attendance a ON a.StudentID = s.StudentID
WHERE a.AttendanceStatus = 'Absent'
GROUP BY s.StudentID, s.Name
ORDER BY Absences DESC;

-- 10. Dishes in low-rated meals (avg rating below 3)
SELECT DISTINCT d.DishName
FROM Dish d
JOIN MealDish md ON md.DishID = d.DishID
WHERE md.MealID IN (SELECT MealID FROM Feedback GROUP BY MealID HAVING AVG(Rating) < 3);

-- 11. Update inventory after cooking meal 2
UPDATE Inventory inv
JOIN (
    SELECT di.IngredientID, SUM(fp.Quantity * di.QtyPerKg) AS Used
    FROM FoodPreparation fp
    JOIN DishIngredient di ON di.DishID = fp.DishID
    WHERE fp.MealID = 2
    GROUP BY di.IngredientID
) u ON u.IngredientID = inv.IngredientID
SET inv.CurrentQuantity = inv.CurrentQuantity - u.Used,
    inv.LastUpdated = '2026-11-26';
