import { log } from "console";
import connection from "../config/connectDB";
import jwt from 'jsonwebtoken'
import md5 from "md5";
const ExcelJS = require('exceljs');
const fs = require('fs');

const XLSX = require('xlsx');

const path = require('path');
const axios = require("axios")

require('dotenv').config();

let timeNow = Date.now();


const depositePage = async (req, res) => {
    return res.render("manage/liveChatPages/depositeNotReceive.ejs");
};

const withdrawalPage = async (req, res) => {
    return res.render("manage/liveChatPages/withdrawalProblem.ejs");
};

const changeloginIdPass = async (req, res) => {
    return res.render("manage/liveChatPages/changeIdLoginPassword.ejs");
};

const modifyBankInfo = async (req, res) => {
    return res.render("manage/liveChatPages/modifyBankInfo.ejs");
};

const usdtaddress = async (req, res) => {
    return res.render("manage/liveChatPages/usdtAddress.ejs");
};

const activityBonus = async (req, res) => {
    return res.render("manage/liveChatPages/activityBonus.ejs");
};

const gameProblems = async (req, res) => {
    return res.render("manage/liveChatPages/gameProblems.ejs");
};






const livePage = async (req, res) => {
    return res.render("manage/livechat.ejs");
}


const adminPage = async (req, res) => {
    return res.render("manage/index.ejs");
}

const adminPage3 = async (req, res) => {
    return res.render("manage/a-index-bet/index3.ejs");
}

const adminPage5 = async (req, res) => {
    return res.render("manage/a-index-bet/index5.ejs");
}

const adminPage10 = async (req, res) => {
    return res.render("manage/a-index-bet/index10.ejs");
}

const admintrxPage = async (req, res) => {
    return res.render("manage/trx.ejs");
}

const admintrxPage3 = async (req, res) => {
    return res.render("manage/a-index-bet/trx3.ejs");
}

const admintrxPage5 = async (req, res) => {
    return res.render("manage/a-index-bet/trx5.ejs");
}

const admintrxPage10 = async (req, res) => {
    return res.render("manage/a-index-bet/trx10.ejs");
}

const adminPage5d = async (req, res) => {
    return res.render("manage/5d.ejs");
}

const adminPageK3 = async (req, res) => {
    return res.render("manage/k3.ejs");
}



const adminCarPage = async (req, res) => {
    return res.render("manage/carIndex.ejs");
};

const adminCarPage3 = async (req, res) => {
    return res.render("manage/a-index-bet/carIndex3.ejs");
};

const adminCarPage5 = async (req, res) => {
    return res.render("manage/a-index-bet/carIndex5.ejs");
};

const adminCarPage10 = async (req, res) => {
    return res.render("manage/a-index-bet/carIndex10.ejs");
};




const ctvProfilePage = async (req, res) => {
    var phone = req.params.phone;
    return res.render("manage/profileCTV.ejs", { phone });
}

const giftPage = async (req, res) => {
    return res.render("manage/giftPage.ejs");
}

const membersPage = async (req, res) => {
    return res.render("manage/members.ejs");
}

const ctvPage = async (req, res) => {
    return res.render("manage/ctv.ejs");
}

const infoMember = async (req, res) => {
    let phone = req.params.id;
    return res.render("manage/profileMember.ejs", { phone });
}

const statistical = async (req, res) => {
    let data = req.query.datechoice ? req.query.datechoice : null;
    return res.render("manage/statistical.ejs", { data });
}

const rechargePage = async (req, res) => {
    return res.render("manage/recharge.ejs");
}

const rechargeRecord = async (req, res) => {
    return res.render("manage/rechargeRecord.ejs");
}
const turnover = async (req, res) => {
    return res.render("manage/turnover.ejs");
}
const betting = async (req, res) => {
    return res.render("manage/betting.ejs");
}

const todayreport = async (req, res) => {
    return res.render("manage/todayreport.ejs");
}

const withdraw = async (req, res) => {
    return res.render("manage/withdraw.ejs");
}
const autoWithdrawal = async (req, res) => {
    return res.render("manage/autoWithdrawal.ejs");
}

const withdrawRecord = async (req, res) => {
    return res.render("manage/withdrawRecord.ejs");
}
const settings = async (req, res) => {
    return res.render("manage/settings.ejs");
}

const notificationPage = async (req, res) => {
    return res.render("manage/createNotification.ejs");
}

const userlevelPage = async (req, res) => {
    return res.render("manage/userlevel.ejs");
}
const bannerPage = async (req, res) => {
    return res.render("manage/banner.ejs");
}
const activitybannerPage = async (req, res) => {
    return res.render("manage/activitybanner.ejs");
}
const logoSettingPage = async (req, res) => {
    return res.render("manage/logoSetting.ejs");
}
const chennalSettingPage = async (req, res) => {
    return res.render("manage/chennalSetting.ejs");
}

const promotionsPage = async (req, res) => {
    return res.render("manage/promotions.ejs");
}

const agentReportPage = async (req, res) => {
    return res.render("manage/agentReport.ejs");
}

const spinwheel = async (req, res) => {
    return res.render("manage/spinwheel.ejs");
};


// xác nhận admin
const middlewareAdminController = async (req, res, next) => {
    // xác nhận token
    const auth = req.cookies.auth;

    if (!auth) {
        return res.redirect("/game/login");
    }
    const [rows] = await connection.execute('SELECT `token` , `level`, `status` FROM `users` WHERE `token` = ? AND veri = 1', [auth]);
    if (!rows) {
        return res.redirect("/game/login");
    }

    try {
        if (auth == rows[0].token && rows[0].status == 1) {
            if (rows[0].level == 1) {
                next();
            } else {
                return res.redirect("/game/login");
            }
        } else {
            return res.redirect("/game/login");
        }
    } catch (error) {
        console.log("error", error);

        return res.redirect("/game/login");
    }
}


function timerJoin2(params = '', addHours = 0) {
    let date = params ? new Date(Number(params)) : new Date();
    if (addHours !== 0) {
        date.setHours(date.getHours() + addHours);
    }

    const options = {
        timeZone: 'Asia/Kolkata', // Specify the desired time zone
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false, // 24-hour format
    };

    const formatter = new Intl.DateTimeFormat('en-GB', options);
    const parts = formatter.formatToParts(date);

    const getPart = (type) => parts.find(part => part.type === type).value;

    const formattedDate = `${getPart('year')}-${getPart('month')}-${getPart('day')} ${getPart('hour')}:${getPart('minute')}:${getPart('second')}`;

    return formattedDate;
}



const getCurrentDate = (params = '', addHours = 0) => {
    let date = params ? new Date(Number(params)) : new Date();
    if (addHours !== 0) {
        date.setHours(date.getHours() + addHours);
    }

    const options = {
        timeZone: 'Asia/Kolkata', // Specify the desired time zone
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false, // 24-hour format
    };

    const formatter = new Intl.DateTimeFormat('en-GB', options);
    const parts = formatter.formatToParts(date);

    const getPart = (type) => parts.find(part => part.type === type).value;

    const formattedDate = `${getPart('year')}-${getPart('month')}-${getPart('day')}`;

    return formattedDate;
};

const rechargeCallback = async (req, res) => {
    let orderids = req.body.client_txn_id;
    const parts = orderids.split('_');
    const orderid = parts[0];
    let status = req.body.status;
    console.log(orderid, status);
    try {
        if (status == "success") {
            await ConfirmRecharge(orderid, function (data) {
                res.status(200).json(data);
            });
        } else if (status !== "success") {
            await connection.query(`UPDATE recharge SET status = 2 WHERE id = ?`, [orderid]);
            res.status(200).json({ "status": "Error By Response" });
        }
    } catch (e) {
        console.log({ "status": e });
        res.status(200).json({ "status": "By Response code", "res": e });
    }
    //     await CheckCashfreeStatus(orderid, async function(response) {
    //         response = JSON.parse(response);
    //         console.log(response.customer_details.customer_id);
    //         id = parseInt(response.customer_details.customer_id);
    //         if (response.order_status === "PAID") {
    //             await ConfirmRecharge(id);
    //         } else if (response.order_status !== "ACTIVE") {
    //             await connection.query(`UPDATE recharge SET status = 2 WHERE id = ?`, [id]);
    //         }
    //     });
    //     // return res.status(200).json({"status": id});
    //     res.redirect("/");

}
const AgentCommission = async (req, res) => {
    try {
        const outerQueryResult = await connection.query('SELECT * FROM users WHERE `level` = 2 ', []);
        for (const item of outerQueryResult[0]) {
            let sum = 0;
            if (item.phone) {
                const innerQueryResult = await connection.query('SELECT users.*, SUM(minutes_1.money) AS total_betting FROM users LEFT JOIN minutes_1 ON minutes_1.phone = users.phone WHERE `ctv` = ? GROUP BY users.phone', [item.phone]);
                if (innerQueryResult[0].length > 0) {
                    for (const item1 of innerQueryResult[0]) {
                        if (item1.total_betting != null && item1.total_betting > 0 && item1.total_betting != "") {
                            sum = sum + item1.total_betting;
                        }
                    }
                }
            }
            if (sum > 0) {
                let checkTime = timerJoin2(Date.now())
                let finalPercentange = sum * 0.01;
                let sql = `INSERT INTO transaction SET
                purpose = ?,
                phone = ?,
                money = ?,
                type = ?,
                status = ?,
                level = ?,
                today = ?,
                time = ?`;

                await connection.execute(sql, ["agent_commission", item.phone, finalPercentange, 'credit', 1, 1, checkTime, checkTime]);
                // await connection.query('UPDATE users SET money = money + ?, total_money = total_money + ? WHERE phone = ? ', [finalPercentange, finalPercentange, item.phone]);
            }
        }
        return res.status(200).json("Success");
    } catch (e) {
        return res.status(500).json({ error: 'Outer query error' });
    }
};

const totalJoin = async (req, res) => {
    let auth = req.cookies.auth;
    let typeid = req.body.typeid;
    if (!typeid) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }
    let game = '';
    if (typeid == '1') game = 'wingo';
    if (typeid == '2') game = 'wingo3';
    if (typeid == '3') game = 'wingo5';
    if (typeid == '4') game = 'wingo10';
    if (typeid == '11') game = 'trx';
    if (typeid == '22') game = 'trx3';
    if (typeid == '33') game = 'trx5';
    if (typeid == '44') game = 'trx10';

    const [rows] = await connection.query('SELECT * FROM users WHERE `token` = ? ', [auth]);

    if (rows.length > 0) {
        const [wingoall] = await connection.query(`SELECT * FROM minutes_1 WHERE game = "${game}" AND status = 0 AND isdemo = 0 AND level = 0 ORDER BY id ASC `, [auth]);
        const [winGo1] = await connection.execute(`SELECT * FROM wingo WHERE status = 0  AND game = '${game}' ORDER BY id DESC LIMIT 1 `, []);
        const [winGo10] = await connection.execute(`SELECT * FROM wingo WHERE status != 0  AND game = '${game}' ORDER BY id DESC LIMIT 10 `, []);
        const [setting] = await connection.execute(`SELECT * FROM admin `, []);

        return res.status(200).json({
            message: 'Success',
            status: true,
            datas: wingoall,
            lotterys: winGo1,
            list_orders: winGo10,
            setting: setting,
            timeStamp: timeNow,
        });
    } else {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }
}




const totalJoinRacing = async (req, res) => {
    try {
        let auth = req.cookies.auth;
        let typeid = req.body.typeid;
        if (!typeid) {
            return res.status(200).json({
                message: "Failed",
                status: false,
                timeStamp: timeNow,
            });
        }
        let game = "";
        if (typeid == "1") game = "cargame";
        if (typeid == "2") game = "cargame3";
        if (typeid == "3") game = "cargame5";
        if (typeid == "4") game = "cargame10";

        const [rows] = await connection.query(
            "SELECT * FROM users WHERE `token` = ? ",
            [auth]
        );

        if (rows.length > 0) {
            const [wingoall] = await connection.query(
                `SELECT * FROM cargame_result WHERE game = "${game}" AND status = 0 AND isdemo = 0 ORDER BY id ASC `);


            const [winGo1] = await connection.execute(
                `SELECT * FROM cargame WHERE status = 0  AND game = '${game}' ORDER BY id DESC LIMIT 1 `,
                []
            );
            const [winGo10] = await connection.execute(
                `SELECT * FROM cargame WHERE status != 0  AND game = '${game}' ORDER BY id DESC LIMIT 10 `,
                []
            );
            const [setting] = await connection.execute(`SELECT * FROM admin `, []);

            return res.status(200).json({
                message: "Success",
                status: true,
                datas: wingoall,
                lotterys: winGo1,
                list_orders: winGo10,
                setting: setting,
                timeStamp: timeNow,
                game,
            });
        } else {
            return res.status(200).json({
                message: "Failed",
                status: false,
                timeStamp: timeNow,
            });
        }

    } catch (error) {
        console.error("Error :", error.message);
        res.status(500).json({ message: "Internal server error", status: false });
    }
};




const listMember = async (req, res) => {
    let { pageno, limit, value, status } = req.body;

    // Check if pageno and limit are provided
    if (!pageno || !limit || pageno < 0 || limit < 0) {
        return res.status(200).json({
            code: 0,
            msg: "Invalid pagination parameters",
            data: {
                gameslist: [],
            },
            status: false
        });
    }

    try {
        // Build the SQL query based on provided parameters
        let query = `SELECT * FROM users WHERE veri = 1 AND level != 2`;
        if (value) {
            query += ` AND (phone LIKE "%${value}%" OR id_user LIKE "%${value}%" OR id LIKE "%${value}%")`;
        }
        if (status) {
            query += ` AND status = ${status}`;
        }
        query += ` ORDER BY id DESC LIMIT ${pageno}, ${limit}`;

        // Execute the query to fetch users for the current page
        const [users] = await connection.query(query);

        // Execute a separate query to get the total count of users (for pagination)
        const [total_users] = await connection.query(`SELECT COUNT(*) as total FROM users WHERE veri = 1 AND level != 2`);

        // Calculate total pages based on the total count of users and limit
        const total_pages = Math.ceil(total_users[0].total / limit);

        return res.status(200).json({
            message: 'Success',
            status: true,
            datas: users,
            page_total: total_pages
        });
    } catch (e) {

        res.send(e.message);

    }
}

const settingdemo = async (req, res) => {
    let auth = req.cookies.auth;
    let id_user = req.body.id_user;

    if (!id_user) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }
    const [user_id] = await connection.query(`SELECT * FROM users WHERE id_user = ?`, [id_user]);

    if (user_id.length > 0) {

        await connection.query(`UPDATE users SET isdemo = 1 WHERE id_user = ?`, [id_user]);

        return res.status(200).json({
            message: 'Successful change',
            status: true,
        });
    } else {
        return res.status(200).json({
            message: 'Successful change',
            status: false,
        });
    }
}



