import React, { Fragment, useEffect, useState } from "react";
import Wallet from "../../assets/balance.png";
import RefereshImg from "../../assets/refresh.png";
import { IoIosArrowBack, IoMdWallet } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import EWalletIcon from "../../assets/e-wallet.png";
import PaytmIcon from "../../assets/paytm.jpg";
import UpiIcon from "../../assets/upi.png";
import USDt1Img from "../../assets/usdt.png";
import bonus from "../../assets/gift.png";

import UsdtIcon from "../../assets/usdt.png";
import { GiSwipeCard, GiWhiteBook } from "react-icons/gi";
import { FaSquare } from "react-icons/fa";
import CopyCopmponent from "../../components/CopyCopmponent";
import {
  bannerGet,
  recharge,
  userDetail,
  zilpayRecharge,
} from "../../store/reducer/authReducer";
import { useDispatch, useSelector } from "react-redux";
import AlertCopmponent from "../../components/AlertComponent";
export default function Recharge() {
  const { userInfo, loader, bannergetData } = useSelector(
    (state) => state.auth
  );
  const dispatch = useDispatch();
  const [amount, setAmount] = useState();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("USDT");
  const [activeTab2, setActiveTab2] = useState("Upay-USDT");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copyPopup, setCopyPopup] = useState(false);
  const [alerts, setAlerts] = useState(false);
  const [alertsuccess, setAlertsuccess] = useState(false);
  const [coming, setComing] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const tabs = [
    // { label: "E-Wallet", Icons: EWalletIcon, g: true },
    // { label: "Paytm x QR", Icons: PaytmIcon, g: true },
    // { label: "UPI x QR", Icons: UpiIcon, g: true },
    { label: "USDT", Icons: UsdtIcon, g: true },
  ];

  useEffect(() => {
    setTimeout(() => {
      setComing(false);
    }, 4000);
  });

  const handleSubmit = async () => {
    const type = "UPI";
    const formData = new FormData();
    formData.append("amount", amount);
    formData.append("type", type);
    formData.append("tab", activeTab);

    if (activeTab === "E-Wallet") {
      if (bannergetData?.chennal?.status1 == 1) {
        if (amount > 199) {
          dispatch(recharge(formData)).then((res) => {
            setSuccessMessage(res.payload.message);
            if (res.payload.status) {
              setAlertsuccess(true);
              navigate("/wallet/Recharge/pay");
            } else {
              setAlerts(true);
            }
            setTimeout(() => {
              setSuccessMessage("");
            }, 3000);
          });
        }
      } else {
        dispatch(zilpayRecharge({ amount, type })).then((res) => {
          setSuccessMessage(res.payload.message);
          if (res.payload.status) {
            setAlertsuccess(true);
            const urls = res.payload.data.url;
            window.open(urls, "_blank");
          } else {
            setAlerts(true);
          }
          setTimeout(() => {
            setSuccessMessage("");
          }, 3000);
        });
      }
    } else if (activeTab === "Paytm x QR") {
      if (bannergetData?.chennal?.status2 == 1) {
        if (amount > 199) {
          dispatch(recharge(formData)).then((res) => {
            setSuccessMessage(res.payload.message);
            if (res.payload.status) {
              setAlertsuccess(true);
              navigate("/wallet/Recharge/pay2");
            } else {
              setAlerts(true);
            }
            setTimeout(() => {
              setSuccessMessage("");
            }, 3000);
          });
        }
      } else {
        dispatch(zilpayRecharge({ amount, type })).then((res) => {
          setSuccessMessage(res.payload.message);
          if (res.payload.status) {
            setAlertsuccess(true);
            const urls = res.payload.data.url;
            window.open(urls, "_blank");
          } else {
            setAlerts(true);
          }
          setTimeout(() => {
            setSuccessMessage("");
          }, 3000);
        });
      }
    } else {
      if (bannergetData?.chennal?.status3 == 1) {
        if (amount > 199) {
          dispatch(recharge(formData)).then((res) => {
            setSuccessMessage(res.payload.message);
            if (res.payload.status) {
              setAlertsuccess(true);
              navigate("/wallet/Recharge/pay3");
            } else {
              setAlerts(true);
            }
            setTimeout(() => {
              setSuccessMessage("");
            }, 3000);
          });
        }
      } else {
        dispatch(zilpayRecharge({ amount, type })).then((res) => {
          setSuccessMessage(res.payload.message);
          if (res.payload.status) {
            setAlertsuccess(true);
            const urls = res.payload.data.url;
            window.open(urls, "_blank");
          } else {
            setAlerts(true);
          }
          setTimeout(() => {
            setSuccessMessage("");
          }, 3000);
        });
      }
    }

    // dispatch(recharge(formData)).then((res) => {
    //   setSuccessMessage(res.payload.message)
    //   if (res.payload.status) {
    //     setAlertsuccess(true)
    //     if (activeTab === "E-Wallet") {
    //       navigate("/wallet/Recharge/pay")
    //     } else if (activeTab === "Paytm x QR") {
    //       navigate("/wallet/Recharge/pay2")
    //     } else if (activeTab === "UPI x QR") {
    //       navigate("/wallet/Recharge/pay3")
    //     }

    //   } else {
    //     setAlerts(true)
    //   }
    //   setTimeout(() => {
    //     setSuccessMessage("")
    //   }, 3000);
    // })
  };

  const handleSubmitUSDT = async () => {
    const type = "USDT";
    const formData = new FormData();
    // formData.append("amount", amount * 93);
    formData.append("amount", amount);
    formData.append("type", type);
    formData.append("tab", activeTab);

    if (amount >= 3) {
      dispatch(recharge(formData)).then((res) => {
        setSuccessMessage(res.payload.message);
        if (res.payload.status) {
          setAlertsuccess(true);
          if (activeTab2 === "Upay-USDT") {
            navigate("/wallet/Recharge/usdt");
          } else {
            navigate("/wallet/Recharge/usdt2");
          }
        } else {
          setAlerts(true);
        }
        setTimeout(() => {
          setSuccessMessage("");
        }, 3000);
      });
    }
  };

  const handleRefesh = () => {
    setCopyPopup(true);
    dispatch(userDetail());
    setTimeout(() => {
      setCopyPopup(false);
    }, 1500);
  };
  useEffect(() => {
    dispatch(userDetail());
    dispatch(bannerGet());
    setTimeout(() => {
      setAlerts(false);
      setAlertsuccess(false);
    }, 2000);
  }, [dispatch, userInfo?.length, successMessage, alerts, alertsuccess]);

  return (
    <>
      <div className="nav-bg p-1 py-3 sticky top-0 z-10">
        <div className="container-section flex  items-center relative">
          <button className="absolute">
            <Link to={"/wallet"}>
              {" "}
              <IoIosArrowBack className="text-xl" />
            </Link>
          </button>
          <h1 className="heading-h1 text-center flex justify-center items-center m-auto">
            Deposit
          </h1>
          <p className="absolute right-1">
            <Link className="fs-sm gray-50" to={"/wallet/RechargeHistory"}>
              Deposit history
            </Link>
          </p>
        </div>
      </div>

      <div className="container-section mt-2  text-white ">
        <div className="total-img p-4 mb-4 rounded-xl">
          <div className="flex items-center">
            <img src={Wallet} alt="" className="w-4 mr-2 mb-[2px]" />
            <p className="fs-sm black-2">Balance</p>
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

        <div className="grid grid-cols-12 gap-2 ">
          {tabs.map((tab) => (
            <button
              key={tab.label}
              className={`col-span-3 py-3 text-sm relative flex justify-center flex-col items-center rounded ${
                activeTab === tab.label
                  ? "blue-linear black-2"
                  : "nav-bg gray-50"
              }`}
              onClick={() => {
                setActiveTab(tab.label); // Update the active tab
                setActiveIndex(0); // Reset index to 0
                const firstChannel = channels.find(
                  (channel) => channel.label === tab.label
                ); // Find the matching channel
                if (firstChannel && firstChannel.channelItem.length > 0) {
                  setActiveTab2(firstChannel.channelItem[0].label); // Update setActiveTab2 to the first item's label
                }
              }}
            >
              <img src={tab.Icons} alt="" className="w-10" />
              <span> {tab.label}</span>

              {tab.g && (
                <>
                  <span
                    className="absolute top-0 w-[37px] h-[35px] right-0 bg-cover bg-center text-white text-[11px] pt-[10px]  "
                    style={{ backgroundImage: `url(${bonus})` }}
                  >
                    {tab.label === "USDT" ? "10%" : "5%"}
                  </span>
                </>
              )}
            </button>
          ))}
          <button
            onClick={() => setComing(true)}
            className={`col-span-3 py-3 text-sm relative flex justify-center flex-col items-center rounded nav-bg gray-100`}
          >
            <img
              src="https://i.ibb.co/LdC45jvZ/214362.png"
              alt=""
              className="w-10"
            />
            <span>CCPAY</span>
          </button>
        </div>
        <div className="mt-4">
          <>
            <div className="nav-bg  p-2 py-3 pb-5 rounded-lg">
              <h2 className="text-lg mb-2 flex items-center black-2">
                <GiSwipeCard className="black-2 border-b border-blue-500 mr-2" />{" "}
                Select channel
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {channels.map(
                  (channel, i) =>
                    activeTab === channel.label && (
                      <Fragment key={i}>
                        {channel.channelItem.map((item, index) => (
                          <div
                            key={index}
                            className={` p-2 rounded-md cursor-pointer ${
                              index === activeIndex
                                ? "blue-linear black-2"
                                : "sheet-nav-bg gray-50"
                            } `}
                            onClick={() => {
                              setActiveTab2(item.label);
                              setActiveIndex(index);
                            }}
                          >
                            <p className={` text-base  `}>{item.label} </p>
                            <p className={`text-base  `}>
                              Balance: {item.balance}
                            </p>
                          </div>
                        ))}
                      </Fragment>
                    )
                )}
              </div>
            </div>
            {activeTab === "USDT" ? (
              <div className="nav-bg p-2 py-3 pb-5 mt-4 rounded-lg">
                <h2 className="text-lg mb-2 flex items-center gray-50">
                  <IoMdWallet className="black-2 text-lg mr-2" /> Select amount
                  of USDT
                </h2>
                <div className="grid grid-cols-12 gap-2">
                  {channels.map((channel, i) => (
                    <Fragment key={i}>
                      {channel.channelItem.map(
                        (item, index) =>
                          activeTab2 === item.label && (
                            <Fragment key={index}>
                              {item.depositAmount.map((data, index2) => (
                                <button
                                  key={index2}
                                  className={`flex items-center justify-center col-span-4 p-2 rounded font-semibold  ${
                                    amount == data.am
                                      ? "blue-linear black-2"
                                      : "border black-2 sky-border"
                                  }`}
                                  onClick={() => setAmount(data.am)}
                                >
                                  <img
                                    src={USDt1Img}
                                    alt=""
                                    className="w-5 mr-2"
                                  />{" "}
                                  {data.am >= 1000
                                    ? `${data.am / 1000}k`
                                    : data.am}
                                </button>
                              ))}
                            </Fragment>
                          )
                      )}
                    </Fragment>
                  ))}
                </div>

                <div className="bg-body flex items-center px-5 py-1 rounded-lg mt-4">
                  <img src={USDt1Img} alt="" className="w-5" />

                  <input
                    type="number"
                    className="w-full  bg-body  p-2  ps-6 flex items-center  focus:outline-none black-2 placeholder:text-sm placeholder:text-[#ea8b12]"
                    placeholder="Please enter USDT amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
                {/* <div className="bg-body flex items-center px-5 py-1 rounded-lg mt-3">
                  <span className="black-2 text-lg font-bold">$</span>
                  <input
                    type="number"
                    className="w-full  bg-body  p-2  ps-6 flex items-center  focus:outline-none black-2 placeholder:text-sm placeholder:text-[#ea8b12]"
                    placeholder="Please enter deposit amount"
                    value={Number(Number(amount) * 93).toFixed(2)}
                    onChange={(e) => setAmount(e.target)}
                  />
                </div> */}

                <button
                  className={`  w-full rounded-full p-2 mt-4  ${
                    amount >= 3 ? "blue-linear black-2" : "bg-gray-400 gray-50"
                  }`}
                  disabled={loader ? true : false}
                  onClick={handleSubmitUSDT}
                >
                  Deposit
                </button>
              </div>
            ) : (
              <div className="nav-bg p-2 py-3 pb-5 mt-4 rounded-lg">
                <h2 className="text-lg mb-2 flex items-center gray-50">
                  <IoMdWallet className="black-2 text-lg mr-2" /> Deposit amount
                </h2>
                <div className="grid grid-cols-12 gap-2">
                  {channels.map((channel, i) => (
                    <Fragment key={i}>
                      {channel.channelItem.map(
                        (item, index) =>
                          activeTab2 === item.label && (
                            <Fragment key={index}>
                              {item.depositAmount.map((data, index2) => (
                                <button
                                  key={index2}
                                  className={` col-span-4 p-2 rounded font-semibold  ${
                                    amount == data.am
                                      ? "blue-linear black-2"
                                      : "border black-2 sky-border"
                                  }`}
                                  onClick={() => setAmount(data.am)}
                                >
                                  <span
                                    className={` mx-2 ${
                                      amount == data.am
                                        ? "text-white"
                                        : "gray-color"
                                    } `}
                                  >
                                    ₹
                                  </span>{" "}
                                  {data.am >= 1000
                                    ? `${data.am / 1000}k`
                                    : data.am}
                                </button>
                              ))}
                            </Fragment>
                          )
                      )}
                    </Fragment>
                  ))}
                </div>

                <div className="bg-body flex items-center mt-4 px-5 py-1 rounded-full">
                  <span className="black-2 text-lg font-bold ">₹</span>{" "}
                  <span className="border-r border-[var(--sheet-nav-bg)] ml-2 w-2 h-4"></span>
                  <input
                    type="number"
                    className="w-full  bg-body p-2  ps-6 flex items-center  focus:outline-none black-2 placeholder:text-sm placeholder:text-[#9d9d9d]"
                    placeholder="Please enter the amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>

                <button
                  className={`  w-full rounded-full p-2 mt-4  ${
                    amount > 190 ? "blue-linear black-2" : "bg-gray-400 black-2"
                  }`}
                  disabled={loader ? true : false}
                  onClick={handleSubmit}
                >
                  Deposit
                </button>
              </div>
            )}
          </>
        </div>

        <div className="nav-bg mt-5 p-2 py-3 ">
          <h3 className="headinng-h3 flex gray-50 text-lg mb-2">
            <GiWhiteBook className="black-2 mt-[2px] mr-1 text-lg" />
            Recharge instructions
          </h3>
          <ul className="border border-[var(--sheet-nav-bg)] p-3 rounded-lg">
            <li className=" flex mt-2">
              <span>
                <FaSquare className="rotate-45 text-[7px] black-2 mr-2 mt-[2px]" />
              </span>
              <p className="text-sm gray-100 leading-[18px] ">
                If the transfer time is up, please fill out the deposit from
                again.
              </p>
            </li>
            <li className=" flex mt-2">
              <span>
                <FaSquare className="rotate-45 text-[7px] black-2 mr-2 mt-[2px]" />
              </span>
              <p className="text-sm gray-100 leading-[18px] ">
                The transfer amount must match the order you created, otherwise
                the money cannot be credited successfully.
              </p>
            </li>
            <li className=" flex mt-2">
              <span>
                <FaSquare className="rotate-45 text-[7px] black-2 mr-2 mt-[2px]" />
              </span>
              <p className="text-sm gray-100 leading-[18px] ">
                If you transfer the wrong amount, our company will not be
                responsible for the lost amount!
              </p>
            </li>
            <li className=" flex mt-2">
              <span>
                <FaSquare className="rotate-45 text-[7px] black-2 mr-2 mt-[2px]" />
              </span>
              <p className="text-sm gray-100 leading-[18px] ">
                Note: do not cancel the depsot order after the money has bess
                transferred.
              </p>
            </li>
          </ul>
        </div>
      </div>

      <CopyCopmponent copyPopup={copyPopup} message="Refesh successfully" />
      <CopyCopmponent copyPopup={coming} message="Coming Soon" />

      <div className={`place-bet-popup ${alertsuccess ? "active" : ""}`}>
        <div className="text-sm">{successMessage}</div>
      </div>

      <AlertCopmponent alertPopup={alerts} message={successMessage} />
    </>
  );
}

