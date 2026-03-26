import React, { useEffect, useState } from "react";
import { AiOutlineExclamationCircle } from 'react-icons/ai'
import { BsBank2 } from 'react-icons/bs'
import { FaMobileAlt, FaUser } from 'react-icons/fa'
import { HiKey } from 'react-icons/hi'
import { IoIosArrowBack } from 'react-icons/io'
import { MdDashboard, MdOutlineCreditCard } from 'react-icons/md'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from "react-redux"
import { addBank } from '../../store/reducer/authReducer'
import { addusdt } from "../../store/reducer/authReducer";


const AddUSDT = () => {
  // const  } = useSelector((state) => state.auth)
    const [successMessage, setsuccessMessage] = useState("");
    const [alerts, setAlerts] = useState(false)
    const [open, setOpne] = useState(false)
      const navigate = useNavigate();
     const [state, setState] = useState({
      sdt: "",
      remarkType: "",
    });
    
    const inputHandle = (e) => {
      setState({
        ...state,
        [e.target.name]: e.target.value,
      });
    };
  
  const dispatch = useDispatch();
  const handleSubmit = async () => {
    dispatch(addusdt(state)).then((res) => {
      setAlerts(true);
      setsuccessMessage(res.payload.message);
      setTimeout(() => {
        if (res.payload.status) {
          navigate("/wallet/Withdraw");
        }
        setsuccessMessage("");
        setAlerts(false);
      }, 2000);
    });
  };

    const handleTogle = () => {
      setOpne(!open);
      };

      const items = [{ name: "BEP20", icon: <MdDashboard /> }];

      const handleFilterChange = (name) => {
        console.log("Selected Active Name:", name);
      };

      useEffect(() => {
        window.scrollTo(0, 0);
      }, []);
  
    return (
      <>
        <div className='nav-bg p-1 py-3 sticky top-0'>
          <div className="container-section flex  items-center">
            <button><Link to={"/wallet/Withdraw"}>  <IoIosArrowBack className='text-xl' /></Link></button>
            <h1 className='heading-h1 gray-100 text-center flex justify-center items-center m-auto'>Add a bank account number</h1>
  
          </div>
        </div>
        <div className="container-section">
          <div className='flex items-center p-1 px-3 rounded-full nav-bg mt-2'>
            <span>
              <AiOutlineExclamationCircle className='color-red-200 text-lg' />
            </span>
            <p className='text-sm ms-2 leading-4  color-red-200'>To ensure the safety of your founds, please bind your bank account</p>
          </div>
  
             <div className="mt-7">
          <div className="flex ">
            {/* <span>
              <svg data-v-24736190 className="svg-icon icon-usdt1 icon icon">
                <use xlinkHref="#icon-usdt1" />
              </svg>
            </span> */}
            <p className="text-sm text-whites">Select main network</p>
          </div>
          <input
            type="text"
            className='w-full mt-2 nav-bg border border-slate-900 rounded-md p-2 focus:border-slate-700 ps-6 flex items-center focus:border focus:outline-none  placeholder:text-sm placeholder:text-slate-500' 
            placeholder="BEP20"
            name="name_bank"
            value="BEP20"
            onClick={handleTogle}
          />
        </div>
  
          <div className='mt-7'>
            <div className='flex '>
              <span><FaUser className='color-blue text-lg mr-1' /></span>
                <p className="text-sm text-whites">USDT Address</p>
            </div>
            <input 
            type="text" 
            className='w-full mt-2 nav-bg border border-slate-900 rounded-md p-2 focus:border-slate-700 ps-6 flex items-center focus:border focus:outline-none  placeholder:text-sm placeholder:text-slate-500' 
             placeholder="Please enter the USDT address"
            name="sdt"
            onChange={inputHandle}
            value={state.sdt}
            />
          </div>
          <div className='mt-7'>
            <div className='flex '>
              <span><MdOutlineCreditCard className='color-blue text-lg mr-1' /></span>
               <p className="text-sm text-whites">Address Alias</p>
            </div>
            <input type="text" className='w-full mt-2 nav-bg border border-slate-900 rounded-md p-2 focus:border-slate-700 ps-6 flex items-center focus:border focus:outline-none  placeholder:text-sm placeholder:text-slate-500' 
             placeholder="Please enter a remark of the withdrawal address"
            name="remarkType"
            onChange={inputHandle}
            value={state.remarkType}
            />
          </div>
        <button
          className={
            state?.sdt?.length > 0
              ? "blue-linear text-white w-full rounded-full p-2 mt-14"
              : "bg-[#cacada] text-white w-full rounded-full p-2 mt-14"
          }
          onClick={handleSubmit}
        >
          Save
        </button>
        </div>
  
  
       
      <div className={`place-bet-popup ${alerts ? "active" : ""}`}>
        <div className="text-sm">{successMessage} </div>
      </div>
      </>
    )
};

export default AddUSDT;
