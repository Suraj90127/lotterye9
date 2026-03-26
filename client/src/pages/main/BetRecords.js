import React, { useEffect, useState, useRef } from 'react'
import { IoIosArrowBack, IoIosArrowDown } from 'react-icons/io'
import { Link, useNavigate } from 'react-router-dom'

import { FaRegDotCircle } from 'react-icons/fa'
import ImgNumer1 from "../../assets/five.png"
import { AiOutlineSmallDash } from 'react-icons/ai'
import { useDispatch, useSelector } from 'react-redux'

import { MdSportsBasketball, MdSportsSoccer } from 'react-icons/md';
import { PiApplePodcastsLogo, PiTelevisionSimpleFill } from 'react-icons/pi';
import { BiHeartCircle } from 'react-icons/bi';
import styled from 'styled-components';

import { wingoHistory } from '../../store/reducer/gameReducer'
import ZeroImg from "../../assets/zero.png"
import OneImg from "../../assets/one.png"
import TwoImg from "../../assets/two.png"
import ThreeImg from "../../assets/three.png"
import FourImg from "../../assets/four.png"
import FiveImg from "../../assets/five.png"
import SixImg from "../../assets/six.png"
import SevenImg from "../../assets/seven.png"
import EightImg from "../../assets/eight.png"
import NineImg from "../../assets/nine.png"

import N1 from "../../assets/n1.png"
import N2 from "../../assets/n2.png"
import N3 from "../../assets/n3.png"
import N4 from "../../assets/n4.png"
import N5 from "../../assets/n5.png"
import N6 from "../../assets/n6.png"
import Calendar from '../../Calender'
import { gameHistory } from '../../store/reducer/spribeGameReducer'

const WingoImg = "https://i.ibb.co/hYR6Xnk/wingo.png";
const k3Img = "https://i.ibb.co/mXdjN2z/k3.png ";
const FivedImg = " https://i.ibb.co/CP7XwY6/fived.png";
const TrxImg = "https://i.ibb.co/GVjVKhP/trx.png";
const ImgData = [
  ZeroImg,
  OneImg,
  TwoImg,
  ThreeImg,
  FourImg,
  FiveImg,
  SixImg,
  SevenImg,
  EightImg,
  NineImg,
];

const allDate = [
  {
    img: WingoImg,
    title: "Win Go",
    name: "wingo",
  },
  {
    img: TrxImg,
    title: "Trx Win Go",
    name: "trx",
  },
  {
    img: FivedImg,
    title: "5D",
    name: "d",
  },
  {
    img: k3Img,
    title: "K3",
    name: "K",
  },
]

const imgData = {
  1: N1,
  2: N2,
  3: N3,
  4: N4,
  5: N5,
  6: N6,
};
const getImageFromNumber = (number) => {
  if (number) {
    return number?.toString()?.split('').map(num => imgData[num]);
  } else {
    throw new Error('Input is not a valid number or string');
  }
};

