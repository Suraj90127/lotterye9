import React, { useEffect, useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createSafeWallet, recievedSafeWallet, walletList } from "../../store/reducer/safeReducer";
import { userDetail } from "../../store/reducer/authReducer";


const StrongBox = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { walletList2, walletList3,loader } = useSelector((state) => state.safe);
  const [activeTab, setActiveTab] = useState("deposit");
  const [showPopup, setShowPopup] = useState(false);
  const [amount, setAmount] = useState("");
  const [isDisabled, setIsDisabled] = useState(true);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleDeposit = () => {
    dispatch(createSafeWallet({ amount })).then((res) => {
      if (res.payload.status) {
        setShowPopup(false);
        setAmount("");
        dispatch(walletList());
        alert(res.payload.message);
      } else {
        alert(res.payload.message);
      }
    })
  };

  useEffect(() => {
    dispatch(walletList());
  }, [dispatch]);

  const handleWithdrawal = (itemId) => {
    dispatch(recievedSafeWallet(itemId)).then((res)=>{

      dispatch(walletList());
          dispatch(userDetail())
    });
  };

  const isWithdrawalEnabled = (expirationTime) => {
    if (!expirationTime) return false;
    const currentTime = new Date();
    const expiryTime = new Date(expirationTime);
    return currentTime > expiryTime;
  };

  // Countdown renderer
  const renderCountdown = ({ hours, minutes, seconds, completed }) => {
    if (completed) {
      return <span className="text-green-500 font-bold">Ready to withdraw!</span>;
    } else {
      return (
        <span className="text-yellow-500">
          {hours}h {minutes}m {seconds}s
        </span>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      {/* Header */}
      <div className="bg-gray-800 p-4 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto flex items-center relative">
          <Link to="/main" className="absolute">
            <IoIosArrowBack className="text-xl text-white hover:text-orange-400 transition-colors" />
          </Link>
          <h1 className="text-xl font-bold text-center flex-1">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-yellow-300">
              Safe Vault
            </span>
          </h1>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10"></div>
        <img 
          src="https://i.ibb.co/TxGShDrH/freepik-the-style-is-candid-image-photography-with-natural-45500.png" 
          className="w-full h-48 object-cover" 
          alt="Safe Vault" 
        />
        <div className="absolute bottom-0 left-0 right-0 z-20 p-4">
          <div className="bg-gray-800 bg-opacity-90 backdrop-blur-sm rounded-xl p-4 shadow-xl">
            <p className="text-center text-gray-300 mb-2 font-semibold">Safe Amount</p>
            <p className="text-center text-orange-400 text-3xl font-bold mb-4">${userInfo?.safe_wallet}</p>

            <div className="flex justify-between">
              <div className="text-center">
                <p className="text-orange-400 text-xl font-medium">${userInfo?.money_user}</p>
                <p className="text-gray-400 text-sm">My Balance</p>
              </div>
              <div className="text-center">
                <p className="text-orange-400 text-xl font-medium">${userInfo?.safe_commission}</p>
                <p className="text-gray-400 text-sm">Accumulated Earnings</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex justify-around mt-8 px-4">
        {["deposit", "my", "history"].map((tab) => (
          <button
            key={tab}
            className={`pb-2 px-4 relative font-medium transition-all ${
              activeTab === tab
                ? "text-orange-400"
                : "text-gray-400 hover:text-gray-300"
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-400 rounded-full"></div>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-4 mt-4">
        {activeTab === "deposit" && (
          <div className="bg-gray-800 rounded-xl p-4 shadow-lg transform transition-all hover:scale-[1.01]">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  1-Day Custody Period
                </h2>
                <div className="mt-2 space-y-1">
                  <p className="text-sm text-gray-300 flex items-center">
                    <span className="w-4 h-4 bg-orange-400 rounded-full mr-2"></span>
                    Minimum amount: <span className="text-orange-400 ml-1">$100</span>
                  </p>
                  <p className="text-sm text-gray-300 flex items-center">
                    <span className="w-4 h-4 bg-orange-400 rounded-full mr-2"></span>
                    Interest Rate: <span className="text-orange-400 ml-1">0.1%</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowPopup(true)}
                className="mt-4 md:mt-0 bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-6 py-2 rounded-full shadow-lg hover:shadow-orange-500/20 transition-all"
              >
                Deposit now
              </button>
            </div>

            {/* Popup */}
            {showPopup && (
              <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
                <div className="bg-gray-800 rounded-xl p-6 w-full max-w-md shadow-2xl animate-fade-in">
                  <h3 className="text-xl font-bold text-center mb-4 text-white">Enter Amount</h3>
                  <input
                    type="number"
                    placeholder="$100 minimum"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-orange-400 focus:outline-none"
                    min="100"
                  />
                  <div className="flex justify-center gap-4 mt-6">
                    <button
                      onClick={() => setShowPopup(false)}
                      className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleDeposit}
                      disabled={!amount || amount < 100}
                      className={`px-6 py-2 rounded-lg transition-all ${
                        amount && amount >= 100
                          ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white hover:shadow-lg hover:shadow-orange-500/30'
                          : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      Deposit
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "my" && (
          <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
            {walletList2?.length > 0 ? walletList2.map((item, i) => (
              <div 
                key={i} 
                className="bg-gray-800 rounded-xl p-5 shadow-lg transition-all hover:shadow-orange-500/10"
              >
                <h2 className="text-lg font-medium text-white mb-3">
                  1-Day Custody Period
                </h2>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <p className="text-gray-400 text-sm">Deposit amount</p>
                    <p className="text-orange-400 font-medium">${item?.deposit_amount}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Interest Rate</p>
                    <p className="text-orange-400 font-medium">${item?.interest_rate} (0.1)%</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Deposit time</p>
                    <p className="text-gray-300 text-sm">{item.deposit_time}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Expiration time</p>
                    <p className="text-gray-300 text-sm">{item?.expiration_time}</p>
                  </div>
                </div>
              

                <button
                  className={`w-full py-3 rounded-xl font-medium transition-all ${
                    isWithdrawalEnabled(item?.expiration_time) 
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg' 
                      : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                  }`}
                  disabled={!isWithdrawalEnabled(item?.expiration_time)||loader}
                  onClick={() => handleWithdrawal(item.id)}
                >
                  {isWithdrawalEnabled(item?.expiration_time) ? 'Withdraw Now' : 'Early Withdrawal'}
                </button>
              </div>
            )) : (
              <div className="text-center py-10 text-gray-400">
                <p>No deposits found</p>
                <button 
                  onClick={() => setActiveTab("deposit")}
                  className="mt-4 text-orange-400 hover:underline"
                >
                  Make your first deposit
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === "history" && (
          <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
            {walletList3?.length > 0 ? walletList3.map((item, i) => (
              <div 
                key={i} 
                className="bg-gray-800 rounded-xl p-5 shadow-lg transition-all hover:shadow-orange-500/10"
              >
                <h2 className="text-lg font-medium text-white mb-3">
                  Completed Transaction
                </h2>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-gray-400 text-sm">Deposit amount</p>
                    <p className="text-orange-400 font-medium">${item?.deposit_amount}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Withdraw amount</p>
                    <p className="text-green-400 font-medium">${item?.withdraw_amount}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Deposit time</p>
                    <p className="text-gray-300 text-sm">{item?.deposit_time}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Withdraw time</p>
                    <p className="text-gray-300 text-sm">{item?.withdraw_time}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-gray-400 text-sm">Earnings</p>
                    <p className="text-green-400 font-medium">${item?.get_benefits}</p>
                  </div>
                </div>
              </div>
            )) : (
              <div className="text-center py-10 text-gray-400">
                <p>No transaction history yet</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default StrongBox;