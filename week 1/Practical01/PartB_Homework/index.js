const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Hello from Homework API!');
});

app.get('/intro', (req, res) => {
  res.send('I am a student from IT01 and I am learning back end development.');
});

app.get('/name', (req, res) => {
    res.send('Savion Lim')
});

app.get('/hobbies', (req, res) => {
    res.json(['Reading', 'Playing Games', 'Playing Sports'])
});

app.get('/food', (req, res) => {
    res.json(['Pizza', 'Sushi', 'Pasta', 'Ice Cream']); // Replace with your favorite foods
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});