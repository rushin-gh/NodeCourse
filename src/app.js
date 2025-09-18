const express = require('express');
const { adminAuth } = require('./middleware/auth');


const app = express();

app.get('/admin/GetAllUsers', (req, res) => {
    console.log('Getting all users');
    res.send('List of users');
});

app.use('/admin', adminAuth);

app.post('/admin/DeleteUser', (req, res) => {
    console.log('Deleting user');
    res.send('Delete user');
});

app.post('/admin/CreateUser', (req, res) => {
    console.log('Creating user');
    res.send('Create user');
});


app.listen(3000, () => {
    console.log('Server is up!');
});