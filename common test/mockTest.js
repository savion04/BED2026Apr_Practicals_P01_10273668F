// Question 1ai
// Explain why there is a need of “require” the “dbConfig” module in the
// second line of code?
// The "require" function is used to import the "dbConfig" module, 
// which contains the configuration settings for connecting to the database. 
// This allows the application to access the necessary information such as database host, username, password, and database name
//  required to establish a connection to the database and perform operations on it.

// Question 1aii
// Explain what are the purpose of the keywords “async” and “await” (Line 4 and 5)

// The "async" keyword is used to define an asynchronous function, which returns a Promise.
// The "await" keyword is used to wait for the resolution of a Promise, allowing the code to execute synchronously.
// Explain the advantage of having a back-end operation (e.g. database
// connection) handled asynchronously

// Explain the advantages of having a back-end operation (e.g. database connection) handled asynchronously
// Connecting to a database can be a time-consuming operation, 
// and if it were handled synchronously, it would block the execution of other code until the connection is established.
// By handling it asynchronously, the application can continue to execute other tasks while waiting for the database connection to be established,
// improving the overall responsiveness and performance of the application. 
// It allows for better resource utilization and can handle multiple requests concurrently without blocking the main thread.

// Question 2a
// Explain what is a middleware in the context of Node.js and Express?
// In the context of Node.js and Express, a middleware is a function that has access to the request object (req), 
// the response object (res), and the next middleware function in the application's request-response cycle.

// Question 2b
//Line 8 indicates an option “abortEarly”. Explain what is this option and why is it set to “false”?
// The "abortEarly" option is a configuration setting used in validation libraries like Joi.
// When set to "false", it allows the validation process to continue even after encountering the first validation error, 
// collecting all validation errors instead of stopping at the first one. 

// Question 3

const sql = require("mssql");
const dbConfig = require("../dbConfig");
async function getAllFoods() {
    const connction = await sql.connect(dbConfig);
    const result = await connction.request().query("SELECT * FROM Foods");

    return result.recordset.map(
        row => new Food(row.id, row.name, row.cetegory, row.available)
    );

}
module.exports = {
 //. . . . . .
};

// Question 4

const Food = require("../models/food");
async function getAllFoods(req, res) {
    try {
        const foods = await Food.getAllFoods();
        res.status(200).json(foods);
    } catch (error) {
        console.error("Error fetching foods:", error);
        res.status(500).json({ error: "Error fetching foods" });
    }
}
module.exports = {
 //. . . . . .
};