import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  useMemo,
} from "react";
import {
  IoIosArrowBack,
  IoIosArrowDropright,
  IoIosArrowForward,
} from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";

import {
  MdKeyboardDoubleArrowLeft,
  MdKeyboardDoubleArrowRight,
  MdSupportAgent,
} from "react-icons/md";
import { FaCircle, FaMinus, FaPlus } from "react-icons/fa";
import io from "socket.io-client";
import TimeImg from "../../assets/time.png";
import TimeActiveImg from "../../assets/time_aactive.png";
import ZeroImg from "../../assets/1.png";
import OneImg from "../../assets/2.png";
import TwoImg from "../../assets/3.png";
import ThreeImg from "../../assets/4.png";
import FourImg from "../../assets/5.png";
import FiveImg from "../../assets/6.png";
import SixImg from "../../assets/7.png";
import SevenImg from "../../assets/8.png";
import EightImg from "../../assets/9.png";
import NineImg from "../../assets/10.png";
import VoiceImg from "../../assets/voice.png";
import VoiceOffImg from "../../assets/voice-off.png";
import Audio1 from "../../assets/audio/di1.mp3";
import Audio2 from "../../assets/audio/di2.mp3";
import { PiCopySimpleBold } from "react-icons/pi";
import { useDispatch, useSelector } from "react-redux";
import { userDetail } from "../../store/reducer/authReducer";
import CopyCopmponent from "../../components/CopyCopmponent";
import {
  carGameHistory,
  carGamePeriodList,
} from "../../store/reducer/gameReducer";
import { carGameBet } from "../../store/reducer/betReducer";
import HeaderInfo from "../wingo/HeaderInfo";

import { IoCloseCircleOutline } from "react-icons/io5";
import { debounce } from "lodash";
import { host } from "../../store/reducer/api";
import EmptyData from "../activity/EmptyData";

//Cargame img.
import ball1 from "../../assets/CarGame/speed_pinball1.png";
import ball2 from "../../assets/CarGame/speed_pinball2.png";
import ball3 from "../../assets/CarGame/speed_pinball3.png";
import ball4 from "../../assets/CarGame/speed_pinball4.png";
import ball5 from "../../assets/CarGame/speed_pinball5.png";
import ball6 from "../../assets/CarGame/speed_pinball6.png";
import ball7 from "../../assets/CarGame/speed_pinball7.png";
import ball8 from "../../assets/CarGame/speed_pinball8.png";
import ball9 from "../../assets/CarGame/speed_pinball9.png";
import ball10 from "../../assets/CarGame/speed_pinball10.png";
import ball from "../../assets/CarGame/speed_pinball1.png";

import bgimg from "../../assets/CarGame/top_header.png";

//car game

import { motion } from "framer-motion";

// Running Car Images
import car1 from "../../assets/CarRaceImage/cars/car1.png";
import car2 from "../../assets/CarRaceImage/cars/car2.png";
import car3 from "../../assets/CarRaceImage/cars/car3.png";
import car4 from "../../assets/CarRaceImage/cars/car4.png";
import car5 from "../../assets/CarRaceImage/cars/car5.png";
import car6 from "../../assets/CarRaceImage/cars/car6.png";
import car7 from "../../assets/CarRaceImage/cars/car7.png";
import car8 from "../../assets/CarRaceImage/cars/car8.png";
import car9 from "../../assets/CarRaceImage/cars/car9.png";
import car10 from "../../assets/CarRaceImage/cars/car10.png";

// Winner Images
import winnerCar1 from "../../assets/CarRaceImage/winnerscars/winner1.png";
import winnerCar2 from "../../assets/CarRaceImage/winnerscars/winner2.png";
import winnerCar3 from "../../assets/CarRaceImage/winnerscars/winner3.png";
import winnerCar4 from "../../assets/CarRaceImage/winnerscars/winner4.png";
import winnerCar5 from "../../assets/CarRaceImage/winnerscars/winner5.png";
import winnerCar6 from "../../assets/CarRaceImage/winnerscars/winner6.png";
import winnerCar7 from "../../assets/CarRaceImage/winnerscars/winner7.png";
import winnerCar8 from "../../assets/CarRaceImage/winnerscars/winner8.png";
import winnerCar9 from "../../assets/CarRaceImage/winnerscars/winner9.png";
import winnerCar10 from "../../assets/CarRaceImage/winnerscars/winner10.png";

// Winner Place Images
import WinnerPlaceImage1 from "../../assets/CarRaceImage/winnerPlaceImage/result1.png";
import WinnerPlaceImage2 from "../../assets/CarRaceImage/winnerPlaceImage/result2.png";
import WinnerPlaceImage3 from "../../assets/CarRaceImage/winnerPlaceImage/result3.png";
import bg from "../../assets/CarRaceImage/winnerPlaceImage/resultbg.png";

//background image
import startline from "../../assets/CarRaceImage/background/finisher.png";

const WinImg = "https://i.ibb.co/ssJ2HLw/win-popup.png";
const LoseImg = "https://i.ibb.co/8zTQQmx/loss-popup.png";

const redLight = "https://i.ibb.co/v4P6X2nm/light3.png";
const yellowLight = "https://i.ibb.co/NgjtBzTS/light2.png";
const greenLight = "https://i.ibb.co/R5zpHLV/light1.png";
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

const xData = [1, 5, 10, 20, 50, 100];

const socket = io(host);