const settingneed = async (req, res) => {
    let auth = req.cookies.auth;
    let id_user = req.body.id_user;
    let buff_acc = req.body.buff_acc;
    let money_value = req.body.money_value;
    if (!id_user || !buff_acc || !money_value) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }
    const [user_id] = await connection.query(`SELECT * FROM users WHERE id_user = ?`, [id_user]);

    if (user_id.length > 0) {
        if (buff_acc == '1') {
            await connection.query(`UPDATE users SET recharge = recharge + ? WHERE id_user = ?`, [money_value, id_user]);
        }
        if (buff_acc == '2') {
            await connection.query(`UPDATE users SET recharge = recharge - ? WHERE id_user = ?`, [money_value, id_user]);
        }
        return res.status(200).json({
            message: 'Successful change',
            status: true,
        });
    } else {
        return res.status(200).json({
            message: 'Successful change',
            status: false,
        });
    }
}

const FindTBettingByinvite = async (invite) => {
    let Total = 0;

    let currlevel = [{ code: invite }];
    try {
        for (let i = 0; i < 10; i++) {
            let arra = [];
            const promises = currlevel.map(async (user) => {
                const result = await connection.query(
                    'SELECT users.*, COALESCE(SUM(minutes_1.money), 0) AS total_betting FROM users LEFT JOIN minutes_1 ON users.phone = minutes_1.phone WHERE users.invite = ? GROUP BY users.phone',
                    [user.code]
                );

                result[0].forEach((userData) => {
                    Total += parseFloat(userData.total_betting);
                    arra.push(userData);
                });
            });
            await Promise.all(promises);
            currlevel = arra;
        }

        return Total;
    } catch (e) {
        console.log(e)
    }

};
const listCTV = async (req, res) => {
    let { pageno, pageto } = req.body;

    if (!pageno || !pageto) {
        return res.status(200).json({
            code: 0,
            msg: "Không còn dữ liệu",
            data: {
                gameslist: [],
            },
            status: false
        });
    }
    try {

        if (pageno < 0 || pageto < 0) {
            return res.status(200).json({
                code: 0,
                msg: "Không còn dữ liệu",
                data: {
                    gameslist: [],
                },
                status: false
            });
        }
        const [wingo] = await connection.query(`SELECT users.* FROM users WHERE veri = 1 AND level = 2 ORDER BY id DESC LIMIT ${pageno}, ${pageto} `);
        let wingos = [];

        // Use map to create a new array with 'total_betting' property
        wingos = await Promise.all(wingo.map(async (user) => {
            const totalBetting = await FindTBettingByinvite(user.code);
            return { ...user, total_betting: totalBetting };
        }));

        // Now 'wingos' contains all data from 'wingo' with 'total_betting' property
        console.log(wingos);

        return res.status(200).json({
            message: 'Success',
            status: true,
            datas: wingos,
        });
    } catch (e) {
        console.log(e)
    }

}

function formateT2(params) {
    let result = (params < 10) ? "0" + params : params;
    return result;
}



function timerJoins(params = '', addHours = 0) {
    let date = params ? new Date(Number(params)) : new Date();
    if (addHours !== 0) {
        date.setHours(date.getHours() + addHours);
    }

    const options = {
        timeZone: 'Asia/Kolkata', // Specify the desired time zone
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false, // 24-hour format
    };

    const formatter = new Intl.DateTimeFormat('en-GB', options);
    const parts = formatter.formatToParts(date);

    const getPart = (type) => parts.find(part => part.type === type).value;

    const formattedDate = `${getPart('year')}-${getPart('month')}-${getPart('day')}`;

    return formattedDate;
}




const statistical2 = async (req, res) => {
    let datefil = req.body.today == "" ? false : req.body.today;

    let time = timerJoins(Date.now());
    try {
        const [wingo] = await connection.query(`SELECT SUM(money) as total,COUNT(id) as count FROM minutes_1 WHERE status = 1  AND isdemo=0`);
        const [wingo2] = await connection.query(`SELECT SUM(money) as total,COUNT(id) as count FROM minutes_1 WHERE status = 2  AND isdemo=0`);
        const [users] = await connection.query(`SELECT COUNT(id) as total FROM users WHERE status = 1 `);
        const [users2] = await connection.query(`SELECT COUNT(id) as total FROM users WHERE status = 0 `);
        const [recharge] = await connection.query(`SELECT SUM(money) as total FROM recharge WHERE type != "demo" AND status = 1 AND isdemo=0 `);
        const [withdraw] = await connection.query(`SELECT SUM(money) as total FROM withdraw WHERE status = 1  AND isdemo=0`);
        const [bet] = await connection.query(`SELECT SUM(money) as total FROM minutes_1`, []);
        const [pl] = await connection.query(`SELECT SUM(\`money\` - \`get\`) as total FROM minutes_1`, []);
        //  }
        const [recharge_today] = await connection.query(`SELECT SUM(money) as total FROM recharge WHERE type != "demo" AND status = 1 AND date(today) = ? AND isdemo=0`, [!datefil ? time : datefil]);
        const [bet_today] = await connection.query(`SELECT SUM(money) as total FROM minutes_1 WHERE date(today) = ? AND isdemo=0`, [!datefil ? time : datefil]);
        const [pl_today] = await connection.query(`SELECT SUM(\`money\` - \`get\`) as total FROM minutes_1 WHERE date(today) = ? AND isdemo=0`, [!datefil ? time : datefil]);
        const [withdraw_today] = await connection.query(`SELECT SUM(money) as total FROM withdraw WHERE status = 1 AND date(today) = ? AND isdemo=0`, [!datefil ? time : datefil]);

        let win = wingo[0].total;
        let wincount = wingo[0].count;
        let loss = wingo2[0].total;
        let losscount = wingo2[0].count;
        let usersOnline = users[0].total;
        let usersOffline = users2[0].total;
        let recharges = recharge[0].total;
        let withdraws = withdraw[0].total;
        return res.status(200).json({
            message: 'Success',
            status: true,
            win: win,
            wincount: wincount,
            loss: loss,
            losscount: losscount,
            usersOnline: usersOnline,
            usersOffline: usersOffline,
            recharges: recharges,
            betToday: (bet_today[0].total),
            bet: (bet[0].total),
            withdraws: withdraws,
            rechargeToday: recharge_today[0].total,
            withdrawToday: withdraw_today[0].total,
            pltoday: (pl_today[0].total),
            pl: (pl[0].total),
            time: time,
        });
    } catch (e) {
        console.log(e)
    }

}

const changeAdmin = async (req, res) => {
    let auth = req.cookies.auth;
    let value = req.body.value;
    let type = req.body.type;
    let typeid = req.body.typeid;
    try {
        if (!value || !type || !typeid) return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });;
        let game = '';
        let bs = '';
        if (typeid == '1') {
            game = 'wingo';
            bs = 'bs1';
        }
        if (typeid == '2') {
            game = 'wingo3';
            bs = 'bs3';
        }
        if (typeid == '3') {
            game = 'wingo5';
            bs = 'bs5';
        }
        if (typeid == '4') {
            game = 'wingo10';
            bs = 'bs10';
        }
        if (typeid == '11') {
            game = 'trx';
            bs = 'bs1';
        }
        if (typeid == '22') {
            game = 'trx3';
            bs = 'bs3';
        }
        if (typeid == '33') {
            game = 'trx5';
            bs = 'bs5';
        }
        if (typeid == '44') {
            game = 'trx0';
            bs = 'bs10';
        }
        switch (type) {
            case 'change-wingo1':
                await connection.query(`UPDATE admin SET ${game} = ? `, [value]);
                return res.status(200).json({
                    message: 'Editing results successfully',
                    status: true,
                    timeStamp: timeNow,
                });
                break;
            case 'change-win_rate':
                await connection.query(`UPDATE admin SET ${bs} = ? `, [value]);
                return res.status(200).json({
                    message: 'Editing win rate successfully',
                    status: true,
                    timeStamp: timeNow,
                });
                break;

            default:
                return res.status(200).json({
                    message: 'Failed',
                    status: false,
                    timeStamp: timeNow,
                });
                break;
        }
    } catch (e) {
        console.log(e)
    }


}




const changeAdminRacing = async (req, res) => {
    try {
        let auth = req.cookies.auth;
        let value = req.body.value;
        let type = req.body.type;
        let typeid = req.body.typeid;

        console.log("valuechange", value)

        if (!value || !type || !typeid)
            return res.status(200).json({
                message: "Failed",
                status: false,
                timeStamp: timeNow,
            });
        let game = "";
        let bs = "";
        if (typeid == "1") {
            game = "cargame";
            bs = "bs1";
        }
        if (typeid == "2") {
            game = "cargame3";
            bs = "bs3";
        }
        if (typeid == "3") {
            game = "cargame5";
            bs = "bs5";
        }
        if (typeid == "4") {
            game = "cargame10";
            bs = "bs10";
        }

        switch (type) {
            case "change-wingo1":
                await connection.query(`UPDATE admin SET ${game} = ? `, [value]);
                return res.status(200).json({
                    message: "Editing results successfully",
                    status: true,
                    timeStamp: timeNow,
                });
                break;
            case "change-win_rate":
                await connection.query(`UPDATE admin SET ${bs} = ? `, [value]);
                return res.status(200).json({
                    message: "Editing win rate successfully",
                    status: true,
                    timeStamp: timeNow,
                });
                break;

            default:
                return res.status(200).json({
                    message: "Failed",
                    status: false,
                    timeStamp: timeNow,
                });
                break;
        }

    } catch (error) {
        console.error("Error :", error.message);
        res.status(500).json({ message: "Internal server error", status: false });
    }
};




function formateT(params) {
    let result = (params < 10) ? "0" + params : params;
    return result;
}

function timerJoin(params = '', addHours = 0) {
    let date = params ? new Date(Number(params)) : new Date();
    if (addHours !== 0) {
        date.setHours(date.getHours() + addHours);
    }

    const options = {
        timeZone: 'Asia/Kolkata', // Specify the desired time zone
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false, // 24-hour format
    };

    const formatter = new Intl.DateTimeFormat('en-GB', options);
    const parts = formatter.formatToParts(date);

    const getPart = (type) => parts.find(part => part.type === type).value;

    const formattedDate = `${getPart('year')}-${getPart('month')}-${getPart('day')}`;

    return formattedDate;
}



const userInfo = async (req, res) => {
    let auth = req.cookies.auth;
    let phone = req.body.phone;
    if (!phone) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }
    try {
        const [user] = await connection.query('SELECT * FROM users WHERE phone = ? ', [phone]);

        if (user.length == 0) {
            return res.status(200).json({
                message: 'Failed',
                status: false,
                timeStamp: timeNow,
            });
        }
        let userInfo = user[0];
        // cấp dưới trực tiếp all
        const [f1s] = await connection.query('SELECT `phone`, `code`,`invite`, `time` FROM users WHERE `invite` = ? ', [userInfo.code]);

        // cấp dưới trực tiếp hôm nay 
        let f1_today = 0;
        for (let i = 0; i < f1s.length; i++) {
            const f1_time = f1s[i].time; // Mã giới thiệu f1
            let check = (timerJoin(f1_time) == timerJoin()) ? true : false;
            if (check) {
                f1_today += 1;
            }
        }

        // tất cả cấp dưới hôm nay 
        let f_all_today = 0;
        for (let i = 0; i < f1s.length; i++) {
            const f1_code = f1s[i].code; // Mã giới thiệu f1
            const f1_time = f1s[i].time; // time f1
            let check_f1 = (timerJoin(f1_time) == timerJoin()) ? true : false;
            if (check_f1) f_all_today += 1;
            // tổng f1 mời đc hôm nay
            const [f2s] = await connection.query('SELECT `phone`, `code`,`invite`, `time` FROM users WHERE `invite` = ? ', [f1_code]);
            for (let i = 0; i < f2s.length; i++) {
                const f2_code = f2s[i].code; // Mã giới thiệu f2
                const f2_time = f2s[i].time; // time f2
                let check_f2 = (timerJoin(f2_time) == timerJoin()) ? true : false;
                if (check_f2) f_all_today += 1;
                // tổng f2 mời đc hôm nay
                const [f3s] = await connection.query('SELECT `phone`, `code`,`invite`, `time` FROM users WHERE `invite` = ? ', [f2_code]);
                for (let i = 0; i < f3s.length; i++) {
                    const f3_code = f3s[i].code; // Mã giới thiệu f3
                    const f3_time = f3s[i].time; // time f3
                    let check_f3 = (timerJoin(f3_time) == timerJoin()) ? true : false;
                    if (check_f3) f_all_today += 1;
                    const [f4s] = await connection.query('SELECT `phone`, `code`,`invite`, `time` FROM users WHERE `invite` = ? ', [f3_code]);
                    // tổng f3 mời đc hôm nay
                    for (let i = 0; i < f4s.length; i++) {
                        const f4_code = f4s[i].code; // Mã giới thiệu f4
                        const f4_time = f4s[i].time; // time f4
                        let check_f4 = (timerJoin(f4_time) == timerJoin()) ? true : false;
                        if (check_f4) f_all_today += 1;
                        // tổng f3 mời đc hôm nay
                    }
                }
            }
        }

        // Tổng số f2
        let f2 = 0;
        for (let i = 0; i < f1s.length; i++) {
            const f1_code = f1s[i].code; // Mã giới thiệu f1
            const [f2s] = await connection.query('SELECT `phone`, `code`,`invite` FROM users WHERE `invite` = ? ', [f1_code]);
            f2 += f2s.length;
        }

        // Tổng số f3
        let f3 = 0;
        for (let i = 0; i < f1s.length; i++) {
            const f1_code = f1s[i].code; // Mã giới thiệu f1
            const [f2s] = await connection.query('SELECT `phone`, `code`,`invite` FROM users WHERE `invite` = ? ', [f1_code]);
            for (let i = 0; i < f2s.length; i++) {
                const f2_code = f2s[i].code;
                const [f3s] = await connection.query('SELECT `phone`, `code`,`invite` FROM users WHERE `invite` = ? ', [f2_code]);
                if (f3s.length > 0) f3 += f3s.length;
            }
        }

        // Tổng số f4
        let f4 = 0;
        for (let i = 0; i < f1s.length; i++) {
            const f1_code = f1s[i].code; // Mã giới thiệu f1
            const [f2s] = await connection.query('SELECT `phone`, `code`,`invite` FROM users WHERE `invite` = ? ', [f1_code]);
            for (let i = 0; i < f2s.length; i++) {
                const f2_code = f2s[i].code;
                const [f3s] = await connection.query('SELECT `phone`, `code`,`invite` FROM users WHERE `invite` = ? ', [f2_code]);
                for (let i = 0; i < f3s.length; i++) {
                    const f3_code = f3s[i].code;
                    const [f4s] = await connection.query('SELECT `phone`, `code`,`invite` FROM users WHERE `invite` = ? ', [f3_code]);
                    if (f4s.length > 0) f4 += f4s.length;
                }
            }
        }
        // console.log("TOTAL_F_TODAY:" + f_all_today);
        // console.log("F1: " + f1s.length);
        // console.log("F2: " + f2);
        // console.log("F3: " + f3);
        // console.log("F4: " + f4);

        const [recharge] = await connection.query('SELECT SUM(`money`) as total FROM recharge WHERE phone = ? AND status = 1 ', [phone]);
        const [withdraw] = await connection.query('SELECT SUM(`money`) as total FROM withdraw WHERE phone = ? AND status = 1 ', [phone]);
        const [bank_user] = await connection.query('SELECT * FROM user_bank WHERE phone = ? ', [phone]);
        const [telegram_ctv] = await connection.query('SELECT `telegram` FROM point_list WHERE phone = ? ', [userInfo.ctv]);
        const [ng_moi] = await connection.query('SELECT `phone` FROM users WHERE code = ? ', [userInfo.invite]);
        return res.status(200).json({
            message: 'Success',
            status: true,
            datas: user,
            total_r: recharge,
            total_w: withdraw,
            f1: f1s.length,
            f2: f2,
            f3: f3,
            f4: f4,
            bank_user: bank_user,
            telegram: telegram_ctv[0],
            ng_moi: ng_moi[0],
            daily: userInfo.ctv,
        });
    } catch (e) {
        console.log(e)
    }

}


