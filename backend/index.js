const express = require('express')
const app = express()
const port = 3000
var cors = require('cors');

app.use(cors());
app.use(express.json());


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

let transactions = [{
    id: 1,
    amount: 1,
    description: 100
}];

app.get('/', (req, res) => res.json(transactions));

app.get('/:id', (req, res) => {
    if (req.params.id !== '') {
        const transaction = transactions.find((t) => t.id.toFixed() === req.params.id);
        res.send(transaction);
    }
})

app.post('/', (req, res) => {
   transactions.push({
    id: transactions.length + 1,
    amount: req.body.amount,
    description: req.body.description
   });
   res.send({message: 'ok'});
})