const express = require('express');
// const { use } = require('react');
const app = express();


app.get('/user/:id', (req, resp) => {
    
    let user = 'User doesnt exist';

    // const queryParams = req.query;
    const urlParams = req.params;

    if (urlParams.id == 1) {
        user = {
            'name': 'Rushi'
        }
    } else if (urlParams.id == 2) {
        user = {
            'name': 'Sushi'
        }
    } else if (urlParams.id == 3) {
        user = {
            'name': 'Mushi'
        }
    } else if (urlParams.id == 4) {
        user = {
            'name': 'Kushi'
        }
    }

    if (user === 'User doesnt exist') {
        resp.status(400).send(user);
    }
    resp.status(200).send(user);
})

app.post('/user', (req, resp) => {
    resp.send('User saved to the database');
});

app.put('/user', (req, resp) => {
    resp.send('User put in the database');
});

app.patch('/user', (req, resp) => {
    resp.send('User patched in the database');
});

app.delete('/user', (req, resp) => {
    resp.send('User deleted from database');
});


app.use('/api', (req, resp) => {
    resp.send('Request successful!');
});

app.use('/api/2', (req, resp) => {
    resp.send('Suchins Data retrieved!');
});



app.use('/', (req, resp) => {
    resp.send('Something went wrong!');
})


app.listen(1234, () => {
    console.log('ok');
});