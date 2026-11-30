// Lab Program 11: NoSQL Student database
// Run with:  mongosh --file lab11_student.js

const sdb = db.getSiblingDB("Student");
sdb.students.drop();

// ---- 1 & 2: Create database "Student" (Rollno, Age, ContactNo, Email-Id) and insert values ----
sdb.students.insertMany([
  { Rollno: 10, Name: "John",  Age: 20, ContactNo: "9876543210", "Email-Id": "john@old.com" },
  { Rollno: 11, Name: "ABC",   Age: 21, ContactNo: "9876501234", "Email-Id": "abc@mail.com" },
  { Rollno: 12, Name: "Priya", Age: 19, ContactNo: "9123456780", "Email-Id": "priya@mail.com" },
  { Rollno: 13, Name: "Ravi",  Age: 22, ContactNo: "9988776655", "Email-Id": "ravi@mail.com" },
  { Rollno: 14, Name: "Sara",  Age: 20, ContactNo: "9012345678", "Email-Id": "sara@mail.com" }
]);

// ---- 3: Update Email-Id of student with Rollno 10 ----
sdb.students.updateOne({ Rollno: 10 }, { $set: { "Email-Id": "john@new.com" } });
print("\n--- After Q3 (Rollno 10) ---");
printjson(sdb.students.findOne({ Rollno: 10 }));

// ---- 4: Replace student name "ABC" with "FEM" for Rollno 11 ----
sdb.students.updateOne({ Rollno: 11, Name: "ABC" }, { $set: { Name: "FEM" } });
print("\n--- After Q4 (Rollno 11) ---");
printjson(sdb.students.findOne({ Rollno: 11 }));

// ---- 5: Export the collection to the local file system ----
// Run in a normal terminal (not inside mongosh):
//   mongoexport --db=Student --collection=students --type=csv --fields=Rollno,Name,Age,ContactNo,Email-Id --out=students.csv

// ---- 6: Drop the collection ----
sdb.students.drop();
print("\nstudents collection dropped.");

// ---- 7: Import a CSV dataset from the local file system ----
// Run in a normal terminal:
//   mongoimport --db=Student --collection=students --type=csv --headerline --file=students.csv
