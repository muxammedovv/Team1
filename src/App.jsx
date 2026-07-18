import React from "react";
import Navbar from "./components/navbar/Navbar";
import Home from "./router/home/Home";
import { Route, Routes } from "react-router-dom";
import AboutUs from "./router/aboutUs/aboutUs";
import CarDetails from "./router/carDetails/CarDetails";
import ContactUs from "./router/contactUs/ContactUs";
import Vehicles from "./router/vehicles/Vehicles";
import Footer from "./components/footer/Footer";
import SingelRoute from "./router/singelRoute/SingelRoute";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/AboutUs" element={<AboutUs />} />
        <Route path="/ContactUS" element={<ContactUs />} />
        <Route path="/sb" element={<CarDetails />} />
        <Route path="/Vehicles" element={<Vehicles />} />
        <Route path="/Product/:id" element={<SingelRoute />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;