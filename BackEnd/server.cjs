
const express = require('express');
const app = express()
const port = 4000
const cors = require('cors');
const bodyParser = require('body-parser');

const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://admin:admin@phantor.c4auufx.mongodb.net/BountiesDB');


app.use(cors());


app.use(function(req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  next();
});


app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());


  const bountySchema = new mongoose.Schema({
    target: String,
    realm: String,
    reward: String,
    description: String,
    image: String
  });
 
  const Bounty = mongoose.model('Bounty', bountySchema);

 
 app.post('/api/bounties', async (req, res)=>{

 const { target, realm, reward, description, image } = req.body;
 const newBounty = new Bounty({ target, realm, reward, description, image });
 await newBounty.save();

 res.status(201).json({ message: 'Bounty created successfully', bounty: newBounty });
 })


app.get('/api/bounty/:id', async (req, res) => {
  const bounty = await Bounty.findById(req.params.id);
  res.send(bounty);
});

app.get('/api/bounties', async (req, res) => {
  const bounties = await Bounty.find({});
  res.json(bounties);
});


app.delete('/api/bounties/:id', async (req, res) => {
  console.log('Deleting bounty with ID:', req.params.id);
  const bounty = await Bounty.findByIdAndDelete(req.params.id);
  res.status(200).send({ message: "Bounty deleted successfully", bounty });
  console.log('Deleted bounty:', bounty);
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
