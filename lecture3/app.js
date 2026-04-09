const express = require('express');
const app = express();
const port = 3000;
const mongoose = require('mongoose');

app.use(express.json()); //for parsing JSON bodies

//connect to MongoDB
mongoose.connect('mongodb://localhost:27017/myapp')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB', err));

//define a user schema
const userSchema = new mongoose.Schema({
    name: String,
    age: Number,
    email: String
});

const User = mongoose.model('User', userSchema);

app.use(express.json()); //for parsing JSON bodies

//create a user
app.post('/users', (req, res) => {
    const {name, age, email} = req.body;
    const newUser = new User({name, age, email});
    newUser.save()
        .then(doc=> res.status(201).json(doc))
        .catch(err => res.status(400).json(err));
});

//get all users
app.get('/users', (req, res) => {
    //find all users on user collection
    User.find()
        .then(
            users => {
                //send the users as JSON response
                res.status(200).json(users);
            }
        ).catch(
            err => {
                //send error response
                res.status(500).json({error: 'An error occurred while fetching users'});
            }
        )
}
);

//get a user by email
app.get('/users/:email', (req, res) =>{
    const {email} = req.params; //retrieve email from request parameters

    //find user by email in user collection
    User.findOne({email: email})
        .then(user => {
            if(!user){
                //if no user is found, return 404 error
                return res.status(404).json({message: "User not found"});
            }// if user is found, return user data as JSON response
            res.status(200).json(user);
        }).catch(err => {
            //if there is an error during database query, return 500 error
            res.status(500).json({error: 'An error occurred while fetching user'});
        });

});

//update user age by email
app.put('/users/:email', (req, res) =>{
    const {email} = req.params; //retrieve email from request parameters
    const {age} = req.body; //retrieve age from request body
    
    console.log(`Updating user with email: ${email} to age: ${age}`);
    //find user by email and update age in user collection
    User.findOneAndUpdate({email: email}, {age:age}, {new:true})
        .then(user => {
            if(!user){
                //if no user is found, return 404 error
                return res.status(404).json({message: "User not found"});
            }
            //if user is found and updated, return updated user data as JSON response
            res.status(200).json(user);
        })
        .catch(err => {
            //if there is an error during database query, return 500 error
            res.status(500).json({error: 'An error occurred while updating user'});
        });

});

//delete a user by email
app.delete('/users/:email', (req,res)=> {
    const {email} = req.params; //retrieve email from request parameters

    console.log(`Deleting user with email: ${email}`);
    //find user by email and delete from user collection
    User.findOneAndDelete({email: email})
        .then(user => {
            if(!user){
                //if no user is found, return 404 error
                return res.status(404).json({message: "User not found"});
            }
            //if user is found and deleted, return success message as JSON response
            res.status(200).json({message: "User deleted successfully"});
        })
        .catch(err => {
            //if there is an error during database query, return 500 error
            res.status(500).json({error: 'An error occurred while deleting user'});
        });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});