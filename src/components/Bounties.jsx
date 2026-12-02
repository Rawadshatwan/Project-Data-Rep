import BountyItem from "./BountyItem";

function Bounties(props) {
    return (
        <>
            {props.bounties.map((bounty) => (
                <BountyItem
                    bounty={bounty}
                    key={bounty._id}
                    Reload={props.ReloadData}
                />
            ))}
        </>
    );
}

export default Bounties;