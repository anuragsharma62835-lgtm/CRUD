// imports
const express = require('express');
const User = require('../Models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer')

const Route = express.Router();

// middleware
const verify = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    res.status(400).json({ message: 'no token found' })

  } else {
    const token = authHeader.split(' ')[1];
    
    jwt.verify(token, 'Dog', (err, decoded) => {
      if (err) {
        res.status(404).json({ message: 'Token not valid' })
      } else {
        req.user = decoded.id;
        next();
      }
    })
  }
}

Route.get("/profile", verify, (req, res) => {
  res.json({ message: "Logged in user is:", user: req.user });
});

// display all users
Route.get('/home', verify, async (req, res) => {
  try {
    const Alluser = await User.find();
    res.status(200).json({ message: "All user data", Details: Alluser });

  } catch (error) {
    res.status(500).json({ message: "Server Error", Error: error.message })

  }
})

// create new user
Route.post('/create', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10)

    const find = await User.findOne({ email: email });

    if (find) {
      res.status(404).json({ message: 'User already exists' })
    } else {
      const loop = await User.create({
        name,
        email,
        password: hashedPassword
      })
      res.status(200).json({ message: "User Created", loop })
    }

  } catch (error) {
    res.status(500).json({ message: "Server Error", Error: error.message })
  }
})

Route.post('/login', async (req, res) => {

  try {
    const { email, password } = req.body;
    const find = await User.findOne({ "email": email })
    const compare = await bcrypt.compare(password, find.password);
    const token = await jwt.sign({ id: find._id }, 'Dog', { expiresIn: '1h' });
    const transporter = await nodemailer.createTransport({
      service: 'gmail', 
      auth: {
        user: "anuragsharma62835@gmail.com",
        pass: "swov ijqj pzul aeco",
      },
    });
    if (find) {
      if (compare) {
        res.status(200).json({ message: 'login successfull', details: find, AccessToken: token })

        const info = await transporter.sendMail({
          from: '"Anurag Sharma" <anuragsharma62835@gmail.com>',
          to: email,
          subject: "Hello ✔",
          text: "Welcome Back", 
          html: "<b>Welcome Back</b>",
        });

      } else {
        res.status(401).json({ message: 'invalid password' })
      }
    } else {
      res.status(400).json({ message: "user not found" })
    }

  } catch (error) {
    res.status(500).json({ message: 'error while login', Error: error.message })
  }
})

// edit user details on the basis of dynamic id
Route.put('/edit/:id', verify, async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const { id } = req.params;

    const editedUser = await User.findByIdAndUpdate(id, {
      name,
      email,
      password,
    }, { new: true })
    res.status(200).json({ message: "user updated successfully", Details: editedUser })

  } catch (error) {
    res.status(400).json({ Message: "error while updating the user", Details: error.message })

  }
})

// delete user on hte basis of dynamic id 
Route.delete('/user/:id', verify, async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id)

    res.status(200).json({ Message: "user deleted successfully", Details: deletedUser })

  } catch (error) {
    res.status(400).json({ Message: "error while updating the user", Details: error.message })

  }
})

module.exports = Route

