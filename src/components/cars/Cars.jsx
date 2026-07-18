import "./Cars.css";
import { cars} from "../../mock/Index";
import React from "react";
import { Link } from "react-router-dom";

const Cars = () => {
  return(
  <div className="Cars-h1-main">
       <h2>Choose the car that <br />suits you</h2>
  <div className="Cars-main-container">

 
      
         {cars.map((item) => (
  <div className="Cars-main-card" key={item.id}>
    <div className="Cars-main-image">
      <Link to={`/cars/${item.id}`}>
        <img src={item.image} alt='' />
      </Link>
    </div>

    <div className="cars-main-line1">
      <h1>{item.name}</h1>
      <h1>{item.cost}</h1>
    </div>

    <div className="cars-main-line2">
      <h3>{item.description}</h3>
      <h3>{item.time}</h3>
    
    </div>  <button className="cart-main-btn">View more details</button>
  </div>
))}
      </div>
</div>
 
  );
};

export default Cars;
