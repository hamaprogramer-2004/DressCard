import react from'react';

const DressCard = ({ name, image, price }) => {
    return(
        <div style={{border: '1px solid #ccc', padding: '10px', borderRadius: '8px', textAlign: 'center', width: '200px' }} >
            <img src={image} alt= {name} style = {{width: '100%', height: 'auto', borderRadius: '4px'}} />
            <h3>{name}</h3>
            <p>price:₹{price} </p>
            <button style={{ backgroundColor: 'blue', color: 'white', padding: '5px 10px', border: 'none', cursor: 'pointer' }}>view</button>
        </div>
    );
};
export default DressCard;