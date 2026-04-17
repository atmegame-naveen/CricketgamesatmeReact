const express= require('express');
const app = express();
const PORT = 5000;

app.get('/', (req, res) => {
    res.send('Nodejs Response from Cricketgamesatme.com');
});

app.listen(PORT, () => {
    console.log(`Listen on ${PORT}`);
})


// const express = require('express');

// const app = express();

// app.get('/', (req, res) => {
//     res.send('Bye there yes');
// });

// app.listen('8080', () => {
//     console.log(`Listen on 8080`);
// });