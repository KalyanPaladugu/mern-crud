const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const UserModel = require('./models/Users')
const app = express();

app.use(cors());
app.use(express.json())
mongoose.connect('mongodb://localhost:27017/mern')
    .then(() => console.log("DB connected"))
    .catch(() => console.log("DB connection failed"));

app.listen(3000, () => console.log("server running at port 3000"))


app.post('/addUser', (req, res) => {
    console.log("req body", req.body)
    UserModel.create(req.body)
        .then((user) => res.json(user))
        .catch((err) => res.json(err))
})

app.get('/', (req, res) => {
    UserModel.find({}).then((user) => res.json(user))
        .catch((err) => res.json(err))
})

app.get('/getUser/:id', (req, res) => {
    const id = req.params.id;
    UserModel.findById({ _id: id })
        .then((user) => res.json(user))
        .catch((err) => res.json(err))
})

app.put('/updateUser/:id', (req, res) => {
    const id = req.params.id;
    UserModel.findByIdAndUpdate({ _id: id }, { name: req.body.name, email: req.body.email, age: req.body.age })
        .then((user) => res.json(user))
        .catch((err) => res.json(err))
})

app.delete('/deleteUser/:id', (req, res) => {
    const id = req.params.id;
    UserModel.findByIdAndDelete({ _id: id })
        .then((user) => res.json(user))
        .catch((err) => res.json(err))
})