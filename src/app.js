const express = require('express');
const app = express();


app.use('/johny', (req, resp) => {
    resp.send('Hello from Johny sins')
});

app.use('/monty', (req, resp) => {
    resp.send('Hello from Monty bhai')
});

app.use('/sonty', (req, resp) => {
    resp.send('Hello from Sonty bhai')
});

app.use('/ronty', (req, resp) => {
    resp.send('Hello from Ronty bhai')
});


app.use('/zonty', (req, resp) => {
    resp.send('Hello from Zonty bhai')
});

app.use((req, resp) => {
    resp.send('Hello Node');
});

app.listen(1234, () => {
    console.log('ok');
});