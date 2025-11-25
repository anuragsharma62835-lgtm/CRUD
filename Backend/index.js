// import
const express = require('express');
const database = require('./Db');
const UserRoute = require('./Routes/User');
const cors = require('cors');

// middleware
const app = express();
app.use(express.json());
app.use(cors());
app.use('/', UserRoute);

// testing route
app.get('/', (req, res) => {
  res.send('hello')
})

// databse function
database();

// creation of server
app.listen(3000, () => {
  console.log('Server Connected');
})