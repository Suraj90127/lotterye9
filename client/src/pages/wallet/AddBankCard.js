import React, { useState } from 'react'
import { AiOutlineExclamationCircle } from 'react-icons/ai'
import { BsBank2 } from 'react-icons/bs'
import { FaMobileAlt, FaUser } from 'react-icons/fa'
import { HiKey } from 'react-icons/hi'
import { IoIosArrowBack } from 'react-icons/io'
import { MdOutlineCreditCard } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from "react-redux"
import { addBank } from '../../store/reducer/authReducer'

const bankData = [
"Bank of Baroda",
"Union Bank of India",
"Central Bank of India",
"Yes Bank",
"HDFC Bank",
"Karnataka Bank",
"Standard Chartered Bank",
"IDBI Bank",
"Bank of India",
"Punjab National Bank",
"ICICI Bank",
"Canara Bank",
"Kotak Mahindra Bank",
"State Bank of India",
"Indian Bank",
"Axis Bank",
"FEDERAL BANK",
"Syndicate Bank",
"Citibank India",
"Indian Overseas Bank",
"IDFC Bank",
"Bandhan Bank",
"Indusind Bank",
"Equitas Bank",
"India Post Payments Bank",
"Corporation Bank",
"Jammu & Kashmir Bank",
"City Union Bank",
"Karur Vysya Bank",
"Tamilnad Mercantile Bank",
"Allahabad Bank",
"varachha co-operative bank",
"Meghalaya Rural Bank",
"AU Small Finance Bank",
"Lakshmi Vilas Bank",
"South Indian Bank",
"Bassein catholic co-operative Bank",
"Airtel Payment Bank",
"State Bank of Hyderabad",
"Gp parsik bank",
"Kerala Gramin Bank",
"RBL Bank",
"Dhanlaxmi Bank",
"TJSB Bank",
"Punjab & Sind Bank",
"Purvanchal bank",
"Sarva Haryana Gramin Bank",
"Ahmedabad District Co-Operative Bank",
"Fino Payments Bank",
"Saraswat Cooperative Bank",
"Dhanlaxmi bank",
"Telangana Grameena Bank",
"andhra pragathi grameena bank",
"rajasthan marudhara gramin bank",
"Abhyudaya bank",
"ujjivan small finance bank",
"Pragathi Krishna Gramin Bank",
"capital small finance bank",
"Mizoram Rural Bank",
"Andhra Pradesh Grameena Vikas Bank",
"Karnataka Vikas Grameena Bank",
"The Ahmedabad merchantile co-op bank Ltd",
"Madhya Bihar Gramin Bank",
"NSDL Payments Bank",
"ESAF Small Finance Bank",
"Himachal Pradesh state cooperative bank",
"Maharashtra state cooperative bank",
"ORIENTAL BANK OF COMMERCE",
"nainital bank",
"Telangana grameena bank",
"Jharkhand Rajya Gramin Bank",
"jio payments bank",
"MAHARASHTRA GRAMIN BANK",
"AIRTEL PAYMENTS BANK",
"Uttarakhand Gramin Bank",
"DBS BANK",
"Equitas Small Finance Bank",
"Himachal Pradesh Gramin Bank",
"Krishna District Co-Operative Central Bank Ltd.",
"RAJKOT NAGARIK SAHAKARI BANK LTD",
"North East small financial bank",
"Catholic syrian bank",
"Fincare small finance bank",
"Baroda Uttar Pradesh Gramin Bank",
"Dhanalakshmi bank",
"Cosmos Co-operative Bank Ltd",
"Saurashtra gramin bank",
"Baroda Rajasthan kshetriya gramin bank",
"Suco Bank",
"Jana small finance bank",
"Dena Gujarat Gramin Bank",
"Chaitanya Godavari Grameena Bank",
"SVC BANK",
"Bharat cooperative bank",
"The Surat District Co-Op. Bank Ltd.",
"USDT",
"The Kalupur Commercial Co-operative Bank",
"India Post Payments Bank",
"Prime co-operative Bank",
"Tripura Gramin Bank",
"Zila Sahakari Bank Ltd Bareilly",
"ARYAVART Bank",
"Development credit Bank",
"Ujjivan Small Finance Bank",
"Sarva UP Gramin Bank",
"New India Co-Operative Bank",
"NKGSB Co-operative Bank Ltd.",
"Vijaya Bank",
"United Bank of India",
"State Bank of Bikaner And Jaipur",
"Shri Janata Sahakari Bank LTD",
"Rajgurunagar Sahakari Bank",
"FEDERAL NEO BANK JUPITER",
"CHHATTISGARH RAJYA GRAMIN BANK",
"Apna Sahakari Bank",
"GS Mahanagar Co-Op Bank Ltd",
"Bangiya Gramin Vikash Bank",
"Assam Gramin Vikash Bank",
"Saurashtra Gramin Bank",
"Kangra Central Co-operative Bank Ltd",
"Punjab Gramin Bank",
"Assam gramin bikash bank",
"Karnataka Gramin Bank",
"SURYODAY SMALL FINANCE BANK LIMITED",
"Utkarsh Small Finance Bank",
"The Meghalaya Co-operative Apex Bank",
"UTTAR BIHAR GRAMIN BANK",
"STATE BANK OF TRAVANCORE",
"SHIVALIK SMALL FIHANCE BANK",
"DAKSHIN BIHIR GRAMIN BANK",
"DBS Bank",
"State Bank of Hyderabad",
"manipur rural bank",
"State bank of patiala",
"BARODA GUJARAT GRAMIN BANK",
"The Gujarat State Co-operative Bank Limited",
"vasai vikas sahakari",
"paschim banga gramin bank",
"PRAGATHI KRISHNA GRAMIN BANK",
"VISHAPATNAM co-operative bank",
"Samarth Sahakari Bank Ltd",
"uttarbanga kshetriya gramin bank",
"janata sahakari bank ltd",
"the gayatri co-operative urban bank",
"Jupiter Federal Bank",
"ABHYUDAYA CO-OP. BANK LTD.",
"J&K Grameen Bank",
"Post Office Savings Bank",
"SBM Bank India",
"Bank of maharashtra",
"DAMAN",
"Jind central Co-OP Bank",
"PRATHAMA Up Gramin Bank",
"The Jalgaon Peoples Co-Op Bank",
"Associated Co-operative Bank limited",
"Mizoram Co-operative Apex Bank Ltd.",
"The Muslim Co-operative bank",
"PRATHAMA BANK",
"KASIKORNBANK",
"JANA SMALL FINANCE BANK LTD"
];