const channels = [
  // {
  //   label: "E-Wallet",
  //   channelItem: [
  //     {
  //       label: "LuckyPay-APP",
  //       balance: "200 - 50K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //         {
  //           am: 100000,
  //         },
  //       ],
  //     },
  //     {
  //       label: "RsPayINR",
  //       balance: "200 - 50K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },

  //         {
  //           am: 20000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //       ],
  //     },
  //     {
  //       label: "OoPay APP",
  //       balance: "200 - 50K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 20000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //       ],
  //     },
  //     {
  //       label: "TBIndia-INR",
  //       balance: "200 - 10K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 2000,
  //         },
  //         {
  //           am: 5000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //       ],
  //     },
  //     {
  //       label: "FunPay - APP",
  //       balance: "200 - 50K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //         {
  //           am: 100000,
  //         },
  //       ],
  //     },
  //     {
  //       label: "Super-APPpay",
  //       balance: "200 - 50K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 5000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //       ],
  //     },
  //     {
  //       label: "HappyPayINR2app",
  //       balance: "200 - 50K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 2000,
  //         },
  //         {
  //           am: 5000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //       ],
  //     },
  //     {
  //       label: "HappyPayINR2-app",
  //       balance: "200 - 50K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 2000,
  //         },
  //         {
  //           am: 5000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //       ],
  //     },
  //     {
  //       label: "7days-APP",
  //       balance: "200 - 100K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //         {
  //           am: 100000,
  //         },
  //       ],
  //     },
  //   ],
  // },
  // {
  //   label: "Paytm x QR",
  //   channelItem: [
  //     {
  //       label: "FunPay-Paytm x QR",
  //       balance: "200 - 100K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //         {
  //           am: 100000,
  //         },
  //       ],
  //     },
  //     {
  //       label: "LuckyINR-paytm",
  //       balance: "200 - 50K",
  //       depositAmount: [
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 2000,
  //         },
  //         {
  //           am: 5000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 30000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //       ],
  //     },
  //     {
  //       label: "Super-Paytm x QR",
  //       balance: "200 - 50K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 5000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //       ],
  //     },
  //     {
  //       label: "7Days-Paytm x QR",
  //       balance: "200 - 100K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //         {
  //           am: 100000,
  //         },
  //       ],
  //     },
  //   ],
  // },
  // {
  //   label: "UPI x QR",
  //   channelItem: [
  //     {
  //       label: "OoPay-upi",
  //       balance: "200 - 50K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //         {
  //           am: 100000,
  //         },
  //       ],
  //     },
  //     {
  //       label: "OSPayINR-upi",
  //       balance: "200 - 50K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //         {
  //           am: 100000,
  //         },
  //       ],
  //     },
  //     {
  //       label: "Funpay-UPI",
  //       balance: "200 - 50K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //         {
  //           am: 100000,
  //         },
  //       ],
  //     },
  //     {
  //       label: "HappyPayINR2-upi",
  //       balance: "200 - 50K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //         {
  //           am: 100000,
  //         },
  //       ],
  //     },
  //     {
  //       label: "7Days-UPI x QR",
  //       balance: "200 - 50K",
  //       depositAmount: [
  //         {
  //           am: 200,
  //         },
  //         {
  //           am: 1000,
  //         },
  //         {
  //           am: 10000,
  //         },
  //         {
  //           am: 50000,
  //         },
  //         {
  //           am: 100000,
  //         },
  //       ],
  //     },
  //   ],
  // },
  {
    label: "USDT",
    channelItem: [
      {
        label: "Upay-USDT",
        balance: "10 - 100K",
        depositAmount: [
          {
            am: 10,
          },
          {
            am: 30,
          },
          {
            am: 100,
          },
          {
            am: 1000,
          },
          {
            am: 5000,
          },
          {
            am: 10000,
          },
        ],
      },
      {
        label: "Tron-USDT",
        balance: "3 - 100K",
        depositAmount: [
          {
            am: 10,
          },
          {
            am: 50,
          },
          {
            am: 100,
          },
          {
            am: 1000,
          },
          {
            am: 5000,
          },
          {
            am: 10000,
          },
        ],
      },
    ],
  },
];