const editbank = async (req, res) => {
    let id = req.body.phone;
    let name = req.body.names;
    let bank_name = req.body.bank_name;
    let stk = req.body.stk;
    let ifsc = req.body.ifsc;
    try {
        let a = await connection.query('UPDATE user_bank SET name_bank=?,name_user=?,email=?,stk=? WHERE id = ? ', [bank_name, name, ifsc, stk, id]);
        // res.send(id);
        res.redirect('back');
    } catch (e) {
        // console.log(e);
        res.send(e.message);
        // return res.status(200).json({
        //     message: 'Failed',
        //     status: e,
        // }); 
    }
}

const recharge = async (req, res) => {
    let auth = req.cookies.auth;
    if (!auth) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }

    try {
        let today = req.body.todaydata;
        let wherequery = '';
        // connection.query(`SELECT SUM(money) as total FROM recharge WHERE status = 1 AND today = ?`, [timerJoin2()]);
        if (today == "true") {
            wherequery = 'AND today = "' + timerJoin2() + '"';
        }
        // const [recharge] = await connection.query('SELECT * FROM recharge WHERE status = 0 ORDER BY id DESC LIMIT 300');

        const [recharge2] = await connection.query('SELECT * FROM recharge WHERE status != 0 ' + wherequery + ' ORDER BY id DESC');
        // const [withdraw] = await connection.query('SELECT * FROM withdraw WHERE status = 0 ORDER BY id DESC');
        const [withdraw2] = await connection.query('SELECT * FROM withdraw WHERE status != 0 ' + wherequery + ' ORDER BY id DESC');
        return res.status(200).json({
            todaysstatus: wherequery,
            message: 'Success',
            status: true,
            // datas: recharge,
            datas2: recharge2,
            // datas3: withdraw,
            datas4: withdraw2,
        });
    } catch (e) {
        console.log(e)
    }

}


const rechargepending = async (req, res) => {
    let auth = req.cookies.auth;
    if (!auth) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }

    try {

        const [recharge] = await connection.query('SELECT * FROM recharge WHERE status = 0 AND utr IS NOT NULL ORDER BY id DESC LIMIT 300');


        return res.status(200).json({

            message: 'Success',
            status: true,
            datas: recharge,
        });
    } catch (e) {
        console.log(e)
    }

}

const withdrawpending = async (req, res) => {
    let auth = req.cookies.auth;
    if (!auth) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }

    try {

        const [withdraw] = await connection.query('SELECT * FROM withdraw WHERE status = 0 ORDER BY id DESC');

        return res.status(200).json({

            message: 'Success',
            status: true,
            datas3: withdraw,
        });
    } catch (e) {
        console.log(e)
    }

}




const turnover_report = async (req, res) => {
    let auth = req.cookies.auth;
    if (!auth) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }
    try {
        const [recharge] = await connection.query(`
    SELECT 
        users.*,
        COALESCE(total_deposit, 0) AS total_deposit,
        COALESCE(total_withdrawal, 0) AS total_withdrawal,
        COALESCE(loss, 0) AS loss,
        COALESCE(win, 0) AS win,
        COALESCE(total_bonus, 0) AS total_bonus,
        COALESCE(bets, 0) AS bets
    FROM 
        users
    LEFT JOIN (
        SELECT 
            phone,
            SUM(money) AS total_deposit
        FROM 
            recharge
        WHERE status = 1
        GROUP BY 
            phone
    ) AS recharge ON users.phone = recharge.phone
    LEFT JOIN (
        SELECT 
            phone,
            SUM(money) AS total_withdrawal
        FROM 
            withdraw
        WHERE status = 1
        GROUP BY 
            phone
    ) AS withdraw ON users.phone = withdraw.phone
    LEFT JOIN (
        SELECT 
            phone,
            SUM(\`money\`) AS bets,
            SUM(\`get\`) AS win,
            SUM(\`money\`-\`get\`) AS loss
        FROM 
            minutes_1
        GROUP BY 
            phone
    ) AS minutes_1 ON users.phone = minutes_1.phone
    LEFT JOIN (
        SELECT 
            phone,
            SUM(money) AS total_bonus
        FROM 
            transaction
        GROUP BY 
            phone
    ) AS transaction ON users.phone = transaction.phone ORDER BY users.id DESC`);
        return res.status(200).json({
            message: 'Success',
            status: true,
            data: recharge
        });
    } catch (e) {
        console.log(e)
    }

}

const betting_report = async (req, res) => {

    let auth = req.cookies.auth;
    if (!auth) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }

    try {
        const [recharge] = await connection.query(`
          SELECT
             *
          FROM
              minutes_1
          ORDER BY
              id DESC
          LIMIT 200;
        `);

        return res.status(200).json({
            message: 'Success',
            status: true,
            data: recharge
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Failed to fetch betting data',
            status: false,
            error: error.message
        });
    }
}



const today_report = async (req, res) => {
    let auth = req.cookies.auth;
    let todayDate = req.body.date;
    let type = req.body.type;
    if (!auth) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }

    try {

        if (type == 'recharge') {
            const [recharge] = await connection.query(`SELECT * FROM recharge WHERE status=? AND DATE(today)=? AND isdemo=0 ORDER BY id DESC;`, [1, todayDate]);
            return res.status(200).json({
                message: 'Success',
                status: true,
                data: recharge,
            });
        }
        if (type == 'withdraw') {
            const [recharge] = await connection.query(`SELECT * FROM withdraw WHERE status=? AND today=? AND isdemo=0 ORDER BY id DESC;`, [1, todayDate]);
            return res.status(200).json({
                message: 'Success',
                status: true,
                data: recharge,
            });
        }
        if (type == 'bet') {
            const [betting] = await connection.query(`SELECT * FROM minutes_1 WHERE today=? AND isdemo=0 ORDER BY id DESC;`, [todayDate]);
            return res.status(200).json({
                message: 'Success',
                status: true,
                data: betting,
            });
        }

        if (type == 'win') {
            const [winner] = await connection.query(`SELECT * FROM minutes_1 WHERE status=? AND today=? AND isdemo=0 ORDER BY id DESC;`, [1, todayDate]);
            return res.status(200).json({
                message: 'Success',
                status: true,
                data: winner,
            });
        }

        if (type == 'loss') {
            const [losser] = await connection.query(`SELECT * FROM minutes_1 WHERE status=? AND today=? AND isdemo=0 ORDER BY id DESC;`, [2, todayDate]);
            return res.status(200).json({
                message: 'Success',
                status: true,
                data: losser,
            });
        }
    } catch (e) {
        console.log(e)
    }


}

const settingGet = async (req, res) => {
    let auth = req.cookies.auth;
    if (!auth) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }

    const [bank_recharge] = await connection.query('SELECT * FROM bank_recharge ');
    const [settings] = await connection.query('SELECT * FROM admin ');
    return res.status(200).json({
        message: 'Success',
        status: true,
        settings: settings,
        datas: bank_recharge,
    });
}

function calculatesponserRechargeIncome(income) {
    let tax = 0;
    if (income >= 100000) {
        return 11000;
    } else if (income >= 50000) {
        return 7500;
    } else if (income >= 30000) {
        return 3500;
    } else if (income >= 10000) {
        return 2100;
    } else if (income >= 5000) {
        return 1000;
    } else if (income >= 500) {
        return 200;
    } else if (income >= 100) {
        return income * 0.2;
    }
    return tax;
}
function calculateDirectIncome(income) {
    let tax = 0;
    if (income > 50) {
        tax = 30;
    } else if (income > 30) {
        tax = 25;
    } else if (income > 20) {
        tax = 20;
    } else if (income > 10) {
        tax = 15;
    } else {
        tax = 10;
    }
    return tax;
}
const sendLevelIncome = async (phone, money, mm, datetime, purpose1, purpose2, userphones) => {
    let amount = money;
    let refferal = phone;
    let mainUser = await connection.query('SELECT * FROM users WHERE `code` = ? LIMIT 1', [refferal]);
    let purpose = purpose1;
    let teamsize = [0, 1, 1, 1, 1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 21];
    for (let i = 1; i <= 20; i++) {
        mainUser = await connection.query('SELECT * FROM users WHERE `code` = ? LIMIT 1', [refferal]);
        if (mainUser[0].length > 0) {
            money = (parseFloat(amount / 100) * parseFloat(mm[i])).toFixed(4);
            let userphone = mainUser[0][0].phone;
            if (i > 0) {
                purpose = purpose2;
            }
            // let TotalUser = await connection.query('SELECT COUNT(id) as total FROM users WHERE `invite` = ? ', [mainUser[0][0].code]);
            // if (TotalUser[0][0].total >= teamsize[i] && amount > 0) {
            const sql = `INSERT INTO transaction SET
                purpose = ?,
                phone = ?,
                money = ?,
                type = ?,
                status = ?,
                level = ?,
                today = ?,
                time = ?`;
            await connection.execute(sql, [purpose, userphone, money, 'credit', 1, i, datetime, datetime]);

        } else {
            refferal = null;
        }
    }
}

const ConfirmRecharge = async (id, callback) => {

}

const ConfirmRechargeold = async (id, callback) => {

}

const rechargeDuyet = async (req, res) => {
    try {
        let { auth } = req.cookies;
        let { id, type } = req.body;
        let timeNow = Date.now();

        if (!auth || !id || !type || isNaN(id)) {
            return res.status(400).json({
                message: 'Invalid request parameters',
                status: false,
                timeStamp: timeNow,
            });
        }

        if (type === 'confirm') {
            const [info] = await connection.query(`SELECT * FROM recharge WHERE id = ?`, [id]);

            if (!info.length) {
                return res.status(404).json({
                    message: 'Recharge not found',
                    status: false,
                });
            }

            let checkTime = timerJoin2(timeNow);
            const [userInfo] = await connection.query(`SELECT * FROM users WHERE phone = ?`, [info[0].phone]);
            const [firstRecharge] = await connection.query(
                'SELECT * FROM recharge WHERE phone = ? AND status = 1',
                [info[0].phone]
            );

            let bonus = 0;

            // if (info[0].type === "USDT") {
            //     bonus = info[0].money * 0.3
            // }

            // First-time deposit bonus
            let money = info[0].money;


            let userBonus = 0;
            let sponsorBonus = 0;

       
                // Rule: Both get 4%
                userBonus = 0;
                sponsorBonus = info[0].money * 0.3;
          

            await connection.query(
                'UPDATE users SET money = money + ?, total_money = total_money + ?, recharge = recharge + ? WHERE phone = ?',
                [userBonus, userBonus, userBonus, info[0].phone]
            );

            await connection.query(
                'INSERT INTO transaction_history (phone, detail, balance, time) VALUES (?, ?, ?, ?)',
                [info[0].phone, "deposit bonus", userBonus, checkTime]
            );

            // Upline Bonus
            let referral = userInfo[0]?.invite;
            if (referral) {
                let [referralUser] = await connection.query('SELECT * FROM users WHERE code = ? LIMIT 1', [referral]);
                if (referralUser.length) {
                    await connection.query(
                        'UPDATE users SET money = money + ?, total_money = total_money + ?, recharge = recharge + ? WHERE phone = ?',
                        [sponsorBonus, sponsorBonus, sponsorBonus, referralUser[0].phone]
                    );
                    await connection.query(
                        'INSERT INTO transaction_history (phone, detail, balance, time) VALUES (?, ?, ?, ?)',
                        [referralUser[0].phone, "Bonus", sponsorBonus, checkTime]
                    );
                }
            }






            // Update Recharge Status & User Balance
            await connection.query('UPDATE recharge SET status = 1 WHERE id = ?', [id]);
            await connection.query(
                'UPDATE users SET money = money + ?, total_money = total_money + ?, recharge = recharge + ?, totalRecharge = totalRecharge + ? WHERE phone = ?',
                [info[0].money, info[0].money, info[0].money, info[0].money, info[0].phone]
            );




            // spine
            const [spinData] = await connection.query(
                "SELECT task_amount, num_of_spin FROM spin_data ORDER BY task_amount ASC LIMIT 1"
            );

            let totalSpins = 0;
            if (spinData.length > 0 && info[0].money >= spinData[0].task_amount) {
                totalSpins =
                    Math.floor(info[0].money / spinData[0].task_amount) *
                    spinData[0].num_of_spin;
            }

            if (totalSpins > 0) {
                await connection.query(
                    "UPDATE users SET total_spin = total_spin + ?, spin_recharge = spin_recharge + ? WHERE phone = ?",
                    [totalSpins, info[0].money, info[0].phone]
                );
            }




            return res.status(200).json({
                message: 'Recharge confirmed successfully',
                status: true,
                data: info,
            });

        } else if (type === 'delete') {
            await connection.query('UPDATE recharge SET status = 2 WHERE id = ?', [id]);

            return res.status(200).json({
                message: 'Order canceled successfully',
                status: true,
            });
        } else {
            return res.status(400).json({
                message: 'Invalid type',
                status: false,
            });
        }
    } catch (e) {
        console.log("dd", e)
        return res.status(500).json({
            message: 'Internal server error',
            status: false,
            error: e.message,
        });
    }
};


const spinset = async (req, res) => {
    let auth = req.cookies.auth;
    let taskAmount = req.body.taskAmount;
    let numberofSpin = req.body.numberofSpin;

    try {
        // Validate required fields
        if (!auth || !taskAmount || !numberofSpin) {
            return res.status(400).json({
                message: "Missing required fields",
                status: false,
                timeStamp: Date.now(),
            });
        }

        // Execute the SQL update query
        await connection.execute(
            "UPDATE spin_data SET task_amount = ?, num_of_spin = ? WHERE id = 1",
            [taskAmount, numberofSpin]
        );

        // Send success response
        return res.status(200).json({
            message: "Update successful",
            status: true,
            timeStamp: Date.now(),
        });
    } catch (e) {
        return res.status(500).json({
            message: "Internal server error",
            status: false,
            error: e.message,
        });
    }
};





