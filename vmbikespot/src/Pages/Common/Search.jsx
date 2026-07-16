import React from "react";
import NoResult from "../Images/672-6722829_no-result-found-removebg-preview.png";

const Card = ({ data }) => {
  const displayTitle = data.title || "Untitled";

  return (
    <div>
      <div
        style={{
          width: 300,
          height: 350,
          border: "2px solid black",
          borderRadius: 12,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={data.src}
          alt={displayTitle}
          className="w-full h-40 object-cover rounded search"
          width={250}
          height={250}
        />
        <h3 className="text-lg font-semibold mb-2">{displayTitle}</h3>
      </div>
    </div>
  );
};

export default function SearchResult({ results, searchTerm }) {
  const hasResults = results.length > 0;
  return (
    <div>
      <h2 className="text-xl font-semibold" style={{ margin: "20px 0 0 8px" }}>
        {hasResults
          ? `Results for "${searchTerm.toUpperCase()}"`
          : `No results found for "${searchTerm}".`}
      </h2>

      {hasResults ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            width: "100%",
            height: "80vh",
            flexWrap: "wrap",
          }}
        >
          {results.map((item, index) => (
            <div key={index}>
              <Card data={item} />
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            height: "100vh",
          }}
        >
          <h2 style={{ textAlign: "center", color: "grey", fontWeight: 900 }}>
            No Result found
          </h2>
          <div>
            <img src={NoResult} alt="" width={300} />
          </div>
        </div>
      )}
    </div>
  );
}
