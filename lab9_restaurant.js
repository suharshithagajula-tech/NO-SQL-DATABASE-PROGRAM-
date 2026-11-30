// Lab Program 9: NoSQL Restaurant database
// Run with:  mongosh --file lab9_restaurant.js

const rdb = db.getSiblingDB("Restaurant");
rdb.restaurants.drop();

// ---- Create collection "restaurants" and insert 10 records ----
rdb.restaurants.insertMany([
  { restaurant_id: "R001", name: "Green Leaf",    borough: "Manhattan", cuisine: "Indian",   address: { building: "101", street: "5th Ave",    zipcode: "10001" }, grades: [{ date: new Date("2024-01-10"), grade: "A", score: 8  }, { date: new Date("2024-06-12"), grade: "A", score: 9  }] },
  { restaurant_id: "R002", name: "Spice Route",   borough: "Brooklyn",  cuisine: "Indian",   address: { building: "22",  street: "Atlantic",   zipcode: "11201" }, grades: [{ date: new Date("2024-02-11"), grade: "B", score: 18 }, { date: new Date("2024-07-01"), grade: "A", score: 10 }] },
  { restaurant_id: "R003", name: "Pasta Palace",  borough: "Manhattan", cuisine: "Italian",  address: { building: "310", street: "Broadway",   zipcode: "10012" }, grades: [{ date: new Date("2024-03-05"), grade: "A", score: 5  }, { date: new Date("2024-09-15"), grade: "A", score: 7  }] },
  { restaurant_id: "R004", name: "Sushi Zen",     borough: "Queens",    cuisine: "Japanese", address: { building: "78",  street: "Main St",    zipcode: "11354" }, grades: [{ date: new Date("2024-01-20"), grade: "A", score: 12 }, { date: new Date("2024-08-02"), grade: "B", score: 20 }] },
  { restaurant_id: "R005", name: "Taco Town",     borough: "Bronx",     cuisine: "Mexican",  address: { building: "45",  street: "Grand Conc", zipcode: "10451" }, grades: [{ date: new Date("2024-04-14"), grade: "A", score: 6  }, { date: new Date("2024-10-09"), grade: "A", score: 10 }] },
  { restaurant_id: "R006", name: "Burger Barn",   borough: "Brooklyn",  cuisine: "American", address: { building: "9",   street: "Flatbush",   zipcode: "11217" }, grades: [{ date: new Date("2024-05-18"), grade: "C", score: 30 }, { date: new Date("2024-11-02"), grade: "B", score: 16 }] },
  { restaurant_id: "R007", name: "Dragon Wok",    borough: "Manhattan", cuisine: "Chinese",  address: { building: "66",  street: "Canal St",   zipcode: "10013" }, grades: [{ date: new Date("2024-02-25"), grade: "A", score: 4  }, { date: new Date("2024-07-30"), grade: "A", score: 3  }] },
  { restaurant_id: "R008", name: "Cafe Aroma",    borough: "Staten Island", cuisine: "Cafe", address: { building: "12",  street: "Bay St",     zipcode: "10301" }, grades: [{ date: new Date("2024-03-30"), grade: "A", score: 9  }, { date: new Date("2024-09-21"), grade: "A", score: 8  }] },
  { restaurant_id: "R009", name: "Kebab Corner",  borough: "Queens",    cuisine: "Turkish",  address: { building: "205", street: "Steinway",   zipcode: "11103" }, grades: [{ date: new Date("2024-06-06"), grade: "B", score: 14 }, { date: new Date("2024-12-01"), grade: "A", score: 11 }] },
  { restaurant_id: "R010", name: "Bakers Delight",borough: "Manhattan", cuisine: "Bakery",   address: { building: "150", street: "Park Ave",   zipcode: "10022" }, grades: [{ date: new Date("2024-04-02"), grade: "A", score: 2  }, { date: new Date("2024-10-18"), grade: "A", score: 5  }] }
]);

// ---- Query 1: display all documents ----
print("\n--- Q1: all documents ---");
rdb.restaurants.find().forEach(printjson);

// ---- Query 2: restaurant names in descending order, with all columns ----
print("\n--- Q2: sorted by name (descending) ---");
rdb.restaurants.find().sort({ name: -1 }).forEach(printjson);

// ---- Query 3: restaurant_id, name, town (borough), cuisine for restaurants with score not more than 10 ----
print("\n--- Q3: score not more than 10 ---");
rdb.restaurants.find(
  { grades: { $not: { $elemMatch: { score: { $gt: 10 } } } } },
  { restaurant_id: 1, name: 1, borough: 1, cuisine: 1, _id: 0 }
).forEach(printjson);

// ---- Query 4: average score for each restaurant ----
print("\n--- Q4: average score per restaurant ---");
rdb.restaurants.aggregate([
  { $project: { _id: 0, restaurant_id: 1, name: 1, avg_score: { $avg: "$grades.score" } } }
]).forEach(printjson);

// ---- Query 5: name and address of restaurants whose zipcode starts with '10' ----
print("\n--- Q5: zipcode starts with '10' ---");
rdb.restaurants.find(
  { "address.zipcode": /^10/ },
  { name: 1, address: 1, _id: 0 }
).forEach(printjson);
