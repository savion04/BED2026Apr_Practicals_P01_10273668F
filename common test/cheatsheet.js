// First step is to establish a connection to the database using the "mssql" library and the provided database configuration.
//Eg:
const sql = require("mssql");
const dbConfig = require("../dbConfig");

// when function has "async" keyword, it means that it returns a Promise 
// and can be used with "await" to wait for the resolution of the Promise.
//Eg: 
async function getAllFoods() {
    // Establish a connection to the database
    const connction = await sql.connect(dbConfig);
    // Execute a SQL query to retrieve all records from the "Foods" table
    const result = await connction.request().query("SELECT * FROM Foods");
}

// Display the results of the query in a more usable format, such as an array of food objects.
// Eg:
    return result.recordset.map(
        row => new Food(row.id, row.name, row.cetegory, row.available)
    );

// Implement error handling to catch any issues that may arise during the database connection or query execution process.
// Eg:
async function getAllFoods() {
    try { 
        const connction = await sql.connect(dbConfig);
        const food = await Food.getAllFoods(); // call the model function to get all foods
        res.status(200).json(food); // send the food data as a JSON response
    } catch (error) {
        console.error("Error fetching foods:", error);
        res.status(500).json({ error: "Internal Server Error" }); // Send an error response
    }
}

// Week 2 Practical 02 - foods-api/app.js
const express = require("express");
const app = express();
const PORT = 3000;

let foods = []; // In-memory array to store food objects

// Post - create a new food record
app.post("/foods", async (req, res) => {
    const { name, category, available } = req.body; //extracts name, category, and available from the request body
    if (!name || !category || available == null) {
        return res.status(400).json({ message: "Name, category, and availability are required." }); // checks if any of the required fields are missing and returns a 400 Bad Request response if so
    }
    const newFood = new Food(null, name, category, available); // creates a new food object using the provided data
    foods.push(newFood); // adds the new food object to the in-memory array of foods
    res.status(201).json({ message: "Food created successfully.", food: newFood }); // sends a 201 Created response with the newly created food object

});

// Get - Retrieve food records
app.get("/foods", async (req, res) => {
    const { name } = req.query; // extracts the name query parameter from the request
    let results = foods; // retrieves all food records from the in-memory array
    if (name) {
        results = foods.filter(f => f.name.includes(name)); // filters the food records based on the name query parameter
        return res.json({ 
            message: `Found ${results.length} food(s) matching name filter.`,
            foods: results 
        }); // sends a JSON response with the filtered food records and a message indicating how many were found
    }
    res.json({ 
        message: `Retrieved all foods (${results.length}).`,
        foods: results 
    }); // sends a JSON response with all food records and a message indicating how many were retrieved
});

// Put - Update an existing food record
app.put("/foods/:id", async (req, res) => {
    const foodId = Number(req.params.id); // extracts the food ID from the URL parameters and converts it to a number
    const {name, calories} = req.body; // extracts the name and calories from the request body
    if (!name || calories == null) {
        return res
        .status(400)
        .json({ message: "Name and calories are required." }); // checks if the name and calories are missing and returns a 400 Bad Request response
    }
    const idx = foods.findIndex(f => f.id === foodId); // finds the index of the food record in the in-memory array based on the provided ID
    if (idx === -1) {
        return res.status(404).json({ message: `No food found with id ${foodId}.` }); // checks if the food record was not found and returns a 404 Not Found response
    }
    foods[idx] = { id: foodId, name, calories }; // updates the food record in the in-memory array with the new name and calories
    res.json({ message: "Food updated successfully.", food: foods[idx] }); // sends a JSON response with a success message and the updated food record
});

// Delete - Remove a food record
app.delete("/foods/:id", async (req, res) => {
    const foodId = Number(req.params.id); // extracts the food ID from the URL parameters and converts it to a number
    const exists = foods.some(f => f.id === foodId); // checks if a food record with the provided ID exists in the in-memory array
    if (!exists) {
        return res.status(404).json({ message: `No food found with id ${foodId}.` }); // checks if the food record was not found and returns a 404 Not Found response
    }
    foods = foods.filter(f => f.id !== foodId); // removes the food record from the in-memory array based on the provided ID
    res.json({ message: `Food with id ${foodId} deleted successfully.` }); // sends a JSON response with a success message indicating that the food record was deleted
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

// Week 3
// Executes a SQL query to retrieve all records from the "Foods" table and maps the results to an array of Food objects.
// basically using SQL querys to perform CRUD operations on the database instead of using an in-memory array.

