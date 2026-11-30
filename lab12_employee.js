// Lab Program 12: NoSQL Employee database
// Run with:  mongosh --file lab12_employee.js

const edb = db.getSiblingDB("Employee");
edb.employees.drop();

// ---- 1: Create database "Employee", collection "employees", insert at least 6 documents ----
edb.employees.insertMany([
  { EmpId: 10, Name: "Arun",   Age: 28, Dept: "IT",      Salary: 60000, "Email-Id": "arun@old.com" },
  { EmpId: 11, Name: "ABC",    Age: 32, Dept: "HR",      Salary: 45000, "Email-Id": "abc@corp.com" },
  { EmpId: 12, Name: "Meena",  Age: 26, Dept: "IT",      Salary: 55000, "Email-Id": "meena@corp.com" },
  { EmpId: 13, Name: "Kiran",  Age: 41, Dept: "Finance", Salary: 70000, "Email-Id": "kiran@corp.com" },
  { EmpId: 14, Name: "Divya",  Age: 30, Dept: "HR",      Salary: 52000, "Email-Id": "divya@corp.com" },
  { EmpId: 15, Name: "Rahul",  Age: 24, Dept: "IT",      Salary: 28000, "Email-Id": "rahul@corp.com" },
  { EmpId: 16, Name: "Sneha",  Age: 35, Dept: "Finance", Salary: 48000, "Email-Id": "sneha@corp.com" }
]);

// ---- 2: Display all documents, then only Name and Dept (hide _id) ----
print("\n--- Q2a: all documents ---");
edb.employees.find().forEach(printjson);
print("\n--- Q2b: Name and Dept only ---");
edb.employees.find({}, { Name: 1, Dept: 1, _id: 0 }).forEach(printjson);

// ---- 3: IT department with salary > 50000 ----
print("\n--- Q3: IT and Salary > 50000 ---");
edb.employees.find({ Dept: "IT", Salary: { $gt: 50000 } }).forEach(printjson);

// ---- 4: Age between 25 and 35, Dept in IT or HR, sorted by Salary descending ----
print("\n--- Q4: age 25-35, IT/HR, Salary desc ---");
edb.employees.find({
  Age: { $gte: 25, $lte: 35 },
  Dept: { $in: ["IT", "HR"] }
}).sort({ Salary: -1 }).forEach(printjson);

// ---- 5: Top 3 highest paid employees ----
print("\n--- Q5: top 3 highest paid ---");
edb.employees.find().sort({ Salary: -1 }).limit(3).forEach(printjson);

// ---- 6: Update Email-Id of EmpId 10; raise IT salaries by 5000 ----
edb.employees.updateOne({ EmpId: 10 }, { $set: { "Email-Id": "arun@new.com" } });
edb.employees.updateMany({ Dept: "IT" }, { $inc: { Salary: 5000 } });
print("\n--- After Q6 ---");
edb.employees.find().forEach(printjson);

// ---- 7: Replace name "ABC" with "FEM" for EmpId 11; delete employees with salary below 30000 ----
edb.employees.updateOne({ EmpId: 11, Name: "ABC" }, { $set: { Name: "FEM" } });
edb.employees.deleteMany({ Salary: { $lt: 30000 } });
print("\n--- After Q7 ---");
edb.employees.find().forEach(printjson);

// ---- 8: Per department: count, average salary, max salary; only avg salary > 50000 ----
print("\n--- Q8: department statistics (avg salary > 50000) ---");
edb.employees.aggregate([
  { $group: {
      _id: "$Dept",
      total_employees: { $sum: 1 },
      avg_salary: { $avg: "$Salary" },
      max_salary: { $max: "$Salary" }
  } },
  { $match: { avg_salary: { $gt: 50000 } } }
]).forEach(printjson);

// ---- 9: Export to CSV, drop the collection, import the CSV back ----
// Run in a normal terminal (not inside mongosh):
//   mongoexport --db=Employee --collection=employees --type=csv --fields=EmpId,Name,Age,Dept,Salary,Email-Id --out=employees.csv
// Then drop the collection:
//   edb.employees.drop();   (or db.employees.drop() inside mongosh)
// Then import it back:
//   mongoimport --db=Employee --collection=employees --type=csv --headerline --file=employees.csv