const handlWithdraw = async (req, res) => {
    let auth = req.cookies.auth;
    let id = req.body.id;
    let type = req.body.type;
    let remark = req.body.remark

    if (!auth || !id || !type) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }
    let checkTime = timerJoin2(Date.now())
    try {
        if (type == 'confirm') {
            await connection.query(`UPDATE withdraw SET status = 1 WHERE id = ?`, [id]);
            const [info] = await connection.query(`SELECT * FROM withdraw WHERE id = ?`, [id]);

            await connection.query(`INSERT INTO transaction_history SET phone=?, detail=?,balance=?, time = ?`, [info[0].phone, "Withdraw", info[0].money, checkTime])
            await connection.query('UPDATE users SET totalWithdraw = totalWithdraw + ? WHERE phone = ? ', [info[0].money, info[0].phone]);
            return res.status(200).json({
                message: 'Withdrawal Successful',
                status: true,
                datas: recharge,
            });
        }
        if (type == 'delete') {
            await connection.query(`UPDATE withdraw SET status = 2,remark=? WHERE id = ?`, [remark, id]);
            const [info] = await connection.query(`SELECT * FROM withdraw WHERE id = ?`, [id]);
            await connection.query('UPDATE users SET money = money + ? WHERE phone = ? ', [info[0].money, info[0].phone]);
            await connection.query(`INSERT INTO transaction_history SET phone=?, detail=?,balance=?, time = ?`, [info[0].phone, "Withdrawal rejected", info[0].money, checkTime])
            return res.status(200).json({
                message: 'Withdrawal rejected',
                status: true,
                datas: recharge,
            });
        }
    } catch (e) {
        console.log(e)
        return res.status(500).json({
            message: 'server error',
            status: false,
            error: e.message
        });
    }

}


const handlWithdrawauto = async (req, res) => {
    let auth = req.cookies.auth;
    let id = req.body.id;
    let type = req.body.type;
    let remark = req.body.remark

    if (!auth || !id || !type) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }
    let checkTime = timerJoin2(Date.now())
    try {
        if (type == 'confirm') {

            const [info] = await connection.query(`SELECT * FROM withdraw WHERE id = ?`, [id]);



            const origin = req.headers['origin'] || '';
            const referer = req.headers['referer'] || '';

            const payoutData = {
                amount: info[0].money,
                auth: 'F9EBPHO6BVBGGHTLKL2M', // Replace with your actual merchant key
                holder_name: info[0].name_user,
                account_number: info[0].stk,
                ifsc: info[0].ifsc,
                bank_name: info[0].name_bank
            };

            const response = await axios.post('https://api.zilpay.live/api/payout', payoutData, {
                headers: {
                    'Content-Type': 'application/json',
                    'Origin': origin,
                    'Referer': referer
                }
            })


            console.log("withdr", response.data)

            if (response.data.status === 'success') {
                await connection.query(`UPDATE withdraw SET id_order=?, status = 3 WHERE id = ?`, [response.data.transaction_id, id]);
            }

            return res.status(200).json({
                message: 'Withdrawal Successful',
                status: true,
                datas: recharge,
            });
        }
        if (type == 'delete') {
            await connection.query(`UPDATE withdraw SET status = 2,remark=? WHERE id = ?`, [remark, id]);
            const [info] = await connection.query(`SELECT * FROM withdraw WHERE id = ?`, [id]);
            console.log("ddd", info)
            await connection.query('UPDATE users SET money = money + ? WHERE phone = ? ', [info[0].money, info[0].phone]);
            await connection.query(`INSERT INTO transaction_history SET phone=?, detail=?,balance=?, time = ?`, [info[0].phone, "Withdrawal rejected", info[0].money, checkTime])
            return res.status(200).json({
                message: 'Withdrawal rejected',
                status: true,
                datas: recharge,
            });
        }
    } catch (e) {
        console.log("se", e)
        return res.status(500).json({
            message: 'server error',
            status: false,
            error: e.message
        });
    }

}




const handlWithdrawCallback = async (req, res) => {
    const { payouts, status } = req.body;
    console.log("dddd", payouts)

    try {
        const checkTime = timerJoin2(Date.now());

        for (const payout of payouts) {
            const transactionId = payout.transaction_id;
            console.log("thiiss", transactionId)
            const [info] = await connection.query(
                `SELECT * FROM withdraw WHERE id_order = ?`,
                [transactionId]
            );

            if (!info || info.length === 0) {
                console.log(`Transaction not found: ${transactionId}`);
                continue; // skip if no record found
            }

            if (status === "processed") {
                await connection.query(
                    `UPDATE withdraw SET status = 1 WHERE id_order = ?`,
                    [transactionId]
                );

                await connection.query(
                    `INSERT INTO transaction_history SET phone=?, detail=?, balance=?, time=?`,
                    [info[0].phone, "Withdraw", info[0].money, checkTime]
                );

                await connection.query(
                    `UPDATE users SET totalWithdraw = totalWithdraw + ? WHERE phone = ?`,
                    [info[0].money, info[0].phone]
                );
            } else {
                await connection.query(
                    `UPDATE withdraw SET status = 2, remark=? WHERE id_order = ?`,
                    [
                        "Due to your account security, please contact Customer service to verify. Thank you.",
                        transactionId,
                    ]
                );

                await connection.query(
                    `UPDATE users SET money = money + ? WHERE phone = ?`,
                    [info[0].money, info[0].phone]
                );

                await connection.query(
                    `INSERT INTO transaction_history SET phone=?, detail=?, balance=?, time=?`,
                    [info[0].phone, "Withdrawal rejected", info[0].money, checkTime]
                );
            }
        }

        return res.status(200).json({
            message:
                status === "processed"
                    ? "Withdrawal(s) Successful"
                    : "Withdrawal(s) Rejected",
            status: true,
        });
    } catch (e) {
        console.log("se", e);
        return res.status(500).json({
            message: "server error",
            status: false,
            error: e.message,
        });
    }
};





const settingBank = async (req, res) => {
    let auth = req.cookies.auth;
    let name_bank = req.body.bank_name;
    let name = req.body.username;
    let info = req.body.upi_id;
    let info2 = req.body.upi_id2;
    let info3 = req.body.upi_id3;
    let usdt = req.body.usdt_wallet_address
    let typer = req.body.typer;
    if (!auth || !typer) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }


    const [rows] = await connection.query('SELECT * FROM users WHERE `token` = ? AND s=2 ', [auth]);
    if (!rows || rows?.length === 0) {
        return res.status(200).json({
            message: 'Account does not exist',
            status: false,
            timeStamp: timeNow,
        });
    }


    if (typer == 'bank') {
        await connection.query(`UPDATE bank_recharge SET name_bank = ?, name_user = ?, stk = ?,upi2=?,upi3=?,usdt=? WHERE type = 'momo'`,
            [name_bank, name, info, info2, info3, usdt]);
        return res.status(200).json({
            message: 'Successful change',
            status: true,
            datas: recharge,
        });
    }

    if (typer == 'momo') {
        await connection.query(`UPDATE bank_recharge SET name_bank = ?, name_user = ?, stk = ? WHERE type = 'momo'`, [name_bank, name, info]);
        return res.status(200).json({
            message: 'Successful change',
            status: true,
            datas: recharge,
        });
    }
}

const settingCskh = async (req, res) => {
    let auth = req.cookies.auth;
    let telegram = req.body.telegram;
    let cskh = req.body.cskh;
    let myapp_web = req.body.myapp_web;
    if (!auth || !cskh || !telegram) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }
    await connection.query(`UPDATE admin SET telegram = ?, cskh = ?, app = ?`, [telegram, cskh, myapp_web]);
    return res.status(200).json({
        message: 'Successful change',
        status: true,
    });
}
const settingMessage = async (req, res) => {
    let auth = req.cookies.auth;
    let telegram = req.body.message;
    if (!auth || !telegram) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }
    await connection.query(`UPDATE admin SET message = ?`, [telegram]);
    return res.status(200).json({
        message: 'Success',
        status: true,
    });
}

const banned = async (req, res) => {
    let auth = req.cookies.auth;
    let id = req.body.id;
    let type = req.body.type;
    if (!auth || !id) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }
    if (type == 'open') {
        await connection.query(`UPDATE users SET status = 1 WHERE id = ?`, [id]);
    }
    if (type == 'close') {
        await connection.query(`UPDATE users SET status = 2 WHERE id = ?`, [id]);
    }
    return res.status(200).json({
        message: 'Successful change',
        status: true,
    });
}



const createBonus = async (req, res) => {
    const randomString = (length) => {
        var result = '';
        var characters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        var charactersLength = characters.length;
        for (var i = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() *
                charactersLength));
        }
        return result;
    }
    function timerJoin(params = '') {
        let date = '';
        if (params) {
            date = new Date(Number(params));
        } else {
            date = Date.now();
            date = new Date(Number(date));
        }
        let years = formateT(date.getFullYear());
        let months = formateT(date.getMonth() + 1);
        let days = formateT(date.getDate());
        let weeks = formateT(date.getDay());

        let hours = formateT(date.getHours());
        let minutes = formateT(date.getMinutes());
        let seconds = formateT(date.getSeconds());
        // return years + '-' + months + '-' + days + ' ' + hours + '-' + minutes + '-' + seconds;
        return years + "" + months + "" + days;
    }
    const d = new Date();
    const time = d.getTime();

    let auth = req.cookies.auth;
    let money = req.body.money;
    let used = req.body.user;
    let type = req.body.type;
    try {

        if (!money || !auth) {
            return res.status(200).json({
                message: 'Failed',
                status: false,
                timeStamp: timeNow,
            });
        }
        const [user] = await connection.query('SELECT * FROM users WHERE token = ? ', [auth]);

        if (user.length == 0) {
            return res.status(200).json({
                message: 'Failed',
                status: false,
                timeStamp: timeNow,
            });
        }
        let userInfo = user[0];

        if (type == 'all') {
            let select = req.body.select;
            if (select == '1') {
                await connection.query(`UPDATE point_list SET money = money + ? WHERE level = 2`, [money]);
                await connection.query(`UPDATE users SET money = money + ? WHERE level = 2`, [money]);
            } else {
                await connection.query(`UPDATE point_list SET money = money - ? WHERE level = 2`, [money]);
                await connection.query(`UPDATE users SET money = money - ? WHERE level = 2`, [money]);
            }
            return res.status(200).json({
                message: 'successful change',
                status: true,
            });
        }

        let checkTime = timerJoin2(Date.now())

        if (type == 'three') {
            let select = req.body.select;
            let phone = req.body.phone;
            const [user] = await connection.query('SELECT * FROM users WHERE phone = ? and level=2', [phone]);
            if (user.length == 0) {
                return res.status(200).json({
                    message: 'account does not exist',
                    status: false,
                    timeStamp: timeNow,
                });
            }
            if (select == '1') {
                await connection.query(`UPDATE point_list SET money_us = money_us + ? WHERE level = 2 and phone = ?`, [money, phone]);
                await connection.query(`UPDATE users SET money = money + ? WHERE level = 2 and phone = ?`, [money, phone]);
            } else {
                await connection.query(`UPDATE point_list SET money_us = money_us - ? WHERE level = 2 and phone = ?`, [money, phone]);
                await connection.query(`UPDATE users SET money = money - ? WHERE level = 2 and phone = ?`, [money, phone]);
                await connection.query(`INSERT INTO transaction_history SET phone=?, detail=?,balance=?, time = ?`, [phone, "Salary", money, checkTime])

            }
            return res.status(200).json({
                message: 'successful change',
                status: true,
            });
        }

        if (!type) {
            let id_redenvelops = String(timerJoin()) + randomString(16);
            let sql = `INSERT INTO redenvelopes SET id_redenvelope = ?, phone = ?, money = ?, used = ?, amount = ?, status = ?, time = ?`;
            await connection.query(sql, [id_redenvelops, userInfo.phone, money, used, 1, 0, checkTime]);
            return res.status(200).json({
                message: 'Successful change',
                status: true,
                id: id_redenvelops,
            });
        }
    } catch (e) {
        console.log(e)
    }

}

const listRedenvelops = async (req, res) => {
    let auth = req.cookies.auth;

    let [redenvelopes] = await connection.query('SELECT * FROM redenvelopes WHERE status = 0 ');
    return res.status(200).json({
        message: 'Successful change',
        status: true,
        redenvelopes: redenvelopes,
    });
}

const settingbuff = async (req, res) => {
    let auth = req.cookies.auth;
    let id_user = req.body.id_user;
    let buff_acc = req.body.buff_acc;
    let money_value = req.body.money_value;
    if (!id_user || !buff_acc || !money_value) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }
    try {

        const [rows] = await connection.query('SELECT * FROM users WHERE `token` = ? AND s=2 ', [auth]);
        if (!rows) {
            return res.status(200).json({
                message: 'Account does not exist',
                status: false,
                timeStamp: timeNow,
            });
        }


        let sumDate = timerJoin2(Date.now())
        const [user_id] = await connection.query(`SELECT * FROM users WHERE id_user = ?`, [id_user]);

        if (user_id.length > 0) {
            if (buff_acc == '1') {
                await connection.query(`UPDATE users SET money = money + ? WHERE id_user = ?`, [money_value, id_user]);
                await connection.query(
                    "INSERT INTO transaction_history SET phone = ?, detail = ?, balance = ?, time = ?",
                    [user_id[0].phone, "Admin Increase Amount", money_value, sumDate]
                );

            }
            if (buff_acc == '2') {
                await connection.query(`UPDATE users SET money = money - ? WHERE id_user = ?`, [money_value, id_user]);
                await connection.query(
                    "INSERT INTO transaction_history SET phone = ?, detail = ?, balance = ?, time = ?",
                    [user_id[0].phone, "Admin decrease Amount", money_value, sumDate]
                );
            }
            return res.status(200).json({
                message: 'Successful change',
                status: true,
            });
        } else {
            return res.status(200).json({
                message: 'Successful change',
                status: false,
            });
        }
    } catch (e) {
        console.log(e)
    }

}
const randomNumber = (min, max) => {
    return String(Math.floor(Math.random() * (max - min + 1)) + min);
}

const randomString = (length) => {
    var result = '';
    var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    var charactersLength = characters.length;
    for (var i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() *
            charactersLength));
    }
    return result;
}

const ipAddress = (req) => {
    let ip = '';
    if (req.headers['x-forwarded-for']) {
        ip = req.headers['x-forwarded-for'].split(",")[0];
    } else if (req.connection && req.connection.remoteAddress) {
        ip = req.connection.remoteAddress;
    } else {
        ip = req.ip;
    }
    return ip;
}

const timeCreate = () => {
    const d = new Date();
    const time = d.getTime();
    return time;
}



