import { useState } from "react";
import NavBar from "../Common/NavBar";
import SearchResult from "../Common/Search";
import Whatsapp from "../Common/Whatsapp";
import { newItem } from "../Data";
import "../Common/Common.css";
import BuildIcon from "@mui/icons-material/Build";
import Card from "./Card";

const Service = () => {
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
        <div className="content">
          <h1>
            <BuildIcon style={{ width: 50 }} />
            Our Service
            <BuildIcon style={{ width: 50 }} />
          </h1>
          <div className="serviceContent">
            <p>
              Complete care for your motorcycle — from routine maintenance to
              custom modifications and full accident restoration.
            </p>
            <div className="serviceCard">
              <Card />
            </div>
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
            paddingTop: "7%",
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
};

export default Service;
