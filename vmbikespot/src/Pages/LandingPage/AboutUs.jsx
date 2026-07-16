import React from "react";
import Image1 from "../Images/ImportedPhoto.767267986.885906.jpeg";

export default function AboutUs() {
  return (
    <div className="outerAbout">
      <div className="innerAbout">
        <h1>About Us</h1>
        <img src={Image1} alt="Images" width="100%" />
        <p>
          "<span style={{color:"#0000ff",fontSize:30}}>VM Bike Spot</span>, we are passionate about bikes and everything that
          makes them better. We specialize in retail bike accessories, custom
          fittings, and bike modifications to give your ride a unique and
          personal touch.  <br />Our experienced team is also equipped to handle all
          types of bike services and maintenance, ensuring your two-wheeler runs
          smoothly and safely. Whether you're looking to upgrade your bike, add
          new features, or simply keep it in top condition, we've got you
          covered. Driven by quality and customer satisfaction, VM Bike Spot is
          your one-stop destination for all things biking".
        </p>
      </div>
    </div>
  );
}