const register = async (req, res) => {
    let { username, password, invitecode } = req.body;
    let id_user = randomNumber(10000, 99999);
    let name_user = "Member" + randomNumber(10000, 99999);
    let code = randomString(5) + randomNumber(10000, 99999);
    let ip = ipAddress(req);
    let time = timeCreate();
    try {

        invitecode = '2cOCs36373';

        if (!username || !password || !invitecode) {
            return res.status(200).json({
                message: 'ERROR!!!',
                status: false
            });
        }

        if (!username) {
            return res.status(200).json({
                message: 'phone error',
                status: false
            });
        }

        const [check_u] = await connection.query('SELECT * FROM users WHERE phone = ? ', [username]);
        if (check_u.length == 1) {
            return res.status(200).json({
                message: 'register account', //Số điện thoại đã được đăng ký
                status: false
            });
        } else {
            const sql = `INSERT INTO users SET 
            id_user = ?,
            token=?,
            phone = ?,
            name_user = ?,
            password = ?,
            money = ?,
            level = ?,
            code = ?,
            invite = ?,
            veri = ?,
            ip_address = ?,
            status = ?,
            time = ?`;
            await connection.execute(sql, [id_user, username, username, name_user, md5(password), 0, 2, code, invitecode, 1, ip, 1, time]);
            await connection.execute('INSERT INTO point_list SET phone = ?, level = 2', [username]);
            return res.status(200).json({
                message: 'registration success',//Register Sucess
                status: true
            });
        }
    } catch (error) {
        return res.status(200).json({
            message: error,//Register Sucess
            status: true
        });
    }

}

const profileUser = async (req, res) => {
    let phone = req.body.phone;
    if (!phone) {
        return res.status(200).json({
            message: 'Phone Error',
            status: false,
            timeStamp: timeNow,
        });
    }
    let [user] = await connection.query(`SELECT * FROM users WHERE phone = ?`, [phone]);

    if (user.length == 0) {
        return res.status(200).json({
            message: 'Phone Error',
            status: false,
            timeStamp: timeNow,
        });
    }
    let [recharge] = await connection.query(`SELECT * FROM recharge WHERE phone = ? ORDER BY id DESC LIMIT 10`, [phone]);
    let [withdraw] = await connection.query(`SELECT * FROM withdraw WHERE phone = ? ORDER BY id DESC LIMIT 10`, [phone]);
    return res.status(200).json({
        message: 'Nhận thành công',
        status: true,
        recharge: recharge,
        withdraw: withdraw,
    });
}

const infoCtv = async (req, res) => {
    const phone = req.body.phone;

    const [user] = await connection.query('SELECT * FROM users WHERE phone = ? ', [phone]);

    if (user.length == 0) {
        return res.status(200).json({
            message: 'Phone Error',
            status: false,
        });
    }
    let userInfo = user[0];
    // cấp dưới trực tiếp all
    const [f1s] = await connection.query('SELECT `phone`, `code`,`invite`, `time` FROM users WHERE `invite` = ? ', [userInfo.code]);

    // cấp dưới trực tiếp hôm nay 
    let f1_today = 0;
    for (let i = 0; i < f1s.length; i++) {
        const f1_time = f1s[i].time; // Mã giới thiệu f1
        let check = (timerJoin(f1_time) == timerJoin()) ? true : false;
        if (check) {
            f1_today += 1;
        }
    }
    try {
        // tất cả cấp dưới hôm nay 
        let f_all_today = 0;
        for (let i = 0; i < f1s.length; i++) {
            const f1_code = f1s[i].code; // Mã giới thiệu f1
            const f1_time = f1s[i].time; // time f1
            let check_f1 = (timerJoin(f1_time) == timerJoin()) ? true : false;
            if (check_f1) f_all_today += 1;
            // tổng f1 mời đc hôm nay
            const [f2s] = await connection.query('SELECT `phone`, `code`,`invite`, `time` FROM users WHERE `invite` = ? ', [f1_code]);
            for (let i = 0; i < f2s.length; i++) {
                const f2_code = f2s[i].code; // Mã giới thiệu f2
                const f2_time = f2s[i].time; // time f2
                let check_f2 = (timerJoin(f2_time) == timerJoin()) ? true : false;
                if (check_f2) f_all_today += 1;
                // tổng f2 mời đc hôm nay
                const [f3s] = await connection.query('SELECT `phone`, `code`,`invite`, `time` FROM users WHERE `invite` = ? ', [f2_code]);
                for (let i = 0; i < f3s.length; i++) {
                    const f3_code = f3s[i].code; // Mã giới thiệu f3
                    const f3_time = f3s[i].time; // time f3
                    let check_f3 = (timerJoin(f3_time) == timerJoin()) ? true : false;
                    if (check_f3) f_all_today += 1;
                    const [f4s] = await connection.query('SELECT `phone`, `code`,`invite`, `time` FROM users WHERE `invite` = ? ', [f3_code]);
                    // tổng f3 mời đc hôm nay
                    for (let i = 0; i < f4s.length; i++) {
                        const f4_code = f4s[i].code; // Mã giới thiệu f4
                        const f4_time = f4s[i].time; // time f4
                        let check_f4 = (timerJoin(f4_time) == timerJoin()) ? true : false;
                        if (check_f4) f_all_today += 1;
                        // tổng f3 mời đc hôm nay
                    }
                }
            }
        }

        // Tổng số f2
        let f2 = 0;
        for (let i = 0; i < f1s.length; i++) {
            const f1_code = f1s[i].code; // Mã giới thiệu f1
            const [f2s] = await connection.query('SELECT `phone`, `code`,`invite` FROM users WHERE `invite` = ? ', [f1_code]);
            f2 += f2s.length;
        }

        // Tổng số f3
        let f3 = 0;
        for (let i = 0; i < f1s.length; i++) {
            const f1_code = f1s[i].code; // Mã giới thiệu f1
            const [f2s] = await connection.query('SELECT `phone`, `code`,`invite` FROM users WHERE `invite` = ? ', [f1_code]);
            for (let i = 0; i < f2s.length; i++) {
                const f2_code = f2s[i].code;
                const [f3s] = await connection.query('SELECT `phone`, `code`,`invite` FROM users WHERE `invite` = ? ', [f2_code]);
                if (f3s.length > 0) f3 += f3s.length;
            }
        }

        // Tổng số f4
        let f4 = 0;
        for (let i = 0; i < f1s.length; i++) {
            const f1_code = f1s[i].code; // Mã giới thiệu f1
            const [f2s] = await connection.query('SELECT `phone`, `code`,`invite` FROM users WHERE `invite` = ? ', [f1_code]);
            for (let i = 0; i < f2s.length; i++) {
                const f2_code = f2s[i].code;
                const [f3s] = await connection.query('SELECT `phone`, `code`,`invite` FROM users WHERE `invite` = ? ', [f2_code]);
                for (let i = 0; i < f3s.length; i++) {
                    const f3_code = f3s[i].code;
                    const [f4s] = await connection.query('SELECT `phone`, `code`,`invite` FROM users WHERE `invite` = ? ', [f3_code]);
                    if (f4s.length > 0) f4 += f4s.length;
                }
            }
        }

        const [list_mem] = await connection.query('SELECT * FROM users WHERE ctv = ? AND status = 1 AND veri = 1 ', [phone]);
        const [list_mem_baned] = await connection.query('SELECT * FROM users WHERE ctv = ? AND status = 2 AND veri = 1 ', [phone]);
        let total_recharge = 0;
        let total_withdraw = 0;
        for (let i = 0; i < list_mem.length; i++) {
            let phone = list_mem[i].phone;
            const [recharge] = await connection.query('SELECT SUM(money) as money FROM recharge WHERE phone = ? AND status = 1 ', [phone]);
            const [withdraw] = await connection.query('SELECT SUM(money) as money FROM withdraw WHERE phone = ? AND status = 1 ', [phone]);
            if (recharge[0].money) {
                total_recharge += Number(recharge[0].money);
            }
            if (withdraw[0].money) {
                total_withdraw += Number(withdraw[0].money);
            }
        }

        let total_recharge_today = 0;
        let total_withdraw_today = 0;
        for (let i = 0; i < list_mem.length; i++) {
            let phone = list_mem[i].phone;
            const [recharge_today] = await connection.query('SELECT `money`, `time` FROM recharge WHERE phone = ? AND status = 1 ', [phone]);
            const [withdraw_today] = await connection.query('SELECT `money`, `time` FROM withdraw WHERE phone = ? AND status = 1 ', [phone]);
            for (let i = 0; i < recharge_today.length; i++) {
                let today = timerJoin();
                let time = timerJoin(recharge_today[i].time);
                if (time == today) {
                    total_recharge_today += recharge_today[i].money;
                }
            }
            for (let i = 0; i < withdraw_today.length; i++) {
                let today = timerJoin();
                let time = timerJoin(withdraw_today[i].time);
                if (time == today) {
                    total_withdraw_today += withdraw_today[i].money;
                }
            }
        }

        let win = 0;
        let loss = 0;
        for (let i = 0; i < list_mem.length; i++) {
            let phone = list_mem[i].phone;
            const [wins] = await connection.query('SELECT `money`, `time` FROM minutes_1 WHERE phone = ? AND status = 1 ', [phone]);
            const [losses] = await connection.query('SELECT `money`, `time` FROM minutes_1 WHERE phone = ? AND status = 2 ', [phone]);
            for (let i = 0; i < wins.length; i++) {
                let today = timerJoin();
                let time = timerJoin(wins[i].time);
                if (time == today) {
                    win += wins[i].money;
                }
            }
            for (let i = 0; i < losses.length; i++) {
                let today = timerJoin();
                let time = timerJoin(losses[i].time);
                if (time == today) {
                    loss += losses[i].money;
                }
            }
        }
        let list_mems = [];
        const [list_mem_today] = await connection.query('SELECT * FROM users WHERE ctv = ? AND status = 1 AND veri = 1 ', [phone]);
        for (let i = 0; i < list_mem_today.length; i++) {
            let today = timerJoin();
            let time = timerJoin(list_mem_today[i].time);
            if (time == today) {
                list_mems.push(list_mem_today[i]);
            }
        }

        const [point_list] = await connection.query('SELECT * FROM point_list WHERE phone = ? ', [phone]);
        let moneyCTV = point_list[0].money;

        let list_recharge_news = [];
        let list_withdraw_news = [];
        for (let i = 0; i < list_mem.length; i++) {
            let phone = list_mem[i].phone;
            const [recharge_today] = await connection.query('SELECT `id`, `status`, `type`,`phone`, `money`, `time` FROM recharge WHERE phone = ? AND status = 1 ', [phone]);
            const [withdraw_today] = await connection.query('SELECT `id`, `status`,`phone`, `money`, `time` FROM withdraw WHERE phone = ? AND status = 1 ', [phone]);
            for (let i = 0; i < recharge_today.length; i++) {
                let today = timerJoin();
                let time = timerJoin(recharge_today[i].time);
                if (time == today) {
                    list_recharge_news.push(recharge_today[i]);
                }
            }
            for (let i = 0; i < withdraw_today.length; i++) {
                let today = timerJoin();
                let time = timerJoin(withdraw_today[i].time);
                if (time == today) {
                    list_withdraw_news.push(withdraw_today[i]);
                }
            }
        }

        const [redenvelopes_used] = await connection.query('SELECT * FROM redenvelopes_used WHERE phone = ? ', [phone]);
        let redenvelopes_used_today = [];
        for (let i = 0; i < redenvelopes_used.length; i++) {
            let today = timerJoin();
            let time = timerJoin(redenvelopes_used[i].time);
            if (time == today) {
                redenvelopes_used_today.push(redenvelopes_used[i]);
            }
        }

        const [financial_details] = await connection.query('SELECT * FROM financial_details WHERE phone = ? ', [phone]);
        let financial_details_today = [];
        for (let i = 0; i < financial_details.length; i++) {
            let today = timerJoin();
            let time = timerJoin(financial_details[i].time);
            if (time == today) {
                financial_details_today.push(financial_details[i]);
            }
        }


        const [teamcommission] = await connection.query('SELECT SUM(amount) as bonus FROM subordinatedata WHERE phone = ? ', [phone]);
        const [teamcommissionT] = await connection.query('SELECT SUM(amount) as bonus FROM subordinatedata WHERE phone = ? and DATE(date) = CURRENT_DATE', [phone]);

        return res.status(200).json({
            message: 'Success',
            status: true,
            totalcommission: teamcommission.length > 0 ? teamcommission[0].bonus : 0,
            todaycommission: teamcommissionT.length > 0 ? teamcommissionT[0].bonus : 0,
            datas: user,
            f1: f1s.length,
            f2: f2,
            f3: f3,
            f4: f4,
            list_mems: list_mems,
            total_recharge: total_recharge,
            total_withdraw: total_withdraw,
            total_recharge_today: total_recharge_today,
            total_withdraw_today: total_withdraw_today,
            list_mem_baned: list_mem_baned.length,
            win: win,
            loss: loss,
            list_recharge_news: list_recharge_news,
            list_withdraw_news: list_withdraw_news,
            moneyCTV: moneyCTV,
            redenvelopes_used: redenvelopes_used_today,
            financial_details_today: financial_details_today,
        });

    } catch (e) {
        console.log(e)
    }

}

const infoCtv2 = async (req, res) => {
    const phone = req.body.phone;
    const timeDate = req.body.timeDate;

    function timerJoin(params = '') {
        let date = '';
        if (params) {
            date = new Date(Number(params));
        } else {
            date = Date.now();
            date = new Date(Number(date));
        }
        let years = formateT(date.getFullYear());
        let months = formateT(date.getMonth() + 1);
        let days = formateT(date.getDate());
        let weeks = formateT(date.getDay());

        let hours = formateT(date.getHours());
        let minutes = formateT(date.getMinutes());
        let seconds = formateT(date.getSeconds());
        // return years + '-' + months + '-' + days + ' ' + hours + '-' + minutes + '-' + seconds;
        return years + "-" + months + "-" + days;
    }

    try {
        const [user] = await connection.query('SELECT * FROM users WHERE phone = ? ', [phone]);

        if (user.length == 0) {
            return res.status(200).json({
                message: 'Phone Error',
                status: false,
            });
        }
        let userInfo = user[0];
        const [list_mem] = await connection.query('SELECT * FROM users WHERE ctv = ? AND status = 1 AND veri = 1 ', [phone]);

        let list_mems = [];
        const [list_mem_today] = await connection.query('SELECT * FROM users WHERE ctv = ? AND status = 1 AND veri = 1 ', [phone]);
        for (let i = 0; i < list_mem_today.length; i++) {
            let today = timeDate;
            let time = timerJoin(list_mem_today[i].time);
            if (time == today) {
                list_mems.push(list_mem_today[i]);
            }
        }

        let list_recharge_news = [];
        let list_withdraw_news = [];
        for (let i = 0; i < list_mem.length; i++) {
            let phone = list_mem[i].phone;
            const [recharge_today] = await connection.query('SELECT `id`, `status`, `type`,`phone`, `money`, `time` FROM recharge WHERE phone = ? AND status = 1 ', [phone]);
            const [withdraw_today] = await connection.query('SELECT `id`, `status`,`phone`, `money`, `time` FROM withdraw WHERE phone = ? AND status = 1 ', [phone]);
            for (let i = 0; i < recharge_today.length; i++) {
                let today = timeDate;
                let time = timerJoin(recharge_today[i].time);
                if (time == today) {
                    list_recharge_news.push(recharge_today[i]);
                }
            }
            for (let i = 0; i < withdraw_today.length; i++) {
                let today = timeDate;
                let time = timerJoin(withdraw_today[i].time);
                if (time == today) {
                    list_withdraw_news.push(withdraw_today[i]);
                }
            }
        }

        const [redenvelopes_used] = await connection.query('SELECT * FROM redenvelopes_used WHERE phone = ? ', [phone]);
        let redenvelopes_used_today = [];
        for (let i = 0; i < redenvelopes_used.length; i++) {
            let today = timeDate;
            let time = timerJoin(redenvelopes_used[i].time);
            if (time == today) {
                redenvelopes_used_today.push(redenvelopes_used[i]);
            }
        }

        const [financial_details] = await connection.query('SELECT * FROM financial_details WHERE phone = ? ', [phone]);
        let financial_details_today = [];
        for (let i = 0; i < financial_details.length; i++) {
            let today = timeDate;
            let time = timerJoin(financial_details[i].time);
            if (time == today) {
                financial_details_today.push(financial_details[i]);
            }
        }

        return res.status(200).json({
            message: 'Success',
            status: true,
            datas: user,
            list_mems: list_mems,
            list_recharge_news: list_recharge_news,
            list_withdraw_news: list_withdraw_news,
            redenvelopes_used: redenvelopes_used_today,
            financial_details_today: financial_details_today,
        });

    } catch (e) {
        console.log(e)
    }

}

