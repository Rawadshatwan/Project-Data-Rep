// create.js

import { useState } from "react";
// this imports the axios library that will be used to make HTTP requests
import axios from "axios";

// these are the variables if the value or onchange are the same it will input in all slots
function Create() {
  const [target, setTarget] = useState('');
  const [realm, setRealm] = useState('');
  const [reward, setReward] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
// this is the function that will handle the submit of the form
const handleSubmit = (e) => {
  e.preventDefault();
  
  console.log(`Target: ${target}, Realm: ${realm}, Reward: ${reward}, Image: ${image}`);
  // this is the bounty object that will be sent to the server
  const bounty = {
    target: target,
    realm: realm,
    reward: reward,
    description: description,
    image: image
  };
  
  axios.post('http://localhost:4000/api/bounties', bounty)
    .then((res) => {console.log(res.data)})
    .catch((error) => {console.log(error)});
};

  //the code below allows for the create component to add a target, realm, reward, description, and image
  return (
    <div>
      <h2>Post a Bounty</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Target: </label>
          <input type="text"
            className="form-control"
            value={target}
            onChange={(e) => { setTarget(e.target.value) }}
          />
        </div>
        <div className="form-group">
          <label>Realm: </label>
          <input type="text"
            className="form-control"
            value={realm}
            onChange={(e) => { setRealm(e.target.value) }}
          />
        </div>
        <div className="form-group">
          <label>Reward: </label>
          <input type="text"
            className="form-control"
            value={reward}
            onChange={(e) => { setReward(e.target.value) }} 
          />
        </div>
        <div className="form-group">
          <label>Description: </label>
          <input type="text"
            className="form-control"
            value={description}
            onChange={(e) => { setDescription(e.target.value) }}
          />
        </div>
        <div className="form-group">
          <label>Wanted Poster Image URL: </label>
          <input type="text"
             className="form-control"
             value={image}
             onChange={(e) => { setImage(e.target.value) }} 
          />
        </div>
        <input type="submit" value="Add Bounty" />
      </form>
    </div>
    
  );
  
}

export default Create;