const AddBankCard = () => {

  const { successMessage } = useSelector((state) => state.auth)
  const [alerts, setAlerts] = useState(false)
  const [bank, setBank] = useState("Please Select a bank")
  const [searchTerm, setSearchTerm] = useState('');
  const [open, setOpne] = useState(false)
  const [state, setState] = useState({
    name_bank: "",
    name_user: "",
    stk: "",////account number
    email: "", // ifsc code
    tinh: '',//phone number
    sdt: '',//usdt
  })

  const inputHandle = (e) => {
    setState({
      ...state,
      [e.target.name]: e.target.value,
    });
  };

  const dispatch = useDispatch()
  const handleSubmit = async () => {
    dispatch(addBank(state)).then(() => {
      setAlerts(true)
      setTimeout(() => {
        setAlerts(false)
      }, 2000);
    })
  }

  const handleTogle = () => {
    setOpne(!open)
  }


  const handleBanks = (item) => {
    setBank(item)
    setState({
      ...state,
      name_bank: item,
    });

    handleTogle()
  }

  // Filter bank names based on search term
  const filteredBanks = bankData.filter(item =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

        <div className='mt-7'>
          <div className='flex '>
            <span><BsBank2 className='color-blue text-lg mr-1' /></span>
            <p className='text-sm gray-50'>Bank name</p>
          </div>
          <input type="text" className='w-full mt-2 text-white blue-linear gray-100 border white-color border-slate-300 rounded-md p-2 focus:border-slate-700 ps-6 flex items-center focus:border focus:outline-none cursor-pointer   placeholder:text-sm placeholder:text-slate-500' placeholder="Please enter the bank name"
            name="name_bank"
            value={bank}


            onClick={handleTogle}
          />


          {open && (

            <div className='bank-option bg-color-l p-4 h-[50vh] overflow-auto'>
              <input
                type="text"
                className='w-full mt-2 nav-bg border gray-100 border-slate-300 rounded-md p-2 focus:border-slate-700 ps-6 flex items-center focus:border focus:outline-none placeholder:text-sm placeholder:text-slate-500'
                placeholder="Search bank name"
                name="name_bank"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              {filteredBanks.map((item) => (
                <p
                  key={item}
                  className='gray-100 text-sm p-2 border-b border-zinc-700'
                  onClick={() => handleBanks(item)}
                >
                  {item}
                </p>
              ))}
            </div>
          )}
        </div>

        <div className='mt-7'>
          <div className='flex '>
            <span><FaUser className='color-blue text-lg mr-1' /></span>
            <p className='text-sm gray-50'>Full recipient's name</p>
          </div>
          <input type="text" className='w-full mt-2 nav-bg border border-slate-900 rounded-md p-2 focus:border-slate-700 ps-6 flex items-center focus:border focus:outline-none  placeholder:text-sm placeholder:text-slate-500' placeholder="Please enter the recipient's name"
            name="name_user"
            onChange={inputHandle}
            value={state.name_user}
          />
        </div>
        <div className='mt-7'>
          <div className='flex '>
            <span><MdOutlineCreditCard className='color-blue text-lg mr-1' /></span>
            <p className='text-sm gray-50'>Bank account number</p>
          </div>
          <input type="number" className='w-full mt-2 nav-bg border border-slate-900 rounded-md p-2 focus:border-slate-700 ps-6 flex items-center focus:border focus:outline-none  placeholder:text-sm placeholder:text-slate-500' placeholder="Please enter the recipient's account number"
            name="stk"
            onChange={inputHandle}
            value={state.stk}
          />
        </div>
        <div className='mt-7'>
          <div className='flex '>
            <span><FaMobileAlt className='color-blue text-lg mr-1' /></span>
            <p className='text-sm gray-50'>Phone number</p>
          </div>
          <input type="number" className='w-full mt-2 nav-bg border border-slate-900 rounded-md p-2 focus:border-slate-700 ps-6 flex items-center focus:border focus:outline-none  placeholder:text-sm placeholder:text-slate-500 placeholder:font-bold' placeholder="Please enter the recipient's phone number"

            name="tinh"
            onChange={inputHandle}
            value={state.tinh}
          />
        </div>
        <div className='mt-7'>
          <div className='flex '>
            <span><HiKey
              className='color-blue text-lg mr-1' /></span>
            <p className='text-sm gray-50'>IFSC code</p>
          </div>
          <input type="text" className='w-full mt-2 nav-bg border border-slate-900 rounded-md p-2 focus:border-slate-700 ps-6 flex items-center focus:border focus:outline-none  placeholder:text-sm placeholder:text-slate-500' placeholder="Please enter the recipient's ifsc code"
            name="email"
            onChange={inputHandle}
            value={state.email}
          />
        </div>
        <div className='mt-7'>
          <div className='flex '>
            <span><HiKey
              className='color-blue text-lg mr-1' /></span>
            <p className='text-sm gray-50'>USDT Address</p>
          </div>
          <input type="text" className='w-full mt-2 nav-bg border border-slate-900 rounded-md p-2 focus:border-slate-700 ps-6 flex items-center focus:border focus:outline-none  placeholder:text-sm placeholder:text-slate-500' placeholder="Please enter the recipient's usdt address"
            name="sdt"
            onChange={inputHandle}
            value={state.sdt}
          />
        </div>

        <button className='blue-linear  w-full rounded-full p-2 mt-4'
          onClick={handleSubmit}
        >Save</button>
      </div>


      <div className={`place-bet-popup ${alerts ? "active" : ""}`}>
        <div className='text-sm'>{successMessage} </div>
      </div>
    </>
  )
}

export default AddBankCard
