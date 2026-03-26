import authReducer from "./reducer/authReducer";
import betReducer from "./reducer/betReducer";
import  gameReducer  from "./reducer/gameReducer";
import safeReducer from "./reducer/safeReducer";
import spribeGameReducer from "./reducer/spribeGameReducer";

const rootReducer = {
    auth: authReducer,
    game: gameReducer,
    bet: betReducer,
    safe: safeReducer,
    spribeGame:spribeGameReducer,
 };
export default rootReducer;