const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Hello Hannie');
});

const port = 3000;

app.listen(process.env.PORT || port);
console.log('Server is running on port ' + (process.env.PORT || port));