const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const path = require('path');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'view'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
const methodOverride = require('method-override');
app.use(methodOverride('_method'));


const PORT = process.env.PORT || 3000;

app.use('/task', require('./routes/routes'));

app.use((req, res) => {
    res.status(404).send('404 Not Found — The page you are looking for does not exist!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
