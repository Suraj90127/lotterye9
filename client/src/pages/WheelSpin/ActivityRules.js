import React from "react";

import { FaChevronLeft } from "react-icons/fa6";
import { useNavigate, useLocation } from "react-router-dom";

const ActivityRules = () => {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-4 px-6 py-4 home-nav shadow-md sticky top-0 z-30">
        <button
          onClick={() =>
            navigate("/WheelSpin", {
              state: { from: location.pathname },
            })
          }
        >
          <FaChevronLeft className="text-xl cursor-pointer" />
        </button>
        <h1 className="font-semibold text-lg">Activity Rules</h1>
      </div>

      {/* Rules */}
      <div className="home-nav h-auto rounded-lg mt-10 pb-6 mx-3">
        <h1 className="bg-home-lg mx-24 text-center text-white font-bold tracking-wider text-[20px] rounded">
          01
        </h1>

        <div className="px-3 leading-5">
          <p className="pt-4 pb-4 ">
            The event is effective from now on. The discount can only be used
            once per address, per email address, per phone number and for the
            same payment method (debit/credit card/bank account) and IP address;
          </p>
          <span className="text-gray-400  ">
            If a member applies repeatedly, the company reserves the right to
            cancel or withdraw member bonuses.
          </span>
        </div>
      </div>

      <div className="home-nav h-auto rounded-lg mt-10 pb-6 mx-3">
        <h1 className="bg-home-lg mx-24 text-center text-white font-bold tracking-wider text-[20px] rounded">
          02
        </h1>

        <div className="px-3 leading-5">
          <p className="pt-4 pb-4 ">
            All offers are specially designed for players.
          </p>
          <span className="text-gray-400  ">
            If any group or individual is found to be dishonestly withdrawing
            bonuses or threatening or abusing company offers, the company
            reserves the right to freeze or cancel the account and account
            balance of that group or individual.
          </span>
        </div>
      </div>

      <div className="home-nav h-auto rounded-lg mt-10 pb-6 mx-3">
        <h1 className="bg-home-lg mx-24 text-center text-white font-bold tracking-wider text-[20px] rounded">
          03
        </h1>

        <div className="px-3 leading-5">
          <p className="pt-4 pb-4 ">
            The platform reserves the right of final outcome of this event;
          </p>
          <span className="text-gray-400  ">
            and the right to modify or terminate the campaign without prior
            notice; these terms apply to all offers.
          </span>
        </div>
      </div>
    </div>
  );
};

export default ActivityRules;
