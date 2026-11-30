// Lab Program 10: NoSQL Customer database
// Run with:  mongosh --file lab10_customers.js

const cdb = db.getSiblingDB("CustomerDB");
cdb.Customers.drop();

// ---- 1 & 2: Create collection "Customers" (Cust_id, Acc_Bal, Acc_Type) and insert values ----
cdb.Customers.insertMany([
  { Cust_id: "C1", Acc_Bal: 500,  Acc_Type: "Z" },
  { Cust_id: "C1", Acc_Bal: 800,  Acc_Type: "Z" },
  { Cust_id: "C1", Acc_Bal: 300,  Acc_Type: "S" },
  { Cust_id: "C2", Acc_Bal: 1500, Acc_Type: "Z" },
  { Cust_id: "C2", Acc_Bal: 200,  Acc_Type: "S" },
  { Cust_id: "C3", Acc_Bal: 400,  Acc_Type: "Z" },
  { Cust_id: "C3", Acc_Bal: 600,  Acc_Type: "S" }
]);

// ---- 3: Customers whose total balance is greater than 1200 for account type 'Z' (per Cust_id) ----
print("\n--- Q3: total Acc_Bal > 1200, Acc_Type 'Z' ---");
cdb.Customers.aggregate([
  { $match: { Acc_Type: "Z" } },
  { $group: { _id: "$Cust_id", total_balance: { $sum: "$Acc_Bal" } } },
  { $match: { total_balance: { $gt: 1200 } } }
]).forEach(printjson);

// ---- 4: Minimum and maximum account balance for each Cust_id ----
print("\n--- Q4: min and max Acc_Bal per Cust_id ---");
cdb.Customers.aggregate([
  { $group: { _id: "$Cust_id", min_balance: { $min: "$Acc_Bal" }, max_balance: { $max: "$Acc_Bal" } } }
]).forEach(printjson);

// ---- 5: Export the collection to the local file system ----
// Run in a normal terminal (not inside mongosh):
//   mongoexport --db=CustomerDB --collection=Customers --type=csv --fields=Cust_id,Acc_Bal,Acc_Type --out=customers.csv

// ---- 6: Drop the collection ----
cdb.Customers.drop();
print("\nCustomers collection dropped.");

// ---- 7: Import a CSV dataset from the local file system ----
// Run in a normal terminal:
//   mongoimport --db=CustomerDB --collection=Customers --type=csv --headerline --file=customers.csv
