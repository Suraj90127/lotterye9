import React, { useEffect, useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "../../assets/logo.png";
import { ImMobile } from "react-icons/im";
import { MdEmail, MdKeyboardArrowDown, MdLock } from "react-icons/md";
import { TbLockFilled } from "react-icons/tb";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";

import { BsPhoneFill } from "react-icons/bs";
import CustomerImg from "../../assets/customerserviceIcon.png";
import { emailLogin, login } from "../../store/reducer/authReducer";
import { useDispatch, useSelector } from "react-redux";
import AlertCopmponent from "../../components/AlertComponent";
import axios from "axios";

import { Verify } from "react-puzzle-captcha";
import "react-puzzle-captcha/dist/react-puzzle-captcha.css";
import { set } from "lodash";
import ind from "../../assets/india-flag.png";
import eng from "../../assets/english-logo.png";

const Login = () => {
  const { successMessage, userInfo, loader, bannergetData } = useSelector(
    (state) => state.auth
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [username, setUsername] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [tabs, setTabs] = useState("phone");
  const [alerts, setAlerts] = useState(false);
  const [value, setValue] = useState();
  const [alertsuccess, setAlertsuccess] = useState(false);
  const location = useLocation();
  const [referesh, setRefesh] = useState(false);
  const [visible, setVisible] = useState(false);
  const [code, setCode] = useState("91");
  const [showPopup, setShowPopup] = useState(false);
  const [isDropdownVisible, setDropdownVisible] = useState(false);

  const countryCodes = [
    { name: "USA", code: "1" },
    { name: "Thailand", code: "66" },
    { name: "Indonesia", code: "62" },
    { name: "Myanmar", code: "95" },
    { name: "United Arab Emirates", code: "971" },
    { name: "Afghanistan", code: "93" },
    { name: "Argentina", code: "54" },
    { name: "Bangladesh", code: "880" },
    { name: "Bhutan", code: "975" },
    { name: "Botswana", code: "267" },
    { name: "Canada", code: "1" },
    { name: "Chad", code: "235" },
    { name: "Comoros", code: "269" },
    { name: "Congo (DRC)", code: "243" },
    { name: "Egypt", code: "20" },
    { name: "Ethiopia", code: "251" },
    { name: "France", code: "33" },
    { name: "Georgia", code: "995" },
    { name: "Ghana", code: "233" },
    { name: "India", code: "91" },
    { name: "Italy", code: "39" },
    { name: "Kazakhstan", code: "7" },
    { name: "Kenya", code: "254" },
    { name: "Kosovo", code: "383" },
    { name: "Liberia", code: "231" },
    { name: "Libya", code: "218" },
    { name: "Malaysia", code: "60" },
    { name: "Morocco", code: "212" },
    { name: "Nepal", code: "977" },
    { name: "Nigeria", code: "234" },
    { name: "Pakistan", code: "92" },
    { name: "Peru", code: "51" },
    { name: "Qatar", code: "974" },
    { name: "Russia", code: "7" },
    { name: "Rwanda", code: "250" },
    { name: "Saudi Arabia", code: "966" },
    { name: "South Africa", code: "27" },
    { name: "Sri Lanka", code: "94" },
    { name: "Sudan", code: "249" },
    { name: "Tanzania", code: "255" },
    { name: "Turkey", code: "90" },
    { name: "Vatican City", code: "39" },
    { name: "Western Sahara", code: "212" },
    { name: "Zambia", code: "260" },
    { name: "Zimbabwe", code: "263" },
  ];

  const toggleDropdown = () => {
    setDropdownVisible(!isDropdownVisible);
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const [isChecked, setIsChecked] = useState(false);

  const [state, setState] = useState({
    username: "",
    pwd: "",
  });

  const getCurrentFormattedDate = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  };

  const handleSuccess = async () => {
    setVisible(false);

    dispatch(login({ username, pwd })).then((res) => {
      if (res.payload.status) {
        setAlertsuccess(true);
        const formattedDate = getCurrentFormattedDate();
        localStorage.setItem("currentDate", formattedDate);
        navigate("/");
        localStorage.setItem("topup", true);
        localStorage?.removeItem("wingominute");
        localStorage?.removeItem("trxminute");
        localStorage?.removeItem("k3minute");
        localStorage?.removeItem("d5minute");
        localStorage.removeItem("app");
      } else {
        setAlerts(true);
      }
    });
  };

  axios.defaults.withCredentials = true;

  const handleSubmit = async () => {
    setVisible(true);
  };

  const handleSubmitEmail = async () => {
    dispatch(emailLogin({ email, pwd })).then((res) => {
      if (res.payload.status) {
        setAlertsuccess(true);
        const formattedDate = getCurrentFormattedDate();
        localStorage.setItem("currentDate", formattedDate);
        navigate("/");
      } else {
        setAlerts(true);
      }
    });
  };

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
    if (isChecked) {
      localStorage.removeItem("phone");
      localStorage.removeItem("pass");
    } else {
      localStorage.setItem("phone", state.username);
      localStorage.setItem("pass", state.pwd);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      setAlerts(false);
      setAlertsuccess(false);
      setRefesh(false);
    }, 2000);
  }, [
    successMessage,
    dispatch,
    state,
    visible,
    referesh,
    alerts,
    alertsuccess,
  ]);

  useEffect(() => {
    if (userInfo && location.pathname === "/login") {
      navigate("/");
      console.log("User is logged in, redirecting to homepage.");
    } else if (!userInfo && location.pathname !== "/login") {
      console.log("User not found, redirecting to login.");
      navigate("/login");
    }

    const phones = localStorage.getItem("phone");
    if (phones) {
      setIsChecked(true);
    }
    if (phones !== null && phones !== undefined) {
      setState({
        ...state,
        username: localStorage.getItem("phone"),
        pwd: localStorage.getItem("pass"),
      });
      setUsername(localStorage.getItem("phone"));
      setPwd(localStorage.getItem("pass"));
    }
  }, [userInfo, location.pathname, code, navigate]);

  useEffect(() => {
    const fetchCountryCode = async () => {
      try {
        const response = await axios.get("/json/");

        // const response = await axios.get("https://ipapi.co/json/");
        console.log("code", code, "response.data", response.data);
        if (response.data && response.data.country_calling_code) {
          setCode(response.data.country_calling_code.replace("+", ""));
        }
      } catch (error) {
        console.error("Error fetching country code:", error);
      }
    };

    fetchCountryCode();
  }, []);

  return (
    <>
      {visible && (
        <div className="absolute top-0 z-10 left-0 right-0 bottom-0 flex justify-center items-center">
          <Verify
            width={320}
            height={160}
            visible={visible}
            onSuccess={() => handleSuccess()}
            onFail={() => setAlerts(true)}
            onRefresh={() => setRefesh(true)}
          />
        </div>
      )}

      <div className={visible ? "overlay-section block" : "hidden"}></div>

      <div className="nav-bg px-1  sticky top-0">
        <div className="container-section flex justify-between items-center relative">
          <button className="w-[30%]">
            <Link to={"/"}>
              <IoIosArrowBack className="text-xl text-white" />
            </Link>
          </button>

          <div className="w-[40%] text-center flex justify-center items-center m-auto">
            <img src={bannergetData?.gameall?.logo} alt="" className="w-28" />
          </div>

          {/* Language Selector */}
          <div
            className="flex justify-end items-center gap-1 p-2 w-[30%] text-sm relative cursor-pointer"
            onClick={() => setShowPopup(!showPopup)}
          >
            <img
              src={eng}
              className="size-6 overflow-hidden object-cover rounded-full"
              alt=""
            />
            <span>EN</span>
          </div>
        </div>
      </div>
      <div className="nav-bg px-4 pb-8">
        <h1 className="heading-h1">Log in</h1>
        <p className="fs-sm mt-2">
          Please log in with your phone number or email <br />
          If you forget your password, please contact customer service
        </p>
      </div>
      <div className="container-section mt-3">
        <div className="container-section">
          <div className="flex items-center justify-between border-b border-[var(--gray-170)]">
            <div
              className={`flex flex-col justify-center items-center cursor-pointer  w-[50%] ${
                tabs === "phone"
                  ? "border-b-2 border-[var(--bg-color-l)]"
                  : "border-b-2 border-transparent"
              }`}
              onClick={() => setTabs("phone")}
            >
              <span>
                <svg
                  data-v-47f4cc84=""
                  className={`${
                    tabs === "phone" ? "color-l" : "gray-100"
                  } size-7 svg-icon icon-phone`}
                >
                  <use href="#icon-phone"></use>
                </svg>
              </span>
              <h3
                className={`heading-h3 text-base  font-medium font-sans   leading-7 ${
                  tabs === "phone" ? "color-l" : "gray-100"
                } w-full text-center `}
              >
                phone number
              </h3>
            </div>
            <div
              className={`flex flex-col justify-center items-center cursor-pointer  w-[50%] ${
                tabs === "email"
                  ? "border-b-2 border-[var(--bg-color-l)]"
                  : "border-b-2 border-transparent"
              }`}
              onClick={() => setTabs("email")}
            >
              <span className="flex">
                <svg
                  data-v-47f4cc84=""
                  className={`${
                    tabs === "email" ? "color-l" : "gray-100"
                  } size-7 svg-icon icon-email`}
                >
                  <use href="#icon-email"></use>
                </svg>
                <svg
                  data-v-47f4cc84=""
                  className={`${
                    tabs === "email" ? "color-l" : "gray-100"
                  } size-7 svg-icon icon-user`}
                >
                  <use href="#icon-user"></use>
                </svg>
              </span>
              <h3
                className={`heading-h3 text-base  font-medium font-sans  leading-7 ${
                  tabs === "email" ? "color-l" : "gray-100"
                } w-full text-center `}
              >
                Email/Account
              </h3>
            </div>
          </div>
          {tabs === "phone" ? (
            <div>
              <form action="" className="mt-5">
                <div>
                  <div className="flex items-center">
                    <span>
                      <svg
                        data-v-47f4cc84=""
                        className={`color-l size-6 svg-icon icon-phone`}
                      >
                        <use href="#icon-phone"></use>
                      </svg>
                    </span>
                    <label htmlFor="" className="font-sans  ms-1 gray-100">
                      Phone number
                    </label>
                  </div>
                  <div className="mt-3 flex justify-between gap-1">
                    <div className="relative">
                      <div
                        className="w-full h-full flex items-center justify-center font-bold text-sm gray-50 nav-bg rounded-lg p-2 cursor-pointer"
                        onClick={toggleDropdown}
                      >
                        +{code} <MdKeyboardArrowDown className="ms-1 text-lg" />
                      </div>
                      {isDropdownVisible && (
                        <div className="absolute top-full  bg-[#333332] shadow-lg rounded-lg w-[330px] z-20 text-sm gray-100 h-[40vh] overflow-auto">
                          {countryCodes.map((country, index) => (
                            <div
                              key={index}
                              className="p-2 hover:bg-gray-600 cursor-pointer"
                              onClick={() => {
                                setCode(country.code);
                                setDropdownVisible(false);
                              }}
                            >
                              +{country.code} {country.name}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <input
                      type="number"
                      className="w-[95%]  nav-bg border border-[--bgbody] rounded-lg p-2 focus:[var(--grey-100)] ps-6 flex items-center focus:border focus:outline-none  placeholder:text-sm placeholder:text-[var(--grey-50)]"
                      placeholder="Please enter your phone number"
                      name="username"
                      onChange={(e) => setUsername(e.target.value)}
                      value={username}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center">
                    <span>
                      <TbLockFilled className="color-l text-2xl" />
                    </span>
                    <label htmlFor="" className="font-sans ms-1 gray-100">
                      Password
                    </label>
                  </div>
                  <div className="mt-3 flex justify-between relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="pwd"
                      onChange={(e) => setPwd(e.target.value)}
                      value={pwd}
                      className="w-full  nav-bg border border-[--bgbody] rounded-lg p-2 focus:[var(--grey-100)] ps-6 flex items-center focus:border focus:outline-none  placeholder:text-sm placeholder:text-[var(--grey-50)]"
                      placeholder=" Password"
                    />
                    <span
                      onClick={toggleShowPassword}
                      className="absolute right-4 text-lg top-4 gray-50 cursor-pointer"
                    >
                      {showPassword ? <IoEyeOutline /> : <IoEyeOffOutline />}
                    </span>
                  </div>
                </div>

                <div className="flex items-center mt-4">
                  <label className="flex items-center ">
                    <input
                      type="checkbox"
                      className="hidden peer"
                      checked={isChecked}
                      onChange={handleCheckboxChange}
                    />
                    <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center peer-checked:border-[var(--bg-color-l)] peer-checked:bg-[var(--bg-color-l)]">
                      <svg
                        className={`w-4 h-4 text-white ${
                          isChecked ? "block" : "hidden"
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-7.5 7.5a1 1 0 01-1.414 0l-3.5-3.5a1 1 0 111.414-1.414L8 11.586l6.793-6.793a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="gray-100 ms-2 mr-2 fs-sm cursor-pointer">
                      Remember password
                    </span>
                  </label>
                </div>
                {/* disabled={loader?true:false} */}
              </form>
              <button
                className="blue-linear flex justify-center gray-100 text-lg w-72 m-auto font-bold text-center  rounded-full p-1 mt-5 tracking-[3px]"
                onClick={handleSubmit}
              >
                Log in
              </button>

              <button
                className="border  w-72 flex color-l font-semibold  justify-center items-center border-[var(--bg-color-l)] m-auto rounded-full p-1 mt-6 "
                onClick={() => navigate("/register")}
              >
                {" "}
                <span className="tracking-[3px] font-bold text-lg">
                  Register
                </span>
              </button>
            </div>
          ) : (
            <div>
              <form action="" className="mt-5">
                <div>
                  <div className="flex items-center">
                    <span>
                      <svg
                        data-v-47f4cc84=""
                        className={`color-l size-6 svg-icon icon-email`}
                      >
                        <use href="#icon-email"></use>
                      </svg>
                    </span>
                    <label htmlFor="" className="font-sans  ms-1 gray-100">
                      Mail
                    </label>
                  </div>
                  <div className="mt-3 flex justify-between">
                    <input
                      type="text"
                      className="w-full nav-bg border border-[--bgbody] rounded-lg p-2 focus:[var(--grey-100)] ps-6 flex items-center focus:border focus:outline-none  placeholder:text-sm placeholder:text-[var(--grey-50)]"
                      placeholder="Please enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center">
                    <span>
                      <svg
                        data-v-ea5b66c8=""
                        class="svg-icon icon-editPswIcon passwordInput__container-label__icon passwordInput__container-label__icon size-6"
                      >
                        <use href="#icon-editPswIcon"></use>
                      </svg>
                    </span>
                    <label htmlFor="" className="font-sans ms-1 gray-100">
                      Password
                    </label>
                  </div>
                  <div className="mt-3 flex justify-between relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      className="w-full nav-bg border border-[--bgbody] rounded-lg p-2 focus:[var(--grey-100)] ps-6 flex items-center focus:border focus:outline-none  placeholder:text-sm placeholder:text-[var(--grey-50)]"
                      placeholder="Password"
                      value={pwd}
                      onChange={(e) => setPwd(e.target.value)}
                    />
                    <span
                      onClick={toggleShowPassword}
                      className="absolute right-4 text-lg top-4 gray-50 cursor-pointer"
                    >
                      {showPassword ? <IoEyeOutline /> : <IoEyeOffOutline />}
                    </span>
                  </div>
                </div>

                <div className="flex items-center mt-4">
                  <label className="flex items-center ">
                    <input
                      type="checkbox"
                      className="hidden peer"
                      checked={isChecked}
                      onChange={handleCheckboxChange}
                    />
                    <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center peer-checked:border-[var(--bg-color-l)] peer-checked:bg-[var(--bg-color-l)]">
                      <svg
                        className={`w-4 h-4 text-white ${
                          isChecked ? "block" : "hidden"
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-7.5 7.5a1 1 0 01-1.414 0l-3.5-3.5a1 1 0 111.414-1.414L8 11.586l6.793-6.793a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="gray-100 ms-2 mr-2 fs-sm cursor-pointer">
                      Remember password
                    </span>
                  </label>
                </div>
              </form>
              <button
                className="blue-linear flex justify-center  text-lg  w-72 gray-100 m-auto font-bold text-center  rounded-full p-1 mt-5 tracking-[3px]"
                disabled={loader ? true : false}
                onClick={() => handleSubmitEmail()}
              >
                Log in
              </button>

              <button
                className="border  w-72 flex color-l font-semibold  justify-center items-center border-[var(--bg-color-l)] m-auto rounded-full p-1 mt-6 "
                onClick={() => navigate("/register")}
              >
                {" "}
                <span className="tracking-[3px] font-bold text-lg">
                  Register
                </span>
              </button>
            </div>
          )}

          <div className="flex items-center justify-between mt-10">
            <Link
              className="flex items-center justify-center flex-col w-[50%]"
              to={"/forgot"}
            >
              <span>
                <MdLock className="color-l text-4xl" />
              </span>
              <p className="text-sm gray-50">Forgot password</p>
            </Link>
            <Link
              className="flex items-center justify-center flex-col w-[50%]"
              to={"/main/CustomerService"}
            >
              <svg
                data-v-436a69c4=""
                className="svg-icon icon-serverTicket1 forgetbg forgetbg size-10"
              >
                <use href="#icon-serverTicket1"></use>
              </svg>
              <p className="text-sm gray-50">Customer Service</p>
            </Link>
          </div>
        </div>
      </div>
      {showPopup && (
        <div className="fixed bottom-0 w-full md:w-[24.7rem] bg-[#201d2b] shadow-md rounded-md p-2 animate-slide-up z-[101]">
          <label
            className="flex items-center justify-between hover:bg-[#333332] px-4 rounded-lg"
            onClick={() => setShowPopup(false)}
          >
            <div className=" text-left p-2 text-gray-500 flex items-center gap-2">
              <span>
                <img
                  src={eng}
                  className="size-8 rounded-full overflow-hidden object-cover"
                  alt="eng"
                />
              </span>
              English
            </div>
            <input type="checkbox" className="hidden peer" />
            <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center peer-checked:border-[var(--bg-color-l)] peer-checked:bg-[var(--bg-color-l)]">
              <svg
                className={`w-4 h-4 text-white ${
                  isChecked ? "block" : "hidden"
                }`}
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-7.5 7.5a1 1 0 01-1.414 0l-3.5-3.5a1 1 0 111.414-1.414L8 11.586l6.793-6.793a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </label>
          <label
            className="flex items-center justify-between hover:bg-[#333332] px-4 rounded-lg"
            onClick={() => setShowPopup(false)}
          >
            <button className=" text-left p-2 text-gray-500 flex items-center gap-2">
              <span>
                <img
                  src={ind}
                  className="size-8 rounded-full overflow-hidden object-cover"
                  alt="eng"
                />
              </span>
              Hindi
            </button>
            <input
              type="checkbox"
              className="hidden peer"
              checked={isChecked}
              onChange={handleCheckboxChange}
            />
            <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center peer-checked:border-[var(--bg-color-l)] peer-checked:bg-[var(--bg-color-l)]">
              <svg
                className={`w-4 h-4 text-white ${
                  isChecked ? "block" : "hidden"
                }`}
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-7.5 7.5a1 1 0 01-1.414 0l-3.5-3.5a1 1 0 111.414-1.414L8 11.586l6.793-6.793a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </label>
        </div>
      )}

      <div className={`place-bet-popup ${alertsuccess ? "active" : ""}`}>
        <div className="text-sm">{successMessage}</div>
      </div>

      <AlertCopmponent alertPopup={alerts} message={successMessage} />
    </>
  );
};

export default Login;
