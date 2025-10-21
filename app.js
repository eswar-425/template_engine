const express = require('express');
const app = express();
const port = 3000;

// Set EJS as templating engine
app.set('view engine', 'ejs');

// Serve static files (like CSS, images)
app.use(express.static('public'));

// Home route
app.get('/', (req, res) => {
    const data = {
        title: "Welcome to EJS with Express",
        message: "Hello from the server!",
        items: ["Node.js", "Express", "EJS", "JavaScript"]
    };
    res.render('index', data);
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
