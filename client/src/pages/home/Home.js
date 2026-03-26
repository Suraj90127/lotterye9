import React, { useCallback, useEffect, useState } from "react";
import { RxCross2, RxCrossCircled, RxDividerVertical } from "react-icons/rx";
import Logo from "../../assets/logo.png";
import "./home.css";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay } from "swiper/modules";
import Slider from "react-slick";
import { RiVolumeUpFill } from "react-icons/ri";
import Layout from "../../layout/Layout";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { bannerGet, userDetail } from "../../store/reducer/authReducer";
import debounce from "lodash/debounce";
import MainLoader from "../../components/MainLoader";
import yourBgImage from "../../assets/bgActive.png";
import PopularIcon from "../../assets/bdgimg/popularicon.png";
import LotteryIcon from "../../assets/bdgimg/lotteryicon.png";
import CasinoIcon from "../../assets/bdgimg/casinoicon.png";
import OriginalIcon from "../../assets/bdgimg/originalicon.png";
import WheelSpinImg from "../../assets/wheelspin.8ec6f252ec6ce93fb9fd.png";
import WinningInformation from "./WinningInformation";
import Popular from "./Popular";
import Slots from "./Spots";
import Sports from "./Sports";
import Rummy from "./Rummy";
import Fishing from "./Fishing";
import Original from "./Original";
import { BsFire } from "react-icons/bs";
import Apkdownload from "./Apkdownload";
import ind from "../../assets/india-flag.png";
import eng from "../../assets/english-logo.png";
import Casinos from "./lottery/Casino";
import SlideCaptcha from "./SlideCaptcha";
import Lottery from "./lottery/Lottery";


