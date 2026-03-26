import React from "react";
import cricket from "../../assets/bdgimg/cricket.png";
import sport from "../../assets/bdgimg/sports.png";
import { IoIosBaseball } from "react-icons/io";
import { BiFootball } from "react-icons/bi";
import Sport1 from "../../assets/bdgimg/sports1.png";
import Sport2 from "../../assets/bdgimg/sports2.png";

const Sports = () => {
  return (
    <>
      <h4 className="border-after mt-2 color-l">Sports</h4>

      <div className="grid grid-cols-12 gap-3 mt-3">
        <div className="col-span-6 relative  items-center justify-between flex">
          <img
            src="https://i.ibb.co/5hZnyrcH/vendorlogo-20240110062311bv5e.png"
            alt=""
            className="w-full"
          />
        </div>
        <div className="col-span-6 relative  items-center justify-between flex">
          <img
            src="https://i.ibb.co/x824Q9cW/vendorlogo-20240110204047s9qi.png"
            alt=""
            className="w-full"
          />
        </div>
      </div>
    </>
  );
};

export default Sports;
