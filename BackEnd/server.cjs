// This is a simple Express server that will serve bounty data to the client
const express = require('express');
const app = express()
const port = 4000
const cors = require('cors');
const bodyParser = require('body-parser');
// This is the connection to the MongoDB database
const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://admin:admin@phantor.c4auufx.mongodb.net/BountiesDB');

// This will allow the server to accept requests from any origin
app.use(cors());

// This will allow the server to accept requests from any origin
app.use(function(req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  next();
});

// This will allow the server to parse the body of the request
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// This is the schema for bounty data stored in the MongoDB database
  const bountySchema = new mongoose.Schema({
    target: String,
    realm: String,
    reward: String,
    description: String,
    image: String
  });
 
  const Bounty = mongoose.model('Bounty', bountySchema);

  // This is the endpoint that will be used to create a new bounty
 app.post('/api/bounties', async (req, res)=>{

 const { target, realm, reward, description, image } = req.body;
 const newBounty = new Bounty({ target, realm, reward, description, image });
 await newBounty.save();

 res.status(201).json({ message: 'Bounty created successfully', bounty: newBounty });
 })

// This is the endpoint that will be used to fetch a bounty
app.get('/api/bounty/:id', async (req, res) => {
  const bounty = await Bounty.findById(req.params.id);
  res.send(bounty);
});

app.get('/api/bounties', async (req, res) => {
  const bounties = await Bounty.find({});
  res.json(bounties);
});

 // This will delete the bounty with the given ID from the database
app.delete('/api/bounties/:id', async (req, res) => {
  console.log('Deleting bounty with ID:', req.params.id);
  const bounty = await Bounty.findByIdAndDelete(req.params.id);
  res.status(200).send({ message: "Bounty deleted successfully", bounty });
  console.log('Deleted bounty:', bounty);
});

// Start the bounty server
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})