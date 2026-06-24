const express = require('express');
const app = express(); // express is a function that returns a new express application
const path = require('path');
app.set('view engine', 'ejs'); // used to render ejs files
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public'))); //
app.get('/', (req, res) => {
    res.render('index');
})
app.listen(3000);