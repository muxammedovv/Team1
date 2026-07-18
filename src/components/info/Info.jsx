import "./Info.css";
import { TiLocationOutline } from "react-icons/ti";
import {  FaCarSide } from "react-icons/fa";
import { FaWallet } from "react-icons/fa";

const Info = () => {
  return(
<div class="info">

    <div class="feature">
  <TiLocationOutline  className="icon"/>
        <h2>Availability</h2>
        <p>Diam tincidunt tincidunt erat at semper fermentum. Id ultricies quis</p>
    </div>

    <div class="feature">
    <FaCarSide className="icon"/> 
        <h2>Comfort</h2>
        <p>Gravida auctor fermentum morbi vulputate ac egestas orcietium convallis</p>
    </div>

    <div class="feature">
    <FaWallet className="icon"/>
        <h2>Savings</h2>
        <p>Pretium convallis id diam sed commodo vestibulum lobortis volutpat</p>
    </div>

</div>
  );
};

export default Info;