const Home = () => {
  const { userInfo, bannergetData } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const [isChecked, setIsChecked] = useState(true);
  const [topup, setTopup] = useState(false);
  const [topup2, setTopup2] = useState(false);
  const [mainLoader, setMainloader] = useState(false);
  const [apps, setApp] = useState(true);
  const [tabs, setTabs] = useState("Lottery");
  const [jilliPopup, setJilliPopup] = useState(false);
  const [jdbgameId, setjdbGameId] = useState();
  const [gTypeId, setGtypeId] = useState();
  const [jdbPopup, setJDBPopup] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleClick = () => {
    setOpen(!open);
  };

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };

  const debouncedDispatch = useCallback(
    debounce(() => {
      dispatch(userDetail());
    }), // Adjust the debounce delay as needed
    [dispatch]
  );
  useEffect(() => {
    debouncedDispatch(); // Call the debounced dispatch function
    window.scrollTo({ top: 0, behavior: "smooth" });
    const data = localStorage.getItem("topup");
    if (data == "true") {
      setTopup(true);
    }
  }, [debouncedDispatch]); // Empty dependency array ensures it runs only once
  const handleTopup = () => {
    localStorage.setItem("topup", false);
    setTopup(false);
    // setTopup2(true);
  };

  const handleCloseApp = () => {
    setApp(false);
    localStorage.setItem("app", "closed"); // Provide a value, like "closed"
  };

  useEffect(() => {
    const data = localStorage.getItem("app");
    if (data === "closed") {
      // Check for the specific value you set
      setApp(false);
    } else {
      setApp(true);
    }
  }, []);

  useEffect(() => {
    // Function to handle when the page has fully loaded
    const handleLoad = () => {
      console.log("Loading complete.");
      setMainloader(false);
    };

    if (performance.getEntriesByType("navigation")[0].type === "navigate") {
      console.log("Loading started in a new tab...");
      setMainloader(true);
      setTimeout(() => {
        setMainloader(false);
      }, 1000);
      window.addEventListener("load", handleLoad);
    } else {
      setMainloader(false);
    }
    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  const notices = {
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    vertical: true,
    autoplay: true,
    autoplaySpeed: 4000,
    verticalSwiping: true,
    arrows: false, // This removes the arrows
    cssEase: "linear", // Smooth scrolling effect
  };

  const handleJDBOpen = (data, gType) => {
    // setjdbGameId(data);
    // setGtypeId(gType);
    // setJDBPopup(true);
  };

  const openGameByIdJDB22 = () => {
    if (userInfo === undefined || userInfo === "") {
      navigate("/login");
    } else {
      var g_mobile = `111_${userInfo?.phone_user}`;
    }
  };
  return (
    <Layout>
      <div className="home-nav sticky top-0 z-10">
        <div className="home-nav flex items-center justify-between  px-3 py-1">
          <div className="flex items-center">
            <div className="logo flex flex-col gap-5 justify-between ">
              <img src={bannergetData?.gameall?.logo} alt="" className="w-28" />
              <p className=" text-[13px] text-[#FFF] font-semibold flex items-center gap-3">
                <span onClick={() => setShowPopup(true)}>
                  {" "}
                  <img src={eng} alt="" className="w-6 h-6 rounded-full" />
                </span>
                Welcome to BDG CLUB
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-1 items-center">
            <a
              href="/app.apk"
              className="bg-home-lg rounded-lg px-1 py-2 w-[130px] flex items-center gap-2"
            >
              <svg
                data-v-fd1aa8d6=""
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 60 60"
                fill="none"
              >
                <g data-v-fd1aa8d6="" clip-path="url(#clip0_243_123505)">
                  <circle
                    data-v-fd1aa8d6=""
                    cx="30"
                    cy="30"
                    r="28.5"
                    stroke="#FFF"
                    stroke-width="3"
                  ></circle>
                  <path
                    data-v-fd1aa8d6=""
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M29.9999 36.25L16.25 22.5543H25.4166V10H34.5833V22.5543H43.75L29.9999 36.25Z"
                    fill="#FFF"
                    stroke="#FFF"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></path>
                  <path
                    data-v-fd1aa8d6=""
                    d="M50 41H10"
                    stroke="#FFF"
                    stroke-width="3"
                    stroke-linecap="round"
                  ></path>
                  <path
                    data-v-fd1aa8d6=""
                    d="M41.25 48.5H18.75"
                    stroke="#FFF"
                    stroke-width="3"
                    stroke-linecap="round"
                  ></path>
                </g>
                <defs data-v-fd1aa8d6="">
                  <clipPath data-v-fd1aa8d6="" id="clip0_243_123505">
                    <rect
                      data-v-fd1aa8d6=""
                      width="60"
                      height="60"
                      fill="white"
                    ></rect>
                  </clipPath>
                </defs>
              </svg>
              <p className="text-center text-xs black-2 font-semibold">
                Download App
              </p>
            </a>

            <Link
              to={"/main/CustomerService"}
              className="bg-home-lg rounded-lg px-1 py-2 w-[130px]  flex items-center gap-2"
              download
            >
              <svg
                data-v-fd1aa8d6=""
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 60 60"
                fill="none"
              >
                <path
                  data-v-fd1aa8d6=""
                  d="M54.3525 27.2813C54.1013 13.8694 43.7044 3.03564 30.9375 3.03564H29.0625C16.2956 3.03564 5.89875 13.8694 5.6475 27.2794C3.405 28.5788 1.875 30.9769 1.875 33.75V37.5C1.875 41.6363 5.23875 45 9.375 45C13.5113 45 16.875 41.6363 16.875 37.5V33.75C16.8721 31.7748 16.0906 29.8803 14.6998 28.4777C13.3091 27.075 11.4214 26.2773 9.44625 26.2575C10.1794 15.3919 18.6863 6.78564 29.0625 6.78564H30.9375C41.3156 6.78564 49.8206 15.3919 50.5537 26.2575C48.5786 26.2773 46.6909 27.075 45.3002 28.4777C43.9094 29.8803 43.1279 31.7748 43.125 33.75V37.5C43.125 40.8863 45.3938 43.7213 48.48 44.6494C45.6947 48.3157 41.7173 50.8953 37.2337 51.9431C36.9242 51.0148 36.3309 50.2072 35.5376 49.6343C34.7443 49.0613 33.7911 48.752 32.8125 48.75C31.5693 48.75 30.377 49.2439 29.4979 50.123C28.6189 51.002 28.125 52.1943 28.125 53.4375C28.125 54.6807 28.6189 55.873 29.4979 56.7521C30.377 57.6312 31.5693 58.125 32.8125 58.125C33.611 58.124 34.3959 57.9181 35.0922 57.5271C35.7884 57.1362 36.3728 56.5732 36.7894 55.8919C40.1684 55.3008 43.3778 53.9795 46.1935 52.0202C49.0093 50.061 51.3637 47.511 53.0925 44.5481C56.0137 43.5244 58.125 40.7681 58.125 37.5V33.75C58.125 30.9769 56.595 28.5788 54.3525 27.2813ZM13.125 33.75V37.5C13.125 39.5681 11.4431 41.25 9.375 41.25C7.30687 41.25 5.625 39.5681 5.625 37.5V33.75C5.625 31.6819 7.30687 30 9.375 30C11.4431 30 13.125 31.6819 13.125 33.75ZM54.375 37.5C54.375 39.51 52.7812 41.1431 50.7938 41.2331L50.6475 41.1638C50.6344 41.1938 50.6138 41.2181 50.6006 41.2463C49.6109 41.2398 48.6639 40.8424 47.966 40.1407C47.2681 39.4389 46.876 38.4897 46.875 37.5V33.75C46.875 31.6819 48.5569 30 50.625 30C52.6931 30 54.375 31.6819 54.375 33.75V37.5Z"
                  fill="#FFF"
                ></path>
              </svg>
              <p className="text-center text-xs black-2 font-semibold">
                Customer Service
              </p>
            </Link>
          </div>
        </div>
      </div>

      {mainLoader && <MainLoader />}

      {/* bannner */}
      <div className="container-section ">
        {/* {apps && (
          <div className="flex nav-bg items-center justify-between p-2">
            <p className="flex items-center "><RxCross2 onClick={handleCloseApp} /> <span className="fs-sm">downloadMobileApp</span></p>
            <a className="flex blue-linear fs-sm color-orange rounded p-1 px-2" download href="/app.apk">Download</a>
          </div>
        )} */}

        <div className="home-slider-banner mt-2">
          <Swiper
            spaceBetween={30}
            centeredSlides={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            modules={[Autoplay]}
            className="mySwiper"
          >
            <SwiperSlide>
              <div className="w-full">
                <img
                  src={bannergetData?.data?.ban1}
                  className="w-full rounded-md h-44"
                  alt=""
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="w-full">
                <img
                  src={bannergetData?.data?.ban2}
                  className="w-full rounded-md h-44"
                  alt=""
                  loading="lazy"
                />
              </div>
            </SwiperSlide>{" "}
            <SwiperSlide>
              <div className="w-full">
                <img
                  src={bannergetData?.data?.ban3}
                  className="w-full rounded-md h-44"
                  alt=""
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="w-full">
                <img
                  src={bannergetData?.data?.ban4}
                  className="w-full rounded-md h-44"
                  alt=""
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="w-full">
                <img
                  src={bannergetData?.data?.ban5}
                  className="w-full rounded-md h-44"
                  alt=""
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="w-full">
                <img
                  src={bannergetData?.data?.ban6}
                  className="w-full rounded-md h-44"
                  alt=""
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="w-full">
                <img
                  src={bannergetData?.data?.ban7}
                  className="w-full rounded-md h-44"
                  alt=""
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="w-full">
                <img
                  src={bannergetData?.data?.ban8}
                  className="w-full rounded-md h-44"
                  alt=""
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="w-full">
                <img
                  src={bannergetData?.data?.ban9}
                  className="w-full rounded-md h-44"
                  alt=""
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="w-full">
                <img
                  src={bannergetData?.data?.ban10}
                  className="w-full rounded-md h-44"
                  alt=""
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
          </Swiper>

          {/* notice board */}
          <div className="banner-notice bg-[var(--bggrays)] mt-3  rounded-full flex items-center justify-between">
            <RiVolumeUpFill className="text-2xl color-l absolute" />

            <div className="slider-container h-10 ms-6 mr-2 overflow-hidden">
              <Slider {...notices}>
                <div>
                  <h3 className="text-sm">
                    Welcome to the {bannergetData?.gameall?.name}! Greetings,
                    Gamers and Enthusiasts! The {bannergetData?.gameall?.name}{" "}
                    is more than just a platform for gaming. We invite you to
                    join us, you'll find a variety of games, promo, bonus,
                    luxury gold awards, Register now and win.
                  </h3>
                </div>
                <div>
                  <h3 className="text-sm">
                    If your deposit not receive, please send it directly to{" "}
                    {bannergetData?.gameall?.name} Self-service Center{" "}
                    {bannergetData?.gameall?.name} wait till already get
                    process, do not send to another person and trust anyone
                    claiming to represent {bannergetData?.gameall?.name}. Always
                    verify our website authenticity through the official
                    community channels. Your safety and trust is our prority.
                  </h3>
                </div>
                <div>
                  <h3 className="text-sm">
                    Please be sure to always use our official website for
                    playing the games with the following link,{" "}
                    {bannergetData?.gameall?.name}. Please always check our
                    official link to access our website and avoid scammers and
                    phishing links
                  </h3>
                </div>
              </Slider>
            </div>

            <span className="float-end text-xl  relative mr-2">
              <button className="flex items-center blue-linear p-1 rounded-md px-4">
                <BsFire className="text-white mr-1 fs-sm" />{" "}
                <span className="text-white font-semibold fs-sm">Details</span>
              </button>

              {/* <div className="ponter-event"></div> */}
            </span>
          </div>
          {/* Notification */}
          <div className="flex justify-between  gap-2 bg-home-lg p-[6px] rounded-md w-full mt-2">
            <div className="flex gap-2 items-center">
              <span>
                <svg
                  data-v-fd1aa8d6=""
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 40 40"
                  fill="none"
                >
                  <path
                    data-v-fd1aa8d6=""
                    d="M20 19.8182C15.0509 19.8182 11.04 15.8292 11.04 10.9071C11.04 5.98507 15.0509 2 20 2C24.9491 2 28.96 5.98903 28.96 10.9071C28.96 15.8252 24.9491 19.8182 20 19.8182Z"
                    fill="#fff"
                  ></path>
                  <path
                    data-v-fd1aa8d6=""
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M20.3788 27.0402C20.1757 27.2624 19.8243 27.2624 19.6212 27.0402L14.3176 21.2395C8.47124 22.1545 4 27.1864 4 33.2567C4 35.3241 5.68552 37 7.76471 37H32.2353C34.3145 37 36 35.3241 36 33.2567C36 27.1864 31.5288 22.1545 25.6824 21.2395L20.3788 27.0402Z"
                    fill="#fff"
                  ></path>
                </svg>
              </span>
              <span className="text-sm black-2 font-semibold">
                {userInfo?.name_user}-${userInfo?.money_user}
              </span>
              <span>
                <svg
                  data-v-fd1aa8d6=""
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 32 32"
                  fill="none"
                >
                  <path
                    data-v-fd1aa8d6=""
                    d="M4.31322 9.3733C4.56545 9.37359 4.81243 9.44542 5.02548 9.58046C5.23852 9.71549 5.4089 9.90818 5.51681 10.1362C5.62473 10.3642 5.66577 10.6181 5.63516 10.8684C5.60455 11.1188 5.50355 11.3554 5.34388 11.5506L5.34922 11.552C4.55792 12.7353 4.09671 14.1084 4.01317 15.5294C3.92963 16.9505 4.22679 18.3682 4.87399 19.6361C5.52119 20.904 6.49499 21.9762 7.69489 22.7422C8.8948 23.5081 10.2773 23.94 11.6999 23.9933L11.9999 24L18.6665 23.9986V21.4946C18.6664 21.3766 18.6924 21.2601 18.7425 21.1533L18.8012 21.0506C18.919 20.8742 19.102 20.7518 19.3101 20.7103C19.5181 20.6688 19.7341 20.7116 19.9106 20.8293L25.6666 24.6666C25.776 24.7397 25.8657 24.8387 25.9278 24.9547C25.9899 25.0708 26.0223 25.2004 26.0223 25.332C26.0223 25.4636 25.9899 25.5931 25.9278 25.7092C25.8657 25.8253 25.776 25.9242 25.6666 25.9973L19.9092 29.8373C19.7887 29.9177 19.6485 29.9639 19.5038 29.9709C19.359 29.9779 19.2151 29.9454 19.0873 29.8769C18.9596 29.8085 18.8529 29.7066 18.7785 29.5822C18.7042 29.4578 18.665 29.3156 18.6652 29.1706V26.664L11.9999 26.6666C10.055 26.6668 8.14709 26.1352 6.4825 25.1294C4.8179 24.1236 3.45999 22.6818 2.55562 20.9599C1.65126 19.2381 1.23486 17.3018 1.35147 15.3604C1.46808 13.419 2.11325 11.5465 3.21722 9.9453C3.34 9.76831 3.50384 9.6237 3.69471 9.52385C3.88558 9.42401 4.0978 9.37189 4.31322 9.37197V9.3733ZM13.1985 2.38397C13.2863 2.51541 13.3332 2.66991 13.3332 2.82797V5.3333H19.9999C21.9298 5.33301 23.8236 5.85631 25.4796 6.84745C27.1355 7.83859 28.4915 9.26042 29.4031 10.9614C30.3148 12.6625 30.7478 14.579 30.6561 16.5067C30.5644 18.4344 29.9515 20.3011 28.8826 21.908L28.8559 21.948C28.8314 21.9847 28.8065 22.0211 28.7812 22.0573C28.5306 22.3506 28.1612 22.5373 27.7479 22.5373C27.4891 22.5373 27.2358 22.462 27.0191 22.3206C26.8023 22.1791 26.6314 21.9776 26.5272 21.7407C26.423 21.5037 26.3901 21.2416 26.4323 20.9863C26.4746 20.7309 26.5902 20.4934 26.7652 20.3026L26.7519 20.292C27.5073 19.1038 27.9358 17.7372 27.994 16.3304C28.0522 14.9236 27.738 13.5263 27.0833 12.2798C26.4286 11.0333 25.4565 9.98161 24.2652 9.23107C23.0739 8.48053 21.7056 8.0577 20.2985 8.0053L19.9999 7.99997L13.3332 7.99863V10.5053C13.3334 10.6502 13.2943 10.7925 13.2199 10.9169C13.1456 11.0413 13.0388 11.1432 12.9111 11.2116C12.7834 11.2801 12.6394 11.3125 12.4947 11.3056C12.3499 11.2986 12.2098 11.2524 12.0892 11.172L6.33322 7.33063C6.22376 7.25755 6.13403 7.1586 6.07197 7.04254C6.0099 6.92648 5.97744 6.79691 5.97744 6.6653C5.97744 6.53369 6.0099 6.40411 6.07197 6.28806C6.13403 6.172 6.22376 6.07304 6.33322 5.99997L12.0905 2.15997C12.178 2.10174 12.2761 2.06131 12.3792 2.04099C12.4822 2.02066 12.5883 2.02085 12.6913 2.04152C12.7944 2.0622 12.8923 2.10297 12.9795 2.16149C13.0668 2.22002 13.1417 2.29517 13.1999 2.38263L13.1985 2.38397Z"
                    fill="#fff"
                  ></path>
                </svg>
              </span>
            </div>
            <div onClick={() => navigate("/home/Messages")}>
              <svg
                data-v-fd1aa8d6=""
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 48 48"
                fill="none"
              >
                <path
                  data-v-fd1aa8d6=""
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M14 41H34C40 41 44 38 44 31V17C44 10 40 7 34 7H14C8 7 4 10 4 17V31C4 38 8 41 14 41ZM19.3181 24.164C20.6181 25.224 22.3181 25.744 23.9981 25.744C25.6781 25.744 27.3781 25.224 28.6581 24.164L34.9181 19.164C35.5781 18.664 35.6781 17.704 35.1581 17.064C34.6581 16.404 33.6981 16.304 33.0581 16.824L26.7981 21.824C25.2781 23.044 22.6981 23.044 21.1781 21.824L14.9181 16.824C14.6062 16.5974 14.2189 16.5 13.8369 16.5521C13.4549 16.6042 13.1078 16.8017 12.8679 17.1035C12.628 17.4053 12.5139 17.788 12.5493 18.1719C12.5848 18.5558 12.767 18.9112 13.0581 19.164L19.3181 24.164Z"
                  fill="#fff"
                ></path>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="flex mt-5">
        {/* LEFT SIDEBAR */}
        <div className="w-[20%] p-2 px-2">
          {/* Sidebar Buttons */}
          <div
            className={` my-3 flex flex-col items-center justify-center cursor-pointer rounded-lg mb-1 w-[84px] h-[92px] bg-cover bg-center transition overflow-hidden ${
              tabs === "Lottery" ? "text-white" : "bg-[#2b2b61]"
            }`}
            style={
              tabs === "Lottery"
                ? {
                    backgroundImage: `url(${yourBgImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : {}
            }
            onClick={() => setTabs("Lottery")}
          >
            <img src={LotteryIcon} className="w-10 h-10" />
            <p
              className={`text-sm font-bold mt-1 ${
                tabs === "Lottery" ? "bg-tab" : "text-[#FFF]"
              }`}
            >
              Lottery
            </p>
          </div>
    
          {/* <div
            className={` my-3 flex flex-col items-center justify-center cursor-pointer rounded-lg mb-1 w-[84px] h-[92px] bg-cover bg-center transition overflow-hidden ${
              tabs === "apin" ? "text-white" : "bg-[#2b2b61]"
            }`}
            style={
              tabs === "spin"
                ? {
                    backgroundImage: `url(${yourBgImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : {}
            }
            onClick={() => setTabs("spin")}
          >
            <img src={WheelSpinImg} className="w-10 h-10" />
            <p
              className={`text-sm font-bold mt-1 ${
                tabs === "spin" ? "bg-tab" : "text-[#FFF]"
              }`}
            >
              Spin Game
            </p>
          </div> */}
          <div
            className={` my-3 flex flex-col items-center justify-center cursor-pointer rounded-lg mb-1 w-[84px] h-[92px] bg-cover bg-center transition overflow-hidden ${
              tabs === "Original" ? "text-white" : "bg-[#2b2b61]"
            }`}
            style={
              tabs === "Original"
                ? {
                    backgroundImage: `url(${yourBgImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : {}
            }
            onClick={() => setTabs("Original")}
          >
            <img src={OriginalIcon} className="w-10 h-10" />
            <p
              className={`text-sm font-bold mt-1 ${
                tabs === "Original" ? "bg-tab" : "text-[#FFF]"
              }`}
            >
              Quick Game
            </p>
          </div>

        
          <div
            className={` my-3 flex flex-col items-center justify-center cursor-pointer rounded-lg mb-1 w-[84px] h-[92px] bg-cover bg-center transition overflow-hidden ${
              tabs === "Popular" ? "text-white" : "bg-[#2b2b61]"
            }`}
            style={
              tabs === "Popular"
                ? {
                    backgroundImage: `url(${yourBgImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : {}
            }
            onClick={() => setTabs("Popular")}
          >
            <img src={PopularIcon} className="w-10 h-10" />
            <p
              className={`text-sm font-bold mt-1 ${
                tabs === "Popular" ? "bg-tab" : "text-[#FFF]"
              }`}
            >
              Popular
            </p>
          </div>
         
          <div
            className={` my-3 flex flex-col items-center justify-center cursor-pointer rounded-lg mb-1 w-[84px] h-[92px] bg-cover bg-center transition overflow-hidden ${
              tabs === "Casino" ? "text-white" : "bg-[#2b2b61]"
            }`}
            style={
              tabs === "Casino"
                ? {
                    backgroundImage: `url(${yourBgImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : {}
            }
            onClick={() => setTabs("Casino")}
          >
            <img src={CasinoIcon} className="w-10 h-10" />
            <p
              className={`text-sm font-bold mt-1 ${
                tabs === "Casino" ? "bg-tab" : "text-[#FFF]"
              }`}
            >
              Card
            </p>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="w-[80%] ml-6 mx-3 overflow-x-hidden scrollbar-hide">
          {tabs === "Lottery" && <Lottery />}
          {tabs === "Original" && <Original />}
          {tabs === "Slots" && <Slots />}
          {tabs === "Sports" && <Sports />}
          {tabs === "Popular" && <Popular />}
          {tabs === "Casino" && <Casinos />}
          {tabs === "Rummy" && <Rummy />}
          {tabs === "Fishing" && <Fishing />}
        </div>
      </div>

      <div className={jdbPopup ? "overlay-section block" : "hidden"}></div>

      {jdbPopup && (
        <div className="fixed top-0 z-10 bottom-0 h-32 m-auto flex flex-col justify-center items-center left-0 right-0 w-[20rem] nav-bg rounded-lg">
          <h3 className="heading-h3 gray-50 mt-5">Tips</h3>
          <p className="text-sm gray-100 mt-2">
            Are you sure you want to join the game?
          </p>

          <div className="w-full mt-5">
            <button
              className="bg-color-l2 p-2 w-[50%]  rounded-bl-lg "
              onClick={() => setJDBPopup(false)}
            >
              Cancel
            </button>
            <button
              className="bg-home-lg  p-2 rounded-br-lg  w-[50%]"
              onClick={openGameByIdJDB22}
            >
              Confirm
            </button>
          </div>
        </div>
      )}

      <div className="container-section overflow-hidden">
        <WinningInformation />

       
      </div>

    
      {/* more menu */}

      <div className={topup ? "overlay-section block" : "hidden"}></div>
      {/* <div className={topup2 ? "overlay-section block" : "hidden"}></div> */}
      {topup && (
        <div className="fixed top-0 z-[501] bottom-0 h-[100vh] m-auto flex flex-col items-center left-0 right-0 w-full md:w-[24.7rem] bg-[#0000004c] rounded-lg">
          <div className=" flex m-auto flex-col bg-body mt-[20%] z-20 mx-8 pb-5 rounded-lg">
            <div className="nav-bg text-center p-2 font-bold text-lg rounded-t-lg">
              Login Welcome
            </div>
            <div className="px-3 py-2 font-medium text-center text-[15px] h-[40vh] overflow-auto">
              <span className="text-white">
                ⭐️ {bannergetData?.gameall?.name} ⭐️
              </span>
              {/* <br />
              <br />
              Please Remember To Use
              <br />
              <span className="text-[#0b06ee]">✅ Official Website</span>
              <br />
              To Check Latest Website List
              <br />
              <Link className="text-[#0b06ee]">✅ Official Telegram</Link>{" "}
              <br />
              <Link className="text-[#0b06ee]">
                ✅ Official Customer Service
              </Link>{" "}
              <br /> */}
              <img src="https://i.ibb.co/twhGhjCm/design1222.png" alt="" />
              <br />
              ⭐️ {bannergetData?.gameall?.name} Operating 5 Years+ <br />
              ⭐️ The Most Professional Game <br />
              ⭐️ High Quality Agen Benefits <br />
              <br />
              <br />
              <b>
                <font color="#f7f7f7">💎Click Promote - Become Agent💎</font>
              </b>
              <b>
                <font color="#f7f7f7">Get income every day</font>
              </b>
            </div>
            <button
              className="blue-linear flex justify-center  text-lg  w-52   m-auto font-semibold text-center  rounded-full p-2 mt-10 tracking-widest"
              onClick={handleTopup}
            >
              Confirm
            </button>
          </div>
        </div>
      )}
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

      {topup2 && (
        <div id="popup" className="popup nav-bg">
          <div className="header-section bg-color-l text-white">
            <h4>Extra first deposit bonus</h4>
            <p>Each account can only receive rewards once</p>
          </div>
          <div className="middle-content-section text-sm">
            <ul>
              {depositBonus?.map((item, i) => (
                <li
                  key={i}
                  onClick={() => navigate("/wallet/Recharge")}
                  className="bg-color-l"
                >
                  <div className="first-c">
                    <p className="gray-50">
                      First deposit{" "}
                      <span className="color-blue">
                        {item.deposit.toLocaleString()}
                      </span>
                    </p>
                    <p className="color-blue">
                      +${item.bonus.toLocaleString()}.00
                    </p>
                  </div>
                  <p className="color-gray">
                    Deposit {item.deposit.toLocaleString()} for the first time
                    in your account and you can receive
                    {(item.deposit + item.bonus).toLocaleString()}
                  </p>
                  <div className="bottom-c">
                    <div className="slider-box border  border-color-slat">
                      0/{item.deposit.toLocaleString()}
                    </div>
                    <button className="border fs-sm border-color-blue ">
                      Deposit
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="bottom-section">
            <div>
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
                  No more reminders today
                </span>
              </label>
            </div>
            <button
              className="activity blue-linear color-orange"
              onClick={() => setTopup2(false)}
            >
              Activity
            </button>
          </div>
          <span onClick={() => setTopup2(false)}>
            <RxCrossCircled className="m-auto flex text-center absolute left-0 right-0 justify-center text-2xl mt-4 " />
          </span>
        </div>
      )}

      <Apkdownload />
    </Layout>
  );
};

export default Home;

const depositBonus = [
  {
    deposit: 100000,
    bonus: 5888,
  },
  {
    deposit: 50000,
    bonus: 2888,
  },
  {
    deposit: 10000,
    bonus: 488,
  },
  {
    deposit: 5000,
    bonus: 288,
  },
  {
    deposit: 1000,
    bonus: 188,
  },
  {
    deposit: 500,
    bonus: 108,
  },
  {
    deposit: 300,
    bonus: 48,
  },
];
