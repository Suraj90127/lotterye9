import { FaChevronLeft } from "react-icons/fa6";
import { useNavigate, useLocation, Link } from "react-router-dom";
import poster from "../../assets/inviteposter.jpeg";

import { HiBuildingLibrary } from "react-icons/hi2";
import { FaTruckMoving } from "react-icons/fa";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useSelector } from "react-redux";
import { IoIosArrowBack } from "react-icons/io";
import CopyCopmponent from "../../components/CopyCopmponent";
import { useState } from "react";

const Invite = () => {
  const { bannergetData, userInfo } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const location = useLocation();
  const [copyPopup, setCopyPopup] = useState(false);

  const slideData = [
    {
      img: poster,
      logo: bannergetData?.gameall?.logo,
      text1: "Welcome to BDG CLUB",
      text2: "Fair and justice",
      text3: "Open and transparent",
      text4: "Full Odds Bonus Rate",
      icon1: <HiBuildingLibrary />,
      icon2: <FaTruckMoving />,
      text5: "Financial Security",
      text6: "Quick Withdrawal",
      text7: "Permanent",
      text8: "Commission up to 85%",
      scanner: userInfo?.qrs,
    },

    {
      img: poster,
      logo: bannergetData?.gameall?.logo,
      text1: "Welcome to BDG CLUB",
      text2: "Fair and justice",
      text3: "Open and transparent",
      text4: "Full Odds Bonus Rate",
      icon1: <HiBuildingLibrary />,
      icon2: <FaTruckMoving />,
      text5: "Financial Security",
      text6: "Quick Withdrawal",
      text7: "Permanent",
      text8: "Commission up to 85%",
      scanner: userInfo?.qrs,
    },

    {
      img: poster,
      logo: bannergetData?.gameall?.logo,
      text1: "Welcome to BDG CLUB",
      text2: "Fair and justice",
      text3: "Open and transparent",
      text4: "Full Odds Bonus Rate",
      icon1: <HiBuildingLibrary />,
      icon2: <FaTruckMoving />,
      text5: "Financial Security",
      text6: "Quick Withdrawal",
      text7: "Permanent",
      text8: "Commission up to 85%",
      scanner: userInfo?.qrs,
    },
  ];

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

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
  return (
    <div>
      <CopyCopmponent
        copyPopup={copyPopup}
        message="Copy successful"
        className="z-20"
      />
      {/* Header */}
      <div className="nav-bg p-1 py-3 sticky top-0 z-20">
        <div className="container-section flex  items-center relative">
          <button className="absolute">
            <Link to={"/promotion"}>
              {" "}
              <IoIosArrowBack className="text-xl" />
            </Link>
          </button>
          <h1 className="heading-h1 gray-50 text-center flex justify-center items-center m-auto">
            Invite
          </h1>
        </div>
      </div>

      {/* Instruction */}
      <div className="px-6 py-3">
        <p className="px-3 text-[15px] text-gray-100 mb-5">
          Swipe left or right to choose your favorite poster
        </p>
      </div>

      {/* Slider */}
      <Slider {...sliderSettings}>
        {slideData.map((items, index) => (
          <div key={index} className="slider-container">
            <div
              className="rounded-xl"
              style={{
                backgroundImage: `url(${items.img})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "450px",
                width: "300px",
                margin: "auto",
              }}
            >
              <div className="w-[270px] m-auto">
                <img src={items.logo} alt="Logo" className="w-28 pt-2" />
                <div className="flex items-center justify-start gap-2">
                  <div className="text-white leading-7 text-center font-medium">
                    {items.text1}
                  </div>
                  <div className="flex items-center justify-start gap-3">
                    <p className="bg-[#ffdd7e] p-2 -skew-x-12 text-red-500 font-medium">
                      {items.text2}
                    </p>
                    <p className="bg-[#ffdd7e] px-2 -skew-x-12 text-red-500 font-medium">
                      {items.text3}
                    </p>
                  </div>
                </div>
                <div>
                  <h1 className="font-bold text-[25px] text-white my-3">
                    {items.text4}
                  </h1>
                </div>
                <div className="w-full flex items-center justify-between gap-2">
                  <div className="w-[50%] border border-[#ffdd7e] rounded-lg text-white flex flex-col items-center justify-center text-[30px] py-3">
                    {items.icon1}
                    <h1 className="whitespace-nowrap text-white text-[12px] font-semibold">
                      {items.text5}
                    </h1>
                  </div>
                  <div className="w-[50%] border border-[#ffdd7e] rounded-lg text-white flex flex-col items-center justify-center text-[30px] py-3">
                    {items.icon2}
                    <h1 className="whitespace-nowrap text-white text-[12px] font-semibold">
                      {items.text6}
                    </h1>
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center mt-5 text-white tracking-wider font-semibold">
                  <h1>{items.text7}</h1>
                  <h1>{items.text8}</h1>
                </div>
                <div className="flex items-center justify-center">
                  <img
                    src={items.scanner}
                    alt="QR Scanner"
                    className="w-20 pt-3"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* Summary */}
      <div className="px-4 py-5 flex items-center justify-between">
        <div className="font-medium">Invite Friends</div>
        <div className="font-medium">
          Income <span className="text-red-500 font-medium">10 billion</span>{" "}
          Commission
        </div>
      </div>

      {/* Buttons */}
      <div className="px-3">
        <button
          className="blue-linear2 w-full p-2 text-lg font-bold my-2 rounded-full text-white"
          onClick={copyToClipboard}
        >
          INVITATION LINK
        </button>

        <button
          className="border border-[#0066cb] text-[#0066cb] hover:text-white hover:bg-gradient-to-r from-[#0066cb] to-[#009afe] w-full p-2 text-lg font-medium my-2 rounded-full"
          onClick={copyToClipboard}
        >
          Copy Invitation Link
        </button>
      </div>
    </div>
  );
};

export default Invite;
