const express = require('express');
// const { use } = require('react');
const app = express();

app.use('/3',
    [(req, resp, next) => {
        console.log('First request');
        // next();
        resp.send('Sending response from first');
    },
    (req, resp,next) => {
        console.log('Second request');
        // resp.send('Sending response from Second');
        next();
    }],
    (req, resp, next) => {
        console.log('Third request');
        // resp.send('Sending response from Third');
        next();
    },
    (req, resp, next) => {
        console.log('Fourth request');
        // resp.send('Sending response from Fourth');
        // next();
    }
)


app.listen(1234, () => {
    console.log('ok');
});