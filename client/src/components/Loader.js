import React from "react";
import Img from "../assets/loader.png";
import loader from "../assets/loader-out.png";
const Loader = () => {
  return (
    <>
      <div className="loader z-50" role="status">
        <div className="outer-layer rounded-full">
          {" "}
          <img src={loader} alt="" className="h-full w-full" />
        </div>
        <img src={Img} alt="" />
      </div>
    </>
  );
};

export default Loader;