const BetRecords = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { wingoHistoryData } = useSelector((state) => state.game)
  const { gameHistoryData } = useSelector((state) => state.spribeGame)
  const [openAll, setOpenAll] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [isName, setIsName] = useState("wingo")

  const [searchLevel, setSearchLevel] = useState(null)

  const [selectedDate, setSelectedDate] = useState(null)
  const [filtertag, setFilterTag] = useState("Lottery Game")
  // new 
  const [activeIndex, setActiveIndex] = useState(0);
  const pickerRef = useRef(null);
  const [translateX, setTranslateX] = useState(0);

  const dispatch = useDispatch()

  const handleOpenAll = () => {
    setOpenAll(!openAll)
  }


  const handleClick = (data) => {
    setIsName(data)
    setSearchLevel(data)
  }


  const formatDate = (timestamp) => {
    const date = new Date(timestamp);

    // Extract year, month, and day
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed, so add 1
    const day = String(date.getDate()).padStart(2, '0');

    // Format as "YYYY-MM-DD"
    return `${year}-${month}-${day}`;
  }

  const filteredData = wingoHistoryData?.gameslist?.filter(item => {


    const itemDate = `${formatDate()}`
    const matchesDate = selectedDate !== null
      ? itemDate === selectedDate
      : true; // Show all if no searchDate is provided

    const matchesLevel = searchLevel !== null
      ? (item.game).replace(/\d+$/, "") == searchLevel
      : true; // Show all if no searchDate is provided

    return matchesLevel && matchesDate;
  });

  useEffect(() => {
    let typeid1 = 15
    dispatch(wingoHistory({ typeid1 }))
  }, [dispatch, isName]);

  const handleDateSelect = (date) => {
    setSelectedDate(date)
  };

  useEffect(() => {
    dispatch(gameHistory({ phone: userInfo?.phone_user, page: 1, size: 10 }))
  }, [dispatch]);




  // new

  const handleClick2 = (index) => {
    setFilterTag(index);
  };

  //   8273142996

  const items = [
    { name: 'Lottery', icon: <MdSportsBasketball />, tag: 'Lottery Game' },
    { name: 'Casino', icon: <PiTelevisionSimpleFill />, tag: 'CasinoLive' },
    {
      name: 'Sports', icon: <MdSportsSoccer />, tag: 'Sports Game'
    },
    { name: 'Rummy', icon: <BiHeartCircle />, tag: 'Fish Game' },
    { name: 'Slots', icon: <PiApplePodcastsLogo />, tag: 'Slot Game' },

  ];


  useEffect(() => {
    if (pickerRef.current) {
      const itemWidth = pickerRef.current.children[0].clientWidth;
      const newTranslateX = -(activeIndex * itemWidth);

      // Check if newTranslateX exceeds the limit of -420px
      if (newTranslateX < -250) {
        setTranslateX(-250); // Set translateX to -420 if it exceeds
      } else if (newTranslateX > 0) {
        setTranslateX(0); // Set translateX to 0 if it's greater than 0
      } else {
        setTranslateX(newTranslateX); // Otherwise, update translateX normally
      }
    }
  }, [activeIndex]);

  useEffect(() => {
    if (pickerRef.current) {
      const itemWidth = pickerRef.current.children[0].clientWidth;

      const newTranslateX = -(activeIndex * itemWidth);
      setTranslateX(newTranslateX)
    }
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, []);
  return (
    <>
      <div className='nav-bg p-1 py-3 sticky top-0 z-10'>
        <div className="container-section flex  items-center">
          <button><Link to={"/main"}>  <IoIosArrowBack className='text-xl' /></Link></button>
          <h1 className='heading-h1 gray-100 text-center flex justify-center items-center m-auto'>Bet history</h1>
        </div>
      </div>


      <div className=" w-full flex px-2 mt-2">
        <div className="flex w-fit gap-1  overflow-x-auto">
          {items.map((item, index) => (
            <span
              className={`text-sm nav-bg rounded-md w-[120px] h-[60px] flex flex-col items-center justify-center cursor-pointer flex-shrink-0 ${filtertag === item.tag ? "bg-home-lg" : "nav-bg gray-100"
                }`}
              key={index}
              active={filtertag === item.tag}
              onClick={() => handleClick2(item.tag)}
            >
              <span className="flex text-lg text-center  justify-center">
                {item.icon}
              </span>
              <p className="flex  ms-1  text-center  justify-center">
                {item.name}
              </p>
            </span>
          ))}
        </div>
        <div className="picker-bottom-highlight"></div>
      </div>

      <div className="container-section">

        <div className='grid grid-cols-12 gap-2 mt-2'>
          <div className='col-span-6 nav-bg flex cursor-pointer justify-between items-center p-2 rounded-md' onClick={handleOpenAll}>
            <span className='text-base gray-50' >All</span>
            <span><IoIosArrowDown className='text-base gray-100' /></span>
          </div>
          <div className='col-span-6 nav-bg' >
            <Calendar onDateSelect={handleDateSelect} onValueChange={handleDateSelect} />
          </div>
        </div>
      </div>
      {filtertag === "Lottery Game" ? (
        <div className="container-section mt-5">
          {filteredData?.map((data, i) => (
            <div className="nav-bg rounded-xl  mt-3 pb-4 pt-3" key={i}>
              <div className="flex justify-between items-center px-3">
                <h3 className="heading-h3 font-semibold gray-50">
                  {data.game === "wingo10" ? "Wingo 30 sec" : data.game}
                </h3>

                <p
                  className={`text-base   ${data.status === 0
                      ? "color-yellow-200"
                      : data.status === 1
                        ? "color-green"
                        : "color-red-200"
                    }`}
                >
                  {data.status === 0
                    ? "Pending"
                    : data.status === 1
                      ? "Win"
                      : "Lose"}
                </p>
              </div>
              <p className="fs-sm px-3 gray-100 border-b border-color-slat leading-5">
                {data.today}
              </p>
              <ul className="px-2 mt-2">
                <li className="flex  justify-between">
                  <div className="flex ">
                    <div className="flex  flex-col items-center mt-[3px] mr-1">
                      <FaRegDotCircle className="blue-color-300 nav-bg rounded-full fs-sm mr-1 border-b" />
                      {i < 5 ? (
                        <AiOutlineSmallDash className="rotate-90 mt-[2px] mr-1 blue-color-300 fs-sm" />
                      ) : (
                        ""
                      )}
                    </div>
                    <p className="gray-100 text-sm ">Type </p>
                  </div>
                  <span className=" text-sm gray-100">{data.game}</span>
                </li>
                <li className="flex  justify-between">
                  <div className="flex ">
                    <div className="flex  flex-col items-center mt-[3px] mr-1">
                      <FaRegDotCircle className="blue-color-300 nav-bg rounded-full fs-sm mr-1 border-b" />
                      {i < 5 ? (
                        <AiOutlineSmallDash className="rotate-90 mt-[2px] mr-1 blue-color-300 fs-sm" />
                      ) : (
                        ""
                      )}
                    </div>
                    <p className="gray-100 text-sm ">Poriod </p>
                  </div>
                  <span className=" text-sm  gray-100">{data.stage}</span>
                </li>
                <li className="flex  justify-between">
                  <div className="flex ">
                    <div className="flex  flex-col items-center mt-[3px] mr-1">
                      <FaRegDotCircle className="blue-color-300 nav-bg rounded-full fs-sm mr-1 border-b" />
                      {i < 5 ? (
                        <AiOutlineSmallDash className="rotate-90 mt-[2px] mr-1 blue-color-300 fs-sm" />
                      ) : (
                        ""
                      )}
                    </div>
                    <p className="gray-100 text-sm ">Order number</p>
                  </div>
                  <span className=" text-sm  gray-100">{data.id_product}</span>
                </li>
                <li className="flex  justify-between">
                  <div className="flex ">
                    <div className="flex  flex-col items-center mt-[3px] mr-1">
                      <FaRegDotCircle className="blue-color-300 nav-bg rounded-full fs-sm mr-1 border-b" />
                      {i < 5 ? (
                        <AiOutlineSmallDash className="rotate-90 mt-[2px] mr-1 blue-color-300 fs-sm" />
                      ) : (
                        ""
                      )}
                    </div>
                    <p className="gray-100 text-sm ">Select</p>
                  </div>
                  <span className=" text-sm  gray-100">
                    {data.bet == "x"
                      ? "Green"
                      : data.bet == "t"
                        ? "Voilet"
                        : data.bet == "b"
                          ? "Big"
                          : data.bet == "n"
                            ? "Small"
                            : data.bet == "d"
                              ? "Red"
                              : data.bet}
                  </span>
                </li>
                <li className="flex  justify-between">
                  <div className="flex leading-3">
                    <div className="flex  flex-col items-center mt-[3px] mr-1">
                      <FaRegDotCircle className="blue-color-300 nav-bg rounded-full fs-sm mr-1 border-b" />
                    </div>
                    <p className="gray-100 text-sm ">Total bet</p>
                  </div>
                  <span className=" text-sm  gray-100">${parseFloat(data.money)}</span>
                </li>
              </ul>

              <div className="line-two"></div>
              <div className="px-3">
                <div className="flex mb-5">
                  <div className="flex  flex-col items-center mt-[3px] mr-1">
                    <FaRegDotCircle className="blue-color-300 nav-bg rounded-full fs-sm mr-1 border-b" />
                    <AiOutlineSmallDash className="rotate-90 mt-[2px] mr-1 blue-color-300 fs-sm" />
                  </div>
                  <p className="gray-50 text-base ">Lottery Result</p>
                </div>
                <div className="flex items-center">
                  <div className="flex ">
                    <div className="flex  flex-col items-center mt-[3px] mr-1">
                      <FaRegDotCircle className="blue-color-300 nav-bg rounded-full fs-sm mr-1 border-b" />
                    </div>
                    {/* wingo  */}
                    {(data.game.includes("wingo") ||
                      data.game.includes("trx")) && (
                        <div className="flex  items-center">
                          <img
                            src={ImgData[data.result]}
                            className="w-8"
                            alt=""
                          />
                          <span
                            className={` text-base p-1 ms-2 rounded-md px-2  ${data.result >= 4 ? "bg-yellow" : "bgs-blue-500"
                              }`}
                          >
                            {data.result >= 4 ? "Big" : "Small"}
                          </span>
                          <span
                            className={`text-base p-1 ms-2 rounded-md px-2 ${data.result == "0"
                                ? "bg-red-voilet"
                                : data.result == "5"
                                  ? "bg-green-voilet"
                                  : data.result == 1 ||
                                    data.result == 3 ||
                                    data.result == 7 ||
                                    data.result == 9
                                    ? "bgs-green"
                                    : "bgs-red-200"
                              }`}
                          >
                            {data.result == "0"
                              ? "Voilet Red"
                              : data.result == "5"
                                ? "Voilet Green"
                                : data.result == 1 ||
                                  data.result == 3 ||
                                  data.result == 7 ||
                                  data.result == 9
                                  ? "Green"
                                  : "Red"}
                          </span>
                        </div>
                      )}
                    {data.game.includes("5D") && (
                      <div className="flex  items-center">
                        {data?.result?.split("").map((item) => (
                          <img
                            src={ImgData[item]}
                            className="w-8 mr-1"
                            alt=""
                            key={i}
                          />
                        ))}
                      </div>
                    )}
                    {data.game.includes("K3") && (
                      <div className="flex  items-center">
                        {getImageFromNumber(data.result).map((img, i) => (
                          <img
                            src={img}
                            alt=""
                            className="w-[20px] h-[20px] mx-1"
                            key={i}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex item-center justify-between mb-4 mx-3 mt-5">
                <div className="bg-color-l  w-[48%] p-2 py-3 rounded-md flex justify-center items-center flex-col">
                  <p className="text-sm">${data.money}</p>
                  <p className="text-sm">Actual amount</p>
                </div>

                <div className="bg-color-l w-[48%] p-2 rounded-md  flex justify-center items-center flex-col">
                  <p className="text-sm">
                    ${data.status == 1 ? data.get : 0.0}
                  </p>
                  <p className="text-sm">Winnings</p>
                </div>
              </div>
              <div className="flex item-center justify-between mb-3 mx-3">
                <div className="bg-color-l  w-[48%] p-2 py-3 rounded-md flex justify-center items-center flex-col">
                  <p className="text-sm">${data.fee}</p>
                  <p className="text-sm">Handling fee</p>
                </div>

                <div className="bg-color-l w-[48%] p-2 rounded-md  flex justify-center items-center flex-col">
                  <p
                    className={`text-sm  ${data.status == 1 ? "text-white" : "white"
                      }`}
                  >
                    {data.status == 2 ? "-" : ""}$
                    {data.status == 1
                      ? (Number(data.get) - Number(data.amount)).toFixed(2)
                      : Number(data.amount).toFixed(2)}
                  </p>
                  <p className="text-sm">Profit/loss</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="container-section mt-5">
          {gameHistoryData && gameHistoryData?.map((data, i) => (
            <div className='nav-bg rounded-xl  mt-3 pb-4 pt-3' key={i}>
              <div className='flex justify-between items-center px-3'>
                <h3 className="heading-h3 font-semibold gray-50">{data.game_name}</h3>

                <p className={`text-base   ${data.status === 0 ? "color-yellow-200" : data.status === 1 ? "color-green" : "color-red-200"}`}>{data.status === 0 ? "Pending" : data.status === 1 ? "Win" : "Lose"}</p>
              </div>
              <p className='fs-sm px-3 gray-100 border-b border-color-slat leading-5'>{data.updated_at}</p>
              <ul className='px-2 mt-2'>
                <li className='flex  justify-between'>
                  <div className='flex '>
                    <div className='flex  flex-col items-center mt-[3px] mr-1'>
                      <FaRegDotCircle className='blue-color-300 bg-white rounded-full fs-sm mr-1 border-b' />
                      {i < 5 ? (
                        <AiOutlineSmallDash className='rotate-90 mt-[2px] mr-1 blue-color-300 fs-sm' />

                      ) : ""}

                    </div>
                    <p className='gray-100 text-sm '>Type </p>
                  </div>
                  <span className=' text-sm gray-100'>{data.game_type}</span>
                </li>
                {/* <li className='flex  justify-between'>
                                <div className='flex '>
                                    <div className='flex  flex-col items-center mt-[3px] mr-1'>
                                        <FaRegDotCircle className='blue-color-300 bg-white rounded-full fs-sm mr-1 border-b' />
                                        {i < 5 ? (
                                            <AiOutlineSmallDash className='rotate-90 mt-[2px] mr-1 blue-color-300 fs-sm' />

                                        ) : ""}

                                    </div>
                                    <p className='gray-100 text-sm '>Poriod </p>
                                </div>
                                <span className=' text-sm  gray-100'>{data.stage}</span>
                            </li> */}
                <li className='flex  justify-between'>
                  <div className='flex '>
                    <div className='flex  flex-col items-center mt-[3px] mr-1'>
                      <FaRegDotCircle className='blue-color-300 bg-white rounded-full fs-sm mr-1 border-b' />
                      {i < 5 ? (
                        <AiOutlineSmallDash className='rotate-90 mt-[2px] mr-1 blue-color-300 fs-sm' />

                      ) : ""}

                    </div>
                    <p className='gray-100 text-sm '>Order number</p>
                  </div>
                  <span className=' text-sm  gray-100'>{data.game_uid}</span>
                </li>
                {/* <li className='flex  justify-between'>
                                <div className='flex '>
                                    <div className='flex  flex-col items-center mt-[3px] mr-1'>
                                        <FaRegDotCircle className='blue-color-300 bg-white rounded-full fs-sm mr-1 border-b' />
                                        {i < 5 ? (
                                            <AiOutlineSmallDash className='rotate-90 mt-[2px] mr-1 blue-color-300 fs-sm' />

                                        ) : ""}

                                    </div>
                                    <p className='gray-100 text-sm '>Select</p>
                                </div>
                                <span className=' text-sm  gray-100'>
                                    {(data.bet) == "x" ? "Green" : (data.bet) == "t" ? "Voilet" : (data.bet) == "b" ? "Big" : (data.bet) == "n" ? "Small" : (data.bet) == "d" ? "Red" : (data.bet)}

                                </span>
                            </li> */}
                <li className='flex  justify-between'>
                  <div className='flex leading-3'>
                    <div className='flex  flex-col items-center mt-[3px] mr-1'>
                      <FaRegDotCircle className='blue-color-300 bg-white rounded-full fs-sm mr-1 border-b' />
                    </div>
                    <p className='gray-100 text-sm '>Total bet</p>
                  </div>
                  <span className=' text-sm  gray-100'>${data.bet_amount}</span>
                </li>
              </ul>

              <div className="line-two"></div>
              {/* <div className='px-3'>
                            <div className='flex mb-5'>
                                <div className='flex  flex-col items-center mt-[3px] mr-1'>
                                    <FaRegDotCircle className='blue-color-300 bg-white rounded-full fs-sm mr-1 border-b' />
                                    <AiOutlineSmallDash className='rotate-90 mt-[2px] mr-1 blue-color-300 fs-sm' />
                                </div>
                                <p className='gray-50 text-base '>Lottery Result</p>
                            </div>
                            <div className='flex items-center'>
                                <div className='flex '>
                                    <div className='flex  flex-col items-center mt-[3px] mr-1'>
                                        <FaRegDotCircle className='blue-color-300 bg-white rounded-full fs-sm mr-1 border-b' />
                                    </div>
                                    {(data.game.includes("wingo") || data.game.includes("trx")) && (
                                        <div className='flex  items-center'>
                                            <img src={ImgData[data.result]} className='w-8' alt="" />
                                            <span className={` text-base p-1 ms-2 rounded-md px-2  ${data.result >= 4 ? "bg-yellow" : "bgs-blue-500"}`}>{data.result >= 4 ? "Big" : "Small"}</span>
                                            <span className={`text-base p-1 ms-2 rounded-md px-2 ${data.result == "0" ? "bg-red-voilet" : data.result == "5" ? "bg-green-voilet" : (data.result == 1 || data.result == 3 || data.result == 7 || data.result == 9) ? "bgs-green" : "bgs-red-200"}`}>

                                                {data.result == "0" ? "Voilet Red" : data.result == "5" ? "Voilet Green" : (data.result == 1 || data.result == 3 || data.result == 7 || data.result == 9) ? "Green" : "Red"}
                                            </span>
                                        </div>
                                    )}
                                    {data.game.includes("5D") && (
                                        <div className='flex  items-center'>
                                            {data?.result?.split("").map((item) => (

                                                <img src={ImgData[item]} className='w-8 mr-1' alt="" key={i} />
                                            ))}

                                        </div>
                                    )}
                                    {data.game.includes("K3") && (
                                        <div className='flex  items-center'>

                                            {getImageFromNumber(data.result).map((img, i) => (
                                                <img src={img} alt="" className='w-[20px] h-[20px] mx-1' key={i} />
                                            ))}
                                        </div>
                                    )}


                                </div>

                            </div>
                        </div> */}
              <div className='flex item-center justify-between mb-4 mx-3 mt-5'>
                <div className='bg-color-l  w-[48%] p-2 py-3 rounded-md flex justify-center items-center flex-col'>
                  <p className='text-sm gray-100'>${data.bet_amount}</p>
                  <p className='text-sm gray-100 '>Actual amount</p>
                </div>

                <div className='bg-color-l w-[48%] p-2 rounded-md  flex justify-center items-center flex-col'>
                  <p className='text-sm gray-100'>${data.status == 1 ? data.win_amount : 0.00}</p>
                  <p className='text-sm gray-100 '>Winnings</p>
                </div>
              </div>
              <div className='flex item-center justify-between mb-3 mx-3'>
                {/* <div className='bg-color-l  w-[48%] p-2 py-3 rounded-md flex justify-center items-center flex-col'>
                                <p className='text-sm gray-100'>${data.fee}</p>
                                <p className='text-sm gray-100 '>Handling fee</p>
                            </div> */}

                <div className='bg-color-l w-[48%] p-2 rounded-md  flex justify-center items-center flex-col'>
                  <p className={`text-sm  ${data.status == 1 ? "color-green" : "color-red-200"}`}>{data.status == 2 ? "-" : ""}${data.status == 1 ? (Number(data.bet_amount)).toFixed(2) - Number(data.win_amount) : Number(data.bet_amount).toFixed(2)}</p>
                  <p className='text-sm gray-100 '>Profit/loss</p>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}


      <div className={openAll ? "overlay-section block" : "hidden"}></div>
      {openAll && (
        <div className="fixed bottom-0 left-0 right-0 p-3 m-auto w-[22.7rem] rounded-t-xl bg-[#1d1d2a]  shadow-lg">
          <div className='grid grid-cols-12 gap-2 mt-2 mx-2'>
            {allDate.map((item, i) => (
              <div key={i} className={`col-span-6 flex cursor-pointer  items-center p-2 rounded-md
                        ${isName == item.name ? "bg-color-l2" : "nav-bg"}
                        `} onClick={() => { handleClick(item.name); handleOpenAll() }}>
                <img src={item.img} alt="" className='w-10 h-10' />
                <p className='ms-3'>{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

export default BetRecords


const Container = styled.div`
   width: 100%;
  overflow: hidden;
  overflow: scroll;
    margin: 0 auto;
  position:relative;
  height:70px;
`;

const Picker = styled.div`
  display: flex;
  align-items: center;
  transform: translateX(${props => props.translateX}px);
  transition: transform 0.3s ease-out;
  z-index: 2;
  position: absolute;
 overflow: hidden;
`;

const Item = styled.div`
  height: 55.67px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  color: ${props => (props.active ? 'var(--oranges)' : '#606877')};
  transition: color 0.3s;
  cursor: pointer;
  font-weight: 700;
 width: 120px; /* Assuming each item has a width of 100px */
  margin: 10px;
  background:${props => (props.active ? 'var(--Gradient-1, linear-gradient(93deg, var(--mediam-blue) 7.38%, var(--bgblue) 94.48%))' : 'var(--bg-nav)')};
  padding: 10px 30px;
`;

const Span = styled.span`
font-size:24px;
`;