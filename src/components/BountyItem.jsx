// This function imports cards
import Card from 'react-bootstrap/Card';
import axios from "axios";
import Button from 'react-bootstrap/Button';

// This component displays a bounty and lets the user delete it.
export default function BountyItem(props){
const handleDelete = (e) => {
        e.preventDefault();
        axios.delete('http://localhost:4000/api/bounties/' + props.bounty._id)
            .then(() => {
                props.Reload();
            })
            .catch((error) => {
                console.error("Error deleting bounty:", error);
            });
    };
    return(
    <div>
     {/* Each one displays a different object uses a card to display them*/}

         <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" src={props.bounty.image} />
      <Card.Body>
                <Card.Title>{props.bounty.target}</Card.Title>
        <Card.Text>
                    Realm: {props.bounty.realm}<br />
                        Reward: {props.bounty.reward}
                    <br />{props.bounty.description}
        </Card.Text>
      </Card.Body>
      <Button variant="danger" onClick={handleDelete}>Delete</Button>
    </Card>
    </div>
    )
}