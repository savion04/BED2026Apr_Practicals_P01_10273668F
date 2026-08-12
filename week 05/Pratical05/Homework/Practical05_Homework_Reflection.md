1. Separation of Concerns

In my final project structure, the Model is responsible for everything to do with data: it defines the shape of a record (e.g. a Book or a Student) and contains the SQL queries (SELECT, INSERT, UPDATE, DELETE) that talk directly to SQL Server. It has no idea that HTTP requests or a browser even exist — its only job is to get and manipulate data correctly.

The Controller sits between the Model and the outside world. It receives the incoming request, validates the request body using Joi, calls the appropriate Model function to actually touch the database, and then formats a JSON response to send back. It doesn't know or care how that JSON will eventually be displayed — it just needs to return correct, well-structured data.

The View (the external frontend I built in Practical 05) is only concerned with the user-facing side of things: rendering data as HTML, capturing form input, and calling the API with fetch(). It has zero knowledge of SQL, Joi, or how the server internally handles a request — all it knows is "send a request to this URL, get JSON back, and put it on the page."

Having a separate frontend View simplifies the backend's responsibilities a lot. The API no longer needs to think about how data will be presented — it just needs to return clean, consistent JSON. This means the same API could be reused by a completely different frontend (a mobile app, a different web page, another service) without changing a single line of backend code. The backend's job becomes purely about data integrity and business logic, not presentation.

2. Robustness and Security

Looking back across Practical 03, 04, and 05, I found it became noticeably easier to identify and fix bugs related to data handling and API responses at Practical 04, once I had refactored into the MVC structure with Joi validation and SQL Server integration.

In Practical 03, everything was fairly flat and mixed together, so when something broke, I had to scan through a lot of code to figure out where the actual problem was. By Practical 04, splitting the code into models, controllers, and routes meant that a bug was much more contained — if data wasn't being validated correctly, I knew to look at the Joi schema in the controller; if the wrong data was coming back from the database, I knew to look at the model's query. Joi validation also meant that a lot of bad input was caught and rejected before it ever reached the database, so I wasn't chasing bugs caused by malformed data slipping through.

3. Challenges and Problem Solving

The most challenging part for me across these three practicals was the MVC refactor — specifically, learning to correctly separate logic across models, controllers, and routes instead of writing everything in one file like in Practical 03.

The problem was that I initially wasn't sure where certain logic should live. For example, I'd sometimes put validation logic in the model when it should have been in the controller, or I'd have a route file doing work that should have been delegated to a controller function. This led to confusing bugs where a function seemed to "not exist" or behave unexpectedly, often traced back to a missing module.exports or a function being called from the wrong layer.

My approach was to slow down and trace each request through the layers step by step — starting from the route, into the controller, into the model, and back — using console.log statements at each stage to confirm what data was actually flowing where. This helped me build a clearer mental model of "who is responsible for what," which made later practicals (including the Students API and this View layer) much faster to build correctly the first time.

4. Thinking Critically: Adding a New Feature

If I had to add a new feature — for example, adding a "genre" field to Books, or implementing user authentication — the current MVC structure with a separate View layer would make this far more organized than the original Practical 03 structure.

In Practical 03's flat structure, adding a field like "genre" would mean hunting through one large file to find every place title and author are referenced, and manually duplicating changes everywhere they appear — which is error-prone and easy to miss a spot.

With the current structure, the change is isolated to each layer:

Model: add the genre column/field and include it in the relevant queries.
Controller: update the Joi validation schema to accept (and validate) genre.
View: add a genre input field to the relevant HTML forms and include it in the JS fetch request body, and display it in the list view.

Because each layer has a single, well-defined responsibility, I know exactly which file to touch for each part of the change, and I'm far less likely to forget a spot compared to searching through one big script.

5. Experiential Learning

Actually coding and refactoring through these practicals taught me these concepts in a way that just reading about them couldn't. Reading about MVC in theory made sense abstractly, but it wasn't until I actually restructured my own working code — and broke things in the process — that I understood why the separation matters. Similarly, reading about parameterized queries preventing SQL injection is one thing, but only after working directly with SQL Server queries did I really internalize how a query is built and why concatenating raw input into a query string is dangerous.

The same applies to validation and error handling — I understood the concept of "validate input before using it" in theory, but it was only after seeing what happens when bad data reaches the database unvalidated (and then fixing it with Joi) that the reasoning actually clicked. Hands-on practice turned these from abstract rules into lessons I actually experienced the consequences of, which made them stick far better than reading alone.