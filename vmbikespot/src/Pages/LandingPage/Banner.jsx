import React from "react";
import "../Common/Common.css";
import smoke from "../Images/burnout-wheels-with-smoke-with-alpha-channel-download-videohive-23753691-free-hunterae-com-removebg-preview.png";
import bike from "../Images/2009-superbike-world-championship-bmw-s1000rr-motorcycle-bmw-motorrad-bmw-s1000rr-super-bike-831ac6f06f2e7f879c96a72d57b2b796.png";

export default function Banner() {
  return (
    <div className="banner">
      <span style={{ fontFamily: "initial" }}> VM BIKE SPOT</span>
      <div style={{ fontFamily: "cursive" }} className="heartEffect">
        <span style={{ color: "blue", fontStyle: "italic " }}>" </span>
        <span style={{ fontStyle: "italic", fontWeight: 500 }}>
          Unleash the Rider Within You
        </span>
        <span style={{ color: "blue", fontStyle: "italic" }}> "</span>
      </div>
      <div className="road">
        <div className="bike-wrapper">
          <img src={bike} alt="bike" className="bike" />
          <img src={smoke} alt="smoke" className="smoke" />
        </div>
      </div>
    </div>
  );
}
