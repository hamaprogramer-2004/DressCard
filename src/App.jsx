import React from 'react';
import silkSareeImage from'./assets/silksaree.jpg';
import cottonshirtImage from'./assets/cottonshirt.jpg';
import denimjeansImage from'./assets/denimjeans.jpg';
import DressCard from './DressCard.jsx';

function App() {
  return (
    <div>
      <h1>my clothing store</h1>
       {/* { DressCard component } */}
       <DressCard name="silksaree" image={silkSareeImage}price="50000" />
       <DressCard name="cottonshirt"image={cottonshirtImage}price="1200" />
       <DressCard name="Denim jeans"image={denimjeansImage}price="2500" />
    </div> 
  );
}
export default App;