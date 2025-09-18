import React from 'react';
import "../App.css";
const Loader = () => {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          background: "#010202",
        }}
      >
        <p
          style={{
            fontSize: "22px",
            fontWeight: "bold",
            color: "grey",
          }}
        >
          Loading...
        </p>
      </div>
    );
};

export default Loader;