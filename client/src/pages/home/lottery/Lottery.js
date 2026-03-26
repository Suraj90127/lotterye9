import React, { useState, useEffect, useRef } from "react";
import "./lottery.css";
import { IoIosArrowBack } from "react-icons/io";
import WingoImg from "../../../assets/wingo.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import funsvip from "../../../assets/funsvp.png";
import jiligame from "../../../assets/newImg.png";
import mgame from "../../../assets/mg.png";
import jdb from "../../../assets/jdb.png";
import pg from "../../../assets/pg.png";
import WheelSpinImg from "../../../assets/spin.png";


const Lottery = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <div className="container-section">
        <div className="lottery--page-section">
          {/* <button
            className="rounded-3xl border-2 p-1 mt-2 px-3"
            onClick={() =>
              navigate(`/`, {
                state: location.pathname,
              })
            }
          >
            <IoIosArrowBack />
          </button> */}

          <div className="mt-2">
            <img src={funsvip} alt="" className="" />
          </div>

          <ul className="mt-2">
            <li className="flex rounded-md" onClick={() => navigate("/WinGo")}>
              <img src={WingoImg} alt="" className="w-full h-full" />
            </li>
          </ul>
          <div className="grid grid-cols-2 mt-3 gap-2">
            <div className=" relative rounded-lg">
              <Link
                to={"/WheelSpin"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={WheelSpinImg} alt="" className="w-full  relative" />
                </div>
              </Link>
            </div>
            <div className=" relative rounded-lg">
              <Link
                to={"/#"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={jiligame} alt="" className="w-full  relative" />
                </div>
              </Link>
            </div>
            <div className=" relative rounded-lg">
              <Link
                to={"/#"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={mgame} alt="" className="w-full  relative" />
                </div>
              </Link>
            </div>
            <div className=" relative rounded-lg">
              <Link
                to={"/#"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={jdb} alt="" className="w-full  relative" />
                </div>
              </Link>
            </div>
            {/* <div className=" relative rounded-lg">
              <Link
                to={"/#"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={pg} alt="" className="w-full  relative" />
                </div>
              </Link>
            </div> */}
          </div>
          {/* <div className="grid grid-cols-2 mt-3 gap-2">
            <div>
              <div className=" relative rounded-lg">
                <Link
                  to={"/trx"}
                  className="relative items-center rounded-3xl flex"
                >
                  <div>
                    <img
                      src="https://ibb.co/7tJv0gRP"
                      alt=""
                      className="w-full relative"
                    />
                  </div>
                </Link>
              </div>
            </div>
            <div>
              <img src="https://ibb.co/7tJv0gRP" alt="" />
            </div>
            <div>
              <img src="https://ibb.co/7tJv0gRP" alt="" />
            </div>
            <div>
              <img src="https://ibb.co/7tJv0gRP" alt="" />
            </div>
          </div> */}
          <Link to={"/home/AllOnlineGames?game=Lottery"}>
            <button className="bg-button py-2.5 mt-3 rounded-full text-[#fff] w-full flex items-center justify-center gap-2">
              <img
                src="https://i.ibb.co/PZyRc1sK/icon.png"
                alt=""
                className="w-5 h-5"
              />
              <span>View All</span>
            </button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Lottery;
