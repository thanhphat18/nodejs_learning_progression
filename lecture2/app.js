const express = require('express');

const app = express();

//middleware to logging requests
app.use((req, res, next) => {
  console.log(`${req.method} request for ${req.url}`);
  next(); // Pass control to the next middleware or route handler
});

app.get('/', (req,res) => {
    res.send('Welcome to the Express.js server!');
}
);

app.get('/about', (req,res) => {
    res.send('This is the about page of the Express.js server.');
}
);

app.get('/greet/:name', (req,res) => {
    const name = req.params.name;
    res.send(`Hello, ${name}! Welcome to the Express.js server.`);
}
);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
}
);

