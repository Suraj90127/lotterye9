import React, { useEffect, useState } from "react";
import "./promotion.css";
import Layout from "../../layout/Layout";
import {
  PiBookmarksSimpleFill,
  PiCopySimpleLight,
  PiNoteFill,
} from "react-icons/pi";
import { Link } from "react-router-dom";
import { FaBook, FaUsers } from "react-icons/fa";
import { HiMiniCurrencyDollar, HiUsers } from "react-icons/hi2";
import { MdOutlineArrowForwardIos } from "react-icons/md";
import Cookies from "js-cookie";
import promotindataImg from "../../assets/promotiondeal.png";
import CopyCopmponent from "../../components/CopyCopmponent";
import { useDispatch, useSelector } from "react-redux";
import {
  promotions,
  totalCommission,
  randompromotion,
} from "../../store/reducer/authReducer";
import Loader from "../../components/Loader";
const Promotion = () => {
  const { promotionsData, totalCommissionData, userInfo, randompromotionData } =
    useSelector((state) => state.auth);
  const [copyPopup, setCopyPopup] = useState(false);
  const dispatch = useDispatch();
  const currentUrl = window.location.origin;
  const invitationLink = `${currentUrl}/#/register?r_code=${userInfo?.code}`;
  // console.log("object", promotionsData)
  const copyToClipboard = () => {
    navigator.clipboard
      .writeText(invitationLink)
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

  const copyToClipCode = () => {
    navigator.clipboard
      .writeText(userInfo?.code)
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
  useEffect(() => {
    dispatch(promotions());
    dispatch(totalCommission());
    dispatch(randompromotion());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [dispatch]);

  return (
    <Layout>
      {/* this is promotion page design by maxify web solution and developed by Engineer Jitendra kumar */}
      <div className="nav-bg p-1 py-3 sticky top-0 z-30">
        <div className="container-section flex  items-center">
          {/* <button><Link to={"/activity"}>  <IoIosArrowBack className='text-xl' /></Link></button> */}
          <h3 className="heading-h3  text-center flex justify-center items-center m-auto">
            Agency
          </h3>
          <Link to={"/promotion/Subordinate"}>
            <svg data-v-600663f7="" class="svg-icon icon-subordinate size-6">
              <use href="#icon-subordinate"></use>
            </svg>
          </Link>
        </div>
      </div>

      <div className="promotion-banner">
        <div className="flex flex-col justify-center items-center">
          {userInfo?.rank === 5 ? (
            <h3 className="heading-h3 text-2xl">
              {randompromotionData?.commission}
            </h3>
          ) : (
            <h3 className="heading-h3 text-2xl">
              {totalCommissionData?.yesterdayBalance?.toFixed(2) || "0"}
            </h3>
          )}

          <p className="text-sm bg-body rounded-full px-3  pb-[1px] flex items-center justify-center text-center">
            Yesterday's total commission
          </p>
          <p className="fs-sm text-xs">
            Upgrade the level to increase commission income
          </p>

          <div className="promotion-member mt-2 flex items-center nav-bg w-[100%] rounded-lg relative z-10">
            <div className="w-[50%]">
              <div className="bg-[#1e1e3eeb] flex items-center p-1 rounded-tl-lg">
                <svg
                  data-v-6cf5705a=""
                  class="svg-icon icon-directSubordinates size-6"
                >
                  <use href="#icon-directSubordinates"></use>
                </svg>
                <p className="text-sm ms-2 font-normal">Direct subordinates</p>
              </div>

              <div className="flex  items-center justify-center flex-col text-center p-2">
                <div>
                  {userInfo?.rank === 5 ? (
                    <h5 className="heading-h5 text-base">
                      {randompromotionData?.dregister || "0"}
                    </h5>
                  ) : (
                    <h5 className="heading-h5 text-base">
                      {promotionsData?.level1_count
                        ? promotionsData?.level1_count
                        : "0"}
                    </h5>
                  )}
                  <p className=" fs-sm">number of register</p>
                </div>
                <div>
                  {userInfo?.rank === 5 ? (
                    <h5 className="heading-h5 text-base text-green-600">
                      {randompromotionData?.ddeposit || "0"}
                    </h5>
                  ) : (
                    <h5 className="heading-h5 text-green-600 text-base">
                      {promotionsData?.totalDepositCount
                        ? promotionsData?.totalDepositCount
                        : "0"}
                    </h5>
                  )}
                  <p className=" fs-sm">Deposit number</p>
                </div>
                <div>
                  {userInfo?.rank === 5 ? (
                    <h5 className="heading-h5 text-base color-yellow-200">
                      {randompromotionData?.damount || "0"}
                    </h5>
                  ) : (
                    <h5 className="heading-h5 color-yellow-200 text-base">
                      {promotionsData?.totalDepositAmount
                        ? promotionsData?.totalDepositAmount
                        : "0"}
                    </h5>
                  )}
                  <p className=" fs-sm">Deposit amount</p>
                </div>
                <div>
                  {userInfo?.rank === 5 ? (
                    <h5 className="heading-h5 text-base">
                      {randompromotionData?.dfirst || "0"}
                    </h5>
                  ) : (
                    <h5 className="heading-h5 text-base">
                      {promotionsData?.firstDepositCount
                        ? promotionsData?.firstDepositCount
                        : "0"}
                    </h5>
                  )}
                  <p className=" fs-sm">
                    Number of people making first deposit
                  </p>
                </div>
              </div>
            </div>
            <div className="w-[50%] border-l border-slate-800">
              <div className="bg-[#1e1e3eeb] flex items-center p-1 rounded-tr-lg">
                <svg
                  data-v-6cf5705a=""
                  class="svg-icon icon-teamSubordinates size-6"
                >
                  <use href="#icon-teamSubordinates"></use>
                </svg>
                <p className="text-sm ms-2 font-normal">Team subordinates</p>
              </div>
              <div className="flex  items-center justify-center flex-col text-center p-2">
                <div>
                  {userInfo?.rank === 5 ? (
                    <h5 className="heading-h5 text-base">
                      {randompromotionData?.tregister || "0"}
                    </h5>
                  ) : (
                    <h5 className="heading-h5 text-base">
                      {promotionsData?.level2_to_level6count
                        ? promotionsData?.level2_to_level6count
                        : "0"}
                    </h5>
                  )}
                  <p className=" fs-sm">number of register</p>
                </div>
                <div>
                  {userInfo?.rank === 5 ? (
                    <h5 className="heading-h5 text-base text-green-600">
                      {randompromotionData?.tdeposit || "0"}
                    </h5>
                  ) : (
                    <h5 className="heading-h5 text-green-600 text-base">
                      {promotionsData?.level2_to_level6totalDepositCount
                        ? promotionsData?.level2_to_level6totalDepositCount
                        : "0"}
                    </h5>
                  )}
                  <p className=" fs-sm">Deposit number</p>
                </div>
                <div>
                  {userInfo?.rank === 5 ? (
                    <h5 className="heading-h5 text-base color-yellow-200">
                      {randompromotionData?.tamount || "0"}
                    </h5>
                  ) : (
                    <h5 className="heading-h5 color-yellow-200 text-base">
                      {promotionsData?.level2_to_level6totalDepositAmount
                        ? promotionsData?.level2_to_level6totalDepositAmount
                        : "0"}
                    </h5>
                  )}
                  <p className=" fs-sm">Deposit amount</p>
                </div>
                <div>
                  {userInfo?.rank === 5 ? (
                    <h5 className="heading-h5 text-base">
                      {randompromotionData?.tfirst || "0"}
                    </h5>
                  ) : (
                    <h5 className="heading-h5 text-base">
                      {promotionsData?.level2_to_level6firstDepositCount
                        ? promotionsData?.level2_to_level6firstDepositCount
                        : "0"}
                    </h5>
                  )}
                  <p className=" fs-sm">
                    Number of people making first deposit
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-section">
        <button className="blue-linear w-full p-1 text-md font-bold my-2 rounded-full">
          <Link to={"/promotion/invite"}>INVITAION LINK</Link>
        </button>

        <ul className="mt-3">
          <li className="mt-2 nav-bg p-3 py-4 rounded-lg">
            <Link className="flex justify-between items-center  ">
              <div className="flex items-center">
                <svg data-v-600663f7="" class="svg-icon icon-copy_Code size-8">
                  <use href="#icon-copy_Code"></use>
                </svg>
                <span className="text-sm font-semibold gray-50 ms-2 font-sans">
                  Copy invitation code
                </span>
              </div>
              <div className="flex items-center" onClick={copyToClipCode}>
                <span className="text-sm gray-100 mr-2">{userInfo?.code}</span>
                <PiCopySimpleLight />
              </div>
            </Link>
          </li>
          <li className="mt-2 nav-bg p-3 py-4 rounded-lg">
            <Link
              className="flex justify-between items-center "
              to={"/promotion/TeamReport"}
            >
              <div className="flex items-center">
                <svg data-v-600663f7="" class="svg-icon icon-team_port size-8">
                  <use href="#icon-team_port"></use>
                </svg>
                <span className="text-sm font-semibold gray-50 ms-2 font-sans">
                  Subordinate data
                </span>
              </div>
              <div className="flex items-center">
                <MdOutlineArrowForwardIos className="text-xl" />
              </div>
            </Link>
          </li>
          <li className="mt-2 nav-bg p-3 py-4 rounded-lg">
            <Link
              className="flex justify-between items-center"
              to={"/promotion/MyCommission"}
            >
              <div className="flex items-center">
                <svg data-v-600663f7="" class="svg-icon icon-commission size-8">
                  <use href="#icon-commission"></use>
                </svg>
                <span className="text-sm font-semibold gray-50 ms-2 font-sans">
                  Commission detail
                </span>
              </div>
              <div className="flex items-center">
                <MdOutlineArrowForwardIos className="text-xl" />
              </div>
            </Link>
          </li>
          <li className="mt-2 nav-bg p-3 py-4 rounded-lg">
            <Link
              className="flex justify-between items-center  "
              to={"/promotion/PromotionRule"}
            >
              <div className="flex items-center">
                <svg data-v-600663f7="" class="svg-icon icon-invite_reg size-8">
                  <use href="#icon-invite_reg"></use>
                </svg>
                <span className="text-sm font-semibold gray-50 ms-2 font-sans">
                  Invitation rules
                </span>
              </div>
              <div className="flex items-center">
                <MdOutlineArrowForwardIos className="text-xl" />
              </div>
            </Link>
          </li>
          <li className="mt-2 nav-bg p-3 py-4 rounded-lg">
            <Link
              className="flex justify-between items-center  "
              to={`https://h5-worker-support.bdg-club.com?token=${Cookies.get(
                "auth"
              )}`}
            >
              <div className="flex items-center">
                <svg data-v-600663f7="" class="svg-icon icon-server size-8">
                  <use href="#icon-server"></use>
                </svg>
                <span className="text-sm font-semibold gray-50 ms-2 font-sans">
                  Agent line customer service
                </span>
              </div>
              <div className="flex items-center">
                <MdOutlineArrowForwardIos className="text-xl" />
              </div>
            </Link>
          </li>
          <li className="mt-2 nav-bg p-3 py-4 rounded-lg">
            <Link
              className="flex justify-between items-center  "
              to={"/promotion/RebateRatio"}
            >
              <div className="flex items-center">
                <svg
                  data-v-600663f7=""
                  class="svg-icon icon-rebateRatio size-8"
                >
                  <use href="#icon-rebateRatio"></use>
                </svg>
                <span className="text-sm font-semibold gray-50 ms-2 font-sans">
                  Rebate ratio
                </span>
              </div>
              <div className="flex items-center">
                <MdOutlineArrowForwardIos className="text-xl" />
              </div>
            </Link>
          </li>
        </ul>

        <div className="mt-2 nav-bg p-2 rounded-lg">
          <div className="flex items-center">
            <img
              src={promotindataImg}
              alt=""
              loading="lazy"
              className="w-7 mr-2"
            />
            <h5 className="heading-h5 text-base gray-50 font-sans">
              promotion data
            </h5>
          </div>

          <div className="flex justify-between mt-2">
            <div className="text-center w-[50%]">
              {userInfo?.rank === 5 ? (
                <h5 className="heading-h5  text-base gray-50">
                  {randompromotionData?.weekBalance || "0"}
                </h5>
              ) : (
                <h5 className="heading-h5  text-base gray-50">
                  {totalCommissionData?.weekBalance?.toFixed(2) || "0"}
                </h5>
              )}
              <p className="fs-sm gray-100">This Week</p>
            </div>
            <div className="text-center  w-[50%] border-l border-slate-800">
              {userInfo?.rank === 5 ? (
                <h5 className="heading-h5 text-base gray-50">
                  {randompromotionData?.totalBalance || "0"}
                </h5>
              ) : (
                <h5 className="heading-h5 text-base gray-50">
                  {totalCommissionData?.totalBalance?.toFixed(2) || "0"}
                </h5>
              )}

              <p className="fs-sm gray-100">Total commission</p>
            </div>
          </div>
          <div className="flex justify-between mt-3">
            <div className="text-center w-[50%]">
              {userInfo?.rank === 5 ? (
                <h5 className="heading-h5  text-base gray-50">
                  {randompromotionData?.direct || "0"}
                </h5>
              ) : (
                <h5 className="heading-h5  text-base gray-50">
                  {promotionsData?.invite?.f1 || "0"}
                </h5>
              )}
              <p className="fs-sm gray-100">direct subordinate</p>
            </div>
            <div className="text-center  w-[50%] border-l border-slate-800 px-4">
              {userInfo?.rank === 5 ? (
                <h5 className="heading-h5 text-base gray-50">
                  {randompromotionData?.team || "0"}
                </h5>
              ) : (
                <h5 className="heading-h5 text-base gray-50">
                  {promotionsData?.total_downline_count || "0"}
                </h5>
              )}
              <p className="fs-sm gray-100">
                Total number of subordinate in the team
              </p>
            </div>
          </div>
        </div>
      </div>
      <CopyCopmponent copyPopup={copyPopup} message="Copy successful" />
    </Layout>
  );
};

export default Promotion;
