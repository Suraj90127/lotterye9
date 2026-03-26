import React, { useEffect, useState } from "react";
import AvatarImg from "../../assets/avatar5.png";
import { AiFillExclamationCircle } from "react-icons/ai";
import { PiChartBarFill, PiCopySimpleLight } from "react-icons/pi";
import VIPIcon from "../../assets/vip.png";
import Layout from "../../layout/Layout";
import { Link, useLocation, useNavigate } from "react-router-dom";

import RefereshImg from "../../assets/refresh.png";
import VaulIcon from "../../assets/vaul.png";
import GameHistory from "../../assets/gamehistoryIcon.png";
import TransactionHistory from "../../assets/transactionIcon.png";
import DepositHistory from "../../assets/depositHistoryIcon.png";
import WithdrawHistory from "../../assets/withdrawHistoryicon.png";

import { IoIosArrowForward } from "react-icons/io";

import { BiLogOutCircle } from "react-icons/bi";
import CopyCopmponent from "../../components/CopyCopmponent";
import { useDispatch, useSelector } from "react-redux";
import {
  logouts,
  user_reset,
  userDetail,
} from "../../store/reducer/authReducer";

import { AvatarData, VIPImg } from "./AvatarData";
import Loader from "../../components/Loader";
import TranslateComponent from "./TranslateComponent";
import { FaWallet } from "react-icons/fa6";
import { walletList } from "../../store/reducer/safeReducer";
import Cookies from "js-cookie";
const Main = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { walletList2 } = useSelector((state) => state.safe);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [refesh, setRefesh] = useState(false);
  const [copyPopup, setCopyPopup] = useState(false);

  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setRefesh(false);
    }, 4000);
  });

  const handleLogout = () => {
    dispatch(logouts());

    dispatch(user_reset());
    navigate("/login");

    document.cookie.split(";").forEach((cookie) => {
      const name = cookie.split("=")[0].trim(); // Get cookie name
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname}`;
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`; // Delete for root path
    });

    setShowPopup(false);
    if (!userInfo) {
      navigate("/login");
    }
  };

  const copyToClipCode = () => {
    navigator.clipboard
      .writeText(userInfo.id_user)
      .then(() => {
        setCopyPopup(true);
        setTimeout(() => {
          setCopyPopup(false);
        }, 1500);
      })
      .catch((err) => {
        console.error("Failed to copy the text: ", err);
      });
  };
  const handleRefesh = () => {
    dispatch(userDetail());
    setRefesh(true);
    // dispatch(user_reset())
  };
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    dispatch(walletList());
  }, [dispatch]);

  return (
    <Layout>
      <div className="blue-linear py-7 pb-32 rounded-b-[60px]">
        <div className="container-section">
          <div className="flex items-center">
            <img
              src={AvatarData[userInfo?.userPhoto]}
              alt=""
              loading="lazy"
              className="w-14 rounded-full h-14"
              onClick={() => navigate("/main/avatar")}
            />
            <div className="ms-2">
              <h3 className="heaing-h3 flex items-center text-md">
                {userInfo?.name_user}{" "}
                <img
                  src={VIPImg[userInfo?.vip_level]}
                  alt=""
                  loading="lazy"
                  className="w-10  "
                />
              </h3>
              <div className="bg-yellow text-[12px] justify-between items-center px-2 rounded-full inline-flex">
                <span>UID</span>
                <span className="px-3">|</span>
                <span>{userInfo?.id_user}</span>
                <span className="ps-2" onClick={copyToClipCode}>
                  <PiCopySimpleLight />
                </span>
              </div>
              <p className="fs-sm mt-1">
                Last login: {localStorage.getItem("currentDate")}
              </p>
            </div>
          </div>
        </div>
      </div>
      <TranslateComponent />

      {!userInfo && <Loader />}
      <div className="container-section relative mt-[-100px]">
        <div className="bg-color-l p-3 rounded-lg pb-3">
          <div className="flex justify-between">
            <div className=" border-b pb-3 border-gray-600">
              <p className="gray-100 text-sm">Total balance</p>
              <div className="flex items-center ms-2 mt-2">
                <h3 className="heaing-h3 text-md font-bold">
                  $
                  {userInfo?.money_user
                    ? Number(userInfo?.money_user).toFixed(2)
                    : 0}
                </h3>
                <img
                  src={RefereshImg}
                  alt=""
                  loading="lazy"
                  onClick={handleRefesh}
                  className="w-5 ms-2 mb-[2px]"
                />
              </div>
            </div>
            <Link to={"/promotion"}>
              <div className="">
                <button className="blue-linear2 px-4 py-1 rounded-full">
                  Promotion
                </button>
              </div>
            </Link>
          </div>
          <div className="flex justify-between mt-4 mx-2">
            <div
              onClick={() => navigate("/wallet")}
              className=" cursor-pointer flex flex-col items-center justify-center"
            >
              <FaWallet className="size-6 text-[#5c83f4]" />
              <p className="text-sm gray-50 text-center mt-2 font-semibold">
                CCPAY
              </p>
            </div>
            <div
              onClick={() => navigate("/wallet/Recharge")}
              className=" cursor-pointer flex flex-col items-center justify-center"
            >
              <svg data-v-7d799898="" class="svg-icon icon-rechargeIcon size-8">
                <use href="#icon-rechargeIcon"></use>
              </svg>
              <p className="text-sm gray-50 text-center mt-2 font-semibold">
                Deposit
              </p>
            </div>
            <div
              onClick={() => navigate("/wallet/Withdraw")}
              className="flex flex-col items-center justify-center  cursor-pointer"
            >
              <svg
                data-v-7d799898=""
                class="svg-icon icon-widthdrawBlue size-8"
              >
                <use href="#icon-widthdrawBlue"></use>
              </svg>
              <p className="text-sm gray-50 text-center mt-2 font-semibold">
                Withdraw
              </p>
            </div>
            <div
              onClick={() => navigate("/vip")}
              className="flex flex-col items-center justify-center cursor-pointer"
            >
              <svg data-v-7d799898="" class="svg-icon icon-VipIcon size-8">
                <use href="#icon-VipIcon"></use>
              </svg>
              <p className="text-sm gray-50 text-center mt-2 font-semibold">
                VIP
              </p>
            </div>
          </div>
        </div>

        <div
          className="bg-home-lg rounded-md flex items-center p-2 py-4 mt-4"
          onClick={() => navigate("/main/StrongBox")}
        >
          <img src={VaulIcon} alt="" loading="lazy" className="w-10 h-10" />
          <div className="ms-2 ">
            <div className="flex justify-between items-center">
              <h3 className="heading-h3 text-lg font-bold">Safe</h3>
              <div className="flex items-center justify-center">
                <h3 className="bg-yellow text-sm justify-between items-center px-2 rounded-full inline-flex">
                  ${userInfo?.safe_wallet}
                </h3>
                <span>
                  <IoIosArrowForward className="gray-50 text-base" />
                </span>
              </div>
            </div>
            <p className="fs-sm gray-50">
              Daily rate 0.1%+VIP extra income safe, calculate every 1 minute
            </p>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-2 mt-3">
          <div
            className="col-span-6 nav-bg p-3 py-4  rounded-md flex items-center"
            onClick={() => navigate("/main/BetRecors")}
          >
            <img src={GameHistory} alt="" loading="lazy" className="w-7" />
            <div className="ms-2">
              <h3 className="heaing-h3 gray-100 font-semibold leading-4 text-sm">
                Game History
              </h3>
              <p className="fs-sm gray-50  leading-4">My game history</p>
            </div>
          </div>
          <div
            className="col-span-6 nav-bg p-3 py-4 rounded-md flex items-center"
            onClick={() => navigate("/wallet/TransAction")}
          >
            <img
              src={TransactionHistory}
              alt=""
              loading="lazy"
              className="w-7"
            />
            <div className="ms-2">
              <h3 className="heaing-h3 gray-100 font-semibold leading-4 text-sm">
                Transaction
              </h3>
              <p className="fs-sm gray-50 leading-4">My transaction history</p>
            </div>
          </div>
          <div
            className="col-span-6 nav-bg p-3 py-4 rounded-md flex items-center"
            onClick={() => navigate("/wallet/RechargeHistory")}
          >
            <img src={DepositHistory} alt="" loading="lazy" className="w-7" />
            <div className="ms-2">
              <h3 className="heaing-h3 gray-100 font-semibold leading-4 text-sm">
                Deposit
              </h3>
              <p className="fs-sm gray-50 leading-4">My deposit history</p>
            </div>
          </div>
          <div
            className="col-span-6 nav-bg p-3 py-4 rounded-md flex items-center"
            onClick={() => navigate("/wallet/WithdrawalHistory")}
          >
            <img src={WithdrawHistory} alt="" loading="lazy" className="w-7" />
            <div className="ms-2">
              <h3 className="heaing-h3 gray-100 font-semibold leading-4">
                Withdraw
              </h3>
              <p className="fs-sm gray-50 leading-4">My withdraw history</p>
            </div>
          </div>
        </div>
      </div>

      {/* game notification section */}
      <div className="container-section">
        <ul className="bg-light mt-5 rounded-lg divide-y divide-[#3e3f3f] ...">
          <li
            className="flex justify-between items-center p-3 py-4"
            onClick={() => navigate("/home/Messages")}
          >
            <div className="flex items-center">
              <svg
                data-v-a30d19b1=""
                class="svg-icon icon-notification size-7 color-l"
              >
                <use href="#icon-notification"></use>
              </svg>
              <span className="text-sm font-medium ml-2">Notification</span>
            </div>
            <div className="flex items-center">
              <h5 className="mr-2 bg-red-600  rounded-full w-5 h-5 flex items-center text-center justify-center  px-3">
                1
              </h5>
              <IoIosArrowForward className="text-sm font-thin gray-100" />
            </div>
          </li>
          {/* <hr className="border"/> */}
          <li
            className="flex justify-between items-center p-3 py-4"
            onClick={() => navigate("/main/RedeemGift")}
          >
            <div className="flex items-center">
              <svg data-v-a30d19b1="" class="svg-icon icon-gifts size-7">
                <use href="#icon-gifts"></use>
              </svg>
              <span className="text-sm font-medium ml-2">Gifts</span>
            </div>
            <div>
              <IoIosArrowForward className="text-sm font-thin gray-100" />
            </div>
          </li>
          <li
            className="flex justify-between items-center p-3 py-4"
            onClick={() => navigate("/main/GameStats")}
          >
            <div className="flex items-center">
              <svg data-v-a30d19b1="" class="svg-icon icon-statsIcon size-7">
                <use href="#icon-statsIcon"></use>
              </svg>
              <span className="text-sm font-medium ml-2">Games statistics</span>
            </div>
            <div>
              <IoIosArrowForward className="text-sm font-thin gray-100" />
            </div>
          </li>
          {/* onClick={() => navigate("/main/Language")} */}
          <li className="flex justify-between items-center p-3 py-4">
            <div className="flex items-center">
              <svg data-v-a30d19b1="" class="svg-icon icon-language size-7">
                <use href="#icon-language"></use>
              </svg>
              <span className="text-sm font-medium ml-2">Language</span>
            </div>
            <div className="flex items-center">
              <span className="text-sm font-medium mr-1">English</span>
              <IoIosArrowForward className="text-sm font-thin gray-100" />
            </div>
          </li>
        </ul>
      </div>

      <div className="container-section mt-4">
        <div className="nav-bg p-3 rounded-lg pb-5">
          <h3 className="heading-h3 gray-50 font-medium mb-2 ">
            Service center
          </h3>
          <div className="grid grid-cols-12 gap-2">
            <div
              className="col-span-4  flex flex-col justify-center items-center ms-2 mt-2"
              onClick={() => navigate("/main/SettingCenter")}
            >
              <svg
                data-v-159bf81f=""
                class="svg-icon icon-settingCenter size-7"
              >
                <use href="#icon-settingCenter"></use>
              </svg>
              <p className="gray-100 text-sm">Setting</p>
            </div>
            <div
              className="col-span-4  flex flex-col justify-center items-center ms-2 mt-2"
              onClick={() => navigate("/main/Feedback")}
            >
              <svg data-v-159bf81f="" class="svg-icon icon-feedback size-7">
                <use href="#icon-feedback"></use>
              </svg>
              <p className="gray-100 text-sm">Feedback</p>
            </div>
            <div
              className="col-span-4  flex flex-col justify-center items-center ms-2 mt-2"
              onClick={() => navigate("/main/Notification")}
            >
              <svg
                data-v-159bf81f=""
                class="svg-icon icon-notificationCenter size-7"
              >
                <use href="#icon-notificationCenter"></use>
              </svg>
              <p className="gray-100 text-sm">Notification</p>
            </div>
            <Link
              className="col-span-4  flex flex-col justify-center items-center ms-2 mt-2"
              to={`https://h5-worker-support.bdg-club.com?token=${Cookies.get(
                "auth"
              )}`}
            >
              <svg data-v-159bf81f="" class="svg-icon icon-serverTicket size-7">
                <use href="#icon-serverTicket"></use>
              </svg>
              <p className="gray-100 text-sm text-center">Customer service</p>
            </Link>
            <div className="col-span-4  flex flex-col justify-center items-center ms-2 mt-2">
              <svg data-v-159bf81f="" class="svg-icon icon-guide size-7">
                <use href="#icon-guide"></use>
              </svg>
              <p className="gray-100 text-sm text-center">Beginner's guide</p>
            </div>
            <div
              className="col-span-4  flex flex-col justify-center items-center ms-2 mt-2"
              onClick={() => navigate("/main/About")}
            >
              <svg data-v-159bf81f="" class="svg-icon icon-about size-7">
                <use href="#icon-about"></use>
              </svg>
              <p className="gray-100 text-sm">About us</p>
            </div>
          </div>
        </div>

        <button
          className="border flex  color-l font-normal  justify-center items-center border-[var(--bg-color-l)] w-[100%] rounded-full p-2 mt-6"
          onClick={() => setShowPopup(true)}
        >
          {" "}
          <BiLogOutCircle className="rotate-90 text-md mr-2" /> Log Out
        </button>

        {showPopup && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="nav-bg p-6 px-10 rounded-lg text-center">
              <AiFillExclamationCircle
                className="mx-auto text-[#fb5b5b]"
                size={80}
              />
              <h2 className="text-white font-semibold text-xl mt-4">
                Do you want to log out?
              </h2>
              <div className="mt-6 gap-3 flex flex-col">
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 blue-linear font-medium text-white rounded-full"
                >
                  Confirm
                </button>
                <button
                  onClick={() => setShowPopup(false)}
                  className="px-4 py-2 border border-[var(--bg-color-l)] font-medium color-l rounded-full"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <CopyCopmponent copyPopup={copyPopup} message="Copy successful" />
      <CopyCopmponent copyPopup={refesh} message="Refesh successfully" />
    </Layout>
  );
};

export default Main;
