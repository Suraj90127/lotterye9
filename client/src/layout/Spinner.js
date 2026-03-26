import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Img from "../assets/loader.png"
import loader from "../assets/loader-out.png"
import "./spinner.css"
import { useSelector } from "react-redux";
const Spinner = ({ path = "login" }) => {
    const [count, setCount] = useState(3);
    const navigate = useNavigate();
    const location = useLocation();
    const { userInfo,bannergetData } = useSelector((state) => state.auth);
    
    useEffect(() => {
        const interval = setInterval(() => {
            setCount((prevValue) => --prevValue);
        }, 1000);
        if(userInfo){
            navigate({
                state: location.pathname,
            });
        }
        count === 0 &&
            navigate(`/${path}`, {
                state: location.pathname,
            });
        return () => clearInterval(interval);
    }, [count, navigate, location, path]);
    return (
        <>
        {count !== 0 ?
        <div
            
            >
              <div className="loader z-50" role="status">
        <div className="outer-layer rounded-full">
          {" "}
          <img src={loader} alt="" className="h-full w-full" />
        </div>

        <img src={Img} alt="" />
      </div>
          
        </div>
        : ""}
        </>
    );
};

export default Spinner;