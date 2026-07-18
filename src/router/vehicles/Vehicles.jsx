import "./Vehicles.css";
import { cars } from "../../mock/Index.js";
import { FaCarSide } from "react-icons/fa";
import { FaCog } from "react-icons/fa";
import { FaGasPump } from "react-icons/fa";
import { FaSnowflake } from "react-icons/fa";
import { TbAutomaticGearbox } from "react-icons/tb";
import { FaCar, FaFacebookF, FaInstagram, FaYoutube, } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";
import { FiPhoneCall } from "react-icons/fi";

const Vehicles = () => {
  return (
  <div className="vehicles">
    <h1>Select a vehicle group</h1>

  <div className="cars">
    {cars.map((car) =>(
      <div className="img1" key={car.id}>
        <img src={car.image} alt={car.name} />

        <h2>{car.name}</h2>
        <p>{car.description}</p>

        <h3>{car.cost}</h3>
        <span>{car.time}</span>

        <div className="features">
            <span><TbAutomaticGearbox /> Automat</span>
            <span><FaGasPump /> PB 95</span>
            <span><FaSnowflake /> Air Conditioner</span>
        </div>

        <button>{car.btn}</button>
      </div>
    ))}
  </div>
  <div className="brands">
    <img src="/img9.png" alt="Car Brands" />
  </div>

    <footer className="footer">

  <div className="footerTop">

    <div className="logo">
      <FaCar />
      <h3>Car Rental</h3>
    </div>

    <div className="info">
      <IoLocationOutline />
      <div>
        <span>Address</span>
        <h4>Oxford Ave. Cary, NC 27511</h4>
      </div>
    </div>

    <div className="info">
      <MdOutlineEmail />
      <div>
        <span>Email</span>
        <h4>nwiger@yahoo.com</h4>
      </div>
    </div>

    <div className="info">
      <FiPhoneCall />
      <div>
        <span>Phone</span>
        <h4>+537 547-6401</h4>
      </div>
    </div>

  </div>

  <div className="footerBottom">

    <div className="about">
      <p>
        Faucibus faucibus pellentesque dictum turpis.
        Id pellentesque turpis massa a id iaculis lorem t...
      </p>

      <div className="social">
        <FaFacebookF />
        <FaInstagram />
        <FaXTwitter />
        <FaYoutube />
      </div>
    </div>

    <div className="links">
      <h3>Useful links</h3>

      <a href="#">About us</a>
      <a href="#">Contact us</a>
      <a href="#">Gallery</a>
      <a href="#">Blog</a>
      <a href="#">F.A.Q</a>
    </div>

    <div className="links">
      <h3>Vehicles</h3>

      <a href="#">Sedan</a>
      <a href="#">Cabriolet</a>
      <a href="#">Pickup</a>
      <a href="#">Minivan</a>
      <a href="#">SUV</a>
    </div>

    <div className="store">
      <h3>Download App</h3>

      <img src="/img10.png" alt="" />
      <img src="/img11.png" alt="" />
    </div>

  </div>
</footer>
</div>
  );
};
export default Vehicles;
