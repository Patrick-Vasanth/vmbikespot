import React, { useState } from "react";
import NavBar from "../Common/NavBar";
import Banner from "./Banner";
import NewArrival from "./NewArrival";
import Footer from "../Common/Footer";
import AboutUs from "./AboutUs";
import { newItem } from "../Data";
import SearchResult from "../Common/Search";
import Whatsapp from "../Common/Whatsapp";

export default function LandingPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const allData = [...newItem];

  const filteredResults = allData.filter((item) => {
    // Pick only the fields you want to search in
    return (
      (item.name &&
        item.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.title &&
        item.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.description &&
        item.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  return (
    <>
      <div className="navDiv">
        <NavBar onSearch={setSearchTerm} />
      </div>
      {searchTerm.trim() === "" ? (
        <div>
          <div className="bannerDiv">
            <Banner />
          </div>
          <div className="newArrivalDiv">
            <NewArrival />
          </div>
          <div className="aboutUsDiv">
            <AboutUs />
          </div>
          <div className="footerDiv">
            <Footer />
          </div>
          <div className="whstapp">
            <Whatsapp />
          </div>
        </div>
      ) : (
        <div
          style={{
            height: "90vh",
            width: "100%",
            paddingTop: "6%",
          }}
        >
          <SearchResult results={filteredResults} searchTerm={searchTerm} />
          <div className="whstapp">
            <Whatsapp />
          </div>
        </div>
      )}
    </>
  );
}
