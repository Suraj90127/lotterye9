import React, { useCallback, useEffect, useState } from "react";
import { platformData, OriginalData } from "./AllgameData";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { userDetail } from "../../store/reducer/authReducer";
import debounce from "lodash/debounce";
import { jilliGame } from "../../store/reducer/gameReducer";
import {
  gameListByProvider,
  launchGame,
} from "../../store/reducer/spribeGameReducer";
const Original = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { listProviderData, loader } = useSelector((state) => state.spribeGame);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [jilliPopup, setJilliPopup] = useState(false);
  const [gameId, setGameId] = useState();
  const [page, setPage] = useState(2);
  const [size, setSize] = useState(5);
  const [provider, setProvider] = useState("jili");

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
      <h4 className="border-after mt-2 color-l">Mini games</h4>
      <div className="grid grid-cols-12 gap-3">
        {listProviderData &&
          listProviderData?.map((items, index) => (
            <div className="col-span-6 bg-home-lg rounded-lg" key={index}>
              <img
                src={items.icon}
                alt=""
                loading="lazy"
                className="w-full rounded-lg  h-[24vh]"
                onClick={() => handleJilliOpen(items.game_uid)}
              />
            </div>
          ))}
      </div>
      <Link to={"/home/AllOnlineGames?game=Original"}>
        <button className="bg-button py-2.5 mt-3 rounded-full text-[#fff] w-full flex items-center justify-center gap-2">
          <img
            src="https://i.ibb.co/PZyRc1sK/icon.png"
            alt=""
            className="w-5 h-5"
          />
          <span>View All</span>
        </button>
      </Link>
      <div className={jilliPopup ? "overlay-section block" : "hidden"}></div>

      {jilliPopup && (
        <div className="fixed top-0 z-10 bottom-0 h-32 m-auto flex flex-col justify-center items-center left-0 right-0 w-[20rem] nav-bg rounded-lg">
          <h3 className="heading-h3 gray-50 mt-5">Tips</h3>
          <p className="text-sm gray-100 mt-2">
            Are you sure you want to join the game?
          </p>

          <div className="w-full mt-5">
            <button
              className="bg-color-l2 p-2 w-[50%]  rounded-bl-lg "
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

export default Original;
