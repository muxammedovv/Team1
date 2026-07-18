import { Link,NavLink } from "react-router-dom";
import "./Navbar.css";



const Navbar = () => {
  return (
  <div className="Navbar">
    <div className="header-logo">
    <img src="logo.png" alt="" />
    <h1>Car Rental</h1></div>
<div className="navbar-wrapper">
   
      <ul  style={{display:"flex",gap:"30px",color:' #0000'}}>
        <li><NavLink to={"/"}>Home</NavLink></li>
        <li><NavLink to={"Vehicles"}>Vehicles</NavLink></li>
        <li><NavLink to={"sb"}>Details</NavLink></li>
        <li><NavLink to={"AboutUS"}>About us</NavLink></li>
        <li><NavLink to={"ContactUS"}>Contact us</NavLink></li>
      </ul>
    </div>

    
  <div className="navbar-wrapper">
    <img src="phone.png" alt="" />
    <div className="navbar-wrapper2">
      <p>Need help?</p>
      <h4>+996 247-1680</h4>

    </div>
    </div>

  </div>
    )  ;  
}

export default Navbar;
