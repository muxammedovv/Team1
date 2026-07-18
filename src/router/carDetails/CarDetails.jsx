import "./CarDetails.css";

import carimg from "../../assets/car-imgg.png";
import three from "../../assets/three-imgs.png";

import { BsFillFuelPumpDieselFill } from "react-icons/bs";
import { TbManualGearbox } from "react-icons/tb";
import { TbCarDoor } from "react-icons/tb";
import { PiSeatbelt } from "react-icons/pi";
import { GiPathDistance } from "react-icons/gi";

const CarDetails = () => {
  return (
    <div className="detailing-sec">
      <div className="left-sec">
        <h1>BMW</h1>
        <p className="price">$25 / day</p>
        <img className="cars-img" src={carimg} alt="moshina rasmi" />
        <img className="three-imgs" src={three} alt="" />
      </div>
      <div className="right-sec">
        <h3 className="techW">Technical Specification</h3>
        <div className="carts-sec">
          <div className="cart-1">
            <TbManualGearbox />
            <p>Gear Box</p>
            <p>Automat</p>
          </div>
          <div className="cart-2">
            <BsFillFuelPumpDieselFill />
            <p>Fuel</p>
            <p>Petrol</p>
          </div>
          <div className="cart-3">
            <TbCarDoor />
            <p>Doors</p>
            <p>2</p>
          </div>
          <div className="cart-4">
            <TbManualGearbox />
            <p>Air conditioner</p>
            <p>Yes</p>
          </div>
          <div className="cart-5">
            <PiSeatbelt />
            <p>Seats</p>
            <p>5</p>
          </div>
          <div className="cart-6">
            <GiPathDistance />
            <p>Distance</p>
            <p>500</p>
          </div>
        </div>
        <button className="btn">Rent a car</button>
      </div>
    </div>
  );
};

export default CarDetails;
