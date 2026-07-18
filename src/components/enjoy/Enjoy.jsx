import { FaCar } from "react-icons/fa";
import "./Enjoy.css";

import React from "react";

const Enjoy = () => {
  return <div>
    <div className="banner">
  <div className="banner-content">
    <h2 className="banner-title">Enjoy every mile with <br /> adorable companionship.</h2>

    <p className="banner-text">
      Amet cras hac orci lacus. Faucibus ipsum arcu lectus nibh sapien
      bibendum ullamcorper in. Diam tincidunt tincidunt erat.
    </p>

    <div className="banner-search">
      <input className="banner-input" type="text" placeholder="City" />
      <button className="banner-btn">Search</button>
    </div>
  </div>

  <div className="banner-image">
    <FaCar className="Car-icon"/>
  </div>
</div>
  </div>;
};

export default Enjoy;
