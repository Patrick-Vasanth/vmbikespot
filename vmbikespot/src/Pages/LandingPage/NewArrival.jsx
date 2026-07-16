import React from "react";
import "../Common/Common.css";
import { newItem } from "../Data";

export default function NewArrival() {
  return (
    <div className="newArrival">
      <h1>New Arrival</h1>
      <div className="innerNew">
        {newItem.map((value) => (
          <div key={value.id} className="newCard">
            <img src={value.src} alt={value.id} className="newImg" />
            <h3 className="title">{value.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
