const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to handle JSON data and serve the frontend files
app.use(express.json());
app.use(express.static('public'));

// Mock Database (Reset every time server restarts)
let dogs = [
    { id: 1, name: "Buddy", breed: "Golden Retriever", age: 3 },
    { id: 2, name: "Bella", breed: "Beagle", age: 2 }
];

// 1. GET ALL DOGS
app.get('/api/dogs', (req, res) => {
    res.json(dogs);
});

// 2. ADD A NEW DOG (With Validation)
app.post('/api/dogs', (req, res) => {
    const { name, breed, age } = req.body;

    // Backend Validation - Security Step
    if (!name || !breed || !age || age <= 0) {
        return res.status(400).json({ error: "Invalid data submitted" });
    }

    const newDog = { 
        id: Date.now(), 
        name: name.charAt(0).toUpperCase() + name.slice(1).toLowerCase(), 
        breed: breed, 
        age: parseInt(age) 
    };
    
    dogs.push(newDog);
    res.status(201).json(newDog);
});

// Start the server
app.listen(PORT, () => {
    console.log(`✅ Success! Server running at http://localhost:${PORT}`);
});