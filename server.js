 const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Signup route
app.post("/signup", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).send("Name and Email required");
    }

    const entry = `Name: ${name}, Email: ${email}\n`;

    fs.appendFile("signups.txt", entry, () => {
        res.send("Signup successful");
    });
});

// Required for Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server running");
});
