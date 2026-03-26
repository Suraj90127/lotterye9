import React, {
  useState,
  useEffect,
  useRef,
  Fragment,
  useCallback,
} from "react";
import "./lottery.css";
import { IoIosArrowBack } from "react-icons/io";

import { Link, useLocation, useNavigate } from "react-router-dom";
import WinningInformation from "../WinningInformation";
import { CasinoGameData } from "../ImgData";
import { useDispatch, useSelector } from "react-redux";
import { jilliGame } from "../../../store/reducer/gameReducer";
import { Casino } from "../AllGameImg";
import {
  gameListByProvider,
  launchGame,
} from "../../../store/reducer/spribeGameReducer";
import debounce from "lodash/debounce";

const Casinos = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state.auth);
  const [jilliPopup, setJilliPopup] = useState(false);
  const { listProviderData, loader } = useSelector((state) => state.spribeGame);
  const dispatch = useDispatch();
  const [gameId, setGameId] = useState();
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(8);
  const [provider, setProvider] = useState("evolutionlive");

  const debouncedDispatch = useCallback(
    debounce(() => {
      dispatch(gameListByProvider({ provider, page, size }));
    }, 300), // Adjust the debounce delay as needed
    [dispatch]
  );
  useEffect(() => {
    debouncedDispatch(); // Call the debounced dispatch function
  }, [debouncedDispatch]);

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
      <div>
        <h4 className="border-after mt-2 color-l">Live Casino</h4>
        <div className="grid grid-cols-12 gap-3 mt-3">
          {listProviderData &&
            listProviderData?.map((items, index) => (
              <div className="col-span-6" key={index}>
                <img
                  src={items.icon}
                  alt={`Image ${index + 1}`}
                  loading="lazy"
                  className="w-full h-[120px] rounded-lg"
                  onClick={() => handleJilliOpen(items.game_uid)}
                />
              </div>
            ))}
        </div>
      </div>
      <Link to={"/home/AllOnlineGames?game=Casino"}>
        <button className="bg-button py-2.5 mt-3 rounded-full text-[#fff] w-full flex items-center justify-center gap-2">
          <img
            src="https://i.ibb.co/PZyRc1sK/icon.png"
            alt=""
            className="w-5 h-5"
          />
          <span>View All</span>
        </button>
      </Link>
      {/* winning information */}

      <div className={jilliPopup ? "overlay-section block" : "hidden"}></div>
      {jilliPopup && (
        <div className="fixed top-0 z-10 bottom-0 h-32 m-auto flex flex-col justify-center items-center left-0 right-0 w-[20rem] nav-bg rounded-lg">
          <h3 className="heading-h3 gray-50 mt-5">Tips</h3>
          <p className="text-sm gray-100 mt-2">
            Are you sure you want to join the game?
          </p>

          <div className="w-full mt-5">
            <button
              className="bg-home-lg p-2 w-[50%]  rounded-bl-lg "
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

export default Casinos;
