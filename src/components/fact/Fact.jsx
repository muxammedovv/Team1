import { FaCalendar, FaCarSide, FaUser, FaVectorSquare } from "react-icons/fa";
import "./Fact.css";

import React from "react";

const Fact = () => {
  return( <div>
    <div className="Fact-container">
      <div className="Fact-main-card">
        <div className="Fact-main-car"></div>
    <div className="Fact-main-wrapper">     <h1>Facts in numbers</h1>
          <p>Amet cras hac orci lacus. Faucibus ipsum arcu lectus nibh sapien bibendum ullamcorper <br /> in. Diam tincidunt tincidunt erat at semper fermentum</p>
         </div>  <div className="Fact-main-boxs">

</div>
<div className="stats">
<div className="Fact-card">
  <div className="Fact-icon">
    <FaCarSide/>
    </div>
    <div>
      <h2>540+</h2>
      <p>Cars</p>
    </div>
  </div>

  <div className="Fact-card">
    <div className="Fact-icon">
      <FaUser/>
    </div>
    <div>
      <h2>20k+</h2>
      <p>Customers</p>
    </div>
  </div>

  <div className="Fact-card">
    <div className="Fact-icon">
      <FaCalendar/>
    </div>
    <div>
      <h2>25+</h2>
      <p>Years</p>
    </div>
  </div>

  <div className="Fact-card">
    <div className="Fact-icon">
      <FaVectorSquare/>
    </div>
    <div>
      <h2>20m+</h2>
      <p>Miles</p>
    </div>
  </div>
</div> </div> </div>


    
    </div>
  
) } 


export default Fact;
