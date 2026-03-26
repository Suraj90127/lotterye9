import React, { useEffect, useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import CardImg from "../../assets/card.png";
import USDtImg from "../../assets/usdt.png";
import USDt1Img from "../../assets/usdt.png";
import {
  BsCheckCircleFill,
  BsPlusSquareDotted,
  BsShieldFillCheck,
} from "react-icons/bs";
import {
  IoCalendarClear,
  IoEyeOffOutline,
  IoEyeOutline,
} from "react-icons/io5";
import { FaSquare } from "react-icons/fa";
import Wallet from "../../assets/balance.png";
import RefereshImg from "../../assets/refresh.png";
import { FcCustomerSupport } from "react-icons/fc";
import CopyCopmponent from "../../components/CopyCopmponent";
import { useDispatch, useSelector } from "react-redux";
import {
  getBank,
  getneedtobet,
  userDetail,
  withdrawal,
} from "../../store/reducer/authReducer";
import { TbLockFilled } from "react-icons/tb";
const Withdraw = () => {
  const { addBankData, userInfo, loader, getneedtobetData } = useSelector(
    (state) => state.auth
  );

  const navigate = useNavigate();
  const [successMessage, setSuccessMessage] = useState("");
  const [activeTab, setActiveTab] = useState("USDT");
  const [amount, setAmount] = useState(Number());
  const [copyPopup, setCopyPopup] = useState(false);
  const [openPopup, setOpenPopup] = useState(false);
  const [betAlert, setBetAlert] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const tabs = [
    { label: "Union Bank", Img: CardImg },
    { label: "USDT", Img: USDtImg },
  ];

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleRefesh = () => {
    setCopyPopup(true);
    dispatch(userDetail());
    setTimeout(() => {
      setCopyPopup(false);
    }, 1500);
  };

  const [isDisabled, setIsDisabled] = useState(false);

  const withdrawSubmit = () => {
    // if (isDisabled) return; // Add this to block if already disabled
    // setIsDisabled(true);
    if (userInfo?.money_user >= amount) {
      setIsDisabled(true);
      dispatch(
        withdrawal({ money: amount, password: password, type: activeTab })
      ).then((res) => {
        setSuccessMessage(res.payload.message);
        setBetAlert(true);
        if (res.payload.status) {
          setOpenPopup(false);
          setShowPopup(true);
        }
      });
    }

    dispatch(userDetail());
    setTimeout(() => {
      setBetAlert(false);
    }, 2000);
    setTimeout(() => {
      setSuccessMessage("");
    }, 3000);

    // Enable button after 5 seconds
    setTimeout(() => {
      setIsDisabled(false);
    }, 5000);
  };

  useEffect(() => {
    dispatch(getBank());
    dispatch(userDetail());
    dispatch(getneedtobet());
  }, [dispatch]);

  useEffect(() => {}, [addBankData]);
  return (
    <>
      <div className="nav-bg p-1 py-3 sticky top-0">
        <div className="container-section flex  items-center relative">
          <button className="absolute">
            <Link to={"/wallet"}>
              {" "}
              <IoIosArrowBack className="text-xl" />
            </Link>
          </button>
          <h1 className="heading-h1 gray-100 text-center flex justify-center items-center m-auto">
            Withdraw
          </h1>
          <p className="absolute right-1">
            <Link className="fs-sm gray-50 " to={"/wallet/WithdrawalHistory"}>
              Withdraw history
            </Link>
          </p>
        </div>
      </div>
      <div className="container-section mt-2">
        <div className="total-img p-4  mb-4 rounded-xl">
          <div className="flex items-center">
            <img src={Wallet} alt="" className="w-4 mr-2 mb-[2px]" />
            <p className="fs-sm black-2">Available balance</p>
          </div>
          <div className="flex items-center ms-2 mt-2">
            <h3 className="heaing-h3 text-xl font-bold black-2">
              ${Number(userInfo?.money_user).toFixed(2)}
            </h3>
            <img
              src={RefereshImg}
              alt=""
              className="w-5 ms-2 mb-[2px]"
              onClick={handleRefesh}
            />
          </div>
        </div>
        <div className="flex space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.label}
              className={`px-4 py-2 rounded w-28 flex flex-col justify-center items-center ${
                activeTab === tab.label
                  ? "blue-linear  black-2"
                  : "nav-bg gray-100"
              }`}
              onClick={() => setActiveTab(tab.label)}
            >
              <img src={tab.Img} alt="" className="w-10 mb-1" />
              <span
                className={activeTab === tab.label ? "text-sm" : " text-sm"}
              >
                {" "}
                {tab.label}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-4">
          {activeTab === "Union Bank" && (
            <>
              {addBankData?.stk?.length >= 3 ? (
                <div className="nav-bg p-4 rounded-md text-center">
                  <p className="text-sm gray-100 mt-5">
                    {addBankData?.name_bank}
                  </p>
                  <p className="text-sm gray-100 mt-1">{addBankData?.stk}</p>
                </div>
              ) : (
                <div
                  className="nav-bg p-4 rounded-md text-center"
                  onClick={() => navigate("/wallet/Withdraw/AddBankCard")}
                >
                  <p className="text-center flex justify-center text-4xl gray-100">
                    {" "}
                    <BsPlusSquareDotted />
                  </p>
                  <p className="text-sm gray-100 mt-5">
                    Add a bank account number
                  </p>
                </div>
              )}
              <p className="color-red-200 fs-sm text-center my-2">
                Need to add beneficiary information to be able to withdraw money
              </p>

              <div className="nav-bg mt-2 p-3 rounded-t-md pb-10">
                <div className="bg-body flex items-center px-5 py-1 rounded-full">
                  <span className="color-blue text-lg font-bold">$</span>
                  <input
                    type="number"
                    className="w-full  bg-body p-2  ps-6 flex items-center  focus:outline-none color-blue placeholder:text-sm placeholder:text-[#9d9d9d]"
                    placeholder="Please enter the amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
                <div className="flex justify-between mt-2">
                  <p className="fs-sm gray-100">
                    Withdrawable balance{" "}
                    <span className="color-yellow-200">
                      $
                      {(
                        Number(userInfo?.money_user) -
                        Number(userInfo?.recharge)
                      ).toFixed(2)}
                    </span>
                  </p>
                  <button
                    className="border rounded-md border-[var(--bgblue)] color-blue px-5 py-[2px] fs-sm"
                    onClick={() =>
                      setAmount(
                        Math.round(
                          Number(userInfo?.money_user) -
                            Number(userInfo?.recharge)
                        )
                      )
                    }
                  >
                    All
                  </button>
                </div>
                <div className="flex justify-between mt-1">
                  <p className="fs-sm gray-100">
                    Withdrawable amount received{" "}
                  </p>
                  <span className="color-yellow-200 text-base font-bold">
                    ${Number(amount).toFixed(2)}{" "}
                  </span>
                </div>
                <button
                  className="blue-linear  w-full rounded-full p-2 mt-4"
                  onClick={() => setOpenPopup(true)}
                >
                  Withdraw
                </button>
              </div>
            </>
          )}

          {activeTab === "USDT" && (
            <>
              {addBankData?.sdt?.length >= 3 ? (
                <div className="nav-bg p-4 rounded-md text-center">
                  <p className="text-sm gray-100 mt-5">
                    {addBankData?.name_user}
                  </p>
                  <p className="text-sm gray-100 mt-1">{addBankData?.sdt}</p>
                </div>
              ) : (
                <div className="nav-bg p-4 rounded-md text-center"
                 onClick={() => navigate("/wallet/Withdraw/AddUSDT")}>
                   <p className="text-center flex justify-center text-4xl gray-50">
                    {" "}
                    <BsPlusSquareDotted />
                  </p>
                  <p className="text-sm gray-text mt-5">Add address</p>
                </div>
             
              )}

              <div className="nav-bg mt-2 p-3 rounded-md pb-10">
                <div className="flex items-center mb-2">
                  <img src={USDt1Img} alt="" className="w-6 mr-2" />{" "}
                  <h3 className="heading-h3 gray-50">Select amount of USDT</h3>
                </div>
                <div className="bg-body flex items-center px-5 py-1 rounded-lg">
                  <span className="color-blue text-lg font-bold">$</span>
                  <input
                    type="number"
                    className="w-full  bg-body  p-2  ps-6 flex items-center  focus:outline-none color-blue placeholder:text-sm placeholder:text-[#9d9d9d]"
                    placeholder="Please enter withdrawal amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
                {/* <div className="bg-body flex items-center px-5 py-1 rounded-lg mt-3">
                  <img src={USDt1Img} alt="" className="w-5" />
                  <input
                    type="number"
                    className="w-full  bg-body  p-2  ps-6 flex items-center  focus:outline-none color-blue placeholder:text-sm placeholder:text-[#9d9d9d]"
                    placeholder="Please enter USDT amount"
                    value={Number(Number(amount)).toFixed(2)}
                    onChange={(e) => setAmount(e.target)}
                  />
                </div> */}

                <div className="flex justify-between mt-2">
                  <p className="fs-sm gray-100 color-blue">
                    Withdrawable balance{" "}
                    <span className="color-yellow-200">
                      $
                      {(
                        Number(userInfo?.money_user) - Number(userInfo?.recharge)
                      ).toFixed(2)}
                    </span>
                  </p>
                  <button
                    className="border rounded-md border-[var(--bgblue)] color-blue px-5 py-[2px] fs-sm"
                    onClick={() =>
                      setAmount(
                        Math.round(
                          Number(userInfo?.money_user) -
                            Number(userInfo?.recharge)
                        )
                      )
                    }
                  >
                    All
                  </button>
                </div>

                <button
                  className="blue-linear  w-full rounded-full p-2 mt-4"
                  onClick={() => setOpenPopup(true)}
                >
                  Withdraw
                </button>
              </div>
            </>
          )}
        </div>

        <div className="nav-bg px-2 pb-5 rounded-b-md">
          <ul className="border border-[#009afe] p-2 rounded-md">
            <li className=" flex">
              <FaSquare className="rotate-45 text-[7px] color-blue mr-2 mt-[2px]" />
              <p className="fs-sm gray-100  leading-[18px]">
                Need to bet{" "}
                <span className="color-red-200">
                  ${Number(getneedtobetData).toFixed(2)}
                </span>{" "}
                to be able to withdraw
              </p>
            </li>
            <li className=" flex mt-2">
              <span>
                <FaSquare className="rotate-45 text-[7px] color-blue mr-2 mt-[2px]" />
              </span>
              <p className="fs-sm gray-100 leading-[18px] ">
                With time <span className="color-red-200">India time 24/7</span>{" "}
              </p>
            </li>
            <li className=" flex mt-2">
              <span>
                <FaSquare className="rotate-45 text-[7px] color-blue mr-2 mt-[2px]" />
              </span>
              <p className="fs-sm gray-100 leading-[18px]">
                Inday Remaining Withdrawal Times{" "}
                <span className="color-red-200">2</span>{" "}
              </p>
            </li>
            <li className=" flex mt-2">
              <span>
                <FaSquare className="rotate-45 text-[7px]  color-blue mr-2 mt-[2px]" />
              </span>
              <p className="fs-sm gray-100 leading-[18px] ">
                Withdrawal amount range{" "}
                <span className="color-red-200">
                  {activeTab === "USDT" ? "$10-$100,000" : "₹110.00-₹5000.00"}{" "}
                </span>{" "}
              </p>
            </li>
            <li className="flex mt-2">
              <span>
                <FaSquare className="rotate-45 text-[7px]  color-blue mr-2 mt-[2px]" />
              </span>
              <p className="fs-sm gray-100 leading-[18px] ">
                {" "}
                Please confirm your beneficial account information before
                withdrawing. If your information is incorrect, our company will
                not be liable for the amount of loss
              </p>
            </li>
            <li className=" flex mt-2">
              <span>
                <FaSquare className="rotate-45 text-[7px]  color-blue mr-2 mt-[2px]" />
              </span>
              <p className="fs-sm gray-100 leading-[18px] ">
                {" "}
                If your beneficial information is incorrect, please contact
                customer service
              </p>
            </li>
          </ul>
        </div>
      </div>

      <div className={openPopup ? "overlay-section block" : "hidden"}></div>
      <div className={showPopup ? "overlay-section block" : "hidden"}></div>

      <div
        className={`bg-popup  items-center transition ease-in-out delay-150 justify-center z-10 fixed bottom-0 rounded-t-md filter-section w-[25rem] ${
          openPopup ? "flex" : "hidden"
        }`}
      >
        <div className=" rounded-t-lg  overflow-hidden w-full ">
          <div className="container-section mb-5 mt-4 px-2">
            <h3 className="heading-h3 flex items-center font-sans ms-1 gray-5">
              <BsShieldFillCheck className="color-blue-500 text-xl mr-2" />{" "}
              Security verification
            </h3>

            <div className="mt-4">
              <div className="flex items-center">
                <span>
                  <TbLockFilled className="color-blue-500 text-2xl" />
                </span>
                <label htmlFor="" className="font-sans ms-1 gray-50 mb-2">
                  Password
                </label>
              </div>
              <div className="mt-3 flex justify-between relative mb-3">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  className="w-full  nav-bg border border-slate-900 rounded-lg p-2 py-3 focus:border-slate-700 ps-6 flex items-center focus:border focus:outline-none  placeholder:text-sm placeholder:text-slate-500"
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

            <p className="text-sm color-red-200 py-2">
              Please secure your balance, please enter your password{" "}
            </p>
            <Link to={userInfo?.telegram} className="gray-50 text-sm">
              Customer care service
            </Link>
          </div>

          <div className="flex justify-between items-center">
            <button
              className="bg-color-l w-[40%] p-2"
              onClick={() => setOpenPopup(false)}
            >
              Return
            </button>
            <button
              className={` w-[60%] p-2 
             bgs-blue-500
              `}
              disabled={isDisabled}
              onClick={withdrawSubmit}
            >
              Confirm Withdrawal
            </button>
          </div>
        </div>
      </div>

      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-gray-800 p-6 px-10 rounded-lg text-center">
            <BsCheckCircleFill className="mx-auto color-blue-500" size={80} />
            <h2 className="text-white font-semibold text-xl mt-4">
              Withdrawal request successful
            </h2>
            <p className="text-sm gray-50 pt-2">
              We will complete the withdrawal with 2 hours
            </p>
            <p className="text-sm gray-50">Please wait petiently...</p>
            <div className="mt-6 gap-3 flex flex-col">
              <button
                onClick={() => setShowPopup(false)}
                className="px-4 py-2 bg-[#4572cd] font-medium text-white rounded-full"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      <div className={`place-bet-popup ${betAlert ? "active" : ""}`}>
        <div className="text-sm">{successMessage} </div>
      </div>
      <CopyCopmponent copyPopup={copyPopup} message="Refesh successfully" />
    </>
  );
};

export default Withdraw;
