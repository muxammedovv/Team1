import { FaCarSide, FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import "./Footer.css";

import React from "react";
import { IoCallOutline, IoLocationOutline, IoMailOutline } from "react-icons/io5";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (<div><footer className="footer">
<div className="footer-top">
<div className="footer-logo">
<FaCarSide className="footer-ic" />
<h3>Car Rental</h3>
</div>

<div className="footer-info">
<div className="footer-box">
<div className="footer-circle"><IoLocationOutline /></div>
<div><p>Address</p><h4>Oxford Ave. Cary, NC 27511</h4></div>
</div>

<div className="footer-box">
<div className="footer-circle"><IoMailOutline /></div>
<div><p>Email</p><h4>nwiger@yahoo.com</h4></div>
</div>

<div className="footer-box">
<div className="footer-circle"><IoCallOutline /></div>
<div><p>Phone</p><h4>+537 547-6401</h4></div>
</div>
</div>
</div>

<div className="footer-main">
<div className="footer-col">
<h2>Faucibus faucibus<br />pellentesque dictum turpis.<br />Id pellentesque turpis<br />massa a id iaculis lorem t...</h2>
<div className="footer-social"><FaFacebookF /><FaInstagram /><FaXTwitter /><FaYoutube /></div>
</div>

<div className="footer-col">
<h3>Useful links</h3>
<ul>
<li>About us</li>
<li>Contact us</li>
<li>Gallery</li>
<li>Blog</li>
<li>F.A.Q</li>
</ul>
</div>

<div className="footer-col">
<h3>Vehicles</h3>
<ul>
<li>Sedan</li>
<li>Cabriolet</li>
<li>Pickup</li>
<li>Minivan</li>
<li>SUV</li>
</ul>
</div>

<div className="footer-col">
<h3>Download App</h3>
<img className="footer-img" src="appstore.png" alt="" />
<img className="footer-img" src="Googleplay.png" alt="" />
</div>
</div>

<div className="footer-copy">© Copyright Car Rental 2024. Design by Figma. guru</div>
</footer></div>
);
};

export default Footer;
