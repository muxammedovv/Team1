import "./Download.css";

import React from "react";

const Download = () => {
  return <div><section className="download">
  <div className="download-content">
    <h2 className="download-title">
      Download <br />
      mobile app
    </h2>

    <p className="download-text">
      Imperdiet ut tristique viverra nunc. Ultrices orci vel auctor cursus
      turpis nibh placerat massa. Fermentum urna ut at et in. Turpis aliquet
      cras hendrerit enim condimentum. Condimentum interdum risus bibendum
      urna.
    </p>

    <div className="download-buttons">
      <img
        className="download-btn" src="appstore.png" alt="App Store"/>

      <img className="download-btn" src="Googleplay.png"alt=""/>
    </div>
  </div>

  <div className="download-image">
    <img className="download-phone" src="iphones.png" alt="Phone" />
  </div>
</section></div>;
};

export default Download;
