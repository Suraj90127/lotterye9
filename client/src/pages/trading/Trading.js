import React, { useEffect, useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const TradingPage = () => {
    const { userInfo, bannergetData } = useSelector((state) => state.auth)
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const startTime = new Date("2025-04-27T00:00:00"); 
    const endTime = new Date(startTime.getTime() + 5 * 24 * 60 * 60 * 1000); 

    const interval = setInterval(() => {
      const now = new Date();
      const distance = endTime - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({});
      } else {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
              <div className='nav-bg px-1 sticky top-0 z-20'>
        <div className="container-section flex items-center relative py-2">
          <button className='absolute'>
            <Link to={"/"}>
              <IoIosArrowBack className='text-xl text-white' />
            </Link>
          </button>
          <div className='text-center flex justify-center items-center m-auto'>
            <img src={bannergetData?.gameall?.logo} alt="" className='w-28' />
          </div>
        </div>
      </div>
    <div 
      className="min-h-[90vh] flex flex-col items-center justify-center text-white px-4 relative overflow-hidden bg-cover bg-center"
      style={{ 
        backgroundImage: `url('https://i.ibb.co/nNByrcxD/chart.webp')`,
      }}
    >
      {/* Overlay to darken background */}
      <div className="absolute inset-0 bg-black opacity-70"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-center animate-fadeIn">
          Welcome to BFX Trading
        </h1>

        {/* Countdown Timer */}
        <div className="bg-white bg-opacity-10 p-8 rounded-2xl shadow-lg flex flex-col items-center space-y-4 animate-fadeInSlow">
          <h2 className="text-2xl font-semibold">5 Days Event Ends In:</h2>
          {Object.keys(timeLeft).length > 0 ? (
            <div className="flex space-x-6 text-3xl font-mono">
              <div className="flex flex-col items-center">
                <span>{String(timeLeft.days).padStart(2, '0')}</span>
                <span className="text-sm">Days</span>
              </div>
              <div className="flex flex-col items-center">
                <span>{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-sm">Hours</span>
              </div>
              <div className="flex flex-col items-center">
                <span>{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-sm">Minutes</span>
              </div>
              <div className="flex flex-col items-center">
                <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-sm">Seconds</span>
              </div>
            </div>
          ) : (
            <div className="text-xl">Event Ended!</div>
          )}
        </div>

        {/* Start Trading Button */}
        <button className="mt-10 bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full transition transform hover:scale-110 animate-bounce">
          Start Trading Now
        </button>
      </div>
    </div>
    
    </>
  );
};

export default TradingPage;
