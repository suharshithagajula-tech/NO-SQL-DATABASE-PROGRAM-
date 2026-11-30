# NoSQL Lab Programs (Lab 9 – 12)

MongoDB lab questions covering Restaurant, Customer, Student and Employee databases.

## Contents

- [Lab 9: Restaurant Database](#lab-program-9-nosql-restaurant-database)
- [Lab 10: Customer Database](#lab-program-10-nosql-customer-database)
- [Lab 11: Student Database](#lab-program-11-nosql-student-database)
- [Lab 12: Employee Database](#lab-program-12-nosql-employee-database)

---

## Lab Program 9: NoSQL Restaurant database

In MongoDB create a collection for `Restaurant` and insert at least 10 records.

![Restaurant sample document](images/lab9_restaurant_sample.png)

Write the following queries in MongoDB:

1. Write a MongoDB query to display all the documents in the collection `restaurants`.
2. Write a MongoDB query to arrange the name of the restaurants in descending order along with all the columns.
3. Write a MongoDB query to find the restaurant Id, name, town and cuisine for those restaurants which achieved a score which is not more than 10.
4. Write a MongoDB query to find the average score for each restaurant.
5. Write a MongoDB query to find the name and address of the restaurants that have a zipcode that starts with `'10'`.

---

## Lab Program 10: NoSQL Customer database

Perform the following DB operations using MongoDB.

1. Create a collection by name `Customers` with the following attributes: `Cust_id`, `Acc_Bal`, `Acc_Type`.
2. Insert at least 5 values into the collection.
3. Write a query to display those records whose total account balance is greater than 1200 of account type `'Z'` for each `Cust_id`.
4. Determine minimum and maximum account balance for each `Cust_id`.
5. Export the created collection into the local file system.
6. Drop the collection.
7. Import a given CSV dataset from the local file system into a MongoDB collection.

---

## Lab Program 11: NoSQL Student database

Perform the following DB operations using MongoDB.

1. Create a database `Student` with the following attributes: `Rollno`, `Age`, `ContactNo`, `Email-Id`.
2. Insert appropriate values.
3. Write a query to update `Email-Id` of a student with `Rollno` 10.
4. Replace the student name from `"ABC"` to `"FEM"` of `Rollno` 11.
5. Export the created collection into the local file system.
6. Drop the collection.
7. Import a given CSV dataset from the local file system into a MongoDB collection.

---

## Lab Program 12: NoSQL Employee database

Perform the following DB operations using MongoDB.

1. Create the database `Employee` and the collection `employees`, then insert at least 6 appropriate employee documents.
2. Display all the documents, then display only the `Name` and `Dept` of all employees, hiding the `_id` field.
3. Display the employees who work in the `"IT"` department and have a salary greater than 50000.
4. Display the employees aged between 25 and 35 who work in either `"IT"` or `"HR"` (use `$in`), sorted by `Salary` in descending order.
5. Display the top 3 highest paid employees using `sort()` and `limit()`.
6. Update the `Email-Id` of the employee with `EmpId` 10, and increase the salary of all employees in the `"IT"` department by 5000.
7. Replace the employee name from `"ABC"` to `"FEM"` for `EmpId` 11, and delete all employees whose salary is below 30000.
8. Write an aggregation query to find the number of employees, the average salary and the maximum salary in each department, displaying only the departments whose average salary is greater than 50000.
9. Export the collection to a CSV file in the local file system, drop the collection, and import the CSV file back into a MongoDB collection.
