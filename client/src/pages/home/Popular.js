import React, { useCallback, useEffect, useState } from "react";
import { platformData, popularData } from "./AllgameData";

import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { userDetail } from "../../store/reducer/authReducer";
import debounce from "lodash/debounce";
import { jilliGame } from "../../store/reducer/gameReducer";
import {
  gameList,
  gameListByGameType,
  launchGame,
} from "../../store/reducer/spribeGameReducer";

const Popular = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { listTypeData, loader } = useSelector((state) => state.spribeGame);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [jilliPopup, setJilliPopup] = useState(false);
  const [gameId, setGameId] = useState();
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(12);
  const [game_type, setGame_type] = useState("Table Game");

  const debouncedDispatch = useCallback(
    debounce(() => {
      dispatch(gameListByGameType({ game_type, page, size }));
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
      <h4 className="border-after mt-2 color-l">Popular</h4>

      <div className="grid grid-cols-12 gap-3 mt-2">
        {listTypeData &&
          listTypeData?.map((items, i) => (
            <div className="col-span-4" key={i}>
              <div className="bg-home-lg rounded-lg">
                <img
                  src={items.icon}
                  alt=""
                  loading="lazy"
                  className="w-full rounded-lg p-1 h-[18vh]"
                  onClick={() => handleJilliOpen(items.game_uid)}
                />
              </div>
              {/* <p className="fs-sm bg-blues black-2 mt-2 font-semibold rounded-s-md p-1 ps-2">
                odds of{" "}
                <span className="ms-2">
                  {Number(items.id / 11.3).toFixed(2)}%
                </span>
              </p> */}
            </div>
          ))}
      </div>
      <Link to={"/home/AllOnlineGames?game=Popular"}>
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

export default Popular;