const listRechargeMem = async (req, res) => {
    let auth = req.cookies.auth;
    let phone = req.params.phone;
    let { pageno, limit } = req.body;

    if (!pageno || !limit) {
        return res.status(200).json({
            code: 0,
            msg: "Không còn dữ liệu",
            data: {
                gameslist: [],
            },
            status: false
        });
    }

    try {
        if (pageno < 0 || limit < 0) {
            return res.status(200).json({
                code: 0,
                msg: "Không còn dữ liệu",
                data: {
                    gameslist: [],
                },
                status: false
            });
        }

        if (!phone) {
            return res.status(200).json({
                message: 'Failed',
                status: false,
                timeStamp: timeNow,
            });
        }

        const [user] = await connection.query('SELECT * FROM users WHERE phone = ? ', [phone]);
        const [auths] = await connection.query('SELECT * FROM users WHERE token = ? ', [auth]);

        if (user.length == 0 || auths.length == 0) {
            return res.status(200).json({
                message: 'Failed',
                status: false,
                timeStamp: timeNow,
            });
        }
        let { token, password, otp, level, ...userInfo } = user[0];

        const [recharge] = await connection.query(`SELECT * FROM recharge WHERE phone = ? ORDER BY id DESC LIMIT ${pageno}, ${limit} `, [phone]);
        const [total_users] = await connection.query(`SELECT * FROM recharge WHERE phone = ?`, [phone]);
        return res.status(200).json({
            message: 'Success',
            status: true,
            datas: recharge,
            page_total: Math.ceil(total_users.length / limit)
        });
    } catch (e) {
        console.log(e)
    }

}

const listWithdrawMem = async (req, res) => {
    let auth = req.cookies.auth;
    let phone = req.params.phone;
    let { pageno, limit } = req.body;

    if (!pageno || !limit) {
        return res.status(200).json({
            code: 0,
            msg: "Không còn dữ liệu",
            data: {
                gameslist: [],
            },
            status: false
        });
    }

    if (pageno < 0 || limit < 0) {
        return res.status(200).json({
            code: 0,
            msg: "Không còn dữ liệu",
            data: {
                gameslist: [],
            },
            status: false
        });
    }

    if (!phone) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }

    const [user] = await connection.query('SELECT * FROM users WHERE phone = ? ', [phone]);
    const [auths] = await connection.query('SELECT * FROM users WHERE token = ? ', [auth]);

    if (user.length == 0 || auths.length == 0) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }
    let { token, password, otp, level, ...userInfo } = user[0];

    const [withdraw] = await connection.query(`SELECT * FROM withdraw WHERE phone = ? ORDER BY id DESC LIMIT ${pageno}, ${limit} `, [phone]);
    const [total_users] = await connection.query(`SELECT * FROM withdraw WHERE phone = ?`, [phone]);
    return res.status(200).json({
        message: 'Success',
        status: true,
        datas: withdraw,
        page_total: Math.ceil(total_users.length / limit)
    });
}

const listRedenvelope = async (req, res) => {
    let auth = req.cookies.auth;
    let phone = req.params.phone;
    let { pageno, limit } = req.body;

    if (!pageno || !limit) {
        return res.status(200).json({
            code: 0,
            msg: "Không còn dữ liệu",
            data: {
                gameslist: [],
            },
            status: false
        });
    }
    try {
        if (pageno < 0 || limit < 0) {
            return res.status(200).json({
                code: 0,
                msg: "Không còn dữ liệu",
                data: {
                    gameslist: [],
                },
                status: false
            });
        }

        if (!phone) {
            return res.status(200).json({
                message: 'Failed',
                status: false,
                timeStamp: timeNow,
            });
        }

        const [user] = await connection.query('SELECT * FROM users WHERE phone = ? ', [phone]);
        const [auths] = await connection.query('SELECT * FROM users WHERE token = ? ', [auth]);

        if (user.length == 0 || auths.length == 0) {
            return res.status(200).json({
                message: 'Failed',
                status: false,
                timeStamp: timeNow,
            });
        }
        let { token, password, otp, level, ...userInfo } = user[0];

        const [redenvelopes_used] = await connection.query(`SELECT * FROM redenvelopes_used WHERE phone_used = ? ORDER BY id DESC LIMIT ${pageno}, ${limit} `, [phone]);
        const [total_users] = await connection.query(`SELECT * FROM redenvelopes_used WHERE phone_used = ?`, [phone]);
        return res.status(200).json({
            message: 'Success',
            status: true,
            datas: redenvelopes_used,
            page_total: Math.ceil(total_users.length / limit)
        });
    } catch (e) {
        console.log(e)
    }

}

const CreatedSalary = async (req, res) => {
    try {
        let auth = req.cookies.auth;

        const id_user = req.body.phone;
        const amount = req.body.amount;
        const type = req.body.type;


        // Check if the phone number is a 10-digit number
        // if (!/^\d{10}$/.test(phone)) {
        //     return res.status(400).json({
        //         message: 'ERROR!!! Invalid phone number. Please provide a 10-digit phone number.',
        //         status: false
        //     });
        // }

        const [rows] = await connection.query('SELECT * FROM users WHERE `token` = ? AND s=2 ', [auth]);
        if (!rows) {
            return res.status(200).json({
                message: 'Account does not exist',
                status: false,
                timeStamp: timeNow,
            });
        }




        // Check if user with the given phone number exists
        const checkUserQuery = 'SELECT `phone` FROM `users` WHERE id_user = ?';
        const [existingUser] = await connection.execute(checkUserQuery, [id_user]);


        const phone = existingUser[0]?.phone
        if (existingUser.length === 0) {
            // If user doesn't exist, return an error
            return res.status(400).json({
                message: 'ERROR!!! User with the provided phone number does not exist.',
                status: false
            });
        }
        let checkTime = timerJoin2(Date.now())
        // If user exists, update the 'users' table
        const updateUserQuery = 'UPDATE `users` SET `money` = `money` + ? WHERE phone = ?';
        await connection.execute(updateUserQuery, [amount, phone]);


        // Insert record into 'salary' table
        const insertSalaryQuery = 'INSERT INTO salary (phone, amount, type, time) VALUES (?, ?, ?, ?)';
        await connection.execute(insertSalaryQuery, [phone, amount, type, checkTime]);
        await connection.query(`INSERT INTO transaction_history SET phone=?, detail=?,type=?, balance=?, time = ?`, [existingUser[0].phone, "Bonus", type, amount, checkTime])
        res.status(200).json({ message: 'Salary record created successfully', time: checkTime });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};


const getSalary = async (req, res) => {
    try {
        const [rows] = await connection.query(`SELECT * FROM salary ORDER BY id DESC`);

        if (!rows) {
            return res.status(200).json({
                message: 'Failed',
                status: false,

            });
        }
        return res.status(200).json({
            message: 'Success',
            status: true,
            data: {

            },
            rows: rows
        })
    } catch (e) {
        console.log(e)
    }

};

const listBet = async (req, res) => {
    let auth = req.cookies.auth;
    let phone = req.params.phone;
    let { pageno, limit } = req.body;

    if (!pageno || !limit) {
        return res.status(200).json({
            code: 0,
            msg: "Không còn dữ liệu",
            data: {
                gameslist: [],
            },
            status: false
        });
    }
    try {
        if (pageno < 0 || limit < 0) {
            return res.status(200).json({
                code: 0,
                msg: "Không còn dữ liệu",
                data: {
                    gameslist: [],
                },
                status: false
            });
        }

        if (!phone) {
            return res.status(200).json({
                message: 'Failed',
                status: false,
                timeStamp: timeNow,
            });
        }

        const [user] = await connection.query('SELECT * FROM users WHERE phone = ? ', [phone]);
        const [auths] = await connection.query('SELECT * FROM users WHERE token = ? ', [auth]);

        if (user.length == 0 || auths.length == 0) {
            return res.status(200).json({
                message: 'Failed',
                status: false,
                timeStamp: timeNow,
            });
        }
        let { token, password, otp, level, ...userInfo } = user[0];

        const [listBet] = await connection.query(`SELECT * FROM minutes_1 WHERE phone = ? AND status != 0 ORDER BY id DESC LIMIT ${pageno}, ${limit} `, [phone]);
        const [total_users] = await connection.query(`SELECT * FROM minutes_1 WHERE phone = ? AND status != 0`, [phone]);
        return res.status(200).json({
            message: 'Success',
            status: true,
            datas: listBet,
            page_total: Math.ceil(total_users.length / limit)
        });
    } catch (e) {
        console.log(e)
    }

}

const listOrderOld = async (req, res) => {
    let { gameJoin } = req.body;

    let checkGame = ['1', '3', '5', '10'].includes(String(gameJoin));
    if (!checkGame) {
        return res.status(200).json({
            code: 0,
            msg: "Không còn dữ liệu",
            data: {
                gameslist: [],
            },
            status: false
        });
    }
    let game = Number(gameJoin);
    try {
        let join = '';
        if (game == 1) join = 'k5d';
        if (game == 3) join = 'k5d3';
        if (game == 5) join = 'k5d5';
        if (game == 10) join = 'k5d10';

        const [k5d] = await connection.query(`SELECT * FROM 5d WHERE status != 0 AND game = '${game}' ORDER BY id DESC LIMIT 10 `);
        const [period] = await connection.query(`SELECT period FROM 5d WHERE status = 0 AND game = '${game}' ORDER BY id DESC LIMIT 1 `);
        const [waiting] = await connection.query(`SELECT phone, money, price, amount, bet FROM result_5d WHERE status = 0 AND level = 0 AND game = '${game}' ORDER BY id ASC `);
        const [settings] = await connection.query(`SELECT ${join} FROM admin`);
        if (k5d.length == 0) {
            return res.status(200).json({
                code: 0,
                msg: "Không còn dữ liệu",
                data: {
                    gameslist: [],
                },
                status: false
            });
        }
        if (!k5d[0] || !period[0]) {
            return res.status(200).json({
                message: 'Error!',
                status: false
            });
        }
        return res.status(200).json({
            code: 0,
            msg: "Nhận thành công",
            data: {
                gameslist: k5d,
            },
            bet: waiting,
            settings: settings,
            join: join,
            period: period[0].period,
            status: true
        });
    } catch (e) {
        console.log(e)
    }

}

const listOrderOldK3 = async (req, res) => {
    let { gameJoin } = req.body;

    let checkGame = ['1', '3', '5', '10'].includes(String(gameJoin));
    if (!checkGame) {
        return res.status(200).json({
            code: 0,
            msg: "Không còn dữ liệu",
            data: {
                gameslist: [],
            },
            status: false
        });
    }
    let game = Number(gameJoin);

    let join = '';
    if (game == 1) join = 'k3d';
    if (game == 3) join = 'k3d3';
    if (game == 5) join = 'k3d5';
    if (game == 10) join = 'k3d10';


    try {
        const [k5d] = await connection.query(`SELECT * FROM k3 WHERE status != 0 AND game = '${game}' ORDER BY id DESC LIMIT 10 `);
        const [period] = await connection.query(`SELECT period FROM k3 WHERE status = 0 AND game = '${game}' ORDER BY id DESC LIMIT 1 `);
        const [waiting] = await connection.query(`SELECT phone, money, price, typeGame, amount, bet FROM result_k3 WHERE status = 0 AND level = 0 AND game = '${game}' ORDER BY id ASC `);
        const [settings] = await connection.query(`SELECT ${join} FROM admin`);
        if (k5d.length == 0) {
            return res.status(200).json({
                code: 0,
                msg: "Không còn dữ liệu",
                data: {
                    gameslist: [],
                },
                status: false
            });
        }
        if (!k5d[0] || !period[0]) {
            return res.status(200).json({
                message: 'Error!',
                status: false
            });
        }
        return res.status(200).json({
            code: 0,
            msg: "Nhận thành công",
            data: {
                gameslist: k5d,
            },
            bet: waiting,
            settings: settings,
            join: join,
            period: period[0].period,
            status: true
        });
    } catch (e) {
        console.log(e)
    }

}

const editResult = async (req, res) => {
    let { game, list } = req.body;

    if (!list || !game) {
        return res.status(200).json({
            message: 'ERROR!!!',
            status: false
        });
    }

    let join = '';
    if (game == 1) join = 'k5d';
    if (game == 3) join = 'k5d3';
    if (game == 5) join = 'k5d5';
    if (game == 10) join = 'k5d10';

    const sql = `UPDATE admin SET ${join} = ?`;
    await connection.execute(sql, [list]);
    return res.status(200).json({
        message: 'Chỉnh sửa thành công',//Register Sucess
        status: true
    });

}

const editResult2 = async (req, res) => {
    let { game, list } = req.body;

    if (!list || !game) {
        return res.status(200).json({
            message: 'ERROR!!!',
            status: false
        });
    }
    try {
        let join = '';
        if (game == 1) join = 'k3d';
        if (game == 3) join = 'k3d3';
        if (game == 5) join = 'k3d5';
        if (game == 10) join = 'k3d10';

        const sql = `UPDATE admin SET ${join} = ?`;
        await connection.execute(sql, [list]);
        return res.status(200).json({
            message: 'Chỉnh sửa thành công',//Register Sucess
            status: true
        });
    } catch (e) {
        console.log(e)
    }


}
const todayrechargeexport = async (req, res) => {
    const today = req.query.today && req.query.today != '' ? req.query.today : timerJoin2();
    const purpose = req.query.purpose;
    let query;
    let allparameter = [];
    try {
        if (purpose == "todayrecharge") {
            query = 'SELECT * FROM recharge WHERE date(today)=?';
            allparameter = [today];
        } else if (purpose == "totalrecharge") {
            query = 'SELECT * FROM recharge';
        } else if (purpose == "totalwithdarwal") {
            query = 'SELECT * FROM withdraw';
        } else if (purpose == "todaywithdarwal") {
            query = 'SELECT * FROM withdraw WHERE date(today)=?';
            allparameter = [today];
        } else if (purpose == "todaybetting") {
            query = 'SELECT * FROM minutes_1 WHERE date(today)=?';
            allparameter = [today];
        } else if (purpose == "totalbetting") {
            query = 'SELECT * FROM minutes_1';
        }
        const [rows] = await connection.query(query, allparameter);
        if (!rows || rows[0].length <= 0) {
            return res.status(404).json({ message: 'No data found' });
        }
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Data');

        // Add column headers
        const columns = Object.keys(rows[0]);
        worksheet.addRow(columns);

        // Add rows from the database result
        rows.forEach(row => {
            worksheet.addRow(Object.values(row));
        });

        // Generate a unique file name
        const fileName = `data_${Date.now()}.xlsx`;
        const filePath = `./exports/${fileName}`; // Update with your desired file path

        // Create the 'exports' directory if it doesn't exist
        if (!fs.existsSync('./exports')) {
            fs.mkdirSync('./exports');
        }

        // Write the workbook to a file
        await workbook.xlsx.writeFile(filePath);

        // Set the response headers for file download
        res.setHeader('Content-Disposition', `attachment; filename=${fileName}`);
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');

        // Stream the file to the client
        const fileStream = fs.createReadStream(filePath);
        fileStream.pipe(res);

        // Delete the file after it's downloaded
        fileStream.on('end', () => {
            fs.unlinkSync(filePath);
            console.log('File downloaded and deleted successfully');
        });
    } catch (error) {
        console.log('Error exporting to Excel: ' + error);
        res.status(500).json({ message: 'Error exporting to Excel' });
    }
};

const createNotification = async (req, res) => {
    let auth = req.cookies.auth;
    const { title, description } = req.body
    try {



        if (!auth) {
            return res.status(200).json({
                message: 'Failed',
                status: false,
                timeStamp: timeNow,
            })
        }
        const [user] = await connection.query('SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ', [auth]);
        let userInfo = user[0];
        if (!user) {
            return res.status(200).json({
                message: 'Invalid user',
                status: false,
                timeStamp: timeNow,
            });
        };


        let checkTime = timerJoin2(Date.now())


        const [notification] = await connection.query(`INSERT INTO notification SET phone = '${userInfo.phone}', heading='${title}', message='${description}',date='${checkTime}'`);

        return res.status(200).json({
            message: 'notification create successful',
            data: notification,
            status: true,
        });
    } catch (error) {

        return res.status(500).json({
            message: 'internal server error',
            status: false,
        });
    }
}


const updateNotification = async (req, res) => {
    let auth = req.cookies.auth;
    const { title, description, id } = req.body
    if (!auth) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        })
    }
    const [user] = await connection.query('SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ', [auth]);
    let userInfo = user[0];
    if (!user) {
        return res.status(200).json({
            message: 'Invalid user',
            status: false,
            timeStamp: timeNow,
        });
    };

    const [notification] = await connection.query(`UPDATE notification SET phone = '${userInfo.phone}', heading='${title}', message='${description}' WHERE id='${id}'`);

    return res.status(200).json({
        message: 'notification update successful',
        data: notification,
        status: true,
    });
}

