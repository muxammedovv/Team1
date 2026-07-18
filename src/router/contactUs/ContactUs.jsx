import React from 'react'
import "./ContactUs.css"
import Bookimg from "../../assets/bookimg.png"
import logos from "../../assets/Logos.png"
import Image from "../../assets/image.png"
const ContactUs = () => {
  let blogP ="News / 12April 2024"
  return (
    <div>
       <div className="contact"><h1>Contact Us</h1><br />
    <p><span className="contactspan">Home </span>/ Contact Us</p>
    </div><br />
    <br />
    <div className="contactbook">
      <div className="bookyourcar">
        <div className="book">
          <h1>Book your car</h1>
          <br /><br />
          <div className="types"><p>Car your type</p></div>
          <div className="types"><p>Place of rental</p></div>
          <div className="types"><p>Place of return</p></div>
          <div className="types"><p>Rental date</p></div>
          <div className="types"><p>Rental return</p></div>
          <br /><br />
          <button className="bookbutton"> book now</button>
        </div>
      </div>
      <div className="bookimg">
        <img src={Bookimg} alt="" />
      </div>
    </div>
    <div className="contacts">
      <div className="address">
        <div className="buttonadres">
          <button className='buttons'></button>
        </div>
        <p>Address</p>
        <h3>Oxford Ave. Cary, NC 27511</h3>
      </div>
      <div className="email">
        <div className="buttonemail">
          <button className='buttons'></button>
        </div>
        <p>Email</p>
        <h3>nwiger@yahoo.com</h3>

      </div>
      <div className="phone">
        <div className="buttonphone">
          <button className='buttons'></button>
        </div>
          <p>Phone</p>
          <h3>+537 547-6401</h3>
      </div>
      <div className="opening">
        <div className="buttonopening">
          <button className='buttons'></button>
        </div >
          <p>Opening hours</p>
          <h3>Sun-Mon: 10am - 10pm</h3>
      </div>
    </div>
    <div className="blog">
      <div className="rightCar">
        <img src={Image}   alt="" />
        <h1>How to choose the right car</h1>
        <p>{blogP}</p>
      </div>
      <div className="righforMe">
        <img src={Image} alt="" />
        <h1>Which plan is right for me?</h1>
        <p>{blogP}</p>
      </div>
      <div className="enjoy">
        <img src={Image} alt="" />
        <h1>Enjoy Speed, Choice & Total Control</h1>
        <p>{blogP}</p>
      </div>
    </div>
    <div className="logos">
      <img src={logos} alt="" />
    </div>
    </div>
  )
}

export default ContactUs