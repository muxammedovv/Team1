import "./Banner.css";

import React from "react";

const Banner = () => {
  return <div className="Banner-container">
      <div className="banner-card">
        <div className="banner-text">
            <h1>Experience the road like never before</h1>
            <p>Aliquam adipiscing velit semper morbi. Purus non eu cursus porttitor tristique et gravida. Quis nunc interdum gravida ullamcorper</p>
            <button>View all cars</button>
        </div>
        <div className="carr"></div>
        <div className="order-car-card">
                <h1>Book your car</h1>
    <select className="order-car-select">
      <option>Car type</option>
      <option>Sedan</option>
      <option>SUV</option>
      <option>Hatchback</option>
      <option>Truck</option>
    </select> 

    <select className="order-car-location">
      <option > Place of rental</option>
      <option >Namangan</option>
      <option >Fargona</option>
      <option >Andijon</option>
      <option >Toshkent</option>
      <option >Samarqand</option>
      <option >Buxoro</option>
      <option >Navoi</option>
      <option >Sirdaryo</option>
      <option >Xorazm</option>
      <option >Jizzax</option>
      <option >Surxandaryo</option>
      <option >Qashqadaryo</option>
    </select>

        <select className="give-car-location">
      <option >Place of return</option>
      <option >Namangan</option>
      <option >Fargona</option>
      <option >Andijon</option>
      <option >Toshkent</option>
      <option >Samarqand</option>
      <option >Buxoro</option>
      <option >Navoi</option>
      <option >Sirdaryo</option>
      <option >Xorazm</option>
      <option >Jizzax</option>
      <option >Surxandaryo</option>
      <option >Qashqadaryo</option>
    </select>

    <input type="date" className="order-date" />
     <input type="date" className="return-date" />
        </div>
      </div>

  </div>;
};

export default Banner;
