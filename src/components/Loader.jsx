import React from "react";
import "./Loader.css";
import loader from '../assets/loader.mp4'
const Loader = () => {
  return (
    <div className="loader">
      <video autoPlay muted loop>
        <source src={loader} type="video/mp4" />
      </video>
    </div>
  );
};

export default Loader;