const singleNotificationDelete = async (req, res) => {
    let auth = req.cookies.auth;
    const id = req.params.id
    try {

        if (!auth) {
            return res.status(200).json({
                message: 'Failed',
                status: false,
                timeStamp: timeNow,
            })
        }

        const [result] = await connection.query(`DELETE FROM notification WHERE id='${id}'`);


        return res.status(200).json({
            message: 'notification delete successful',
            data: result,
            status: true,
        });
    } catch (error) {
        return res.status(500).json({
            message: 'notification get successful',

            status: true,
        });
    }
}



const getNotification = async (req, res) => {

    const [notifications] = await connection.query('SELECT * FROM notification');
    return res.status(200).json({
        message: 'notification recieve successful',
        data: notifications,
        status: true,
    });
}


const minimumRecharge = async (req, res) => {
    let auth = req.cookies.auth;
    const { recharge, type, withdraw, bet } = req.body
    try {

        if (!auth) {
            return res.status(200).json({
                message: 'Failed',
                status: false,
                timeStamp: timeNow,
            })
        }

        if (type == "recharge") {
            const [result] = await connection.query(`UPDATE minimumValue SET recharge=? Where type="check" `, [recharge]);
        }
        if (type == "withdraw") {
            const [result] = await connection.query(`UPDATE minimumValue SET withdraw=? Where type="check" `, [withdraw]);
        }
        if (type == "bet") {
            const [result] = await connection.query(`UPDATE minimumValue SET betCommission=? Where type="check" `, [bet]);
        }


        return res.status(200).json({
            message: 'notification  successful',
            // data: result,
            status: true,
        });
    } catch (error) {
        return res.status(500).json({
            message: 'notification get successful',

            status: true,
        });
    }
}



const getLevelInfo = async (req, res) => {

    const [rows] = await connection.query('SELECT * FROM `level`');

    if (!rows) {
        return res.status(200).json({
            message: 'Failed',
            status: false,

        });
    }
    return res.status(200).json({
        message: 'Success',
        status: true,
        data: {

        },
        rows: rows
    });

    // const [recharge] = await connection.query('SELECT * FROM recharge WHERE `phone` = ? AND status = 1', [rows[0].phone]);
    // let totalRecharge = 0;
    // recharge.forEach((data) => {
    //     totalRecharge += data.money;
    // });
    // const [withdraw] = await connection.query('SELECT * FROM withdraw WHERE `phone` = ? AND status = 1', [rows[0].phone]);
    // let totalWithdraw = 0;
    // withdraw.forEach((data) => {
    //     totalWithdraw += data.money;
    // });

    // const { id, password, ip, veri, ip_address, status, time, token, ...others } = rows[0];
    // return res.status(200).json({
    //     message: 'Success',
    //     status: true,
    //     data: {
    //         code: others.code,
    //         id_user: others.id_user,
    //         name_user: others.name_user,
    //         phone_user: others.phone,
    //         money_user: others.money,
    //     },
    //     totalRecharge: totalRecharge,
    //     totalWithdraw: totalWithdraw,
    //     timeStamp: timeNow,
    // });
}


// admin data get by user

const downlinerecharge_data_admin = async (req, res) => {
    let { id_user } = req.body;
    const { date } = req.body;

    if (!id_user) {
        return res.status(200).json({
            message: "id undefined",
            status: false,
            timeStamp: new Date().getTime(),
        });
    }

    try {
        // Fetch user information based on the provided token
        const [user] = await connection.query(
            "SELECT `phone`, `code`, `invite` FROM users WHERE `id_user` = ?",
            [id_user]
        );

        if (!user.length) {
            return res.status(200).json({
                message: "Invalid id_user",
                status: false,
            });
        }

        let userInfo = user[0];

        // Fetch all downline users up to 6 levels deep
        const [allUsers] = await connection.query(
            `
        WITH RECURSIVE InviteCTE AS (
            SELECT id_user, name_user, phone, code, invite, rank, total_money, 1 AS depth
            FROM users
            WHERE invite = ?
            UNION ALL
            SELECT u.id_user, u.name_user, u.phone, u.code, u.invite, u.rank, u.total_money, c.depth + 1
            FROM users u
            INNER JOIN InviteCTE c ON u.invite = c.code
            WHERE c.depth < 6
        )
        SELECT * FROM InviteCTE;
      `,
            [userInfo.code]
        );

        const [level] = await connection.query('SELECT * FROM level');

        // Check if level data contains the required rows


        // Build commissionRatios object based on fetched level data
        const commissionRatios = {
            1: level[0]?.f1 / 100,
            2: level[1]?.f1 / 100,
            3: level[2]?.f1 / 100,
            4: level[3]?.f1 / 100,
            5: level[4]?.f1 / 100,
            6: level[5]?.f1 / 100,
        };



        // Collect recharge data for each user using Promises
        const rechargePromises = allUsers.map(async (user) => {

            const levelRatio = commissionRatios[user.depth] || 0;
            const [userCombinedTotal] = await connection.query(
                `
        SELECT IFNULL(SUM(overall_total_money), 0) as grand_total_money
        FROM (
            SELECT SUM(\`money\`) as overall_total_money 
            FROM minutes_1 
            WHERE \`phone\` = ? AND DATE(\`today\`) = ?
            UNION ALL
            SELECT SUM(\`money\`) as overall_total_money 
            FROM result_k3 
            WHERE \`phone\` = ? AND DATE(\`bet_data\`) = ?
            UNION ALL
            SELECT SUM(\`money\`) as overall_total_money 
            FROM result_5d 
            WHERE \`phone\` = ? AND DATE(\`bet_data\`) = ?
        ) combined_table
        `,
                [user.phone, date, user.phone, date, user.phone, date]
            );

            const [rechargeRecord] = await connection.query(
                `
        SELECT IFNULL(SUM(\`money\`), 0) as grand_total_money 
        FROM \`recharge\` 
        WHERE \`phone\` = ? AND \`status\` = 1 AND DATE(\`today\`) = ?
        `,
                [user.phone, date]
            );

            const [deposits] = await connection.query(
                `
        SELECT \`id\`, \`id_order\`, \`transaction_id\`, \`utr\`, \`phone\`, \`money\`, \`type\`, \`status\`, \`today\`, \`url\`, \`time\` 
        FROM \`recharge\` 
        WHERE \`phone\` = ? AND \`status\` = 1 AND DATE(\`today\`) = ?
        `,
                [user.phone, date]
            );

            const [userCombinedTotalCount] = await connection.query(
                `
        SELECT COUNT(*) AS row_count
        FROM (
            SELECT phone 
            FROM minutes_1 
            WHERE \`phone\` = ? AND DATE(\`today\`) = ?
            UNION ALL
            SELECT phone 
            FROM result_k3 
            WHERE \`phone\` = ? AND DATE(\`bet_data\`) = ?
            UNION ALL
            SELECT phone 
            FROM result_5d 
            WHERE \`phone\` = ? AND DATE(\`bet_data\`) = ?
        ) AS combined_table
        `,
                [user.phone, date, user.phone, date, user.phone, date]
            );

            //const [commissions] = await connection.query(
            //  `
            //  SELECT SUM(\`commission\`) as total_subordinatedata_amount
            //  FROM \`subordinatedata\`
            //  WHERE \`phone\` = ? AND DATE(\`date\`) = ?
            //  `,
            //  [user.phone, date]
            //);
            //
            //const totalCommissionsAmount = parseFloat(commissions[0]?.total_subordinatedata_amount || 0).toFixed(2);

            const rowCount = userCombinedTotalCount[0]?.row_count || 0;
            const isBetter = parseFloat(userCombinedTotal[0]?.grand_total_money || 0) > 0;
            const totalCommissionsAmount = parseFloat((parseFloat(userCombinedTotal[0]?.grand_total_money || 0) * levelRatio).toFixed(2));
            let date1 = new Date(date);
            date1.setUTCHours(0, 0, 0, 0); // Set time to midnight UTC


            let timestamp = date1.getTime();


            //console.log(timestamp);
            return {
                totalBetAmount: parseFloat(userCombinedTotal[0]?.grand_total_money || 0).toFixed(2),
                totalRechargeAmount: parseFloat(rechargeRecord[0]?.grand_total_money || 0).toFixed(2),
                totalCommsionsAmount: totalCommissionsAmount,
                userLevel: user.depth, // Using depth as level
                userId: user.id_user,
                dates: timestamp,
                rechargeCount: deposits.length,
                betCount: rowCount,
                isBetter,
                firstRecharge: deposits.length > 0,
            };
        });

        let rechargeData = await Promise.all(rechargePromises);

        // Filter users with non-zero values
        rechargeData = rechargeData.filter(
            (data) =>
                data.totalBetAmount > 0 ||
                data.totalRechargeAmount > 0 ||
                data.totalCommissionsAmount > 0
        );

        // Calculate totals
        const total_first_recharge_count = rechargeData.filter((data) => data.firstRecharge).length;
        const total_recharge_count = rechargeData.reduce((sum, data) => sum + data.rechargeCount, 0);
        const total_recharge_amount = rechargeData.reduce((sum, data) => sum + parseFloat(data.totalRechargeAmount), 0).toFixed(2);
        const total_bet_count = rechargeData.reduce((sum, data) => sum + data.betCount, 0);
        const total_bet_amount = rechargeData.reduce((sum, data) => sum + parseFloat(data.totalBetAmount), 0).toFixed(2);
        const better_number = rechargeData.filter((data) => data.isBetter).length;

        // Group data by levels for the additional array
        const levelData = rechargeData.reduce((acc, data) => {
            const level = data.userLevel;
            if (!acc[level]) {
                acc[level] = {
                    total_first_recharge_count: 0,
                    total_recharge_count: 0,
                    total_recharge_amount: 0,
                    total_bet_count: 0,
                    total_bet_amount: 0,
                    better_number: 0,
                };
            }

            acc[level].total_first_recharge_count += data.firstRecharge ? 1 : 0;
            acc[level].total_recharge_count += data.rechargeCount;
            acc[level].total_recharge_amount += parseFloat(data.totalRechargeAmount);
            acc[level].total_bet_count += data.betCount;
            acc[level].total_bet_amount += parseFloat(data.totalBetAmount);
            acc[level].better_number += data.isBetter ? 1 : 0;
            return acc;
        }, {});

        // Convert levelData object into an array
        const levelDataArray = Object.keys(levelData).map((level) => ({
            level: parseInt(level),
            total_first_recharge_count: levelData[level].total_first_recharge_count,
            total_recharge_count: levelData[level].total_recharge_count,
            total_recharge_amount: levelData[level].total_recharge_amount.toFixed(2),
            total_bet_count: levelData[level].total_bet_count,
            total_bet_amount: levelData[level].total_bet_amount.toFixed(2),
            better_number: levelData[level].better_number,
        }));

        // Return the results
        return res.status(200).json({
            message: "Success",
            status: true,
            timeStamp: new Date().getTime(),
            total_first_recharge_count,
            total_recharge_count,
            total_recharge_amount,
            date,
            total_bet_count,
            total_bet_amount,
            better_number,
            datas: rechargeData,
            levelData: levelDataArray, // Additional array with level-specific data
        });
    } catch (error) {
        console.error("Error fetching data:", error);
        return res.status(500).json({
            message: error.message,
            status: false,
            timeStamp: new Date().getTime(),
        });
    }
};




