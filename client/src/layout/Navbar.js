import React, { useEffect, useState } from "react";
import "./navbar.css";

import { useNavigate, useLocation, Link } from "react-router-dom";
import ServiceImg from "../assets/icon_sevice.png";
import WheelSpinImg from "../assets/wheelspin.8ec6f252ec6ce93fb9fd.png";
import dragonImg from "../assets/changlong.png";

import Cookies from "js-cookie";
import { useSelector } from "react-redux";

const Navbar = () => {
  const { userInfo } = useSelector((state) => state.auth);

  const [activeItem, setActiveItem] = useState("/");
  const naviaget = useNavigate();
  const handleClick = (item) => {
    setActiveItem(item);
    naviaget(`/${item}`);
  };
  let location = useLocation();
  useEffect(() => {
    setActiveItem(location.pathname);
  }, [activeItem]);
  return (
    <>
      <div
        style={{
          position: "fixed",
          // left: position.x,
          // top: position.y,
          zIndex: 500,
          // cursor: dragging ? "grabbing" : "pointer",
          // transition: dragging ? "none" : "all 0.2s ease-out",
        }}
        className="flex flex-col right-0 bottom-32"
      >
        <div
          onClick={() => handleClick("WheelSpin")}
          style={{ display: "inline-block" }}
        >
          <img src={WheelSpinImg} alt="Service" className="w-14  " />
        </div>
        <div style={{ display: "inline-block" }}>
          <img src={dragonImg} alt="Service" className="w-14" />
        </div>
        <div
          // Handle click or prevent redirection when dragging
          style={{ display: "inline-block" }}
        >
          {userInfo ? (
            <Link
              to={`https://h5-worker-support.bdg-club.com?token=${Cookies.get(
                "auth"
              )}`}
              style={{ display: "inline-block" }}
            >
              <img src={ServiceImg} alt="Service" className="w-14" />
            </Link>
          ) : (
            <div
              onClick={() => handleClick("main/CustomerService")}
              style={{ display: "inline-block" }}
            >
              <img src={ServiceImg} alt="Service" className="w-14" />
            </div>
          )}
        </div>
      </div>
      <div className="navbar-section w-full md:w-[24.7rem] rounded-t-2xl">
        <div
          className={`gray-100 flex  justify-center items-center flex-col p-2  ${
            activeItem === "/" || activeItem === "//" ? "active" : ""
          }`}
          onClick={() => handleClick("/")}
        >
          <svg data-v-cbfefb2b="" className="svg-icon icon-home size-8">
            <use href="#icon-home"></use>
          </svg>
          <span className="text-[11px] font-medium">Home</span>
        </div>
        <div
          className={`gray-100 flex  justify-center items-center flex-col p-2   ${
            activeItem === "/activity" ? "active" : ""
          } `}
          onClick={() => handleClick("activity")}
        >
          <svg data-v-cbfefb2b="" class="svg-icon icon-activity size-8">
            <use href="#icon-activity"></use>
          </svg>
          <span className="text-[11px] font-medium">Activity</span>
        </div>
        <div className="gray-100  p-2" onClick={() => handleClick("WheelSpin")}>
          <div className="nav-promotion">
            <img src="https://i.ibb.co/mVbr4FcJ/wheelImg.png" alt="" />
          </div>
          <span
            className={`text-[18px] font-medium  ${
              activeItem === "/WheelSpin" ? "active" : ""
            }`}
          >
            Spin
          </span>
        </div>
        <div
          className={`gray-100 flex  justify-center items-center flex-col p-2   ${
            activeItem === "/wallet" ? "active" : ""
          }`}
          onClick={() => handleClick("wallet")}
        >
          <svg data-v-cbfefb2b="" class="svg-icon icon-wallet size-8">
            <use href="#icon-wallet"></use>
          </svg>

          <span className="text-[11px] font-medium">Wallet</span>
        </div>
        <div
          className={`gray-100 flex  justify-center items-center flex-col p-2   ${
            activeItem === "/main" ? "active" : ""
          }`}
          onClick={() => handleClick("main")}
        >
          <svg data-v-cbfefb2b="" class="svg-icon icon-main size-8">
            <use href="#icon-main"></use>
          </svg>
          <span className="text-[11px] font-medium">Account</span>
        </div>
      </div>
    </>
  );
};

export default Navbar;
