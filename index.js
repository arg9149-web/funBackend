require('dotenv').config();

const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/twitter', (req, res) => {
  res.send('ankit5179');
})

app.get('/login', (req, res) => {
  res.send('<h2>Hiii there!!!!</h2>')
})

app.get('/chaiaurcode', (req, res) => {
  res.send(
    '<ul><li>Siera</li><li>Sedan</li></ul>')
})  

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`);
});