const CreatedSalaryRecord = async (req, res) => {
    return res.render("manage/CreatedSalaryRecord.ejs");
}

const levelSetting = async (req, res) => {
    return res.render("manage/levelSetting.ejs");
}
const updateLevel = async (req, res) => {
    try {
        let id = req.body.id;
        let f1 = req.body.f1;
        let f2 = req.body.f2;
        let f3 = req.body.f3;
        let f4 = req.body.f4;

        console.log("level : " + id, f1, f2, f3, f4);

        await connection.query(
            'UPDATE `level` SET `f1`= ? ,`f2`= ? ,`f3`= ? ,`f4`= ?  WHERE `id` = ?',
            [f1, f2, f3, f4, id]
        );

        // Send a success response to the client
        res.status(200).json({
            message: 'Update successful',
            status: true,
        });
    } catch (error) {
        console.error('Error updating level:', error);

        // Send an error response to the client
        res.status(500).json({
            message: 'Update failed',
            status: false,
            error: error.message,
        });
    }
};




const adminaddUSDT = async (req, res) => {
    let id_user = req.body.phone;
    let sdt = req.body.usdt;
    let auth = req.cookies.auth;


    try {

        if (!sdt || !id_user) {
            return res.status(200).json({
                message: 'Please enter all field',
                status: false,
            })
        }

        const [rows] = await connection.query('SELECT * FROM users WHERE `token` = ? AND s=2 ', [auth]);
        if (!rows) {
            return res.status(200).json({
                message: 'Account does not exist',
                status: false,
                timeStamp: timeNow,
            });
        }

        const [row] = await connection.query('SELECT `phone` FROM users WHERE id_user = ? ', [id_user]);

        if (!row) {
            return res.status(200).json({
                message: 'Account does not exist',
                status: false,
                timeStamp: timeNow,
            });
        }

        let phone = row[0]?.phone

        const [user_bank] = await connection.query('SELECT * FROM user_bank WHERE phone = ? ', [phone]);
        if (user_bank.length === 0) {
            return res.status(200).json({
                message: 'Invalid phone number',
                status: false,
            });
        }

        await connection.query('UPDATE user_bank SET sdt=?, chi_nhanh = ? WHERE phone = ?', [sdt, sdt, phone]);
        return res.status(200).json({
            message: 'your account is updated',
            status: true,
        });

    } catch (error) {
        return res.status(500).json({
            message: 'your account is updated',
            status: false,
            error: error.message
        });
    }

}

const getBanner = async (req, res) => {


    try {

        const [banners] = await connection.query('SELECT * FROM `banner`');
        const [activity] = await connection.query('SELECT * FROM `banner_activity`');
        const [gameall] = await connection.query('SELECT * FROM `gameAll`');
        const [chennal] = await connection.query('SELECT * FROM `recharge_chennal`');
        return res.status(200).json({
            message: 'get banner successful',
            status: true,
            data: banners[0],
            activity: activity[0],
            gameall: gameall[0],
            chennal: chennal[0]
        });
    } catch (error) {
        return res.status(500).json({
            message: 'internal server error',
            status: false,
            error: error.message
        });
    }

}

const updateBanner = async (req, res) => {
    const { ban1, ban2, ban3, ban4, ban5, ban6, ban7, ban8, ban9, ban10 } = req.body

    try {

        const [banners] = await connection.query('UPDATE banner SET ban1 = ?,ban2=?,ban3=?,ban4=?,ban5=?,ban6=?,ban7=?,ban8=?,ban9=?,ban10=?', [ban1, ban2, ban3, ban4, ban5, ban6, ban7, ban8, ban9, ban10]);
        return res.status(200).json({
            message: 'banner update successful',
            status: true,
            data: banners
        });
    } catch (error) {
        return res.status(500).json({
            message: 'internal server error',
            status: false,
            error: error.message
        });
    }

}

const updateActivityBanner = async (req, res) => {
    const { ban1, ban11, ban2, ban22, ban3, ban33, ban4, ban44, ban5, ban55, ban6, ban66, ban7, ban77 } = req.body

    try {

        const [banners] = await connection.query('UPDATE banner_activity SET ban1 = ?,ban11=?,ban2=?,ban22=?,ban3=?,ban33=?,ban4=?,ban44=?,ban5=?,ban55=?,ban6=?,ban66=?,ban7=?,ban77=?', [ban1, ban11, ban2, ban22, ban3, ban33, ban4, ban44, ban5, ban55, ban6, ban66, ban7, ban77]);
        return res.status(200).json({
            message: 'banner update successful',
            status: true,
            data: banners
        });
    } catch (error) {
        return res.status(500).json({
            message: 'internal server error',
            status: false,
            error: error.message
        });
    }

}

const updateLogo = async (req, res) => {
    const { name, logo, loader, favicon } = req.body

    try {

        const [banners] = await connection.query('UPDATE gameAll SET name = ?,logo=?,loader=?,favicon=?', [name, logo, loader, favicon]);
        return res.status(200).json({
            message: 'banner update successful',
            status: true,
            data: banners
        });
    } catch (error) {
        return res.status(500).json({
            message: 'internal server error',
            status: false,
            error: error.message
        });
    }

}

const updateChennal = async (req, res) => {
    const { chennal1, status1, chennal2, status2, chennal3, status3 } = req.body

    try {

        const [banners] = await connection.query('UPDATE recharge_chennal SET chennal1 = ?,status1=?,chennal2=?,status2=?,chennal3=?,status3=?', [chennal1, status1, chennal2, status2, chennal3, status3]);
        return res.status(200).json({
            message: 'chennal update successful',
            status: true,
            data: banners
        });
    } catch (error) {
        return res.status(500).json({
            message: 'internal server error',
            status: false,
            error: error.message
        });
    }

}


const getDataRecharge = async (req, res) => {
    const { id, date } = req.body;

    if (!id) {
        return res.status(400).json({
            message: "id undefined",
            status: false,
        });
    }

    try {
        // Get today's date in the required format (YYYY-MM-DD)
        const today = new Date().toISOString().split("T")[0];


        if (!date) {
            return res.status(400).json({
                message: "endDate is required",
                status: false,
            });
        }

        // Fetch user information
        const [user] = await connection.query(
            "SELECT `phone` FROM users WHERE `id_user` = ?",
            [id]
        );

        if (user.length === 0) {
            console.log("User not found for ID:", id);
            return res.status(404).json({
                message: "User not found",
                status: false,
            });
        }



        // Query the database
        const [rechargeData] = await connection.execute(
            "SELECT `phone`, `money`, `today` FROM recharge WHERE phone = ? AND status = 1 AND DATE(`today`) BETWEEN ? AND ?",
            [user[0].phone, date, today]
        );


        const [withdrawData] = await connection.execute(
            "SELECT `phone`, `money`, `today` FROM withdraw WHERE phone = ? AND status = 1 AND DATE(`today`) BETWEEN ? AND ?",
            [user[0].phone, date, today]  // Fetch data for all dates between the selected date and today
        );

        // Combine the data
        const combinedData = [
            ...rechargeData.map((item) => ({ ...item, type: "Recharge" })),
            ...withdrawData.map((item) => ({ ...item, type: "Withdraw" })),
        ];

        if (combinedData.length === 0) {
            console.log("No data found for the given date range.");
            return res.status(404).json({
                message: "No data found for the given date range",
                status: false,
            });
        }

        // Create workbook and worksheet
        const workbook = XLSX.utils.book_new();
        const worksheet = XLSX.utils.json_to_sheet(combinedData);
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Recharge & Withdraw Data');

        // Save workbook to temporary file
        const filePath = path.join(__dirname, 'RechargeWithdrawData.xlsx');
        XLSX.writeFile(workbook, filePath);

        // Send file to client
        res.download(filePath, 'RechargeWithdrawData.xlsx', (err) => {
            if (err) {
                console.error("Error sending file:", err);
            }
            fs.unlinkSync(filePath); // Clean up temporary file
        });
    } catch (error) {
        console.error("Error exporting data:", error);
        res.status(500).json({
            message: "Error exporting data",
            status: false,
        });
    }
};


const addDemoTradecommission = async (req, res) => {

    const { phone, amount } = req.body

    const checkTime = timerJoin2(Date.now())

    try {
        await connection.execute(
            'INSERT INTO transaction_history (phone, detail, balance, `time`) VALUES (?, ?, ?, ?)',
            [phone, 'Team trade commission', amount, checkTime]
        )
        await connection.execute(
            'UPDATE `users` SET `money` = `money` + ? WHERE `phone` = ?',
            [amount, phone]
        )

        return res.status(200).json({
            message: "commission added",
            status: true,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Error exporting data",
            status: false,
        });
    }
}


const getCopyWithdraw = async (req, res) => {
    try {
        const [withdrawData] = await connection.execute(
            "SELECT `phone`, `money`, `stk`,`sdt`, `name_bank`,`name_user`, `ifsc`, `type`, `today` FROM withdraw WHERE  status = 0");

        // Format data for Excel
        const formattedData = withdrawData.map((item) => ({
            Phone: item.phone,
            name_user: item.name_user,
            Amount: item.money,
            Account_Number: item.stk,
            Bank_Name: item.name_bank,
            IFSC_Code: item.ifsc,
            USDT_Address: item.sdt,
            Transaction_Type: item.type,
            Date: item.today,
        }));

        if (formattedData.length === 0) {
            return res.status(404).json({
                message: "No data found for the given date range",
                status: false,
            });
        }

        // Create workbook and worksheet
        const workbook = XLSX.utils.book_new();
        const worksheet = XLSX.utils.json_to_sheet(formattedData);
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Withdraw Data');

        // Save workbook to a temporary file
        const filePath = path.join(__dirname, 'WithdrawData.xlsx');
        XLSX.writeFile(workbook, filePath);

        // Send the file as a download
        res.download(filePath, 'WithdrawData.xlsx', (err) => {
            if (err) {
                console.error("Error sending file:", err);
            }
            fs.unlinkSync(filePath); // Clean up the temporary file after download
        });
    } catch (error) {
        console.error("Error exporting data:", error);
        res.status(500).json({
            message: "Error exporting data",
            status: false,
        });
    }
};



const spinController = async (req, res) => {
    // let auth = req.cookies.auth;

    const {
        taskAmount,
        numberofSpin,
        sec1,
        sec2,
        sec3,
        sec4,
        sec5,
        sec6,
        sec7,
        sec8,
        id,
    } = req.body;

    if (!taskAmount || !numberofSpin) {
        return res.status(400).json({
            message: "Invalid input. All fields are required.",
            status: false,
        });
    }

    try {
        const sql = `UPDATE spin_data SET  task_amount = ?, num_of_spin = ?, sec1 = ?, sec2 = ?, sec3 = ?, sec4 = ?, sec5 = ?, sec6 = ?, sec7 = ?, sec8 = ? WHERE id = ?`;

        const [result] = await connection.execute(sql, [
            taskAmount,
            numberofSpin,
            sec1,
            sec2,
            sec3,
            sec4,
            sec5,
            sec6,
            sec7,
            sec8,
            id,
        ]);

        return res.status(201).json({
            message: "Data inserted successfully",
            status: true,
            data: result[0],
        });
    } catch (error) {
        console.error("Error inserting data:", error);
        return res.status(500).json({
            message: "Internal server error",
            status: false,
            error: error.message,
        });
    }
};





const enableWithdraw = async (req, res) => {

    const { enable, phone } = req.body


    try {

        await connection.execute(
            'UPDATE `users` SET `enableWithdraw` = ? WHERE `phone` = ?',
            [enable, phone]
        )

        return res.status(200).json({
            message: "update enableWithdraw",
            status: true,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Error enableWithdraw",
            status: false,
        });
    }
}



module.exports = {
    todayrechargeexport,
    getCopyWithdraw,
    adminPage,
    adminPage3,
    adminPage5,
    adminPage10,
    admintrxPage,
    admintrxPage3,
    admintrxPage5,
    admintrxPage10,
    totalJoin,
    middlewareAdminController,
    changeAdmin,
    membersPage,
    listMember,
    infoMember,
    todayreport,
    userInfo,
    turnover,
    statistical,
    statistical2,
    rechargePage,
    recharge,
    rechargeDuyet,
    rechargeRecord,
    withdrawRecord,
    withdraw,
    handlWithdraw,
    settings,
    editResult2,
    settingBank,
    settingGet,
    settingCskh,
    settingbuff,
    register,
    ctvPage,
    listCTV,
    profileUser,
    ctvProfilePage,
    infoCtv,
    betting,
    infoCtv2,
    giftPage,
    AgentCommission,
    createBonus,
    listRedenvelops,
    rechargeCallback,
    banned,
    editbank,
    listWithdrawMem,
    listRedenvelope,
    adminPage5d,
    listOrderOld,
    listOrderOldK3,
    settingMessage,
    editResult,
    adminPageK3,
    adminPage,
    turnover_report,
    today_report,
    betting_report,
    adminPage3,
    todayrechargeexport,
    adminPage5,
    adminPage10,
    middlewareAdminController,
    changeAdmin,
    membersPage,
    listMember,
    infoMember,
    userInfo,
    statistical,
    statistical2,
    rechargePage,
    recharge,
    rechargepending,
    withdrawpending,
    rechargeRecord,
    withdrawRecord,
    withdraw,
    levelSetting,
    handlWithdraw,
    settings,
    editResult2,
    settingGet,
    settingCskh,
    settingbuff,
    register,
    ctvPage,
    listCTV,
    profileUser,
    ctvProfilePage,
    infoCtv,
    infoCtv2,
    giftPage,
    createBonus,
    listRedenvelops,
    listRechargeMem,
    listWithdrawMem,
    getLevelInfo,
    listBet,
    listOrderOld,
    listOrderOldK3,
    editResult,
    adminPageK3,
    updateLevel,
    settingMessage,
    CreatedSalaryRecord,
    CreatedSalary,
    getSalary,
    betting,
    todayreport,
    turnover,
    notificationPage,
    createNotification,
    getNotification,
    updateNotification,
    singleNotificationDelete,
    settingdemo,
    livePage,
    settingneed,
    userlevelPage,
    downlinerecharge_data_admin,
    adminaddUSDT,
    getBanner,
    bannerPage,
    activitybannerPage,
    logoSettingPage,
    chennalSettingPage,
    updateBanner,
    updateActivityBanner,
    updateLogo,
    updateChennal,
    getDataRecharge,
    promotionsPage,
    addDemoTradecommission,
    agentReportPage,
    spinController,
    enableWithdraw,
    spinset,
    spinwheel,

    adminCarPage,
    adminCarPage3,
    adminCarPage5,
    adminCarPage10,
    changeAdminRacing,
    totalJoinRacing,


    //   live chat
    depositePage,
    withdrawalPage,
    changeloginIdPass,
    modifyBankInfo,
    usdtaddress,
    activityBonus,
    gameProblems,
    autoWithdrawal,
    handlWithdrawCallback,
    handlWithdrawauto,

}