// Add these image imports at the top of your file
const CarGame = () => {
  const [activeLight, setActiveLight] = useState("red");

  useEffect(() => {
    const cycleLights = setInterval(() => {
      setActiveLight((prev) =>
        prev === "red" ? "yellow" : prev === "yellow" ? "green" : "red"
      );
    }, 2000); // Change lights every 2 seconds

    return () => clearInterval(cycleLights);
  }, []);

  const { userInfo, bannergetData } = useSelector((state) => state.auth);
  const { successMessage, carGameHistoryData, carGamePeriodListData } =
    useSelector((state) => state.game);
  const { loader } = useSelector((state) => state.bet);
  const [messages, setMessage] = useState("");
  const [activeTime, setActiveTime] = useState("1");
  const [activeX, setActiveX] = useState(0);
  const [gameHistory, setGameHistory] = useState("ghistory");
  const [openPopup, setOpenPopup] = useState(false);
  const [openTime, setOpenTime] = useState(false);
  const [openHowtoPlay, setHowtoPlay] = useState(false);
  const [details, setDetails] = useState(null);
  const [refershPopup, setRefeshPopup] = useState(false);
  const [pageno, setPage] = useState(1);
  const [pageto, setPageto] = useState(10);
  const [typeid1, setTypeid1] = useState(1);
  const [minutetime1, setMinutetime1] = useState(0);
  const [minutetime2, setMinutetime2] = useState(0);
  const [secondtime1, setSecondtime1] = useState(0);
  const [secondtime2, setSecondtime2] = useState(0);
  const intervalRef = useRef(null);
  const [betAlert, setBetAlert] = useState(false);
  const [historyPage, setHistoryPage] = useState(0);
  const [activeVoice, setActiveVoice] = useState(true);

  const dispatch = useDispatch();
  const [winResult, setWinResult] = useState(null);
  const [resultPopup, setResultPopup] = useState(false);
  const [copyPopup, setCopyPopup] = useState(false);
  const [activePoint, setActivePoint] = useState(1);
  const [isRaceOver, setIsRaceOver] = useState(false);
  const [historySection, setHistorySection] = useState(null);
  const [bethistory, setBetHistory] = useState(null);
  const [stopCar, setStopCar] = useState(false);
  const [running, setRunning] = useState(false);

  const [selectBet, setSelectBet] = useState("");
  const selectBetHandle = async (data) => {
    setSelectBet(data);
    setTimeout(() => {
      setOpenPopup(true);
    }, 100);
  };
  const [animate, setAnimate] = useState(false);
  const generateRandomNumber = () => {
    const number = Math.floor(Math.random() * 10);
    setTimeout(() => selectBetHandle(number), 5000);
    setAnimate(true);
    setTimeout(() => setAnimate(false), 5000);
  };

  const handleWingoMinut = async (data) => {
    setActiveTime(data);
    localStorage.setItem("wingominute", data);

    setTypeid1(data);
    setPage(1);

    setPageto(10);
  };

  const [isChecked, setIsChecked] = useState(true);

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };

  const [balance, setBalance] = useState(1);
  // const [quantity, setQuantity] = useState(1);
  const [multiplier, setMultiplier] = useState(1);

  const balanceOptions = [1, 10, 100, 1000];

  const totalAmount = balance * multiplier;

  const handleVoice = () => {
    const newVoiceState = !activeVoice;
    setActiveVoice(newVoiceState);
    localStorage.setItem("voice", newVoiceState);
  };
  useEffect(() => {
    const wingominutes = localStorage?.getItem("wingominute");
    if (wingominutes !== null) {
      setActiveTime(Number(wingominutes));
      setTypeid1(Number(wingominutes));
    }

    if (typeid1 !== null) {
      debouncedDispatch(dispatch, typeid1, pageno, pageto);
      debouncedDispatchHistory(dispatch, typeid1, pageno, pageto);
 
      openAudio();
    }

    const voiceState = localStorage.getItem("voice");
    if (voiceState !== null) {
      setActiveVoice(JSON.parse(voiceState));
    }

    if (openPopup) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "auto"; // or 'visible' depending on your default
    };
  }, [activeTime, openPopup]);

  const audio1Ref = useRef(new Audio(Audio1));
  const audio2Ref = useRef(new Audio(Audio2));

  const openAudio = () => {
    audio1Ref.current.muted = true;
    audio1Ref.current.play().catch((error) => {
      console.error("Error playing audio1:", error);
    });
    audio2Ref.current.muted = true;
    audio2Ref.current.play().catch((error) => {
      console.error("Error playing audio2:", error);
    });
  };

  const playAudio1 = () => {
    audio1Ref.current.muted = false;
    audio1Ref.current.play().catch((error) => {
      console.error("Error playing audio1:", error);
    });
  };

  const playAudio2 = () => {
    audio2Ref.current.muted = false;
    audio2Ref.current.play().catch((error) => {
      console.error("Error playing audio2:", error);
    });
  };

  const [cars, setCars] = useState(
    Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      position: 87,
      speed: Math.random() * 1 + 1,
      running: false,
    }))
  );

  const handleDetail = (i) => {
    if (details === i) {
      return setDetails(null);
    }
    setDetails(i);
  };

  const handleRefersh = () => {
    dispatch(userDetail()).then((res) => {
      if (res.payload.status) {
        setRefeshPopup(true);
      }
    });
    setTimeout(() => {
      setRefeshPopup(false);
    }, 2000);
  };
  const fetchNewData = async (pageno, pageto) => {
    await dispatch(carGamePeriodList({ typeid1, pageno, pageto }))
    
    await dispatch(carGameHistory({ typeid1, pageno, pageto }));
  };
  const handleIncrease = async () => {
    const newPageNo = pageno + 10;
    const newPageTo = pageto + 10;
    setPage(newPageNo);
    setPageto(newPageTo);
    await fetchNewData(newPageNo, newPageTo);
    dispatch(carGameHistory({ typeid1, pageno, pageto }));
  };

  const handleDecrease = async () => {
    if (pageno >= 10) {
      const newPageNo = pageno - 10;
      const newPageTo = pageto - 10;
      setPage(newPageNo);
      setPageto(newPageTo);
      await fetchNewData2(newPageNo, newPageTo);
    }
  };

  const fetchNewData2 = async (pageno, pageto) => {
    await dispatch(carGamePeriodList({ typeid1, pageno, pageto }))
    await dispatch(carGameHistory({ typeid1, pageno, pageto }));
  };

  const handleBet = async () => {
    dispatch(
      carGameBet({ typeid1, activePoint, selectBet, balance, multiplier })
    ).then((res) => {
      setBetAlert(true);
      dispatch(userDetail());
      setOpenPopup(false);
      setMessage(res.payload.message);
      setBalance(1);
      setMultiplier(1);
      setActiveX(0);

      setTimeout(() => {
        setMessage("");
      }, 3000);

      if (res.payload.status) {
        dispatch(carGameHistory({ typeid1, pageno, pageto }));
      }
    });
  };

  const debouncedDispatch = useCallback(
    debounce((dispatch, typeid1, pageno, pageto) => {
      dispatch(carGamePeriodList({ typeid1, pageno, pageto }))
    }, 500),
    [dispatch, typeid1]
  );


  const debouncedDispatchHistory = useCallback(
    debounce((dispatch, typeid1, pageno, pageto) => {
      dispatch(carGameHistory({ typeid1, pageno, pageto })).then((res) => {
        setHistoryPage(res?.payload?.page);
      });
    }, 500),
    [dispatch, typeid1]
  );

  const debouncedDispatchResult = useCallback(
    debounce((dispatch, typeid1, pageno, pageto) => {
      dispatch(carGameHistory({ typeid1, pageno, pageto })).then((res) => {
        if (res?.payload.data?.gameslist[0]?.status == 1) {
          dispatch(userDetail());
          setWinResult(true);
        } else {
          setWinResult(false);
        }
      });
    }, 500),
    [dispatch, typeid1]
  );

  useEffect(() => {
    // dispatch(carGamePeriodList({ typeid1, pageno, pageto }))
    dispatch(carGameHistory({ typeid1, pageno, pageto })).then((res) => {
      setHistoryPage(res?.payload?.page);
    });
    setTimeout(() => {
      setRefeshPopup(false);
      setBetAlert(false);
    }, 2000);

    const handler = (msg) => {
      setPage(1);
      setPageto(10);
      // Realtime data

      if (
        msg?.data[1]?.period == carGameHistoryData?.gameslist[0]?.stage &&
        carGameHistoryData?.gameslist[0]?.stage !== undefined &&
        running == false
      ) {
        // debouncedDispatchResult(dispatch, typeid1, pageno, pageto);
        // const timer = setTimeout(() => {
        //   setResultPopup(true);
        // }, 8000);

        // return () => clearTimeout(timer);
      }

      if (
        typeid1 == 1 &&
        Array.isArray(msg?.data) &&
        msg.data[0].game == "wingo"
      ) {
        debouncedDispatch(dispatch, typeid1, pageno, pageto);

        console.log("server data received");
      }

      if (
        typeid1 == 3 &&
        Array.isArray(msg?.data) &&
        msg.data[0].game == "wingo3"
      ) {
        debouncedDispatch(dispatch, typeid1, pageno, pageto);
      }

      if (
        typeid1 == 5 &&
        Array.isArray(msg?.data) &&
        msg.data[0].game == "wingo5"
      ) {
        debouncedDispatch(dispatch, typeid1, pageno, pageto);
      }
      if (
        typeid1 == 10 &&
        Array.isArray(msg?.data) &&
        msg?.data[0].game == "wingo10"
      ) {
        debouncedDispatch(dispatch, typeid1, pageno, pageto);
      }
    };

    socket.on("data-server", handler);
    return () => {
      socket.off("data-server", handler);
    };
  }, [
    pageno,
    stopCar,

    pageto,
    dispatch,
    betAlert,
    messages,
    debouncedDispatchResult,
    resultPopup,
    winResult,
  ]);

 
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [gameHistory, openTime, successMessage, carGamePeriodListData?.length]);



  useEffect(() => {
    // Clear any existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    // Set up new interval based on typeid1

    if (typeid1 == 5) {
      socket.current = io.connect(host);
      const eventName = `timeUpdate_5`;
      socket.current.on(eventName, (data) => {
        if (!data) {
          return;
        }
        const { minute, secondtime1, secondtime2 } = data;
        setMinutetime2(minute);
        setSecondtime1(secondtime1);
        setSecondtime2(secondtime2);
        // Handle open time logic based on received data
        if (
          minute === 0 &&
          secondtime1 === 0 &&
          secondtime2 <= 5 &&
          secondtime2 >= 1
        ) {
          setOpenTime(true);
          setOpenPopup(false);
          if (activeVoice) playAudio1();
        } else {
          setOpenTime(false);
        }

        if (minute === 4 && secondtime1 === 5 && secondtime2 === 9) {
          startRace();
          if (activeVoice) playAudio2();
        }
      });

      // Cleanup function when the component unmounts or dependencies change
      return () => {
        socket.current.off(eventName);
        socket.current.disconnect(); // Disconnect socket when unmounting
      };
    }
    if (typeid1 === 3) {
      socket.current = io.connect(host);

      const eventName = `timeUpdate_3`;
      socket.current.on(eventName, (data) => {
        if (!data) {
          return;
        }
        const { minute, secondtime1, secondtime2 } = data;

        setMinutetime2(minute);
        setSecondtime1(secondtime1);
        setSecondtime2(secondtime2);

        // Handle open time logic based on received data
        if (
          minute === 0 &&
          secondtime1 === 0 &&
          secondtime2 <= 5 &&
          secondtime2 >= 1
        ) {
          setOpenTime(true);
          setOpenPopup(false);
          if (activeVoice) playAudio1();
        } else {
          setOpenTime(false);
        }

        if (minute === 2 && secondtime1 === 5 && secondtime2 === 9) {
          startRace();
          if (activeVoice) playAudio2();
        }
      });

      // Cleanup function when the component unmounts or dependencies change
      return () => {
        socket.current.off(eventName); // Cleanup socket listener
        // Optionally, disconnect the socket if needed
        socket.current.disconnect(); // Disconnect socket when unmounting
      };
    }
    if (typeid1 == 1) {
      socket.current = io.connect(host);
      const eventName = `timeUpdate_11`;
      socket.current.on(eventName, (data) => {
        if (!data) {
          return;
        }
        const { minute, secondtime1, secondtime2 } = data;

        setMinutetime2(minute);
        setSecondtime1(secondtime1);
        setSecondtime2(secondtime2);

        // Handle open time logic based on received data
        if (
          minute === 0 &&
          secondtime1 === 0 &&
          secondtime2 <= 5 &&
          secondtime2 >= 1
        ) {
          setOpenTime(true);
          setOpenPopup(false);
          if (activeVoice) playAudio1();
        } else {
          setOpenTime(false);
        }

        if (
          minute === 0 &&
          secondtime1 === 5 &&
          (secondtime2 === 9 || secondtime2 === 8)
        ) {
        
          startRace();
          if (activeVoice) playAudio2();
        }
      });

      // Cleanup function when the component unmounts or dependencies change
      return () => {
        socket.current.off(eventName); // Cleanup socket listener
        // Optionally, disconnect the socket if needed
        socket.current.disconnect(); // Disconnect socket when unmounting
      };
    }
    if (typeid1 == 10) {
      socket.current = io.connect(host);
      const eventName = `timeUpdate_30`; // Update event name if necessary
      socket.current.on(eventName, (data) => {
        if (!data) {
          return;
        }
        const { minute, secondtime1, secondtime2 } = data;
        setMinutetime2(minute);
        setSecondtime1(secondtime1);
        setSecondtime2(secondtime2);

        // Handle open time logic based on received data for 10 minutes
        if (
          minute === 0 &&
          secondtime1 === 0 &&
          secondtime2 <= 5 &&
          secondtime2 >= 1
        ) {
          setOpenTime(true);
          setOpenPopup(false);
          if (activeVoice) playAudio1();
        } else {
          setOpenTime(false);
        }

        // Check for race start condition for 10 minutes
        if ((minute === 0 && secondtime1 === 0 && secondtime2 === 0)||(minute === 0 && secondtime1 === 2 && secondtime2 === 9)||(minute === 0 && secondtime1 === 2 && secondtime2 === 8)) {
          startRace();        
           // Ensure the popup is triggered
        }
      
      });

      // Cleanup function when the component unmounts or dependencies change
      return () => {
        socket.current.off(eventName);
        socket.current.disconnect(); // Disconnect socket when unmounting
      };
    }
    // Cleanup on component unmount or when typeid1 changes
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        if (socket.current) {
          socket.current.disconnect(); // Disconnect if socket was established
          socket.current = null; // Clean up socket reference
        }
      }
    };
  }, [typeid1, activeVoice]);

  // end

  const copyToClipboard = (number) => {
    navigator.clipboard
      .writeText(String(number))
      .then(() => {
        setCopyPopup(true);
        console.log("Copied to clipboard");
        setTimeout(() => {
          setCopyPopup(false);
        }, 1500);
      })
      .catch((err) => {
        console.error("Failed to copy the text: ", err);
      });
  };

  // 


  const getRandomNumbers = (length, max) => {
    return Array.from({ length }, () => Math.floor(Math.random() * max) + 1);
  };

  const handleClose = () => {
    setWinResult(null);
    setResultPopup(false);
  };

  // car games
  const ballImages = {
    1: ball1,
    2: ball2,
    3: ball3,
    4: ball4,
    5: ball5,
    6: ball6,
    7: ball7,
    8: ball8,
    9: ball9,
    10: ball10,
  };

  const carImages = [
    car1,
    car2,
    car3,
    car4,
    car5,
    car6,
    car7,
    car8,
    car9,
    car10,
  ];
  const winnerImages = [
    winnerCar10,
    winnerCar1,
    winnerCar2,
    winnerCar3,
    winnerCar4,
    winnerCar5,
    winnerCar6,
    winnerCar7,
    winnerCar8,
    winnerCar9,
  ];
  const WinnerPlaceImage = [
    WinnerPlaceImage1,
    WinnerPlaceImage2,
    WinnerPlaceImage3,
  ];

  const [winners, setWinners] = useState([]);
  const [activeImage, setActiveImage] = useState(false);
  const [periodId, setPeriodId] = useState(Date.now());
  const [showWinners, setShowWinners] = useState(false);

  const [startLinePosition, setStartLinePosition] = useState(280); // Initial position in pixels
  const [endLinePosition, setEndLinePosition] = useState(-100); // Initial position in pixels

  const [possibleWinners, setPossibleWinners] = useState([]);

  // Listen for winner data updates

  useEffect(() => {
    if (carGamePeriodListData?.data?.gameslist[0]?.amount) {
      const winners = carGamePeriodListData?.data?.gameslist[0].amount
        .split(",")
        .map((num) => {
          const parsedNum = Number(num);
          // If the parsed number is 0, replace it with 10
          return parsedNum === 0 ? 10 : parsedNum;
        });
      setPossibleWinners(winners);

      // Update car speeds if race is already running
      if (running) {
        setCars((prevCars) =>
          prevCars.map((car) => {
            const winnerIndex = winners.indexOf(car.id);
            let speed;

            if (winnerIndex === 0) {
              speed = Math.random() * 0.9 + 5.6;
            } else if (winnerIndex === 1) {
              speed = Math.random() * 0.9 + 6.8;
            } else if (winnerIndex === 2) {
              speed = Math.random() * 0.9 + 5.3;
            } else {
              speed = Math.random() * 0.9 + 5;
            }

            return {
              ...car,
              speed,
            };
          })
        );
      }
    }
  }, [carGameHistoryData, running]);

  const startRace = () => {
  
    setWinners([]);
    setRunning(true);
    setPeriodId(Date.now());
    setIsRaceOver(false); // Reset race completion state
    setResultPopup(false);

// car timing control
    setCars((prevCars) =>
      prevCars.map((car) => ({
        ...car,
        position: 85,
        speed: Math.random() * 0.9 + 5.1, // Initial random speed
        running: true,
      }))
    );


    setActiveImage(true);
    setStartLinePosition((linePosition) => linePosition + 1000);
    setEndLinePosition((EndlinePosition) => EndlinePosition + 20);
  };

  // Update race logic to handle dynamic speed changes
  useEffect(() => {
    if (running) {
    
      const interval = setInterval(() => {
        setCars((prevCars) => {
          const newCars = prevCars.map((car) => ({
            ...car,
            position: car.position - car.speed,
          }));

          // Check for finished cars and sort by position
          const finishedCars = newCars
            .filter((car) => car.position <= 0)
            .sort((a, b) => {
              if (possibleWinners.length > 0) {
                return (
                  possibleWinners.indexOf(a.id) - possibleWinners.indexOf(b.id)
                );
              }
              // Otherwise sort by position
              return a.position - b.position;
            });

          if (finishedCars.length >= 3) {
            setTimeout(() => {
              setWinners(historySection?.data?.gameslist.slice(0, 1));
              setIsRaceOver(true); // Race is over

              setCars((prevCars) =>
                prevCars.map((car) => ({
                  ...car,
                  position: 87, // Reset to original position
                  running: false,
                }))
              );

              setShowWinners(true);
              setTimeout(() => {
                setShowWinners(false);
              }, 3000);
            }, 1000);
            setRunning(false);
            setActiveImage(false);
            clearInterval(interval);
          }

          return newCars;
        });
      }, 200);

      return () => clearInterval(interval);
    }
  }, [running, possibleWinners]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const carIndex = parseInt(e.key) - 1;
      if (carIndex >= 0 && carIndex < cars.length) {
        setCars((prevCars) => {
          const newCars = [...prevCars];
          newCars[carIndex].position = 0;
          newCars[carIndex].speed += 0.8;
          return newCars;
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    if (running) {
      const interval = setInterval(() => {
        setCars((prevCars) => {
          const newCars = prevCars.map((car) => ({
            ...car,
            position: car.position - car.speed,
          }));

          // Sort cars by position and ensure they finish in predetermined order
          const sortedCars = possibleWinners
            .map((id) => newCars.find((car) => car.id === id))
            .filter(Boolean);

          if (sortedCars[0]?.position <= 0) {
            setTimeout(() => {
              setWinners(sortedCars);
            }, 1200);
            setRunning(false);
            setActiveImage(false);
            clearInterval(interval);
          }

          return newCars;
        });
      }, 200);

      return () => clearInterval(interval);
    }

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [running, cars]);

  useEffect(() => {
    if (!running && winners.length > 0) {
      setHistorySection(carGamePeriodListData);
      setBetHistory(carGameHistoryData);
    }
  }, [running, winners, carGameHistoryData]);

  useEffect(() => {
    if (running) {
      // Move the start line to the right and hide it
      const timer = setTimeout(() => {
        setStartLinePosition(500); // Move it far off the screen
      }, 200); // Adjust the delay to match the animation duration

      return () => clearTimeout(timer);
    } else {
      // Reset the start line position when the race is over
      const timer = setTimeout(() => {
        setStartLinePosition(280);
      }, 1000); // Adjust the delay to match the animation duration

      return () => clearTimeout(timer);
    }
  }, [running]);

  useEffect(() => {
    setHistorySection(carGamePeriodListData);

    if (running) {
      // Move the end line to position when race starts
      const timer = setTimeout(() => {
        setEndLinePosition(60); // Position where cars will cross
      }, 3000); // Adjust timing to match when cars are about to finish

      return () => clearTimeout(timer);
    } else {
      // Reset end line position when race is not running
      const time = setTimeout(() => {
        setEndLinePosition(-100);
      }, 1300);
      return () => clearTimeout(time);
    }
  }, [running, carGamePeriodListData]);


  useEffect(() => {
    if (!running && winners.length > 0) {
      const timeoutId = setTimeout(() => {
        setCars((prevCars) =>
          prevCars.map((car) => ({ ...car, position: 87, running: false }))
        );
        // empty winner and set histry result
        setWinners([]);
        console.log("mos",carGamePeriodListData?.data?.gameslist[0]?.period,carGameHistoryData?.gameslist[0]?.stage,running)
        if (carGamePeriodListData?.data?.gameslist[0]?.period == carGameHistoryData?.gameslist[0]?.stage &&
          carGameHistoryData?.gameslist[0]?.stage !== undefined &&
          running == false
        ) {
          debouncedDispatchResult(dispatch, typeid1, pageno, pageto);
                   setResultPopup(true);
              }
      }, 5000);

      return () => clearTimeout(timeoutId);
    }
  }, [running, winners]);

  const imgData = {
    1: ZeroImg,
    2: OneImg,
    3: TwoImg,
    4: ThreeImg,
    5: FourImg,
    6: FiveImg,
    7: SixImg,
    8: SevenImg,
    9: EightImg,
    0: NineImg,
  };

  const getImageFromNumber = (number) => {
    if (number) {
      return number
        ?.toString()
        ?.split(",")
        .map((num) => imgData[num]);
    } else {
      throw new Error("Input is not a valid number or string");
    }
  };

  // Add new state for shuffled car indices
  const [shuffledIndices, setShuffledIndices] = useState(
    [...Array(10)].map((_, i) => i + 1)
  );

  // Function to shuffle array
  const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  // Set up interval for shuffling during race
  useEffect(() => {
    let shuffleInterval;

    if (running) {
      // Start shuffling when race begins
      shuffleInterval = setInterval(() => {
        setShuffledIndices((prev) => shuffleArray(prev));
      }, 300); // Shuffle every 300ms
    } else {
      // Reset to original order when race ends
      setShuffledIndices([...Array(10)].map((_, i) => i + 1));
    }

    return () => {
      if (shuffleInterval) {
        clearInterval(shuffleInterval);
      }
    };
  }, [running]);

  return (
    <>
     <div className='nav-bg px-1  sticky top-0 z-[999999999]'>
            <div className="container-section flex  items-center relative">
              <button className='absolute'><Link to={"/"}>  <IoIosArrowBack className='text-xl' /></Link></button>
              <div className='text-center flex justify-center items-center m-auto'><img src={bannergetData?.gameall?.logo} alt="" className='w-28' /></div>
              <p className='absolute right-1 flex items-center'><Link to={"/main/CustomerService"} className=' gray-50 '><MdSupportAgent className='text-white text-2xl' /></Link>
                <Link><img src={activeVoice ? VoiceImg : VoiceOffImg} alt="" className='ms-1 w-7 h-7' onClick={handleVoice} /></Link>
              </p>
            </div>
          </div>

      <HeaderInfo
        handleRefersh={handleRefersh}
        money={Number(userInfo?.money_user).toFixed(2)}
      />

      <div className="container-section relative mt-[-79px]">
        {/* time tabs */}
        <div className="grid grid-cols-12 nav-bg rounded-xl ">
        <div
            className={`col-span-3  cursor-pointer flex items-center flex-col justify-center py-2  rounded-xl  ${
              activeTime == "10" ? "blue-linear2" : ""
            }`}
            onClick={() => handleWingoMinut(10)}
          >
            <img
              src={activeTime == "10" ? TimeActiveImg : TimeImg}
              alt=""
              className="w-10"
            />
            <p
              className={`text-center   fs-sm font-sans leading-4 ${
                activeTime == "10" ? "text-white" : "gray-100"
              }`}
            >
              Win Go <br /> 30s
            </p>
          </div>


          <div
            className={`col-span-3 cursor-pointer  flex items-center flex-col justify-center py-2 ${
              activeTime == "1" ? "blue-linear2" : ""
            } rounded-xl`}
            onClick={() => handleWingoMinut(1)}
          >
            <img
              src={activeTime == "1" ? TimeActiveImg : TimeImg}
              alt=""
              className="w-10"
            />
            <p
              className={`text-center  fs-sm font-sans leading-4 ${
                activeTime == "1" ? "text-white" : "gray-100"
              }`}
            >
              Win Go <br /> 1Min
            </p>
          </div>
          <div
            className={`col-span-3  cursor-pointer flex items-center flex-col justify-center py-2  rounded-xl  ${
              activeTime == "3" ? "blue-linear2" : ""
            }`}
            onClick={() => handleWingoMinut(3)}
          >
            <img
              src={activeTime == "3" ? TimeActiveImg : TimeImg}
              alt=""
              className="w-10"
            />
            <p
              className={`text-center   fs-sm font-sans leading-4 ${
                activeTime == "3" ? "text-white" : "gray-100"
              }`}
            >
              Win Go <br /> 3Min
            </p>
          </div>
          <div
            className={`col-span-3  cursor-pointer flex items-center flex-col justify-center py-2  rounded-xl  ${
              activeTime == "5" ? "blue-linear2" : ""
            }`}
            onClick={() => handleWingoMinut(5)}
          >
            <img
              src={activeTime == "5" ? TimeActiveImg : TimeImg}
              alt=""
              className="w-10"
            />
            <p
              className={`text-center   fs-sm font-sans leading-4 ${
                activeTime == "5" ? "text-white" : "gray-100"
              }`}
            >
              Win Go <br /> 5Min
            </p>
          </div>

       
        </div>

        {/* wingo time period */}
        <div className="wingo-period-bg flex justify-between items-center mt-4 rounded-lg p-4  text-white">
          {/* Left Section */}
          <div>
            <div className="flex items-center space-x-1">
              <p className="text-sm font-semibold">Period</p>
              <button
                className="border border-white flex items-center  text-white rounded-full px-1 py-1  transition"
                onClick={() => setHowtoPlay(true)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 36 36"
                  fill="currentColor"
                >
                  <path d="M23.67 3H12.33C6.66 3 5.25 4.515 5.25 10.56V27.45C5.25 31.44 7.44 32.385 10.095 29.535L10.11 29.52C11.34 28.215 13.215 28.32 14.28 29.745L15.795 31.77C17.01 33.375 18.975 33.375 20.19 31.77L21.705 29.745C22.785 28.305 24.66 28.2 25.89 29.52C28.56 32.37 30.735 31.425 30.735 27.435V10.56C30.75 4.515 29.34 3 23.67 3ZM11.67 18C10.845 18 10.17 17.325 10.17 16.5C10.17 15.675 10.845 15 11.67 15C12.495 15 13.17 15.675 13.17 16.5C13.17 17.325 12.495 18 11.67 18ZM11.67 12C10.845 12 10.17 11.325 10.17 10.5C10.17 9.675 10.845 9 11.67 9C12.495 9 13.17 9.675 13.17 10.5C13.17 11.325 12.495 12 11.67 12ZM24.345 17.625H16.095C15.48 17.625 14.97 17.115 14.97 16.5C14.97 15.885 15.48 15.375 16.095 15.375H24.345C24.96 15.375 25.47 15.885 25.47 16.5C25.47 17.115 24.96 17.625 24.345 17.625ZM24.345 11.625H16.095C15.48 11.625 14.97 11.115 14.97 10.5C14.97 9.885 15.48 9.375 16.095 9.375H24.345C24.96 9.375 25.47 9.885 25.47 10.5C25.47 11.115 24.96 11.625 24.345 11.625Z"></path>
                </svg>
                <span className="ml-2 text-sm">How to play</span>
              </button>
            </div>
            <h5 className="text-lg font-medium mt-2">
              {carGamePeriodListData?.period}
            </h5>
          </div>

          {/* Right Section - Timer */}
          <div className="flex flex-col items-end">
            <p className="text-sm font-bold">Time remaining</p>
            <div className="flex items-center mt-1 space-x-1">
              <span className="nav-bg text-lg font-semibold w-6 h-6 flex items-center justify-center gray-100 rounded">
                {minutetime1}
              </span>
              <span className="nav-bg  text-lg font-semibold w-6 h-6 flex items-center justify-center gray-100 rounded">
                {minutetime2}
              </span>
              <span className="text-lg font-semibold">:</span>
              <span className="nav-bg  text-lg font-semibold w-6 h-6 flex items-center justify-center gray-100 rounded">
                {secondtime1}
              </span>
              <span className="nav-bg  text-lg font-semibold w-6 h-6 flex items-center justify-center gray-100 rounded">
                {secondtime2}
              </span>
            </div>
          </div>
        </div>

        {/* Car game section start */}

        <div className=" mx-auto">
          {/* Current Race Participants */}
          <div className="mt-5">
            <div
              className="relative bg-black text-white px-3 py-2 flex justify-between items-center overflow-hidden"
              style={{
                backgroundImage: `url(${bgimg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="text-[10px] font-bold">
                Racing {activeTime == "10" ? "30s" : activeTime + "Min"}
              </div>
              <div className="flex -space-x-1 flex-wrap justify-center">
                {winners.length > 0
                  ? // Show winners after race ends
                    String(winners[0]?.amount)
                      .split(",")
                      .map((winner, index) => (
                        <div key={index} className="relative">
                          <img
                            src={ballImages[winner]}
                            alt={`Winner ${winner}`}
                            className="w-8 h-6 object-contain"
                          />
                        </div>
                      ))
                  : // Show shuffling cars during race
                    shuffledIndices.map((index) => (
                      <img
                        key={index}
                        src={ballImages[index]}
                        alt={`Car ${index}`}
                        className="w-5 h-5 object-contain"
                      />
                    ))}
              </div>

              <div className="text-[10px]">
                Per.{" "}
                <span className="font-semibold">
                  {carGamePeriodListData?.data?.gameslist?.[0]?.period ||
                    periodId ||
                    "Loading..."}
                </span>
              </div>
            </div>
          </div>
          <div>
            <div className="sceneryImg"> </div>
          </div>
          {/* Race Track */}
          <div
            className={`bg-image-cars-games ${
              activeImage ? "active" : ""
            } w-full h-[13rem] mx-auto text-center mt-4`}
          >
            {!running && winners?.length === 0 && (
              <div className="flex justify-center items-center mt-10 absolute left-0 right-0">
                {minutetime1 === 0 &&
                  minutetime2 === 0 &&
                  secondtime1 === 0 &&
                  secondtime2 <= 5 && (
                    <div className="bg-gray-800 w-32 h-10 rounded-xl shadow-lg flex items-center justify-between p-1 z-[100]">
                      {/* Red Light */}
                      <motion.img
                        src={redLight}
                        alt="Red Light"
                        className="w-7 h-7 rounded-full"
                        style={{
                          filter: `brightness(${
                            activeLight === "red" ? 1 : 0.7
                          })`,
                        }}
                        animate={{
                          opacity: activeLight === "red" ? 1 : 0.3,
                        }}
                      />

                      {/* Yellow Light */}
                      <motion.img
                        src={yellowLight}
                        alt="Yellow Light"
                        className="w-7 h-7 rounded-full"
                        style={{
                          filter: `brightness(${
                            activeLight === "yellow" ? 1 : 0.7
                          })`,
                        }}
                        animate={{
                          opacity: activeLight === "yellow" ? 1 : 0.3,
                        }}
                      />

                      {/* Green Light */}
                      <motion.img
                        src={greenLight}
                        alt="Green Light"
                        className="w-7 h-7 rounded-full"
                        style={{
                          filter: `brightness(${
                            activeLight === "green" ? 1 : 0.7
                          })`,
                        }}
                        animate={{
                          opacity: activeLight === "green" ? 1 : 0.3,
                        }}
                      />
                    </div>
                  )}
              </div>
            )}

            {winners.length > 0 && (
              <div
                className="w-full mx-auto inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in"
                style={{
                  backgroundImage: `url(${bg})`,
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                  height: "206px",
                }}
              >
                <div className="p-8 rounded-3xl text-center animate-scale-up">
                  <ol className="w-[20rem] mt-3 flex flex-row items-end justify-center gap-5">
                    {String(winners[0]?.amount)
                      .split(",")
                      .map((car, index) => (
                        <motion.div
                          key={car.id}
                          className={`flex flex-col items-center ${
                            index === 0
                              ? "order-2"
                              : index === 1
                              ? "order-1"
                              : "order-3"
                          }`}
                          initial={{ opacity: 0, y: 50 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.5, duration: 0.6 }}
                        >
                          <img
                            src={WinnerPlaceImage[index]}
                            alt={`Place ${index + 1}`}
                            className="w-16 mx-auto"
                          />
                          <motion.img
                            src={winnerImages[car]}
                            alt={`Winner Car ${car}`}
                            className={`mx-auto ${
                              index === 0
                                ? "w-32"
                                : index === 1
                                ? "w-24"
                                : "w-20"
                            }`}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.5, duration: 0.6 }}
                          />
                        </motion.div>
                      ))}
                  </ol>
                </div>
              </div>
            )}

            {/* Cars - Start at left: 20px */}
            <div className="relative h-[90%] mt-[15px] ">
              {cars.map((car) => (
                <motion.img
                  key={car.id}
                  src={carImages[car.id - 1]}
                  alt={`Car ${car.id}`}
                  className="absolute h-3 w-auto mt-5 z-30"
                  animate={{ left: `${car.position}%` }}
                  transition={{ ease: "linear", duration: 0.5 }}
                  style={{ top: `${car.id * 15}px`, left: "30px" }}
                />
              ))}

              <motion.div
                className="h-[150px] absolute bottom-0 w-[80px] -z-1"
                animate={{ left: `${startLinePosition}px` }}
                // transition={{ ease: "linear", duration: 2 }}
              >
                <img
                  src={startline}
                  alt=""
                  className="h-[150px] absolute bottom-2"
                  style={{ transform: "rotate3d(3, 5, 3, 335deg)" }}
                />
              </motion.div>

              <motion.div
                className="h-[150px] absolute bottom-0 w-[80px] -z-1"
                animate={{ left: `${endLinePosition}px` }}
                transition={{ ease: "linear", duration: 1 }} // Faster transition
                style={{ transform: "rotate3d(3, 5, 3, 335deg)" }}
              >
                <img
                  src={startline}
                  alt=""
                  className="h-[150px] absolute bottom-2"
                />
              </motion.div>
            </div>
          </div>

       
        </div>

        {/* bet period section */}

        <div className="relative">
          <div className="nav-bg mt-3 p-2">
            <div className="flex justify-between items-center">
              <button
                className={`bg-body text-sm font-medium w-full py-2 rounded-xl border border-gray-300 ${
                  activePoint == 1
                    ? "bg-[#fb5b5b] text-white font-bold"
                    : "text-white bg-body"
                }`}
                onClick={() => setActivePoint(1)}
              >
                1st
              </button>

              <button
                className={`bg-body text-sm font-medium w-full py-2 rounded-xl border border-gray-300 mx-2 
            ${
              activePoint == 2
                ? "bg-[#fb5b5b] text-white font-bold"
                : "text-white bg-body  "
            }`}
                onClick={() => setActivePoint(2)}
              >
                2nd
              </button>

              <button
                className={`bg-body text-sm font-medium w-full py-2 rounded-xl border border-gray-300 rounded-bl-lg 
            ${
              activePoint === 3
                ? "bg-[#fb5b5b] text-white font-bold"
                : "text-white bg-body  "
            }`}
                onClick={() => setActivePoint(3)}
              >
                3rd
              </button>
            </div>

            <div className=" mt-2 p-2 rounded-lg">
              <div className="grid grid-cols-10 gap-2">
                {ImgData.map((item, i) => (
                  <div
                    key={i}
                    className={`col-span-2 ${animate ? "animate-up-down" : ""}`}
                    onClick={() => selectBetHandle(i + 1)}
                    style={{ animationDelay: `${i * 0.3}s` }}
                  >
                    <img src={item} alt={`Image ${i}`} className="w-10 mx-1" />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between mt-2">
              <button
                className="rounded-md border color-red-200 px-2 text-base border-[--red-color-200] mr-2 py-1"
                onClick={generateRandomNumber}
              >
                Random
              </button>
              <div className="flex items-center ">
                {xData.map((item, i) => (
                  <button
                    className={`bg-body gray-50 text-sm mr-1 px-2 py-[5px] rounded-md ${
                      activeX === i ? "bg-home-lg text-white" : ""
                    }`}
                    key={i}
                    onClick={() => {
                      setActiveX(i);
                      setMultiplier(item);
                    }}
                  >
                    X{item}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center mt-3 gap-3 rounded-full">
              <button
                className="w-[80px] h-[30px] bg-gradient-to-r from-[#ff9600] to-[#ffcc00] rounded-md text-xs "
                onClick={() => selectBetHandle("l")}
              >
                Big 2x
              </button>
              <button
                className="w-[80px] h-[30px] bg-gradient-to-r from-[#07beff] to-[#51cbff] rounded-md text-xs"
                onClick={() => selectBetHandle("n")}
              >
                Small 2x
              </button>
              <button
                className="w-[80px] h-[30px] bg-gradient-to-r from-[#fd1167] to-[#ff8092] rounded-md text-xs"
                onClick={() => selectBetHandle("d")}
              >
                Odd 2x
              </button>
              <button
                className="w-[80px] h-[30px] bg-gradient-to-r from-[#0ac04b] to-[#83da0b] rounded-md text-xs"
                onClick={() => selectBetHandle("x")}
              >
                Even 2x
              </button>
            </div>
          </div>
          {openTime && (
            <div className="flex items-center justify-center absolute z-10 m-auto top-0 bottom-0 left-0 right-0 ">
              <span className="text-[120px] colors bg-color-l text-white font-medium rounded-xl  w-28  h-[150px] flex items-center justify-center mr-5">
                0
              </span>
              <span className="ms-5 text-[120px] colors bg-color-l  font-medium rounded-xl text-white  w-28  h-[150px] flex items-center justify-center">
                {secondtime2}
              </span>
            </div>
          )}
          <div className={openTime ? "overlay-section2 block" : "hidden"}></div>
        </div>

        {/* game history */}

        <div className="grid mt-5 grid-cols-12 ">
          <div className="col-span-6 ">
            <button
              className={` flex justify-center items-center h-full w-full py-2 border-none rounded-lg ${
                gameHistory == "ghistory"
                  ? " text-base blue-linear text-white font-medium "
                  : "nav-bg text-sm gray-100"
              }`}
              onClick={() => setGameHistory("ghistory")}
            >
              Game history
            </button>
          </div>

          <div className="col-span-6 ">
            <button
              className={` flex justify-center items-center h-full w-full py-2 border-none rounded-lg ${
                gameHistory == "mhistory"
                  ? " text-base blue-linear text-white font-medium "
                  : "nav-bg text-sm gray-100"
              }`}
              onClick={() => setGameHistory("mhistory")}
            >
              My history
            </button>
          </div>
        </div>
        {/* result game history */}

        {gameHistory === "ghistory" && (
          <div>
            <div className="grid grid-cols-12 bg-darks rounded-t-md p-2 mt-5">
              <div className="col-span-4 flex text-center justify-center">
                <h5 className="heading-h5 text-sm">Period</h5>
              </div>
              <div className="col-span-2 text-center justify-center">
                <h5 className="heading-h5 text-sm">Result</h5>
              </div>
              <div className="col-span-3 text-center justify-center">
                <h5 className="heading-h5 text-sm">B/S</h5>
              </div>
              <div className="col-span-3 text-center justify-center">
                <h5 className="heading-h5 text-sm">O/E</h5>
              </div>
            </div>

            <div className="w-full  ">
              {Array.isArray(historySection?.data?.gameslist) &&
                historySection?.data?.gameslist.map((item, i) => (
                  <div
                    className="grid grid-cols-12 nav-bg p-1 py-4 border-b border-gray-200"
                    key={i}
                  >
                    {/* Period Number */}
                    <div className="col-span-3 flex text-center justify-center items-center">
                      <span className="from-sky-200 gray-50 relative flex text-xs pl-5">
                        {item.period}
                      </span>
                    </div>

                    {/* Image Section */}
                    <div className="col-span-3 flex text-center justify-center items-center pl-6">
                      {getImageFromNumber(item?.amount).map((imgSrc, index) => (
                        <img
                          key={index}
                          src={imgSrc}
                          alt={`game-img-${index}`}
                          className="w-5 h-5 "
                        />
                      ))}
                    </div>

                    {/* Classification Section */}
                    <div className="col-span-3 flex text-center justify-center items-center">
                      {String(item.amount)
                        .split(",")
                        .map((letter, index) => (
                          <span
                            key={index}
                            className={`px-1  mx-[3px] fs-sm py-[2px] font-semibold rounded ${
                              letter > 4 ? "car-yellow" : "bgs-blue-500"
                            }`}
                          >
                            {letter > 4 ? "B" : "S"}
                          </span>
                        ))}
                    </div>

                    <div className="col-span-3 flex text-center justify-center items-center">
                      {String(item.amount)
                        .split(",")
                        .map((letter, index) => (
                          <span
                            key={index}
                            className={`px-1  mx-[3px] gray-100 fs-sm py-[2px] font-semibold rounded ${
                              letter % 2 === 0 ? "car-green" : "car-red"
                            }`}
                          >
                            {letter % 2 === 0 ? "E" : "O"}
                          </span>
                        ))}
                    </div>
                  </div>
                ))}
            </div>

            <div className="nav-bg p-6 flex items-center justify-center mt-5">
              {/* Decrease Page Button */}
              <button
                className={`rounded-md p-2 mr-4 ${
                  pageto / 10 >= 2 ? "bg-home-lg gray-100" : "bg-home-lg"
                }`}
                disabled={pageto / 10 <= 1}
                onClick={handleDecrease}
              >
                <IoIosArrowBack className="text-lg" />
              </button>

              <span className="fs-sm gray-100">
                {pageto / 10}/{carGamePeriodListData?.page}
              </span>

              {/* Increase Page Button */}
              <button
                className={`rounded-md p-2 ms-4 ${
                  carGamePeriodListData?.page > pageto / 10
                    ? "bg-home-lg text-white"
                    : "bg-home-lg"
                }`}
                disabled={carGamePeriodListData?.page <= pageto / 10}
                onClick={handleIncrease}
              >
                <IoIosArrowForward className="text-lg" />
              </button>
            </div>
          </div>
        )}

        {gameHistory == "mhistory" && (
          <div className="nav-bg p-2 py-3 mt-5">
            <div className="flex items-end justify-end mb-3">
              <Link className="gray-100 fs-sm border rounded-lg border-color-blue px-3 py-1 flex item-center items-end ">
                Details <IoIosArrowDropright className="mb-[2px]" />
              </Link>
            </div>

            {carGameHistoryData?.gameslist == "" && (
              <div className="mt-5">
                <EmptyData />
              </div>
            )}

            {Array.isArray(carGameHistoryData?.gameslist) &&
              carGameHistoryData?.gameslist?.map((item, i) => (
                <div key={i}>
                  <div
                    className="  flex items-center justify-between"
                    onClick={() => handleDetail(i)}
                  >
                    <div className="flex items-center">
                      <div
                        className={`flex justify-center h-10 w-10 items-center text-sm rounded-md mr-2 
                       ${
                         item.bet == "x"
                           ? "bgs-green"
                           : item.bet == "d"
                           ? "bgs-red-200"
                           : item.bet == "t"
                           ? "bgs-violet"
                           : item.bet == "l"
                           ? "color-yellow-bg-200"
                           : item.bet == "n"
                           ? "bgs-blue-500"
                           : item.bet == "0"
                           ? "bg-red-voilet"
                           : item.bet == "5"
                           ? "bg-green-voilet"
                           : item.bet == 1 ||
                             item.bet == 3 ||
                             item.bet == 7 ||
                             item.bet == 9
                           ? "bg-home-lg"
                           : "bgs-red-200"
                       }
                        `}
                      >
                        {item.bet == "x"
                          ? "Even"
                          : item.bet == "t"
                          ? "Voilet"
                          : item.bet == "l"
                          ? "Big"
                          : item.bet == "n"
                          ? "Small"
                          : item.bet == "d"
                          ? "Odd"
                          : item.bet}
                      </div>
                      <div>
                        <h3 className="heading-h3 gray-50 text-md">
                          {item?.stage}
                        </h3>
                        <p className="fs-sm gray-100">{item.today}</p>
                      </div>
                    </div>

                    {item.status !== 0 && (
                      <div className="flex flex-col items-end">
                        <div
                          className={`border  px-5 py-[2px] rounded-md text-sm  ${
                            item.status === 1
                              ? "color-green border-color-green"
                              : "color-red-200 border-color-red"
                          }`}
                        >
                          {item.status === 1 ? "Succeed" : " Failed"}
                        </div>
                        <p
                          className={`color-red-200  ${
                            item.status === 1 ? "color-green " : "color-red-200"
                          }`}
                        >
                          {item.status === 1
                            ? "+$" + item.get
                            : "-$" + item.money}
                        </p>
                      </div>
                    )}
                  </div>
                  <div
                    className={`mt-3 history-details ${
                      details === i ? "active mb-5" : ""
                    }`}
                  >
                    <h2 className="heading-h2 gray-50 text-lg">Details</h2>
                    <div className="flex items-center justify-between nav-bg p-1 mb-2 rounded-md">
                      <span className=" gray-100 ">Order number</span>
                      <span className=" gray-100 flex item-center">
                        {item.id_product}
                        <PiCopySimpleBold
                          className="mt-[3px]"
                          onClick={() => copyToClipboard(item?.id_product)}
                        />
                      </span>
                    </div>
                    <div className="flex items-center justify-between nav-bg p-1 mb-2 rounded-md">
                      <span className=" gray-100 ">Period</span>
                      <span className=" gray-100 ">{item.stage}</span>
                    </div>
                    <div className="flex items-center justify-between nav-bg p-1 mb-2  rounded-md">
                      <span className=" gray-100 ">Purchase amount</span>
                      <span className=" gray-100 ">
                        ${parseFloat(item.money) + parseFloat(item.fee)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between nav-bg p-1 mb-2  rounded-md">
                      <span className=" gray-100 ">Quantiy</span>
                      <span className=" gray-100 ">{item.amount}</span>
                    </div>
                    <div className="flex items-center justify-between nav-bg p-1 mb-2  rounded-md">
                      <span className="gray-100 ">Amount after tax</span>
                      <span className="color-red-200 ">${item.money}</span>
                    </div>
                    <div className="flex items-center justify-between nav-bg p-1 mb-2  rounded-md">
                      <span className="gray-100 ">Tax</span>
                      <span className="gray-100 ">${item.fee}</span>
                    </div>
                    <div className="flex items-center justify-between nav-bg p-1 mb-2  rounded-md">
                      <span className="gray-100 ">Result</span>
                      {item.status !== 0 && (
                        <div className=" flex text-center justify-center  items-center">
                          <span
                            className={`color-red-200 text-base  ${
                              item.result === 0
                                ? "color-red-voilet"
                                : item.result === 5
                                ? "color-green-voilet"
                                : item.result === 1 ||
                                  item.result === 3 ||
                                  item.result === 7 ||
                                  item.result === 9 ||
                                  item.result == "x"
                                ? "color-green"
                                : item.result == "t"
                                ? "color-voilet"
                                : "color-red-200"
                            }`}
                          >
                            {item.result}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className=" flex items-center justify-between  nav-bg p-1 mb-2  rounded-md">
                      <span className="gray-100 ">Select</span>
                      <span className=" gray-100 ms-2">
                        {" "}
                        {item.bet == "x"
                          ? "Even"
                          : item.bet == "t"
                          ? "Voilet"
                          : item.bet == "l"
                          ? "Big"
                          : item.bet == "n"
                          ? "Small"
                          : item.bet == "d"
                          ? "Odd"
                          : item.bet}
                      </span>
                    </div>
                    <div className="flex items-center justify-between nav-bg p-1 mb-2  rounded-md">
                      <span className=" gray-100 ">Status</span>
                      {item.status !== 0 && (
                        <span
                          className={` color-red-200 ${
                            item.status == 1 ? "color-green" : "color-red-200"
                          }`}
                        >
                          {" "}
                          {item.status === 1 ? "Succeed" : " Failed"}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between nav-bg p-1 mb-2  rounded-md">
                      <span className=" gray-100 ">Win/loss</span>
                      {item.status !== 0 && (
                        <span
                          className={` ${
                            item.status === 1 ? "color-green " : "color-red-200"
                          }`}
                        >
                          {item.status === 1
                            ? "+$" + item.get
                            : "-$" + item.money}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between nav-bg p-1 mb-2  rounded-md">
                      <span className=" gray-100 ">Order time</span>
                      <span className=" gray-100 ">{item.today}</span>
                    </div>
                  </div>
                </div>
              ))}
            <div className="nav-bg p-6 flex items-center justify-center mt-5">
              <button
                className={`rounded-md p-2 mr-4 ${
                  pageto / 10 >= 2 ? "bg-home-lg text-white" : "bg-home-lg"
                } `}
                disabled={pageto / 10 > 1 ? false : true}
                onClick={handleDecrease}
              >
                <Link>
                  {" "}
                  <IoIosArrowBack className="text-lg " />
                </Link>
              </button>
              <span className="fs-sm gray-100">
                {pageto / 10}/{historyPage}
              </span>
              <button
                className={`rounded-md p-2 ms-4 ${
                  historyPage ? "bg-home-lg text-white" : "bg-home-lg"
                } `}
                disabled={historyPage > pageto / 10 ? false : true}
                onClick={handleIncrease}
              >
                <Link>
                  {" "}
                  <IoIosArrowForward className="text-lg" />
                </Link>
              </button>
            </div>
          </div>
        )}
      </div>

      <div className={openPopup ? "overlay-section block" : "hidden"}></div>

      {/* popups */}
      <div
        className={`nav-bg  items-center transition ease-in-out delay-150 justify-center z-[50] fixed bottom-0 rounded-t-2xl filter-section w-[24.7rem] ${
          openPopup ? "flex" : "hidden"
        }`}
      >
        <div className=" rounded-t-2xl  overflow-hidden w-full ">
          <div
            className={`text-center p-2 pb-6 mb-5 popup-select-effect    ${
              selectBet == "x"
              ? "bgs-green"
              : selectBet == "d"
              ? "bgs-red-200"
              : selectBet == "t"
              ? "bgs-violet"
              : selectBet == "l"
              ? "color-yellow-bg-200"
              : selectBet == "n"
              ? "bgs-blue-500"
              : selectBet == "0"
              ? "bg-red-voilet"
              : selectBet == "5"
              ? "bg-green-voilet"
              : selectBet == 1 ||
              selectBet == 3 ||
                selectBet == 7 ||
                selectBet == 9
              ? "bg-home-lg"
              : "bgs-red-200"
             
            }`}
          >
            <h2 className="text-md font-semibold">
              Win Go {activeTime == "10" ? "30s" : activeTime + "Min"}
            </h2>
            <button className=" color-yellow-200 rounded-md w-[80%] px-4 py-1 mt-2 nav-bg text-sm gray-100">
              Select{" "}
              <span>
                {selectBet == "x"
                  ? "Even"
                  : selectBet == "t"
                  ? "Voilet"
                  : selectBet == "l"
                  ? "Big"
                  : selectBet == "n"
                  ? "Small"
                  : selectBet == "d"
                  ? "Odd"
                  : selectBet}
              </span>
            </button>
          </div>
          <div className="px-4 py-3 ">
            <div className="flex justify-between items-center mb-4 gray-100">
              <span>Balance</span>
              <div className="flex space-x-2">
                {balanceOptions.map((value) => (
                  <button
                    key={value}
                    onClick={() => setBalance(value)}
                    className={`black-2  text-base mx-1 px-2 py-[3px]  rounded-md ${
                      balance === value
                        ? selectBet == "x"
                          ? "bgs-green text-white"
                          : selectBet == "d"
                          ? "bgs-red-200 text-white"
                          : selectBet == "t"
                          ? "bgs-violet text-white"
                          : selectBet == "l"
                          ? "color-yellow-bg-200 text-white"
                          : selectBet == "n"
                          ? "bgs-blue-500 text-white"
                          : selectBet == 1 ||
                            selectBet == 3 ||
                            selectBet == 5 ||
                            selectBet == 7 ||
                            selectBet == 9
                          ? "bg-home-lg text-white"
                          : "bgs-red-200 text-white"
                        : "nav-bg text-white"
                    }`}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex justify-between items-center mb-4 gray-100">
              <span>Quantity</span>
              <div className="flex items-center ">
                <button
                  onClick={() =>
                    setMultiplier(multiplier > 1 ? multiplier - 1 : 1)
                  }
                  className={` text-lg p-[3px] font-bold mx-1 text-white flex items-center justify-center rounded-md 
                      ${
                        selectBet == "x"
                        ? "bgs-green text-white"
                        : selectBet == "d"
                        ? "bgs-red-200 text-white"
                        : selectBet == "t"
                        ? "bgs-violet text-white"
                        : selectBet == "l"
                        ? "color-yellow-bg-200 text-white"
                        : selectBet == "n"
                        ? "bgs-blue-500 text-white"
                        : selectBet == 1 ||
                          selectBet == 3 ||
                          selectBet == 5 ||
                          selectBet == 7 ||
                          selectBet == 9
                        ? "bg-home-lg text-white"
                        : "bgs-red-200 text-white"
                      }
                      `}
                >
                  <FaMinus className="svg-white" />
                </button>
                <input
                  type="number"
                  value={multiplier}
                  className="w-20 text-center  bg-body outline-none border border-[--bg-nav] mx-3"
                  name=""
                  id=""
                  onChange={(e) => setMultiplier(e.target.value)}
                />
                <button
                  onClick={() => setMultiplier(multiplier + 1)}
                  className={` text-lg  p-[3px] font-bold mx-1 text-white flex items-center justify-center rounded-md  
                      ${
                        selectBet == "x"
                        ? "bgs-green text-white"
                        : selectBet == "d"
                        ? "bgs-red-200 text-white"
                        : selectBet == "t"
                        ? "bgs-violet text-white"
                        : selectBet == "l"
                        ? "color-yellow-bg-200 text-white"
                        : selectBet == "n"
                        ? "bgs-blue-500 text-white"
                        : selectBet == 1 ||
                          selectBet == 3 ||
                          selectBet == 5 ||
                          selectBet == 7 ||
                          selectBet == 9
                        ? "bg-home-lg text-white"
                        : "bgs-red-200 text-white"
                      }
                      `}
                >
                  <FaPlus className="svg-white" />
                </button>
              </div>
            </div>

            <div className=" items-center flex justify-end mb-5 ">
              {xData.map((item, i) => (
                <button
                  className={`text-base mx-1 px-2 py-[3px] text-white bg-body   rounded-md ${
                    activeX === i
                      ? selectBet == "x"
                      ? "bgs-green text-white"
                      : selectBet == "d"
                      ? "bgs-red-200 text-white"
                      : selectBet == "t"
                      ? "bgs-violet text-white"
                      : selectBet == "l"
                      ? "color-yellow-bg-200 text-white"
                      : selectBet == "n"
                      ? "bgs-blue-500 text-white"
                      : selectBet == 1 ||
                        selectBet == 3 ||
                        selectBet == 5 ||
                        selectBet == 7 ||
                        selectBet == 9
                      ? "bg-home-lg text-white"
                      : "bgs-red-200 text-white"
                      : "nav-bg black-2"
                  }`}
                  key={i}
                  onClick={() => {
                    setActiveX(i);
                    setMultiplier(item);
                  }}
                >
                  X{item}
                </button>
              ))}
            </div>

            <div className="flex items-center mt-4">
              <label className="flex items-center ">
                <input
                  type="checkbox"
                  className="hidden peer"
                  checked={isChecked}
                  onChange={handleCheckboxChange}
                />
                <div className="w-6 h-6 rounded-full border-2 border-black flex items-center justify-center peer-checked:bg-cyan-400">
                  <svg
                    className={`w-4 h-4 gray-100 ${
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
                <span className="gray-100 ms-2 mr-2 text-sm cursor-pointer">
                  I agree
                </span>{" "}
                <Link className="color-red-200 fs-sm flex items-center">
                  <MdKeyboardDoubleArrowLeft /> Pre-sale rules{" "}
                  <MdKeyboardDoubleArrowRight />
                </Link>
              </label>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <button
              className="nav-bg black-2 w-[40%] p-2 text-sm font-medium text-white"
              onClick={() => setOpenPopup(false)}
            >
              Cancel
            </button>
            <button
              className={` w-[60%] p-2 text-sm font-medium
                ${
                  selectBet == "x"
                          ? "bgs-green text-white"
                          : selectBet == "d"
                          ? "bgs-red-200 text-white"
                          : selectBet == "t"
                          ? "bgs-violet text-white"
                          : selectBet == "l"
                          ? "color-yellow-bg-200 text-white"
                          : selectBet == "n"
                          ? "bgs-blue-500 text-white"
                          : selectBet == 1 ||
                            selectBet == 3 ||
                            selectBet == 5 ||
                            selectBet == 7 ||
                            selectBet == 9
                          ? "bg-home-lg text-white"
                          : "bgs-red-200 text-white"
                }
                `}
              disabled={loader ? true : false}
              onClick={handleBet}
            >
              Total amount ${totalAmount.toFixed(2)}
            </button>
          </div>
        </div>
      </div>

      <div className={openHowtoPlay ? "overlay-section block" : "hidden"}></div>

      <div
        className={
          resultPopup && (winResult === true || winResult === false)
            ? "overlay-section block s"
            : "hidden"
        }
        onClick={handleClose}
      ></div>

      {/* result popup */}
      {resultPopup && (winResult === true || winResult === false) && (
        <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center z-[9999]">
          <img
            src={winResult ? WinImg : LoseImg}
            alt=""
            className="w-[21rem] h-[28rem]"
          />
          <div
            className='"top-[50%] left-[50%]"'
            style={{ position: "absolute", top: "38%" }}
          >
            <p
              className={` text-[2rem] text-center font-bold ${
                winResult ? "text-white" : "color-slate-500"
              }`}
            >
              {winResult ? "Congratulations" : "Sorry"}
            </p>

            <div className="flex justify-center items-center mt-8">
              <span
                className={`text-sm  mr-1 ${
                  winResult ? "text-white" : "color-slate-500"
                }`}
              >
                Result:
              </span>
              <span
                className={`text-sm text-center px-1 mx-2  text-white rounded-full flex justify-center items-center ${
                  winResult ? "bg-red-500" : "bg-slate-500 border border-white"
                }`}
              >
                {Array.isArray(carGameHistoryData?.gameslist) &&
                  carGameHistoryData?.gameslist[0]?.result}
              </span>

              <span
                className={`fs-sm text-center p-1 mx-2  text-white rounded-full flex justify-center items-center ${
                  winResult ? "bg-red-500" : "bg-slate-500 border border-white"
                }`}
              >
               {Array.isArray(carGameHistoryData?.gameslist) &&
              carGameHistoryData.gameslist[0]?.result
                ?.split(",") // <-- split the string into an array
                .map((item, index) => {
                  const firstLetter = String(item).trim(); // just in case of extra spaces
                  return (
                    <span
                      key={index} // use index because item.id doesn't exist here
                      className={`px-1 mx-[3px] text-white text-[10px] py-[2px] font-semibold rounded ${
                        Number(firstLetter) > 4
                          ? "bg-orange-500"
                          : "bgs-blue-500"
                      }`}
                    >
                      {Number(firstLetter) > 4 ? "B" : "S"}
                    </span>
                  );
    })}

              </span>
              <span
                className={`fs-sm text-center px-1 py-[1px] text-white rounded-md ${
                  winResult ? "bg-red-500" : "bg-slate-500 border border-white"
                }`}
              >
                      {Array.isArray(carGameHistoryData?.gameslist) &&
                          carGameHistoryData.gameslist[0]?.result
                            ?.split(",") 
                            .map((item, index) => {
                              const firstLetter = String(item).trim(); // just in case of extra spaces
                    return (
                      <span
                        key={item.id}
                        className={`px-1 mx-[3px] text-white text-[10px] py-[4px] font-semibold rounded ${
                          Number(firstLetter) % 2 === 0
                            ? "car-green"
                            : "car-red"
                        }`}
                      >
                        {Number(firstLetter) % 2 === 0 ? "E" : "O"}
                      </span>
                    );
                  })}
              </span>
            </div>
            <div className="mt-6">
              {winResult ? (
                <div className=" color-red-200 mt-5 text-center font-medium ">
                  <p className="font-bold">Bonus</p>
                  <p className="text-[1.5rem] relative top-[-3px] font-bold">
                    $
                    {Array.isArray(carGameHistoryData?.gameslist) &&
                      carGameHistoryData?.gameslist[0]?.get}
                  </p>
                </div>
              ) : (
                <p className="text-[2rem] color-slate-500 mt-5 text-center font-medium">
                  Lose
                </p>
              )}
            </div>
            <p
              className={`fs-sm gray-100 text-center font-semibold ${
                winResult ? "mt-1" : "mt-3"
              }`}
            >
              Period:{" "}
              {Array.isArray(carGamePeriodListData?.data?.gameslist) &&
                carGamePeriodListData?.data?.gameslist[0]?.period}
            </p>
            {/* <p> Wingo {activeTime}</p> */}

            <p
              className={`fs-sm mt-14 cursor-pointer flex items-center  ${
                winResult ? "ml-[0px]" : "ml-[-10px] color-slate-500"
              }`}
            >
              <span
                className={`w-5 mr-2 flex h-5 border border-white rounded-full ${
                  winResult ? "" : ""
                }`}
              ></span>{" "}
              3 Seconds auto close
            </p>
          </div>
          <button
            className="color-white absolute bottom-[15%] text-3xl"
            onClick={() => handleClose()}
          >
            <IoCloseCircleOutline />
          </button>
        </div>
      )}

      {openHowtoPlay ? (
        <div className="fixed top-32 bg-popup w-[270px] flex flex-col justify-center items-center m-auto left-0 right-0 rounded-t-2xl rounded-b-2xl z-30">
          <div className=" blue-linear w-full text-center text-white text-xl py-2  rounded-t-2xl">
            How to play
          </div>
          <div className="h-[300px] overflow-auto p-2 fs-sm leading-6 gray-100">
            <p className="font-bold">
              3 minutes 1 issue, 2minutes 55 seconds to order, 5 seconds waiting
              for the draw. It opens all day. The total number of trade is 480
              issues.
            </p>

            <p className="font-bold">
              <font>
                if you spend 100 to trade, after deducting service fee 2%,
                contract amount : 98
              </font>
            </p>
            <p>
              <span>
                1. Select green: if the result shows 1,3,7,9 you will get
                (98*2)=196;If the result shows 5, you will get (98*1.5) 147
              </span>
            </p>
            <p>
              <span>
                2. Select red: if the result shows 2,4,6,8 you will get
              </span>
              <span>(98*2)=196</span>
              <span>;If the result shows 0, you will get</span>
              <span>(98*1.5) 147</span>
            </p>
            <p>
              <span>
                3. Select violet: if the result shows 0 or 5, you will get
              </span>
              <span>(98*2)=196</span>
            </p>
            <p>
              <span>
                4. Select number: if the result is the same as the number you
                selected, you will get
              </span>
              <span>(98*9)=882</span>
            </p>
            <p>
              <span>
                5. Select big: if the result shows 5,6,7,8,9 you will get
              </span>
              <span>(98*2)=196</span>
            </p>
            <p>
              <span>
                6. Select small: if the result shows 0,1,2,3,4 you will get
              </span>
              <span>(98*2)=196</span>
            </p>
          </div>
          <div className="flex justify-center items-center nav-bg w-full py-3 rounded-b-2xl">
            <button
              className="blue-linear rounded-full w-40 py-2"
              onClick={() => setHowtoPlay(false)}
            >
              Close
            </button>
          </div>
        </div>
      ) : (
        ""
      )}

      <div className={`place-bet-popup ${betAlert ? "active" : ""}`}>
        <div className="text-sm">{messages} </div>
      </div>
      <CopyCopmponent copyPopup={refershPopup} message="Refesh successfully" />
      <CopyCopmponent copyPopup={copyPopup} message="Copy successfully" />
    </>
  );
};

export default CarGame;
