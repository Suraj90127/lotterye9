import React, { useState } from "react";
import Wingo from "../../assets/bdgimg/wingo.png";
import K3 from "../../assets/bdgimg/k3 1.png";
import trx from "../../assets/bdgimg/5d.png";
import fived from "../../assets/bdgimg/5d 1.png";
// import trx from "../../assets/trx.png";
import carracing from "../../assets/ipl.png";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { launchGame } from "../../store/reducer/spribeGameReducer";
const Lotterys = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { listProviderData, loader } = useSelector((state) => state.spribeGame);
  const [gameId, setGameId] = useState();
  const [betAlert, setBetAlert] = useState(false);
  const [activeTab, setActiveTab] = useState("All");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [jilliPopup, setJilliPopup] = useState(false);

  const tabs = [
    { name: "All" },
    { name: "FX" },
    { name: "Win Go" },
    { name: "Trx Win" },
    { name: "Aviator" },
    { name: "Car Roulet" },
    // { name: "K3" },
    // { name: "5D" },
  ];

  const handleGo = async () => {
    setBetAlert(true);
    setTimeout(() => {
      setBetAlert(false);
    }, 1500);
  };

  const handleJilliOpen = (data) => {
    setGameId(data);
    setJilliPopup(true);
  };

  const handleJilliSubmit = () => {
    if (userInfo === undefined || userInfo === "") {
      navigate("/login");
    } else {
      if (userInfo?.isdemo == 0) {
        let playerid = userInfo?.phone_user;
        dispatch(launchGame({ playerid, gameId })).then((res) => {
          if (res.payload.status) {
            window.location.href = res.payload.data.launch_view_url;
            setJilliPopup(false);
          }
        });
      } else {
      }
    }
  };

  return (
    <>
      <div className={`place-bet-popup z-10 ${betAlert ? "active" : ""}`}>
        <div className="text-sm">{"Comming soon"} </div>
      </div>

      <h4 className="border-after color-l">Lottery</h4>
      <div className=" w-full bg-[#3a3a3a] overflow-auto scrollbar-hide">
        <div className="flex w-fit  overflow-auto">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`px-4 py-2 w-[80px] text-xs font-medium rounded ${
                activeTab === tab.name
                  ? "bg-home-lg text-black"
                  : "text-white hover:bg-gray-700"
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </div>
      {activeTab === "All" && (
        <div className="">
          <div className="grid grid-cols-2 mt-3 gap-4">
            {/* First Row - 3 Sections */}
            <div className="block relative rounded-lg overflow-hidden">
              <Link to={"/trading"} className="relative rounded-3xl flex">
                <div>
                  <img
                    src="https://i.ibb.co/dsh92vfK/ss-poster.png"
                    alt=""
                    className="w-full object-cover"
                  />
                </div>
              </Link>
            </div>
            <div className="block relative rounded-lg overflow-hidden">
              <Link to={"/WinGo"} className="relative rounded-3xl flex">
                <div>
                  <img
                    src={Wingo}
                    alt=""
                    className="w-full object-cover"
                  />
                  <h3 className="text-yellow-200 absolute top-32 left-5 text-sm font-bold flex  w-full">
                    Win Go 30s
                  </h3>
                </div>
              </Link>
            </div>
            <div className=" relative rounded-lg overflow-hidden">
              <Link
                to={"/WinGo"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img
                    src={Wingo}
                    alt=""
                    className="w-full object-cover"
                  />
                  <h3 className="text-yellow-200 absolute top-32 left-5 text-sm font-bold flex  w-full">
                    Win Go 1Min
                  </h3>
                </div>
              </Link>
            </div>
            {/* <div className=" relative rounded-lg">
              <Link
                to={"/WinGo"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={Wingo} alt="" className="w-full " />
                  <h3 className="text-yellow-200 absolute top-32 left-5 text-sm font-bold flex  w-full">
                    Win Go 3Min
                  </h3>
                </div>
              </Link>
            </div> */}
            {/* <div className=" relative rounded-lg">
              <Link
                to={"/WinGo"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={Wingo} alt="" className="w-full " />
                  <h3 className="text-yellow-200 absolute top-32 left-5 text-sm font-bold flex  w-full">
                    Win Go 5Min
                  </h3>
                </div>
              </Link>
            </div> */}
            <div className=" relative rounded-lg">
              <Link
                to={"/trx"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={trx} alt="" className="w-full  relative" />
                  <h3 className="text-yellow-200 absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-bold flex  w-full">
                    Trx Win Go 1Min
                  </h3>
                </div>
              </Link>
            </div>
            <div className=" relative rounded-lg">
              <Link
                to={"/trx"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={trx} alt="" className="w-full  relative" />
                  <h3 className="text-yellow-200 absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-bold flex">
                    Trx Win Go 3Min
                  </h3>
                </div>
              </Link>
            </div>
            {/* <div className=" relative rounded-lg">
              <Link
                to={"/trx"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={trx} alt="" className="w-full  relative" />
                  <h3 className="text-yellow-200 absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-bold flex">
                    Trx Win Go 5Min
                  </h3>
                </div>
              </Link>
            </div> */}
            <div className=" relative rounded-lg">
              <Link
                to={"/trx"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={trx} alt="" className="w-full  relative" />
                  <h3 className="text-yellow-200 absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-bold flex">
                    Trx Win Go 10Min
                  </h3>
                </div>
              </Link>
            </div>

            {/* Second Row - 2 Sections */}

            <div className=" relative rounded-lg ">
              <Link
                to="/cargame"
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={carracing} alt="" className="w-full " />
                  {/* <marquee className=" font-bold mt-2 text-yellow-200 absolute top-2 left-5">
                    COMMING SOON
                  </marquee> */}
                  <h3 className="text-yellow-200 absolute top-32 left-5 text-sm font-bold flex">
                    Car Racing
                  </h3>
                </div>
              </Link>
            </div>
            <div className=" relative rounded-lg ">
              <div
                onClick={() =>
                  handleJilliOpen("a04d1f3eb8ccec8a4823bdf18e3f0e84")
                }
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img
                    src="https://i.ibb.co/g2XZbMm/800-20240807164906191.png"
                    alt=""
                    className="w-full "
                  />
                  {/* <marquee className=" font-bold mt-2 text-yellow-200 absolute top-2 left-5">
                    COMMING SOON
                  </marquee> */}
                  {/* <h3 className="text-yellow-200 absolute top-32 left-5 text-sm font-bold flex">
                    Car Racing
                  </h3> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {activeTab === "Win Go" && (
        <div className="">
          <div className="grid grid-cols-2 mt-3 gap-2">
            {/* First Row - 3 Sections */}
            <div className=" relative rounded-lg">
              <Link to={"/WinGo"} className="relative rounded-3xl flex">
                <div>
                  <img
                    src={Wingo}
                    alt=""
                    className="w-full  relative"
                  />
                  <h3 className="text-yellow-200 absolute top-32 left-5 text-sm font-bold flex">
                    Win Go 30s
                  </h3>
                </div>
              </Link>
            </div>
            <div className=" relative rounded-lg">
              <Link
                to={"/WinGo"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={Wingo} alt="" className="w-full " />
                  <h3 className="text-yellow-200 absolute top-32 left-5 text-sm font-bold flex">
                    Win Go 1Min
                  </h3>
                </div>
              </Link>
            </div>
            {/* <div className=" relative rounded-lg">
              <Link
                to={"/WinGo"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={Wingo} alt="" className="w-full " />
                  <h3 className="text-yellow-200 absolute top-32 left-5 text-sm font-bold flex">
                    Win Go 3Min
                  </h3>
                </div>
              </Link>
            </div>
            <div className=" relative rounded-lg">
              <Link
                to={"/WinGo"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={Wingo} alt="" className="w-full " />
                  <h3 className="text-yellow-200 absolute top-32 left-5 text-sm font-bold flex">
                    Win Go 5Min
                  </h3>
                </div>
              </Link>
            </div> */}
          </div>
        </div>
      )}
      {activeTab === "K3" && (
        <div className="">
          <div className="grid grid-cols-2 mt-3 gap-2">
            {/* First Row - 3 Sections */}
            <div className=" relative rounded-lg">
              <Link to={""} className="relative items-center rounded-3xl flex">
                <div>
                  <img src={K3} alt="" className="w-full  relative" />
                  <h3 className="text-yellow-200 absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-bold flex">
                    K3 1Min
                  </h3>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}
      {activeTab === "5D" && (
        <div className="">
          <div className="grid grid-cols-2 mt-3 gap-2">
            {/* First Row - 3 Sections */}
            <div className=" relative rounded-lg">
              <Link to={""} className="relative items-center rounded-3xl flex">
                <div>
                  <img
                    src={fived}
                    alt=""
                    className="w-full  relative"
                  />
                  <h3 className="text-yellow-200 absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-bold flex">
                    5D 1Min
                  </h3>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}
      {activeTab === "Trx Win" && (
        <div className="">
          <div className="grid grid-cols-2 mt-3 gap-2">
            <div className=" relative rounded-lg">
              <Link
                to={"/trx"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={trx} alt="" className="w-full  relative" />
                  <h3 className="text-yellow-200 absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-bold flex w-full">
                    Trx Win Go 1Min
                  </h3>
                </div>
              </Link>
            </div>
            <div className=" relative rounded-lg">
              <Link
                to={"/trx"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={trx} alt="" className="w-full  relative" />
                  <h3 className="text-yellow-200 absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-bold flex w-full">
                    Trx Win Go 3Min
                  </h3>
                </div>
              </Link>
            </div>
            <div className=" relative rounded-lg">
              <Link
                to={"/trx"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={trx} alt="" className="w-full  relative" />
                  <h3 className="text-yellow-200 absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-bold flex w-full">
                    Trx Win Go 5Min
                  </h3>
                </div>
              </Link>
            </div>
            <div className=" relative rounded-lg">
              <Link
                to={"/trx"}
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={trx} alt="" className="w-full  relative" />
                  <h3 className="text-yellow-200 absolute bottom-2 left-1/2 -translate-x-1/2 text-sm font-bold flex w-full">
                    Trx Win Go 10Min
                  </h3>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}
      {activeTab === "FX" && (
        <div className="">
          <div className="grid grid-cols-2 mt-3 gap-2">
            <div className=" relative rounded-lg">
              <Link to={"/trading"} className="relative rounded-3xl flex">
                <div>
                  <img
                    src="https://i.ibb.co/dsh92vfK/ss-poster.png"
                    alt=""
                    className="w-full relative"
                  />
                  {/* <h3 className="text-yellow-200 absolute top-32 left-5 text-sm font-bold flex">
                    Win Go 30s
                  </h3> */}
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}
      {activeTab === "Aviator" && (
        <div className="grid grid-cols-2 mt-3 gap-2">
          <div className=" relative rounded-lg ">
            <div
              onClick={() =>
                handleJilliOpen("a04d1f3eb8ccec8a4823bdf18e3f0e84")
              }
              className="relative items-center rounded-3xl flex"
            >
              <div>
                <img
                  src="https://i.ibb.co/g2XZbMm/800-20240807164906191.png"
                  alt=""
                  className="w-full "
                />
                {/* <marquee className=" font-bold mt-2 text-yellow-200 absolute top-2 left-5">
                    COMMING SOON
                  </marquee> */}
                {/* <h3 className="text-yellow-200 absolute top-32 left-5 text-sm font-bold flex">
                    Car Racing
                  </h3> */}
              </div>
            </div>
          </div>
        </div>
      )}
      {activeTab === "Car Roulet" && (
        <div className="">
          <div className="grid grid-cols-2 mt-3 gap-2">
            <div className=" relative rounded-lg ">
              <Link
                to="/cargame"
                className="relative items-center rounded-3xl flex"
              >
                <div>
                  <img src={carracing} alt="" className="w-full " />
                  {/* <marquee className=" font-bold mt-2 text-yellow-200 absolute top-2 left-5">
                    COMMING SOON
                  </marquee> */}
                  <h3 className="text-yellow-200 absolute top-32 left-5 text-sm font-bold flex">
                    Car Racing
                  </h3>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className={jilliPopup ? "overlay-section block" : "hidden"}></div>

      {jilliPopup && (
        <div className="fixed top-0 z-10 bottom-0 h-32 m-auto flex flex-col justify-center items-center left-0 right-0 w-[20rem] nav-bg rounded-lg">
          <h3 className="heading-h3 gray-50 mt-5">Tips</h3>
          <p className="text-sm gray-100 mt-2">
            Are you sure you want to join the game?
          </p>

          <div className="w-full mt-5">
            <button
              className="bg-color-l2 p-2 w-[50%]  rounded-bl-lg "
              onClick={() => setJilliPopup(false)}
            >
              Cancel
            </button>
            <button
              className="bg-home-lg p-2 rounded-br-lg  w-[50%]"
              disabled={loader}
              onClick={handleJilliSubmit}
            >
              Confirm
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Lotterys;
