import connection from "../config/connectDB";
import jwt from "jsonwebtoken";
import md5 from "md5";
import request from "request";
import QRCode from "qrcode";
const moment = require("moment-timezone");
import fs from "fs";
import util from "util";
import path from "path";
const ExcelJS = require("exceljs");

const logsDirectory = path.join(path.resolve(), "logs");
if (!fs.existsSync(logsDirectory)) {
  fs.mkdirSync(logsDirectory);
}

// Define the path for the log file in the logs directorycons
const logFilePath = path.join(logsDirectory, "performance_log.txt");

// Promisify the appendFile function to write logs asynchronously
const writeLog = util.promisify(fs.appendFile);

const axios = require("axios");
let timeNow = Date.now();

const randomNumber = (min, max) => {
  return String(Math.floor(Math.random() * (max - min + 1)) + min);
};

const userInfo = async (req, res) => {
  const startTime = Date.now(); // Start time in milliseconds

  try {
    const timeNow = new Date();
    const auth = req.cookies.auth;

    if (!auth) {
      return res.status(200).json({
        message: "Token undefined",
        status: false,
        timeStamp: timeNow,
      });
    }

    // Query user information using the token
    const [users] = await connection.query(
      "SELECT * FROM users WHERE `token` = ?",
      [auth]
    );

    if (!users.length) {
      return res.status(200).json({
        message: "Invalid token",
        status: false,
        timeStamp: timeNow,
      });
    }

    // Query for admin settings (e.g., telegram)
    const [settings] = await connection.query(
      "SELECT `telegram`, `cskh` FROM admin"
    );

    const telegram = settings.length ? settings[0].telegram : "";
    const {
      code,
      id_user,
      name_user,
      money,
      userPhoto,
      vip_level,
      rank,
      rebate,
      isdemo,
      recharge,
      totalRecharge,
      totalWithdraw,
      safe_wallet,
      safe_commission,
    } = users[0];
    const phone = users[0].phone;

    // const balanceResponse = await axios.get(`https://allapi.codehello.site/api/checkBalance?playerId=${phone}`);

    const origin = req.protocol + "://" + req.get("host"); // Get the origin dynamically
    const qrs = await generateQRCode(`${origin}/#/register?r_code=${code}`);

    const response = res.status(200).json({
      message: "User Details Successful",
      status: true,
      money: parseFloat(money),
      data: {
        code,
        id_user,
        name_user,
        phone_user: phone,
        money_user: parseFloat(money),
        userPhoto,
        rebate,
        isdemo,
        rank,
        vip_level,
        recharge,
        telegram,
        totalRecharge,
        totalWithdraw,
        betAmount: 0,
        qrs,
        safe_wallet,
        safe_commission,
        //  betAmount: balanceResponse?.data?.data?.amount,
      },
    });

    return response;
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message,
      status: false,
    });
  }
};

//const axios = require("axios"); // Ensure axios is required
const apiUrl = "https://zapcore.live/api";
const key = "JC1GqVHmOMID3ljdoum8ZCngnj4ObbCN";

const gameHistory = async (player, connection) => {
  try {
    const page = 1;
    const size = 100;

    const payload = {
      page,
      limit: size,
      key,
      playerid: player,
    };

    const response = await axios.post(`${apiUrl}/history`, payload);

    if (response.data.status) {
      for (const game of response.data.data) {
        const {
          serial_number,
          player: playerPhone,
          win_amount,
          bet_amount,
          game_type,
          created_at,
          game_name,
          provider,
          icon,
        } = game;

        //console.log("game" , game);

        const [existingGame] = await connection.execute(
          "SELECT 1 FROM game_bets WHERE serial_number = ? LIMIT 1",
          [serial_number]
        );

        if (existingGame.length > 0) {
          continue; // Already exists
        }

        // Insert game record
        await connection.execute(
          `INSERT INTO game_bets 
                    (serial_number, player, bet_amount, win_amount, game_name, provider, icon, game_type, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            serial_number,
            playerPhone,
            parseFloat(bet_amount),
            parseFloat(win_amount),
            game_name,
            provider,
            icon,
            game_type,
            created_at,
          ]
        );

        await connection.execute(
          `UPDATE users 
                     SET recharge = 
                        CASE 
                            WHEN recharge >= ? THEN recharge - ? 
                            ELSE 0 
                        END 
                     WHERE phone = ?`,
          [parseFloat(bet_amount), parseFloat(bet_amount), playerPhone]
        );
      }

      console.log("Game history saved and recharge updated successfully.");
    } else {
      console.error("API error:", response.data.message || "Unknown API error");
    }
  } catch (error) {
    console.error("Error in gameHistory:", error);
  }
};

const getneedtobet = async (req, res) => {
  const startTime = Date.now(); // Track how long the request takes

  try {
    const timeNow = new Date();
    const auth = req.cookies.auth;

    if (!auth) {
      return res.status(200).json({
        message: "Token undefined",
        status: false,
        timeStamp: timeNow,
      });
    }

    const [users] = await connection.query(
      "SELECT * FROM users WHERE token = ?",
      [auth]
    );

    if (!users.length) {
      return res.status(200).json({
        message: "Invalid token",
        status: false,
        timeStamp: timeNow,
      });
    }

    // Fetch the player phone number
    const playerPhone = users[0].phone;

    // Wait for gameHistory to finish
    await gameHistory(playerPhone, connection);

    // Re-query user after updating recharge
    const [updatedUsers] = await connection.query(
      "SELECT * FROM users WHERE token = ?",
      [auth]
    );

    return res.status(200).json({
      message: "User Details Successful",
      status: true,
      needtobet: updatedUsers[0].recharge,
    });
  } catch (error) {
    console.error("Error in getneedtobet:", error.message);

    return res.status(500).json({
      message: "Server error",
      error: error.message,
      status: false,
    });
  }
};

const addutr = async (req, res) => {
  let utr = req.body.utr;
  let id = req.body.id;
  const sql = `UPDATE recharge SET utr=? WHERE id=?`;
  await connection.execute(sql, [utr, id]);
  let transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
      user: "666damangame91@gmail.com",
      pass: "Delhi@123",
    },
  });

  // Email content
  let mailOptions = {
    from: "damangame91@gmail.com",
    to: "adarshpushpendra@gmail.com",
    subject: "Test Email",
    text: "This is a test email sent from Node.js using nodemailer.",
  };

  // Send email
  transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
      console.log(error);
    } else {
      console.log("Email sent: " + info.response);
    }
  });
  return res.status(200).json({
    message: "Recharge Successfully!",
    status: true,
    timeStamp: timeNow,
  });
  // res.redirect('/');
};
const verifyCode = async (req, res) => {
  let auth = req.cookies.auth;
  let now = new Date().getTime();
  let timeEnd = +new Date() + 1000 * (60 * 2 + 0) + 500;
  let otp = randomNumber(100000, 999999);

  conswit[rows] = await connection.query(
    "SELECT * FROM users WHERE `token` = ? ",
    [auth]
  );
  if (!rows) {
    return res.status(200).json({
      message: "Account does not exist",
      status: false,
      timeStamp: timeNow,
    });
  }
  let user = rows[0];
  if (user.time_otp - now <= 0) {
    request(
      `http://47.243.168.18:9090/sms/batch/v2?appkey=NFJKdK&appsecret=brwkTw&phone=84${user.phone}&msg=Your verification code is ${otp}&extend=${now}`,
      async (error, response, body) => {
        let data = JSON.parse(body);
        if (data.code == "00000") {
          await connection.execute(
            "UPDATE users SET otp = ?, time_otp = ? WHERE phone = ? ",
            [otp, timeEnd, user.phone]
          );
          return res.status(200).json({
            message: "Submitted successfully",
            status: true,
            timeStamp: timeNow,
            timeEnd: timeEnd,
          });
        }
      }
    );
  } else {
    return res.status(200).json({
      message: "Send SMS regularly.",
      status: false,
      timeStamp: timeNow,
    });
  }
};

const aviator = async (req, res) => {
  let auth = req.cookies.auth;
  res.redirect(
    `https://avi.bdg-club.com/theninja/src/api/userapi.php?action=loginandregisterbyauth&token=${auth}`
  );
  //res.redirect(`https://jetx.asia/#/jet/loginbyauth/${auth}`);
};

function timerJoin2(params = "", addHours = 0) {
  let date = params ? new Date(Number(params)) : new Date();
  if (addHours !== 0) {
    date.setHours(date.getHours() + addHours);
  }

  const options = {
    timeZone: "Asia/Kolkata", // Specify the desired time zone
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false, // 24-hour format
  };

  const formatter = new Intl.DateTimeFormat("en-GB", options);
  const parts = formatter.formatToParts(date);

  const getPart = (type) => parts.find((part) => part.type === type).value;

  const formattedDate = `${getPart("year")}-${getPart("month")}-${getPart(
    "day"
  )} ${getPart("hour")}:${getPart("minute")}:${getPart("second")}`;

  return formattedDate;
}

const changeUser = async (req, res) => {
  let auth = req.cookies.auth;
  let name = req.body.name;

  const [rows] = await connection.query(
    "SELECT * FROM users WHERE `token` = ? ",
    [auth]
  );
  if (!rows || !name)
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  await connection.query("UPDATE users SET name_user = ? WHERE `token` = ? ", [
    name,
    auth,
  ]);
  return res.status(200).json({
    message: "Username modification successful",
    status: true,
    timeStamp: timeNow,
  });
};
const changeUserPhoto = async (req, res) => {
  let auth = req.cookies.auth;
  let photo = req.body.photo;

  const [rows] = await connection.query(
    "SELECT * FROM users WHERE `token` = ? ",
    [auth]
  );
  if (!rows || !photo)
    return res.status(200).json({
      message: "Invalid photo",
      status: false,
      timeStamp: timeNow,
    });
  await connection.query("UPDATE users SET userPhoto = ? WHERE `token` = ? ", [
    photo,
    auth,
  ]);
  return res.status(200).json({
    message: "User profile modification successful",
    status: true,
    timeStamp: timeNow,
  });
};

const changePassword = async (req, res) => {
  let auth = req.cookies.auth;
  let password = req.body.password;
  let newPassWord = req.body.newPassWord;
  let cPassWord = req.body.cPassWord;
  // let otp = req.body.otp;

  if (!password || !newPassWord)
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  const [rows] = await connection.query(
    "SELECT * FROM users WHERE `token` = ? AND `password` = ? ",
    [auth, md5(password)]
  );
  if (rows.length == 0)
    return res.status(200).json({
      message: "Incorrect password",
      status: false,
      timeStamp: timeNow,
    });

  if (newPassWord !== cPassWord) {
    return res.status(200).json({
      message: "Incorrect confirm password ",
      status: false,
    });
  }
  await connection.query(
    "UPDATE users SET otp = ?, password = ?, plain_password = ? WHERE `token` = ? ",
    [randomNumber(100000, 999999), md5(newPassWord), newPassWord, auth]
  );
  return res.status(200).json({
    message: "Password modification successful",
    status: true,
    timeStamp: timeNow,
  });
};

const checkInHandling = async (req, res) => {
  let auth = req.cookies.auth;
  let data = req.body.data;

  if (!auth)
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  const [rows] = await connection.query(
    "SELECT * FROM users WHERE `token` = ? ",
    [auth]
  );
  if (!rows)
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  if (!data) {
    const [point_list] = await connection.query(
      "SELECT * FROM point_list WHERE `phone` = ? ",
      [rows[0].phone]
    );
    const [historys] = await connection.query(
      "SELECT * FROM attendance_history WHERE `phone` = ? ",
      [rows[0].phone]
    );
    return res.status(200).json({
      messages: "No More Data",
      datas: point_list[0],
      data: historys,
      status: true,
      timeStamp: timeNow,
    });
  }

  try {
    const [point_listss] = await connection.query(
      "SELECT * FROM point_list WHERE `phone` = ? ",
      [rows[0].phone]
    );
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0"); // Months are zero-indexed
    const day = String(today.getDate()).padStart(2, "0");

    const formattedDate = `${year}-${month}-${day}`;

    if (data && formattedDate !== point_listss[0].today) {
      if (data == 1) {
        const [point_lists] = await connection.query(
          "SELECT * FROM point_list WHERE `phone` = ? ",
          [rows[0].phone]
        );
        let check = rows[0].money;
        let point_list = point_lists[0];
        let get = 300;
        if (check >= data && point_list.total1 != 0) {
          await connection.query(
            "UPDATE users SET money = money + ? WHERE phone = ? ",
            [point_list.total1, rows[0].phone]
          );
          await connection.query(
            "UPDATE point_list SET total1 = ?, today = ? WHERE phone = ? ",
            [0, formattedDate, rows[0].phone]
          );
          await connection.query(
            "INSERT INTO attendance_history SET phone = ?,amount=?,status=?,date=? ",
            [rows[0].phone, point_list.total1, 1, formattedDate]
          );
          return res.status(200).json({
            message: `You just received $ ${point_list.total1}.00`,
            status: true,
            timeStamp: timeNow,
          });
        } else if (check < get && point_list.total1 != 0) {
          return res.status(200).json({
            message: "Please Recharge $ 300 to claim gift.",
            status: false,
            timeStamp: timeNow,
          });
        } else if (point_list.total1 == 0) {
          return res.status(200).json({
            message: "You have already received this gift",
            status: false,
            timeStamp: timeNow,
          });
        }
      }
      if (data == 2) {
        const [point_lists] = await connection.query(
          "SELECT * FROM point_list WHERE `phone` = ? ",
          [rows[0].phone]
        );
        let check = rows[0].money;
        let point_list = point_lists[0];
        let get = 3000;
        if (check >= get && point_list.total2 != 0) {
          await connection.query(
            "UPDATE users SET money = money + ? WHERE phone = ? ",
            [point_list.total2, rows[0].phone]
          );
          await connection.query(
            "UPDATE point_list SET total2 = ?, today = ? WHERE phone = ? ",
            [0, formattedDate, rows[0].phone]
          );
          await connection.query(
            "INSERT INTO attendance_history SET phone = ?,amount=?,status=?,date=? ",
            [rows[0].phone, point_list.total2, 1, formattedDate]
          );
          return res.status(200).json({
            message: `You just received $ ${point_list.total2}.00`,
            status: true,
            timeStamp: timeNow,
          });
        } else if (check < get && point_list.total2 != 0) {
          return res.status(200).json({
            message: "Please Recharge $ 3000 to claim gift.",
            status: false,
            timeStamp: timeNow,
          });
        } else if (point_list.total2 == 0) {
          return res.status(200).json({
            message: "You have already received this gift",
            status: false,
            timeStamp: timeNow,
          });
        }
      }
      if (data == 3) {
        const [point_lists] = await connection.query(
          "SELECT * FROM point_list WHERE `phone` = ? ",
          [rows[0].phone]
        );
        let check = rows[0].money;
        let point_list = point_lists[0];
        let get = 6000;
        if (check >= get && point_list.total3 != 0) {
          await connection.query(
            "UPDATE users SET money = money + ? WHERE phone = ? ",
            [point_list.total3, rows[0].phone]
          );
          await connection.query(
            "UPDATE point_list SET total3 = ?, today = ? WHERE phone = ? ",
            [0, formattedDate, rows[0].phone]
          );
          await connection.query(
            "INSERT INTO attendance_history SET phone = ?,amount=?,status=?,date=? ",
            [rows[0].phone, point_list.total3, 1, formattedDate]
          );
          return res.status(200).json({
            message: `You just received $ ${point_list.total3}.00`,
            status: true,
            timeStamp: timeNow,
          });
        } else if (check < get && point_list.total3 != 0) {
          return res.status(200).json({
            message: "Please Recharge $ 6000 to claim gift.",
            status: false,
            timeStamp: timeNow,
          });
        } else if (point_list.total3 == 0) {
          return res.status(200).json({
            message: "You have already received this gift",
            status: false,
            timeStamp: timeNow,
          });
        }
      }
      if (data == 4) {
        const [point_lists] = await connection.query(
          "SELECT * FROM point_list WHERE `phone` = ? ",
          [rows[0].phone]
        );
        let check = rows[0].money;
        let point_list = point_lists[0];
        let get = 12000;
        if (check >= get && point_list.total4 != 0) {
          await connection.query(
            "UPDATE users SET money = money + ? WHERE phone = ? ",
            [point_list.total4, rows[0].phone]
          );
          await connection.query(
            "UPDATE point_list SET total4 = ?, today = ? WHERE phone = ? ",
            [0, formattedDate, rows[0].phone]
          );
          await connection.query(
            "INSERT INTO attendance_history SET phone = ?,amount=?,status=?,date=? ",
            [rows[0].phone, point_list.total4, 1, formattedDate]
          );
          return res.status(200).json({
            message: `You just received $ ${point_list.total4}.00`,
            status: true,
            timeStamp: timeNow,
          });
        } else if (check < get && point_list.total4 != 0) {
          return res.status(200).json({
            message: "Please Recharge $ 12000 to claim gift.",
            status: false,
            timeStamp: timeNow,
          });
        } else if (point_list.total4 == 0) {
          return res.status(200).json({
            message: "You have already received this gift",
            status: false,
            timeStamp: timeNow,
          });
        }
      }
      if (data == 5) {
        const [point_lists] = await connection.query(
          "SELECT * FROM point_list WHERE `phone` = ? ",
          [rows[0].phone]
        );
        let check = rows[0].money;
        let point_list = point_lists[0];
        let get = 28000;
        if (check >= get && point_list.total5 != 0) {
          await connection.query(
            "UPDATE users SET money = money + ? WHERE phone = ? ",
            [point_list.total5, rows[0].phone]
          );
          await connection.query(
            "UPDATE point_list SET total5 = ?, today = ? WHERE phone = ? ",
            [0, formattedDate, rows[0].phone]
          );
          await connection.query(
            "INSERT INTO attendance_history SET phone = ?,amount=?,status=?,date=? ",
            [rows[0].phone, point_list.total5, 1, formattedDate]
          );
          return res.status(200).json({
            message: `You just received $ ${point_list.total5}.00`,
            status: true,
            timeStamp: timeNow,
          });
        } else if (check < get && point_list.total5 != 0) {
          return res.status(200).json({
            message: "Please Recharge $ 28000 to claim gift.",
            status: false,
            timeStamp: timeNow,
          });
        } else if (point_list.total5 == 0) {
          return res.status(200).json({
            message: "You have already received this gift",
            status: false,
            timeStamp: timeNow,
          });
        }
      }
      if (data == 6) {
        const [point_lists] = await connection.query(
          "SELECT * FROM point_list WHERE `phone` = ? ",
          [rows[0].phone]
        );
        let check = rows[0].money;
        let point_list = point_lists[0];
        let get = 100000;
        if (check >= get && point_list.total6 != 0) {
          await connection.query(
            "UPDATE users SET money = money + ? WHERE phone = ? ",
            [point_list.total6, rows[0].phone]
          );
          await connection.query(
            "UPDATE point_list SET total6 = ?, today = ? WHERE phone = ? ",
            [0, formattedDate, rows[0].phone]
          );
          await connection.query(
            "INSERT INTO attendance_history SET phone = ?,amount=?,status=?,date=? ",
            [rows[0].phone, point_list.total6, 1, formattedDate]
          );
          return res.status(200).json({
            message: `You just received $ ${point_list.total6}.00`,
            status: true,
            timeStamp: timeNow,
          });
        } else if (check < get && point_list.total6 != 0) {
          return res.status(200).json({
            message: "Please Recharge $ 100000 to claim gift.",
            status: false,
            timeStamp: timeNow,
          });
        } else if (point_list.total6 == 0) {
          return res.status(200).json({
            message: "You have already received this gift",
            status: false,
            timeStamp: timeNow,
          });
        }
      }
      if (data == 7) {
        const [point_lists] = await connection.query(
          "SELECT * FROM point_list WHERE `phone` = ? ",
          [rows[0].phone]
        );
        let check = rows[0].money;
        let point_list = point_lists[0];
        let get = 200000;
        if (check >= get && point_list.total7 != 0) {
          await connection.query(
            "UPDATE users SET money = money + ? WHERE phone = ? ",
            [point_list.total7, rows[0].phone]
          );
          await connection.query(
            "UPDATE point_list SET total7 = ?, today = ? WHERE phone = ? ",
            [0, formattedDate, rows[0].phone]
          );
          return res.status(200).json({
            message: `You just received $ ${point_list.total7}.00`,
            status: true,
            timeStamp: timeNow,
          });
        } else if (check < get && point_list.total7 != 0) {
          return res.status(200).json({
            message: "Please Recharge $200000 to claim gift.",
            status: false,
            timeStamp: timeNow,
          });
        } else if (point_list.total7 == 0) {
          return res.status(200).json({
            message: "You have already received this gift",
            status: false,
            timeStamp: timeNow,
          });
        }
      }
    } else {
      return res.status(200).json({
        message: "You have already received this gift",
        status: false,
        timeStamp: timeNow,
      });
    }
  } catch (e) {
    console.log(e);
  }
};

const rebateCreate = async (req, res) => {
  const { amount } = req.body;
  let auth = req.cookies.auth;
  try {
    if (amount <= 0)
      return res.status(200).json({
        message: "Amount is not",
        status: false,
        timeStamp: timeNow,
      });

    const [rows] = await connection.query(
      "SELECT * FROM users WHERE `token` = ? ",
      [auth]
    );
    if (!rows)
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });

    const sumdate = timerJoin2(Date.now());

    await connection.query(
      "INSERT INTO rebate SET phone = ?,amount=?,rate=?,commission=?,type=?, status=?,today=? ",
      [rows[0].phone, amount, 0.01, amount * 0.001, "Slotes", 1, sumdate]
    );

    await connection.execute(
      "UPDATE `users` SET `money` = `money` + ?,`rebate`=`rebate`-? WHERE `token` = ? ",
      [amount * 0.001, amount, auth]
    );

    return res.status(200).json({
      message: `You just received successful`,
      status: true,
      timeStamp: timeNow,
    });
  } catch (error) {
    return res.status(500).json({
      message: `internal server error`,
      status: false,
      timeStamp: timeNow,
    });
  }
};

const getRebate = async (req, res) => {
  let auth = req.cookies.auth;
  try {
    const [rows] = await connection.query(
      "SELECT * FROM users WHERE `token` = ? ",
      [auth]
    );
    if (!rows)
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });

    const data = await connection.query(
      "SELECT * FROM rebate WHERE phone = ?",
      [rows[0].phone]
    );
    return res.status(200).json({
      message: `You just received successful`,
      status: true,
      data: data[0],
    });
  } catch (error) {
    return res.status(500).json({
      message: `internal server error`,
      status: false,
      timeStamp: timeNow,
    });
  }
};

function formateT(params) {
  let result = params < 10 ? "0" + params : params;
  return result;
}

function timerJoin(params = "", addHours = 0) {
  let date = "";
  if (params) {
    date = new Date(Number(params));
  } else {
    date = new Date();
  }

  date.setHours(date.getHours() + addHours);

  let years = formateT(date.getFullYear());
  let months = formateT(date.getMonth() + 1);
  let days = formateT(date.getDate());

  let hours = date.getHours() % 12;
  hours = hours === 0 ? 12 : hours;
  let ampm = date.getHours() < 12 ? "AM" : "PM";

  let minutes = formateT(date.getMinutes());
  let seconds = formateT(date.getSeconds());

  return (
    years +
    "-" +
    months +
    "-" +
    days +
    " " +
    hours +
    ":" +
    minutes +
    ":" +
    seconds +
    " " +
    ampm
  );
}

const promotion = async (req, res) => {
  try {
    let auth = req.cookies.auth;
    if (!auth) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }

    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite`, `roses_f`, `roses_f1`, `roses_today` FROM users WHERE `token` = ? ",
      [auth]
    );
    const [level] = await connection.query("SELECT * FROM level");

    if (!user) {
      return res.status(200).json({
        message: "Invalid user",
        status: false,
        timeStamp: timeNow,
      });
    }

    let userInfo = user[0];

    // Directly referred level-1 users

    let selectedData = [];
    let level2to6activeuser = 0;
    // let currentDate = new Date();

    // Subtract one day
    const previousDate = new Date();
    previousDate.setDate(previousDate.getDate() - 1);

    // Format the date as YYYY-MM-DD
    const currentDate = previousDate.toISOString().slice(0, 10);

    // Query to select today's deposits for each user
    const [promotion_data] = await connection.query(
      "SELECT * FROM `promotion_data` WHERE phone = ? AND date(date) = ? ",
      [userInfo.phone, currentDate]
    );

    const data = promotion_data[0] || {};

    return res.status(200).json({
      message: "Receive success",
      info: user,
      status: true,
      level1_count: data.direct_register || 0,
      totalDepositCount: data.direct_deposit_num || 0,
      totalDepositAmount: data.direct_deposit_amount || 0,
      firstDepositCount: data.direct_deposit_first || 0,
      level2_to_level6count: data.indirect_register || 0,
      level2_to_level6totalDepositCount: data.indirect_deposit_num || 0,
      level2_to_level6totalDepositAmount: data.indirect_deposit_amount || 0,
      level2_to_level6firstDepositCount: data.indirect_deposit_first || 0,
      total_downline_count: data.level2to6alltimeactive || 0,
      invite: {
        f1: data.levelonealltimeactive || 0,
        total_f: data.level2to6alltimeactive || 0,
      },
      currentDate: currentDate,
      timeStamp: timeNow,
    });
  } catch (error) {
    console.error("An error ommkk:", error);
    // You can handle the error here, such as logging it or throwing it further
    return res.status(200).json({
      message: error.message,
      status: false,
      timeStamp: timeNow,
    });
  }
};

const transactionHistory = async (req, res) => {
  try {
    let auth = req.cookies.auth;
    if (!auth) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }

    const [user] = await connection.query(
      "SELECT `phone` FROM users WHERE `token` = ? ",
      [auth]
    );

    // Implement pagination
    const limit = parseInt(req.query.limit) || 300; // Number of records per page
    const page = parseInt(req.query.page) || 1; // Current page number
    const offset = (page - 1) * limit;

    const data = await connection.query(
      'SELECT * FROM transaction_history WHERE phone = ? AND detail !="Agent Commission" ORDER BY id DESC LIMIT ? OFFSET ?',
      [user[0].phone, limit, offset]
    );

    const phone = user[0].phone;

    // await connection.query(
    //  "DELETE FROM `transaction_history` WHERE `phone` = ? AND `time` < DATE_SUB(NOW(), INTERVAL 1 MONTH)",
    //   [user[0].phone]
    // );

    // await connection.query(  "DELETE FROM `transaction` WHERE `phone` = ? AND `today` <  DATE_SUB(NOW(), INTERVAL 1 MONTH)",  [user[0].phone]);
    //   const sevenDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
    // await connection.query(  "DELETE FROM `roses` WHERE `phone` = ? AND time < ?",  [user[0].phone,sevenDaysAgo]);

    return res.status(200).send({
      success: true,
      message: "Get transaction history successfully",
      data: data[0],
      page: page,
      limit: limit,
    });
  } catch (error) {
    return res.status(500).send({
      success: false,
      message: "Server error",
    });
  }
};

const totalCommission = async (req, res) => {
  let auth = req.cookies.auth;
  if (!auth) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: Date.now(),
    });
  }

  try {
    const [user] = await connection.query(
      "SELECT `phone`, `code`, `invite`, `roses_f`, `roses_f1`, `roses_today` FROM users WHERE `token` = ?",
      [auth]
    );

    if (!user.length) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const userPhone = user[0].phone;

    // Calculate dates
    const previousDate = new Date();
    previousDate.setDate(previousDate.getDate() - 1);
    const currentDate = previousDate.toISOString().slice(0, 10);

    const startOfWeek = new Date();
    startOfWeek.setDate(startOfWeek.getDate() - 7);
    const weekStartDate = startOfWeek.toISOString().slice(0, 10);

    // Get yesterday's commission data
    const [promotionData] = await connection.query(
      "SELECT * FROM `promotion_data` WHERE phone = ? AND date(date) = ? ORDER BY `id` DESC",
      [userPhone, currentDate]
    );

    const yesterdayData = promotionData[0] || {};

    // Get weekly commission
    const [weeklyPromotionData] = await connection.query(
      "SELECT SUM(yesterday_commission) AS weekly_commission FROM `promotion_data` WHERE phone = ? AND date(date) BETWEEN ? AND ?",
      [userPhone, weekStartDate, currentDate]
    );

    const weeklyBalance = parseInt(
      weeklyPromotionData[0]?.weekly_commission || 0,
      10
    );

    // Get total commission for the user
    const [totalPromotionData] = await connection.query(
      "SELECT SUM(yesterday_commission) AS total_commission FROM `promotion_data` WHERE phone = ?",
      [userPhone]
    );

    const totalBalance = parseInt(
      totalPromotionData[0]?.total_commission || 0,
      10
    );
    const yesterdayBalance = parseInt(
      yesterdayData.yesterday_commission || 0,
      10
    );

    return res.status(200).json({
      success: true,
      message: "Transaction commissions retrieved successfully",
      totalBalance,
      yesterdayBalance,
      weekBalance: weeklyBalance,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const myTeam = async (req, res) => {
  let auth = req.cookies.auth;
  if (!auth) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }
  const [user] = await connection.query(
    "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ",
    [auth]
  );
  const [level] = await connection.query("SELECT * FROM level");
  if (!user) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }
  return res.status(200).json({
    message: "Receive success",
    level: level,
    info: user,
    status: true,
    timeStamp: timeNow,
  });
};

const listMyTeam = async (req, res) => {
  let auth = req.cookies.auth;
  if (!auth) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }
  try {
    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ",
      [auth]
    );
    if (!user) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }
    let userInfo = user[0];
    const [f1] = await connection.query(
      "SELECT `id_user`, `phone`, `code`, `invite`,`roses_f`, `rank`, `name_user`,`status`,`total_money`, `time` FROM users WHERE `invite` = ? ORDER BY id DESC",
      [userInfo.code]
    );
    const [mem] = await connection.query(
      "SELECT `id_user`, `phone`, `time` FROM users WHERE `invite` = ? ORDER BY id DESC LIMIT 100",
      [userInfo.code]
    );
    const [total_roses] = await connection.query(
      "SELECT `f1`,`invite`, `code`,`phone`,`time` FROM roses WHERE `invite` = ? ORDER BY id DESC LIMIT 100",
      [userInfo.code]
    );

    const selectedData = [];

    async function fetchUserDataByCode(code, depth = 1) {
      if (depth > 6) {
        return;
      }

      const [userData] = await connection.query(
        "SELECT `id_user`, `name_user`, `phone`, `code`, `invite`, `rank`, `total_money` FROM users WHERE `invite` = ?",
        [code]
      );
      if (userData.length > 0) {
        for (const user of userData) {
          const [turnoverData] = await connection.query(
            "SELECT `phone`, `daily_turn_over`, `total_turn_over` FROM turn_over WHERE `phone` = ?",
            [user.phone]
          );
          const [inviteCountData] = await connection.query(
            "SELECT COUNT(*) as invite_count FROM users WHERE `invite` = ?",
            [user.code]
          );
          const inviteCount = inviteCountData[0].invite_count;

          const userObject = {
            ...user,
            invite_count: inviteCount,
            user_level: depth,
            daily_turn_over: turnoverData[0]?.daily_turn_over || 0,
            total_turn_over: turnoverData[0]?.total_turn_over || 0,
          };

          selectedData.push(userObject);
          await fetchUserDataByCode(user.code, depth + 1);
        }
      }
    }

    await fetchUserDataByCode(userInfo.code);

    let newMem = [];
    mem.map((data) => {
      let objectMem = {
        id_user: data.id_user,
        phone:
          "91" + data.phone.slice(0, 1) + "****" + String(data.phone.slice(-4)),
        time: data.time,
      };

      return newMem.push(objectMem);
    });
    return res.status(200).json({
      message: "Receive success",
      f1: selectedData,
      f1_direct: f1,
      mem: newMem,
      total_roses: total_roses,
      status: true,
      timeStamp: timeNow,
    });
  } catch (e) {
    console.log(e);
  }
};
const wowpay = async (req, res) => {
  let auth = req.cookies.auth;
  let money = req.body.money;

  // Fetching the user's mobile number from the database using auth token

  // Your existing controller code here
};

const recharge = async (req, res) => {
  let auth = req.cookies.auth;
  let rechid = req.cookies.orderid;
  let money = req.body.amount;
  let type = req.body.type;
  let typeid = req.body.typeid;
  let utr = req.body.utr;
  let tab = req.body.tab;

  console.log("money",money);
  console.log("type",type);
  

  if (type != "cancel" && type != "submit" && type != "submitauto") {
    if (!auth || !money || money <= 9) {
      return res.status(200).json({
        message: "Minimum recharge $10",
        status: false,
        timeStamp: timeNow,
      });
    }
  }

  try {
    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite`,`isdemo` FROM users WHERE `token` = ?",
      [auth]
    );
    let userInfo = user[0];
    if (!user) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }
    if (userInfo.isdemo == 1) {
      let time = timerJoin2(Date.now());
      const date = new Date();

      let checkTime = timerJoin2(Date.now());
      let id_time =
        date.getUTCFullYear() +
        "" +
        date.getUTCMonth() +
        1 +
        "" +
        date.getUTCDate();
      let id_order =
        Math.floor(Math.random() * (99999999999999 - 10000000000000 + 1)) +
        10000000000000;
      // let vat = Math.floor(Math.random() * (2000 - 0 + 1) ) + 0;

      money = Number(money);
      let client_transaction_id = id_time + id_order;

      const sql = `INSERT INTO recharge SET
            id_order = ?,
            transaction_id = ?,
            phone = ?,
            money = ?,
            type = ?,
            status = ?,
            today = ?,
            url = ?,
            time = ?,
            isdemo=?,
            tab=?
            
            `;
      await connection.execute(sql, [
        client_transaction_id,
        "0",
        userInfo.phone,
        money,
        "demo",
        1,
        checkTime,
        "1",
        time,
        1,
        tab,
      ]);

      await connection.execute(
        "UPDATE users SET money = money + ? WHERE phone = ? ",
        [money, userInfo.phone]
      );
      return res.status(200).json({
        message: "Demo Amount is added",
        status: false,
        timeStamp: timeNow,
      });
    }
    if (type == "bank") {
      return res.status(200).json({
        message: "Order creation successful",
        pay: true,
        phone: userInfo.phone,
        orderid: client_transaction_id,
        status: true,
        timeStamp: timeNow,
      });
    }

    if (type == "submit") {
      const [utrcount] = await connection.query(
        "SELECT * FROM recharge WHERE utr = ? ",
        [utr]
      );
      if (utrcount.length == 0) {
        await connection.query(
          "UPDATE recharge SET utr = ?, userStatus=1 WHERE phone = ? AND id_order = ? AND status = ? ",
          [utr, userInfo.phone, typeid, 0]
        );
        return res.status(200).json({
          message: "Submit successful",
          status: true,
          timeStamp: timeNow,
        });
      } else {
        return res.status(200).json({
          message: "UTR already submitted",
          status: true,
          timeStamp: timeNow,
        });
      }
    }

    let time = timerJoin2(Date.now());
    const date = new Date();

    let checkTime = timerJoin2(Date.now());
    let id_time =
      date.getUTCFullYear() +
      "" +
      date.getUTCMonth() +
      1 +
      "" +
      date.getUTCDate();
    let id_order =
      Math.floor(Math.random() * (99999999999999 - 10000000000000 + 1)) +
      10000000000000;
    // let vat = Math.floor(Math.random() * (2000 - 0 + 1) ) + 0;

    money = Number(money);
    let client_transaction_id = id_time + id_order;

    const sql = `INSERT INTO recharge SET
        id_order = ?,
        transaction_id = ?,
        phone = ?,
        money = ?,
        type = ?,
        status = ?,
        today = ?,
        url = ?,
        time = ?,
        userStatus=?,
        tab=?
        
        `;
    await connection.execute(sql, [
      client_transaction_id,
      "0",
      userInfo.phone,
      money,
      type,
      0,
      checkTime,
      "0",
      time,
      0,
      tab,
    ]);
    return res.status(200).json({
      message: "Order creation successful",
      pay: true,
      orderid: client_transaction_id,
      status: true,
      timeStamp: timeNow,
    });
  } catch (e) {
    console.log(e);
  }
};

const cancelRecharge = async (req, res) => {
  try {
    let auth = req.cookies.auth;

    if (!auth) {
      return res.status(200).json({
        message: "Authorization is required to access this API!",
        status: false,
        timeStamp: timeNow,
      });
    }

    const [user] = await connection.query(
      "SELECT `phone`, `code`,`name_user`,`invite` FROM users WHERE `token` = ? ",
      [auth]
    );

    if (!user) {
      return res.status(200).json({
        message: "Authorization is required to access this API!",
        status: false,
        timeStamp: timeNow,
      });
    }

    let userInfo = user[0];

    const result = await connection.query(
      "DELETE FROM recharge WHERE phone = ? AND status = ?",
      [userInfo.phone, 0]
    );

    if (result.affectedRows > 0) {
      return res.status(200).json({
        message: "All the pending recharges has been deleted successfully!",
        status: true,
        timeStamp: timeNow,
      });
    } else {
      return res.status(200).json({
        message:
          "There was no pending recharges for this user or delete operation has been failed!",
        status: true,
        timeStamp: timeNow,
      });
    }
  } catch (error) {
    console.error("API error: ", error);
    return res.status(500).json({
      message: "API Request failed!",
      status: false,
      timeStamp: timeNow,
    });
  }
};

const addBank = async (req, res) => {
  let auth = req.cookies.auth;
  let name_bank = req.body.name_bank;
  let name_user = req.body.name_user;
  let stk = req.body.stk;
  let email = req.body.email;
  let sdt = req.body.sdt;
  let tinh = req.body.tinh;
  let chi_nhanh = req.body.usdt;

  let time = timerJoin2(Date.now());
  try {
    if (!auth || !name_bank || !name_user || !stk || !email || !tinh) {
      return res.status(200).json({
        message: "Please enter all field",
        status: false,
        timeStamp: timeNow,
      });
    }
    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ",
      [auth]
    );
    let userInfo = user[0];
    if (!user) {
      return res.status(200).json({
        message: "Invalid user",
        status: false,
        timeStamp: timeNow,
      });
    }
    const [user_bank] = await connection.query(
      "SELECT * FROM user_bank WHERE tinh = ? ",
      [tinh]
    );
    const [user_bank2] = await connection.query(
      "SELECT * FROM user_bank WHERE phone = ? ",
      [userInfo.phone]
    );

    if (tinh != userInfo.phone) {
      return res.status(200).json({
        message: "Invalid phone number",
        status: false,
      });
    }

    //   if (user_bank2[0]?.stk>=5) {
    //         return res.status(200).json({
    //             message: 'Bank Already updated',
    //             status: false,
    //         });
    //     }

    if (user_bank.length == 0 && user_bank2.length == 0) {
      const sql = `INSERT INTO user_bank SET 
        phone = ?,
        name_bank = ?,
        name_user = ?,
        stk = ?,
        email = ?,
        sdt = ?,
        tinh = ?,
        chi_nhanh=?,
        time = ?`;
      await connection.execute(sql, [
        userInfo.phone,
        name_bank,
        name_user,
        stk,
        email,
        sdt,
        tinh,
        sdt,
        time,
      ]);

      return res.status(200).json({
        message: "Successfully added bank",
        status: true,
        timeStamp: timeNow,
      });
      // } else if (user_bank.length == 0) {
      //     await connection.query('UPDATE user_bank SET tinh = ? WHERE phone = ? ', [tinh, userInfo.phone]);
      //     return res.status(200).json({
      //         message: 'KYC Already Done',
      //         status: false,
      //         timeStamp: timeNow,
      //     });
    } else if (user_bank2.length > 0) {
      await connection.query(
        "UPDATE user_bank SET name_bank = ?, name_user = ?, stk = ?, email = ?, sdt = ?, tinh = ?,chi_nhanh=?, time = ? WHERE phone = ?",
        [name_bank, name_user, stk, email, sdt, tinh, sdt, time, userInfo.phone]
      );
      return res.status(200).json({
        message: "your account is updated",
        status: true,
        timeStamp: timeNow,
      });
    }
  } catch (e) {
    console.log(e);
  }
};

const addUSDT = async (req, res) => {
  try {
    let auth = req.cookies.auth;
    let remarkType = req.body.remarkType;
    let sdt = req.body.sdt;

    // console.log("data",auth,remarkType,sdt);
    

    let time = timerJoin2(Date.now());

    if (!auth || !sdt || !remarkType) {
      return res.status(200).json({
        message: "Please enter all field",
        status: false,
        timeStamp: timeNow,
      });
    }
    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ",
      [auth]
    );

    console.log("user",user);
    
    let userInfo = user[0];
    if (!user) {
      return res.status(200).json({
        message: "Invalid user",
        status: false,
        timeStamp: timeNow,
      });
    }

    const [user_bank2] = await connection.query(
      "SELECT * FROM user_bank WHERE phone = ? ",
      [userInfo.phone]
    );

    
    
    if (sdt.length >= 0 && user_bank2.length == 0) {
      console.log("user_bank2",user_bank2);
      const sql = `INSERT INTO user_bank SET 
        phone = ?,
        name_bank = ?,
        name_user = ?,
        stk = ?,
        email = ?,
        sdt = ?,
        tinh = ?,
        chi_nhanh=?,
        remarkType=?,
        time = ?`;
      await connection.execute(sql, [
        userInfo.phone,
        "0",
        "0",
        "0",
        "0",
        sdt,
        "0",
        "0",
        remarkType,
        time,
      ]);

      return res.status(200).json({
        message: "Successfully added bank",
        status: true,
        timeStamp: timeNow,
      });
    } else if (user_bank2.length > 0) {
      await connection.query(
        "UPDATE user_bank SET sdt = ?,remarkType=? WHERE phone = ?",
        [sdt, remarkType, userInfo.phone]
      );
      return res.status(200).json({
        message: "your account is updated",
        status: true,
        timeStamp: timeNow,
      });
    }
  } catch (error) {
    console.error("Error :", error.message);
    res.status(500).json({ message: "Internal server error", status: false });
  }
};


const infoUserBank = async (req, res) => {
  let auth = req.cookies.auth;
  if (!auth) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }
  const [user] = await connection.query(
    "SELECT `phone`, `code`,`invite`, `money` FROM users WHERE `token` = ? ",
    [auth]
  );
  let userInfo = user[0];
  if (!user) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }
  try {
    function formateT(params) {
      let result = params < 10 ? "0" + params : params;
      return result;
    }

    function timerJoin(params = "", addHours = 0) {
      let date = "";
      if (params) {
        date = new Date(Number(params));
      } else {
        date = new Date();
      }

      date.setHours(date.getHours() + addHours);

      let years = formateT(date.getFullYear());
      let months = formateT(date.getMonth() + 1);
      let days = formateT(date.getDate());

      let hours = date.getHours() % 12;
      hours = hours === 0 ? 12 : hours;
      let ampm = date.getHours() < 12 ? "AM" : "PM";

      let minutes = formateT(date.getMinutes());
      let seconds = formateT(date.getSeconds());

      return (
        years +
        "-" +
        months +
        "-" +
        days +
        " " +
        hours +
        ":" +
        minutes +
        ":" +
        seconds +
        " " +
        ampm
      );
    }
    let date = new Date().getTime();
    let checkTime = timerJoin(date);
    const [recharge] = await connection.query(
      "SELECT * FROM recharge WHERE phone = ? AND status = 1",
      [userInfo.phone]
    );
    const [minutes_1] = await connection.query(
      "SELECT * FROM minutes_1 WHERE phone = ?",
      [userInfo.phone]
    );
    let total = 0;
    recharge.forEach((data) => {
      total += parseFloat(data.money);
    });
    let total2 = 0;
    minutes_1.forEach((data) => {
      total2 += parseFloat(data.money);
    });
    let fee = 0;
    minutes_1.forEach((data) => {
      fee += parseFloat(data.fee);
    });

    result = Math.max(result, 0);
    let result = 0;
    if (total - total2 > 0) result = total - total2 - fee;

    const [userBank] = await connection.query(
      "SELECT * FROM user_bank WHERE phone = ? ",
      [userInfo.phone]
    );
    return res.status(200).json({
      message: "Received successfully",
      datas: userBank,
      userInfo: user,
      result: result,
      status: true,
      timeStamp: timeNow,
    });
  } catch (e) {
    console.log(e);
  }
};

function timerJoin6(params = "", addHours = 0) {
  let date = params ? new Date(Number(params)) : new Date();
  if (addHours !== 0) {
    date.setHours(date.getHours() + addHours);
  }

  const options = {
    timeZone: "Asia/Kolkata", // Specify the desired time zone
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false, // 24-hour format
  };

  const formatter = new Intl.DateTimeFormat("en-GB", options);
  const parts = formatter.formatToParts(date);

  const getPart = (type) => parts.find((part) => part.type === type).value;

  const hour = parseInt(getPart("hour"), 10); // Convert to number

  // Allow only between 10 AM and 8 PM
  if (hour >= 10 && hour < 20) {
    return hour; // Return the current hour
  } else {
    return "Not Allowed";
  }
}

const withdrawal3 = async (req, res) => {
  let auth = req.cookies.auth;
  let type = req.body.type;
  let money = req.body.money;
  let password = req.body.password;

  //  return res.status(200).json({
  //     message: 'withdraw is current disable for 24 hour',
  //     status: false,
  //     timeStamp: timeNow,
  // })

  if (type === "USDT" && money < 10) {
    return res.status(200).json({
      message: "withdraw amount 10$ to 100,000$",
      status: false,
      timeStamp: timeNow,
    });
  }

  // let currentHour = timerJoin6(Date.now());
  // if(currentHour==="Not Allowed"){
  //     return res.status(200).json({
  //         message: 'India time 10AM to 8PM',
  //         status: false,
  //         timeStamp: timeNow,
  //     })
  // }

  const [user] = await connection.query(
    "SELECT * FROM users WHERE `token` = ? AND password = ?",
    [auth, md5(password)]
  );

  if (type === "BANK CARD" && money > 5000) {
    return res.status(200).json({
      message: "withdraw amount 110 to 5000",
      status: false,
      timeStamp: timeNow,
    });
  }

  // if(type==="BANK CARD"){
  //       return res.status(200).json({
  //             message: `INR DEPOSIT WITHDRAWAL STOP 🛑 FOR 7 DAY'S`,
  //             status: false,
  //             timeStamp: timeNow,
  //         })
  // }

  if (type === "USDT" && money > 100000) {
    return res.status(200).json({
      message: "withdraw amount 10$ to 100,000$",
      status: false,
      timeStamp: timeNow,
    });
  }

  let userInfo = user[0];

  if (userInfo.enableWithdraw === 1) {
    return res.status(200).json({
      message: "Compelete Withdraw your task with 5x then make withdrawal",
      status: false,
    });
  }

  try {
    if (user.length == 0) {
      return res.status(200).json({
        message: "Invalid user",
        status: false,
        timeStamp: timeNow,
      });
    }

    const date = new Date();
    let id_time =
      date.getUTCFullYear() +
      "" +
      date.getUTCMonth() +
      1 +
      "" +
      date.getUTCDate();
    let id_order =
      Math.floor(Math.random() * (99999999999999 - 10000000000000 + 1)) +
      10000000000000;

    let dates = timerJoin2(Date.now());
    let checkTime = timerJoin2(Date.now());

    function timerJoin4(params = "", addHours = 0) {
      let date = "";
      if (params) {
        date = new Date(Number(params));
      } else {
        date = new Date();
      }

      date.setHours(date.getHours() + addHours);

      let years = formateT(date.getFullYear());
      let months = formateT(date.getMonth() + 1);
      let days = formateT(date.getDate());

      let hours = date.getHours() % 12;
      hours = hours === 0 ? 12 : hours;

      let minutes = formateT(date.getMinutes());
      let seconds = formateT(date.getSeconds());

      return years + "-" + months + "-" + days;
    }

    let checkTime4 = timerJoin4(Date.now());

    const [recharge] = await connection.query(
      "SELECT * FROM recharge WHERE phone = ? AND status = 1",
      [userInfo.phone]
    );
    const [minutes_1] = await connection.query(
      "SELECT * FROM minutes_1 WHERE phone = ?",
      [userInfo.phone]
    );
    let total = 0;
    recharge.forEach((data) => {
      total += parseFloat(data.money);
    });
    let total2 = 0;
    minutes_1.forEach((data) => {
      total2 += parseFloat(data.money);
    });
    let result = 0;
    if (total - total2 > 0) result = total - total2;
    result = Math.max(result, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Set time to 00:00:00.000
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1); // Set to tomorrow
    const [user_bank] = await connection.query(
      "SELECT * FROM user_bank WHERE `phone` = ?",
      [userInfo.phone]
    );
    let needbet = userInfo.recharge;

    const [withdraw] = await connection.query(
      "SELECT * FROM withdraw WHERE `phone` = ? AND DATE(today)=?",
      [userInfo.phone, checkTime4]
    );

    if (userInfo.isdemo == 1) {
      let infoBank = user_bank[0];

      const sql = `INSERT INTO withdraw SET 
                            id_order = ?,
                            phone = ?,
                            money = ?,
                            stk = ?,
                            sdt = ?,
                            type=?,
                            usdt=?,
                            name_bank = ?,
                            ifsc = ?,
                            name_user = ?,
                            status = ?,
                            today = ?,
                            time = ?,
                            isdemo=?`;
      await connection.execute(sql, [
        id_time + "" + id_order,
        userInfo.phone,
        money,
        "demo",
        "demo",
        "demo",
        "demo",
        "demo",
        "demo",
        "demo",
        "1",
        checkTime,
        dates,
        1,
      ]);

      await connection.execute(
        "UPDATE users SET money = money - ? WHERE phone = ? ",
        [money, userInfo.phone]
      );
      return res.status(200).json({
        message: "Withdrawal successful",
        status: true,
        money: userInfo.money - money,
        timeStamp: timeNow,
      });
    }

    //  if (money) {
    //     return res.status(200).json({
    //         message: 'Withdrawal Stop for 24 Hours our team works for fast withdrawal instant within 20 to 30 minutes in your bank cart ',
    //         status: false,
    //         timeStamp: timeNow,
    //     })
    // }

    if (user_bank.length != 0) {
      if (withdraw.length < 2) {
        if (userInfo.money - money >= 0) {
          if (needbet == 0) {
            let infoBank = user_bank[0];

            const sql = `INSERT INTO withdraw SET 
                            id_order = ?,
                            phone = ?,
                            money = ?,
                            stk = ?,
                            sdt = ?,
                            type=?,
                            usdt=?,
                            name_bank = ?,
                            ifsc = ?,
                            name_user = ?,
                            status = ?,
                            today = ?,
                            time = ?`;
            await connection.execute(sql, [
              id_time + "" + id_order,
              userInfo.phone,
              money,
              infoBank.stk,
              infoBank.sdt,
              type,
              infoBank.chi_nhanh,
              infoBank.name_bank,
              infoBank.email,
              infoBank.name_user,
              0,
              checkTime,
              dates,
            ]);

            await connection.execute(
              "UPDATE users SET money = money - ? WHERE phone = ? ",
              [money, userInfo.phone]
            );
            return res.status(200).json({
              message: "Withdrawal successful",
              status: true,
              money: userInfo.money - money,
              timeStamp: timeNow,
            });
          } else {
            return res.status(200).json({
              message: "The total bet is not enough to fulfill the request",
              status: false,
              result: result,
              timeStamp: timeNow,
            });
          }
        } else {
          return res.status(200).json({
            message: "The balance is not enough to fulfill the request",
            status: false,
            timeStamp: timeNow,
          });
        }
      } else {
        return res.status(200).json({
          message: "You can only make 2 withdrawals  request per day",
          status: false,
          timeStamp: timeNow,
        });
      }
    } else {
      return res.status(200).json({
        message: "Please link your bank first",
        status: false,
        timeStamp: timeNow,
      });
    }
  } catch (e) {
    console.log(e);
  }
};

const transfer = async (req, res) => {
  let auth = req.cookies.auth;
  let amount = req.body.amount;
  let receiver_phone = req.body.phone;
  const date = new Date();
  // let id_time = date.getUTCFullYear() + '' + (date.getUTCMonth() + 1) + '' + date.getUTCDate();
  let id_order =
    Math.floor(Math.random() * (99999999999999 - 10000000000000 + 1)) +
    10000000000000;
  let time = timerJoin2(Date.now());
  let client_transaction_id = id_order;

  const [user] = await connection.query(
    "SELECT `phone`,`money`, `code`,`invite` FROM users WHERE `token` = ? ",
    [auth]
  );
  let userInfo = user[0];
  let sender_phone = userInfo.phone;
  let sender_money = parseInt(userInfo.money);
  if (!user) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }

  try {
    function formateT(params) {
      let result = params < 10 ? "0" + params : params;
      return result;
    }

    function timerJoin(params = "", addHours = 0) {
      let date = "";
      if (params) {
        date = new Date(Number(params));
      } else {
        date = new Date();
      }

      date.setHours(date.getHours() + addHours);

      let years = formateT(date.getFullYear());
      let months = formateT(date.getMonth() + 1);
      let days = formateT(date.getDate());

      let hours = date.getHours() % 12;
      hours = hours === 0 ? 12 : hours;
      let ampm = date.getHours() < 12 ? "AM" : "PM";

      let minutes = formateT(date.getMinutes());
      let seconds = formateT(date.getSeconds());

      return (
        years +
        "-" +
        months +
        "-" +
        days +
        " " +
        hours +
        ":" +
        minutes +
        ":" +
        seconds +
        " " +
        ampm
      );
    }

    let dates = new Date().getTime();
    let checkTime = timerJoin(dates);
    const [recharge] = await connection.query(
      "SELECT * FROM recharge WHERE phone = ? AND status = 1 ",
      [userInfo.phone]
    );
    const [minutes_1] = await connection.query(
      "SELECT * FROM minutes_1 WHERE phone = ? ",
      [userInfo.phone]
    );
    let total = 0;
    recharge.forEach((data) => {
      total += data.money;
    });
    let total2 = 0;
    minutes_1.forEach((data) => {
      total2 += data.money;
    });

    let result = 0;
    if (total - total2 > 0) result = total - total2;

    // console.log('date:', result);
    if (result == 0) {
      if (sender_money >= amount) {
        let [receiver] = await connection.query(
          "SELECT * FROM users WHERE `phone` = ?",
          [receiver_phone]
        );
        if (receiver.length === 1 && sender_phone !== receiver_phone) {
          let money = sender_money - amount;
          let total_money = amount + receiver[0].total_money;
          // await connection.query('UPDATE users SET money = ? WHERE phone = ?', [money, sender_phone]);
          // await connection.query(`UPDATE users SET money = money + ? WHERE phone = ?`, [amount, receiver_phone]);
          const sql =
            "INSERT INTO balance_transfer (sender_phone, receiver_phone, amount) VALUES (?, ?, ?)";
          await connection.execute(sql, [sender_phone, receiver_phone, amount]);
          const sql_recharge =
            "INSERT INTO recharge (id_order, transaction_id, phone, money, type, status, today, url, time) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
          await connection.execute(sql_recharge, [
            client_transaction_id,
            0,
            receiver_phone,
            amount,
            "wallet",
            0,
            checkTime,
            0,
            time,
          ]);

          return res.status(200).json({
            message: `Requested ${amount} sent successfully`,
            status: true,
            timeStamp: timeNow,
          });
        } else {
          return res.status(200).json({
            message: `${receiver_phone} is not a valid user mobile number`,
            status: false,
            timeStamp: timeNow,
          });
        }
      } else {
        return res.status(200).json({
          message: "Your balance is not enough",
          status: false,
          timeStamp: timeNow,
        });
      }
    } else {
      return res.status(200).json({
        message: "The total bet is not enough to fulfill the request",
        status: false,
        timeStamp: timeNow,
      });
    }
  } catch (e) {
    console.log(e);
  }
};

// get transfer balance data
const transferHistory = async (req, res) => {
  let auth = req.cookies.auth;

  const [user] = await connection.query(
    "SELECT `phone`,`money`, `code`,`invite` FROM users WHERE `token` = ? ",
    [auth]
  );
  let userInfo = user[0];
  if (!user) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }
  const [history] = await connection.query(
    "SELECT * FROM balance_transfer WHERE sender_phone = ?",
    [userInfo.phone]
  );
  const [receive] = await connection.query(
    "SELECT * FROM balance_transfer WHERE receiver_phone = ?",
    [userInfo.phone]
  );
  if (receive.length > 0 || history.length > 0) {
    return res.status(200).json({
      message: "Success",
      receive: receive,
      datas: history,
      status: true,
      timeStamp: timeNow,
    });
  }
};

const generateQRCode = async (data) => {
  try {
    let qrCodeDataURL = await QRCode.toDataURL(data);
    //   console.log("QR Code generated successfully.");
    return qrCodeDataURL;
  } catch (err) {
    console.error("Error generating QR code:", err);
  }
};

const recharge2 = async (req, res) => {
  let auth = req.cookies.auth;
  let money = req.body.money;
  if (!auth) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }

  try {
    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ",
      [auth]
    );
    let userInfo = user[0];
    if (!user) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }
    const [recharge] = await connection.query(
      "SELECT * FROM recharge WHERE phone = ? AND status = ? ORDER BY id DESC LIMIT 1",
      [userInfo.phone, 0]
    );

    const [bank_recharge] = await connection.query(
      "SELECT * FROM bank_recharge"
    );

    const upiUrl1 = `upi://pay?pa=${bank_recharge[0]?.stk}&pn="bdg"&am=${recharge[0].money}`;
    const qrcode1 = await generateQRCode(upiUrl1);

    const upiUrl2 = `upi://pay?pa=${bank_recharge[0]?.upi2}&pn="bdg"&am=${recharge[0].money}`;
    const qrcode2 = await generateQRCode(upiUrl2);
    const upiUrl3 = `upi://pay?pa=${bank_recharge[0]?.upi3}&pn="bdg"&am=${recharge[0].money}`;
    const qrcode3 = await generateQRCode(upiUrl3);

    if (recharge.length != 0) {
      return res.status(200).json({
        message: "Received successfully",
        datas: recharge[0],
        infoBank: bank_recharge,
        qrcode1: qrcode1,
        qrcode2: qrcode2,
        qrcode3: qrcode3,
        status: true,
        timeStamp: timeNow,
      });
    } else {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }
  } catch (err) {
    return res.status(200).json({
      message: "Failed",
      status: false,
    });
  }
};

const listRecharge = async (req, res) => {
  let auth = req.cookies.auth;
  if (!auth) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }
  const [user] = await connection.query(
    "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ",
    [auth]
  );
  let userInfo = user[0];
  if (!user) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }
  const [recharge] = await connection.query(
    "SELECT * FROM recharge WHERE phone = ? ORDER BY id DESC ",
    [userInfo.phone]
  );
  return res.status(200).json({
    message: "Receive success",
    datas: recharge,
    status: true,
    timeStamp: timeNow,
  });
};

const search = async (req, res) => {
  let auth = req.cookies.auth;
  let phone = req.body.phone;
  if (!auth) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }
  try {
    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite`, `level` FROM users WHERE `token` = ? ",
      [auth]
    );
    if (user.length == 0) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }
    let userInfo = user[0];
    if (userInfo.level == 1) {
      const [users] = await connection.query(
        `SELECT * FROM users WHERE phone = ? ORDER BY id DESC `,
        [phone]
      );
      return res.status(200).json({
        message: "Receive success",
        datas: users,
        status: true,
        timeStamp: timeNow,
      });
    } else if (userInfo.level == 2) {
      const [users] = await connection.query(
        `SELECT * FROM users WHERE phone = ? ORDER BY id DESC `,
        [phone]
      );
      if (users.length == 0) {
        return res.status(200).json({
          message: "Receive success",
          datas: [],
          status: true,
          timeStamp: timeNow,
        });
      } else {
        if (users[0].ctv == userInfo.phone) {
          return res.status(200).json({
            message: "Receive success",
            datas: users,
            status: true,
            timeStamp: timeNow,
          });
        } else {
          return res.status(200).json({
            message: "Failed",
            status: false,
            timeStamp: timeNow,
          });
        }
      }
    } else {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }
  } catch (e) {
    console.log(e);
  }
};

const downlinerecharge = async (req, res) => {
  return res.status(200).json({
    message: "Failed",
    status: false,
    timeStamp: new Date().getTime(),
  });

  let auth = req.cookies.auth;

  const date = new Date().toISOString().slice(0, 10);

  if (!auth) {
  }
  try {
    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ?",
      [auth]
    );
    if (!user) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: new Date().getTime(),
      });
    }

    let userInfo = user[0];

    const selectedData = [];

    async function fetchUserDataByCode(code, depth = 1) {
      if (depth > 6) {
        return;
      }

      const [userData] = await connection.query(
        "SELECT `id_user`, `name_user`, `phone`, `code`, `invite`, `rank`, `total_money`, `time` FROM users WHERE `invite` = ?",
        [code]
      );
      if (userData.length > 0) {
        for (const user of userData) {
          const userObject = {
            ...user,
            level: depth,
          };

          selectedData.push(userObject);
          await fetchUserDataByCode(user.code, depth + 1);
        }
      }
    }

    await fetchUserDataByCode(userInfo.code);

    const rechargeData_record = [];
    let total_recharge_count = 0;
    let total_recharge_amount = 0;
    let total_bet_count = 0;
    let total_bet_amount = 0;
    let total_first_recharge_count = 0;
    let better_number = 0;
    let totalCommsionsAmount = 0;

    async function fetchUserRechargeByCode(date) {
      for (let i = 0; i < selectedData.length; i++) {
        try {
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
            [
              selectedData[i].phone,
              date,
              selectedData[i].phone,
              date,
              selectedData[i].phone,
              date,
            ]
          );

          const [rechargeRecord] = await connection.query(
            `
                      SELECT IFNULL(SUM(\`money\`), 0) as grand_total_money 
                      FROM \`recharge\` 
                      WHERE \`phone\` = ? AND \`status\` = 1 AND DATE(\`today\`) = ?
                      `,
            [selectedData[i].phone, date]
          );

          const [deposits] = await connection.query(
            `
                      SELECT \`id\`, \`id_order\`, \`transaction_id\`, \`utr\`, \`phone\`, \`money\`, \`type\`, \`status\`, \`today\`, \`url\`, \`time\` 
                      FROM \`recharge\` 
                      WHERE \`phone\` = ? AND \`status\` = 1 AND DATE(\`today\`) = ?
                      `,
            [selectedData[i].phone, date]
          );

          const [userCombinedTotal_count] = await connection.query(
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
            [
              selectedData[i].phone,
              date,
              selectedData[i].phone,
              date,
              selectedData[i].phone,
              date,
            ]
          );

          const [commsions] = await connection.query(
            "SELECT SUM(`commission`) AS total_subordinatedata_amount, `date` FROM `subordinatedata` WHERE `phone` = ? AND DATE(`date`) = ?",
            [selectedData[i].phone, date]
          );

          const totalCommsionsAmount =
            commsions[0].total_subordinatedata_amount !== null
              ? commsions[0].total_subordinatedata_amount
              : 0;

          const rowCount = userCombinedTotal_count[0].row_count;
          total_bet_count += rowCount;
          deposits.forEach((deposit) => {
            total_recharge_amount += parseFloat(deposit.money);
          });

          if (deposits.length > 0) {
            total_first_recharge_count += 1;
          }

          const grandTotalMoney = userCombinedTotal[0].grand_total_money;
          const grandRechargeTotalMoney = rechargeRecord[0].grand_total_money;

          if (grandTotalMoney > 0) {
            better_number += 1;
          }

          total_recharge_count += deposits.length;
          total_bet_amount += parseFloat(grandTotalMoney);

          //   const date = new Date(String(selectedData[i].time));

          //   // Format the date as 'YYYY-MM-DDTHH:mm:ss.sssZ'
          //   const formattedDate = date.toISOString();

          const userObject = {
            totalBetAmount: grandTotalMoney,
            totalRechargeAmount: grandRechargeTotalMoney,
            totalCommsionsAmount: totalCommsionsAmount,
            userLevel: selectedData[i].level,
            userId: selectedData[i].id_user,
            dates: selectedData[i]?.time,
          };

          rechargeData_record.push(userObject);
        } catch (error) {
          console.error("Error fetching data:", error);
          return res.status(500).json({
            message: error.message,
            status: true,
            timeStamp: new Date().getTime(),
          });
        }
      }
    }

    // Function to mask phone number
    function maskPhoneNumber(phone) {
      // Assuming the phone number has 10 digits
      if (phone.length === 10) {
        // Masking logic: Keeping first four digits, masking rest, and keeping last three digits
        return phone.substring(0, 4) + "****" + phone.substring(7);
      } else {
        // If phone number doesn't match expected format, return as it is
        return phone;
      }
    }

    await fetchUserRechargeByCode(date);

    return res.status(200).json({
      message: "Success",
      status: true,
      timeStamp: new Date().getTime(),
      total_first_recharge_count: total_first_recharge_count,
      total_recharge_count: total_recharge_count,
      total_recharge_amount: total_recharge_amount,
      total_bet_count: total_bet_count,
      total_bet_amount: total_bet_amount,
      better_number: better_number,
      datas: rechargeData_record,
    });
  } catch (e) {
    console.log(e);
  }
};

const fetchPromotionData = async (req, res) => {
  const date = new Date(new Date().setDate(new Date().getDate() - 1))
    .toISOString()
    .slice(0, 10);

  const auth = req.query.uid;

  if (!auth) {
    return res.status(401).send(`
      <html>
        <body>
          <h1>Unauthorized</h1>
          <p>Please provide a valid user ID (uid) to access this page.</p>
        </body>
      </html>
    `);
  }

  try {
    const [user] = await connection.query(
      "SELECT `phone`, `code` FROM users WHERE `id_user` = ?",
      [auth]
    );

    if (!user.length) {
      return res.status(404).send(`
        <html>
          <body>
            <h1>User Not Found</h1>
            <p>No user found with the provided ID.</p>
          </body>
        </html>
      `);
    }

    const userInfo = user[0];
    const currentDate = new Date();
    currentDate.setDate(currentDate.getDate() - 1);
    const formattedDate = currentDate.toISOString().slice(0, 10);
    const timeNow = new Date().toLocaleString();

    const [promotion_data] = await connection.query(
      "SELECT * FROM `promotion_data` WHERE phone = ? AND date(date) = ?",
      [userInfo.phone, formattedDate]
    );

    const data = promotion_data[0] || {};

    let htmlContent = `
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; }
            h1 { color: #2c3e50; }
            h2 { color: #34495e; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ccc; padding: 8px; text-align: center; }
            th { background-color: #f4f4f4; }
          </style>
        </head>
        <body>
          <h1>Promotion Data for ${userInfo.phone} (${formattedDate})</h1>
          <h2>Promotion Details</h2>
          <form action="https://admin.bdg-club.vip/api/webapi/downlinerecharge/fetchPromotionData" method="get">
            <label for="uid">User ID (UID):</label>
            <input type="text" id="uid" name="uid" required>
            <input type="submit" value="Search">
          </form>
          <table>
            <tr><th>Total First Recharge Count</th><td>${
              data.direct_deposit_first || 0
            }</td></tr>
            <tr><th>Total Recharge Count</th><td>${
              data.direct_deposit_num || 0
            }</td></tr>
            <tr><th>Total Recharge Amount</th><td>${
              data.direct_deposit_amount || 0
            }</td></tr>
            <tr><th>Total Bet Count</th><td>${
              data.indirect_deposit_num || 0
            }</td></tr>
            <tr><th>Total Bet Amount</th><td>${
              data.indirect_deposit_amount || 0
            }</td></tr>
            <tr><th>Better Number</th><td>${
              data.indirect_register || 0
            }</td></tr>
          </table>
          <h2>Level Totals</h2>
          <table>
            <thead>
              <tr>
                <th>Level</th>
                <th>Total Bet Count</th>
                <th>Total Recharge Count</th>
                <th>Total Bet Amount</th>
                <th>Total Recharge Amount</th>
                <th>Total First Recharge Count</th>
                <th>Better Number</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Level 1</td>
                <td>${data.levelonealltimeactive || 0}</td>
                <td>${data.direct_deposit_num || 0}</td>
                <td>${data.indirect_deposit_amount || 0}</td>
                <td>${data.direct_deposit_amount || 0}</td>
                <td>${data.direct_deposit_first || 0}</td>
                <td>${data.indirect_register || 0}</td>
              </tr>
              <tr>
                <td>Level 2-6</td>
                <td>${data.level2to6alltimeactive || 0}</td>
                <td>${data.indirect_deposit_num || 0}</td>
                <td>${data.indirect_deposit_amount || 0}</td>
                <td>${data.indirect_deposit_first || 0}</td>
                <td>${data.level2to6alltimeactive || 0}</td>
                <td>${data.levelonealltimeactive || 0}</td>
              </tr>
            </tbody>
          </table>
          <p>Data retrieved on: ${timeNow}</p>
        </body>
      </html>`;

    return res.status(200).send(htmlContent);
  } catch (error) {
    console.error("Error fetching promotion data:", error);
    return res.status(500).send(`
      <html>
        <body>
          <h1>Error</h1>
          <p>An error occurred while fetching the promotion data. Please try again later.</p>
        </body>
      </html>
    `);
  }
};

const fetchPromotionDataUser = async (req, res) => {
  const { date } = req.body;
  const auth = req.cookies.auth;

  if (!auth) {
    return res.status(401).json({
      message: "Unauthorized",
      status: false,
      timeStamp: new Date().getTime(),
    });
  }

  try {
    const [user] = await connection.query(
      "SELECT `phone`, `code` FROM users WHERE `token` = ?",
      [auth]
    );

    if (!user.length) {
      return res.status(401).json({
        message: "Unauthorized user",
        status: false,
        timeStamp: new Date().getTime(),
      });
    }

    const userInfo = user[0];

    const [promotionData] = await connection.query(
      "SELECT total_first_recharge_count, total_recharge_count, total_recharge_amount, total_bet_count, total_bet_amount, better_number, downline_user FROM downline_summary WHERE phone = ? AND date = ? ORDER BY `id` DESC LIMIT 1",
      [userInfo.phone, date]
    );

    if (!promotionData.length) {
      return res.status(401).json({
        message: "promotionData not Found",
        status: false,
        timeStamp: new Date().getTime(),
      });
    }

    const downlineUserData = JSON.parse(promotionData[0].downline_user || "[]");
    const userIds = downlineUserData.map((user) => user.userId);

    if (!userIds.length) {
      return res.status(401).json({
        message: "no user Found downdline",
        status: false,
        timeStamp: new Date().getTime(),
      });
    }

    const [downlineRecharges] = await connection.query(
      `SELECT userId, totalBetAmount, totalRechargeAmount, deposits_count, bet_count, dates, DATE(dates) AS formatdate FROM downline_recharges WHERE userId IN (?) AND DATE(dates) = ? AND (totalBetAmount > 0 OR totalRechargeAmount > 0)`,
      [userIds, date]
    );

    const [level] = await connection.query("SELECT * FROM level");

    // Check if level data contains the required rows

    const commissionRates = {
      1: level[0]?.f1 / 100 || 0,
      2: level[1]?.f1 / 100 || 0,
      3: level[2]?.f1 / 100 || 0,
      4: level[3]?.f1 / 100 || 0,
      5: level[4]?.f1 / 100 || 0,
      6: level[5]?.f1 / 100 || 0,
    };

    const downlineUserMap = Object.fromEntries(
      downlineUserData.map((user) => [user.userId, user.level])
    );

    const commissions = downlineRecharges.map((user) => {
      const level = downlineUserMap[user.userId] || 0;
      const commission = user.totalBetAmount * (commissionRates[level] || 0);
      return {
        userId: user.userId,
        level: level,
        totalBetAmount: user.totalBetAmount,
        totalRechargeAmount: user.totalRechargeAmount,
        dates: user.formatdate,
        commission: commission.toFixed(2),
      };
    });

    const levelTotals = downlineRecharges.reduce((acc, user) => {
      const level = downlineUserMap[user.userId] || 0;
      if (!acc[level]) {
        acc[level] = {
          totalBetAmount: 0,
          totalRechargeAmount: 0,
          total_bet_count: 0,
          total_recharge_count: 0,
          total_first_recharge_count: 0,
          better_number: 0,
        };
      }
      acc[level].total_bet_count += parseFloat(user.bet_count) || 0;
      acc[level].total_recharge_count += parseFloat(user.deposits_count) || 0;
      acc[level].totalBetAmount += parseFloat(user.totalBetAmount) || 0;
      acc[level].totalRechargeAmount +=
        parseFloat(user.totalRechargeAmount) || 0;

      if (parseFloat(user.deposits_count) > 0)
        acc[level].total_first_recharge_count++;
      if (parseFloat(user.totalBetAmount) > 0) acc[level].better_number++;

      return acc;
    }, {});

    const { downline_user, ...cleanPromotionData } = promotionData[0];

    // for (const [level, totals] of Object.entries(levelTotals)) {
    //   htmlContent += `
    //     <tr>
    //       <td>${level}</td>
    //       <td>${totals.total_bet_count}</td>
    //       <td>${totals.total_recharge_count}</td>
    //       <td>${totals.totalBetAmount}</td>
    //       <td>${totals.totalRechargeAmount}</td>
    //       <td>${totals.total_first_recharge_count}</td>
    //       <td>${totals.better_number}</td>
    //     </tr>`;
    // }

    return res.status(200).send({
      data: cleanPromotionData,
      levelData: levelTotals,
      status: true,
      message: "get promotion data",
      userData: commissions,
    });
  } catch (error) {
    console.error("Error fetching promotion data:", error);
    return res.status(401).json({
      message: "Internal server error",
      status: false,
      timeStamp: new Date().getTime(),
    });
  }
};

const getCurrentFormattedDate = () => {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  const options = {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  };
  const formattedDate = new Intl.DateTimeFormat("en-CA", options).format(date); // 'en-CA' gives YYYY-MM-DD format
  return formattedDate;
};

const downlinerecharge_new = async (req, res) => {
  const date = getCurrentFormattedDate();

  //  const [allUsers] = await connection.query('SELECT `id` FROM users');
  const [allUsers] = await connection.query(
    "SELECT `id` FROM users WHERE DATE(login_at) BETWEEN DATE_SUB(CURDATE(), INTERVAL 1 MONTH) AND CURDATE()"
  );

  for (let ui of allUsers) {
    try {
      let auth = ui.id;
      //   let auth=14080
      console.log("auth ui", auth);

      if (!auth) {
        return res.status(401).json({
          message: "Unauthorized",
          status: false,
          timeStamp: new Date().getTime(),
        });
      }

      const [user] = await connection.query(
        "SELECT `phone`, `code`, `invite` FROM users WHERE `id` = ?",
        [auth]
      );

      if (!user.length) {
        return res.status(404).json({
          message: "User not found",
          status: false,
          timeStamp: new Date().getTime(),
        });
      }

      const userInfo = user[0];

      const [selectedData] = await connection.query(
        `WITH RECURSIVE downline AS (
             SELECT id_user, name_user, phone, code, invite, time, 1 AS level
             FROM users
             WHERE invite = ?
             UNION ALL
             SELECT u.id_user, u.name_user, u.phone, u.code, u.invite, u.time, d.level + 1
             FROM users u
             INNER JOIN downline d ON u.invite = d.code
             WHERE d.level < 6
           )
           SELECT * FROM downline`,
        [userInfo.code]
      );

      // Skip if no downline users are found
      if (!selectedData.length) {
        console.log(
          `No downline users found for invite code: ${userInfo.code}. Skipping...`
        );
        continue; // Skip to the next user
      }

      const userIds = selectedData.map((user) => user.id_user);
      const [existingRecords] =
        userIds.length > 0
          ? await connection.query(
              `SELECT userId, totalBetAmount, totalRechargeAmount, deposits_count, bet_count
               FROM downline_recharges
               WHERE userId IN (?) AND date(dates) = ?`,
              [userIds, date]
            )
          : [];

      const existingMap = new Map(
        existingRecords.map((record) => [record.userId, record])
      );

      let total_first_recharge_count = 0;
      let total_recharge_count = 0;
      let total_recharge_amount = 0;
      let total_bet_count = 0;
      let total_bet_amount = 0;
      let better_number = 0;

      const rechargeData_record = [];
      const downline_user = selectedData.map((user) => ({
        userId: user.id_user,
        level: user.level,
      }));

      const newRecords = [];

      for (const user of selectedData) {
        const existingRecord = existingMap.get(user.id_user);

        if (existingRecord) {
          total_bet_count += existingRecord.bet_count;
          total_recharge_amount += parseFloat(
            existingRecord.totalRechargeAmount
          );
          if (existingRecord.deposits_count > 0) total_first_recharge_count++;
          if (existingRecord.totalBetAmount > 0) better_number++;
          total_recharge_count += existingRecord.deposits_count;
          total_bet_amount += parseFloat(existingRecord.totalBetAmount);

          //await commissions_send(user.id_user, parseFloat(existingRecord.totalBetAmount));

          rechargeData_record.push({
            totalBetAmount: existingRecord.totalBetAmount,
            totalRechargeAmount: existingRecord.totalRechargeAmount,
            userId: user.id_user,
            dates: date,
            level: user.level,
          });
        } else if (
          !newRecords.some((record) => record.id_user === user.id_user)
        ) {
          newRecords.push(user);
        }
      }

      if (newRecords.length) {
        const phones = newRecords.map((user) => user.phone);

        const [combinedData] = await connection.query(
          `SELECT phone,
                    SUM(IFNULL(money, 0)) AS grand_total_money,
                    COUNT(*) AS row_count
             FROM (
               SELECT phone, money, today AS date FROM minutes_1 WHERE phone IN (?) AND DATE(today) = ? AND isdemo = 0
               UNION ALL
               SELECT phone, money, bet_data AS date FROM result_k3 WHERE phone IN (?) AND DATE(bet_data) = ? 
               UNION ALL
               SELECT phone, money, bet_data AS date FROM result_5d WHERE phone IN (?) AND DATE(bet_data) = ? 
             ) combined_table
             GROUP BY phone`,
          [phones, date, phones, date, phones, date]
        );

        const phoneMap = new Map(
          combinedData.map((record) => [record.phone, record])
        );

        for (const user of newRecords) {
          const record = phoneMap.get(user.phone) || {
            grand_total_money: 0,
            row_count: 0,
          };

          const [rechargeRecord] = await connection.query(
            `SELECT IFNULL(SUM(money), 0) AS grand_total_money
               FROM recharge
               WHERE phone = ? AND status = 1 AND DATE(today) = ? AND isdemo = 0`,
            [user.phone, date]
          );

          const [deposits] = await connection.query(
            `
                SELECT COUNT(*) AS row_count
                FROM \`recharge\` 
                WHERE \`phone\` = ? AND \`status\` = 1 AND DATE(\`today\`) = ? AND isdemo = 0
                `,
            [user.phone, date]
          );

          const rechargeAmount = parseFloat(
            rechargeRecord[0].grand_total_money || 0
          );

          total_bet_count += record.row_count;
          total_recharge_amount += rechargeAmount;
          if (rechargeAmount > 0) total_first_recharge_count++;
          if (record.grand_total_money > 0) better_number++;
          total_recharge_count += deposits[0].row_count;
          total_bet_amount += parseFloat(record.grand_total_money);

          await connection.query(
            `INSERT INTO downline_recharges (userId, totalBetAmount, totalRechargeAmount, deposits_count, bet_count, dates)
              VALUES (?, ?, ?, ?, ?, ?)`,
            [
              user.id_user,
              record.grand_total_money,
              rechargeAmount,
              deposits[0].row_count,
              record.row_count,
              date,
            ]
          );

          //await commissions_send(user.id_user, parseFloat(record.grand_total_money));

          rechargeData_record.push({
            totalBetAmount: record.grand_total_money,
            totalRechargeAmount: rechargeAmount,
            userId: user.id_user,
            dates: user.time,
            level: user.level,
          });
        }
      }

      // First, check if the record with the given phone exists
      const [existingRecord] = await connection.query(
        `SELECT * FROM downline_summary WHERE phone = ? AND DATE(date) = ?`,
        [userInfo.phone, date]
      );

      // Now check if the record exists
      if (existingRecord.length > 0) {
        // If the record exists, perform the update
        await connection.query(
          `UPDATE downline_summary
             SET 
               total_first_recharge_count = ?, 
               total_recharge_count = ?, 
               total_recharge_amount = ?, 
               total_bet_count = ?, 
               total_bet_amount = ?, 
               better_number = ?, 
               downline_user = ?, 
               date = ?
             WHERE phone = ? AND DATE(date) = ?`,
          [
            total_first_recharge_count,
            total_recharge_count,
            total_recharge_amount,
            total_bet_count,
            total_bet_amount,
            better_number,
            JSON.stringify(downline_user),
            date,
            userInfo.phone,
            date,
          ]
        );
      } else {
        // If the record doesn't exist, perform the insert
        await connection.query(
          `INSERT INTO downline_summary 
              (phone, total_first_recharge_count, total_recharge_count, total_recharge_amount, total_bet_count, total_bet_amount, better_number, downline_user, date)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            userInfo.phone,
            total_first_recharge_count,
            total_recharge_count,
            total_recharge_amount,
            total_bet_count,
            total_bet_amount,
            better_number,
            JSON.stringify(downline_user),
            date,
          ]
        );
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      return res.status(500).json({
        message: error.message,
        status: false,
        timeStamp: new Date().getTime(),
      });
    }
  }

  console.log("All done evryting fine subordinatedata");

  await connection.query(
    `DELETE FROM downline_summary
WHERE id NOT IN (
    SELECT * FROM (
        SELECT MIN(id)
        FROM downline_summary
        WHERE DATE(date) = ?
        GROUP BY phone
    ) AS temp
) AND DATE(date) = ?`,
    [date, date]
  );
};

const commissions_send = async (auth, money) => {
  try {
    const [user] = await connection.query(
      "SELECT `phone`, `code`, `invite` FROM users WHERE id_user = ? LIMIT 1",
      [auth]
    );

    if (!user.length) return; // Exit if no user found
    let userInfo = user[0];

    // Fetch all level data in a single query
    const [level] = await connection.query("SELECT * FROM level");

    let checkTime2 = timerJoin2(Date.now());
    let uplines2 = userInfo;
    let count = 0;

    // Arrays to store batch queries
    let commissionInserts = [];
    let transactionInserts = [];
    let commissionUpdates = [];

    for (let i = 0; i < 6; i++) {
      if (!uplines2.invite) break; // Exit loop if no more uplines

      const [upline1] = await connection.query(
        "SELECT `phone`, `invite` FROM users WHERE code = ? LIMIT 1",
        [uplines2.invite]
      );

      if (!upline1.length) break;
      count++;

      let commissionAmount = (money / 100) * level[i].f1;

      // Prepare batch insert values for subordinatedata
      commissionInserts.push([
        upline1[0].phone,
        uplines2.phone,
        "bet commission",
        commissionAmount,
        money,
        count,
        checkTime2,
      ]);

      // Prepare batch insert values for transaction_history
      transactionInserts.push([
        upline1[0].phone,
        "Agent Commission",
        commissionAmount,
        checkTime2,
      ]);

      // Prepare batch update values
      commissionUpdates.push({
        phone: upline1[0].phone,
        amount: commissionAmount,
      });

      uplines2 = upline1[0]; // Move to next upline
    }

    // Execute batch INSERT for subordinatedata
    if (commissionInserts.length) {
      await connection.query(
        "INSERT INTO subordinatedata (`phone`, `bonusby`, `type`, `commission`, `amount`, `level`, `date`) VALUES ?",
        [commissionInserts]
      );
    }

    // Execute batch INSERT for transaction_history
    if (transactionInserts.length) {
      await connection.query(
        "INSERT INTO transaction_history (`phone`, `detail`, `balance`, `time`) VALUES ?",
        [transactionInserts]
      );
    }

    // Execute batch UPDATE for users' pending_commission
    if (commissionUpdates.length) {
      let updateQueries = commissionUpdates.map((u) =>
        connection.query(
          "UPDATE users SET pending_commission = pending_commission + ? WHERE phone = ?",
          [u.amount, u.phone]
        )
      );

      await Promise.all(updateQueries);
    }
  } catch (e) {
    console.error("Error in commissions function:", e);
  }
};

const downlinerecharge_data = async (req, res) => {
  return res.status(200).json({
    message: "Failed",
    status: false,
    timeStamp: new Date().getTime(),
  });

  let auth = req.cookies.auth;
  const { date } = req.body;

  if (!auth) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: new Date().getTime(),
    });
  }

  try {
    // Fetch user information based on the provided token
    const [user] = await connection.query(
      "SELECT `phone`, `code`, `invite` FROM users WHERE `token` = ?",
      [auth]
    );

    if (!user.length) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: new Date().getTime(),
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

    const [level] = await connection.query("SELECT * FROM level");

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
      const isBetter =
        parseFloat(userCombinedTotal[0]?.grand_total_money || 0) > 0;
      const totalCommissionsAmount = parseFloat(
        (
          parseFloat(userCombinedTotal[0]?.grand_total_money || 0) * levelRatio
        ).toFixed(2)
      );
      let date1 = new Date(date);
      date1.setUTCHours(0, 0, 0, 0); // Set time to midnight UTC

      let timestamp = date1.getTime();

      //console.log(timestamp);
      return {
        totalBetAmount: parseFloat(
          userCombinedTotal[0]?.grand_total_money || 0
        ).toFixed(2),
        totalRechargeAmount: parseFloat(
          rechargeRecord[0]?.grand_total_money || 0
        ).toFixed(2),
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
    const total_first_recharge_count = rechargeData.filter(
      (data) => data.firstRecharge
    ).length;
    const total_recharge_count = rechargeData.reduce(
      (sum, data) => sum + data.rechargeCount,
      0
    );
    const total_recharge_amount = rechargeData
      .reduce((sum, data) => sum + parseFloat(data.totalRechargeAmount), 0)
      .toFixed(2);
    const total_bet_count = rechargeData.reduce(
      (sum, data) => sum + data.betCount,
      0
    );
    const total_bet_amount = rechargeData
      .reduce((sum, data) => sum + parseFloat(data.totalBetAmount), 0)
      .toFixed(2);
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

// subordinate data
const subordinatedata = async (req, res) => {
  let auth = req.cookies.auth;
  // try {
  // Fetch user info based on token
  const [user] = await connection.query(
    "SELECT `phone`, `money`, `code`, `invite`, `user_level` FROM users WHERE `token` = ?",
    [auth]
  );
  let userInfo = user[0];
  if (!userInfo) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }
  try {
    let selectedData = [];
    const currentDate = new Date().toISOString().slice(0, 10);

    // Function to fetch invites recursively up to 6 levels
    async function fetchInvitesByCode(code, depth = 1) {
      if (depth > 6) {
        return;
      }

      const [inviteData] = await connection.query(
        "SELECT `id_user`, `name_user`, `phone`, `code`, `invite`, `rank`, `user_level`, `total_money` FROM users WHERE `invite` = ?",
        [code]
      );

      if (inviteData.length > 0) {
        for (const invite of inviteData) {
          // Push the invite data along with the user level into the selectedData array
          selectedData.push({
            id_user: invite.id_user,
            name_user: invite.name_user,
            phone: invite.phone,
            code: invite.code,
            invite: invite.invite,
            rank: invite.rank,
            user_level: depth, // Include user level
            total_money: invite.total_money,
          });

          // Recursively fetch invites for the next level
          await fetchInvitesByCode(invite.code, depth + 1);
        }
      }
    }

    // Fetch downline users from level 1 to 6
    await fetchInvitesByCode(userInfo.code);

    // Initialize variables for results
    let downlineUsers = [userInfo]; // Start with the main user
    downlineUsers = downlineUsers.concat(selectedData); // Include all downline users

    // To store results
    let results = [];

    // Iterate over each user (main user + downline users)
    for (const user of downlineUsers) {
      let totalRechargeAmount = 0;
      let totalBetAmount = 0;
      let totalCommsionsAmount = 0;
      let dates = 0;
      // Calculate total recharge amount for the current user
      const [recharges] = await connection.query(
        "SELECT SUM(`money`) as total_recharge_amount FROM `recharge` WHERE `phone` = ? AND `status` = 1",
        [user.phone]
      );
      totalRechargeAmount =
        recharges[0].total_recharge_amount !== null
          ? recharges[0].total_recharge_amount
          : 0;

      const [commsions] = await connection.query(
        "SELECT SUM(`commission`) as total_subordinatedata_amount,`date` FROM `subordinatedata` WHERE `phone` = ? AND `bonusby`=?",
        [userInfo.phone, user.phone]
      );

      totalCommsionsAmount =
        commsions[0].total_subordinatedata_amount !== null
          ? commsions[0].total_subordinatedata_amount
          : 0;
      dates = commsions[0].date !== null ? commsions[0].date : 0;

      // Calculate total bet amount for the current user
      const [userCombinedTotal] = await connection.query(
        `SELECT SUM(overall_total_money) as total_bet_amount
                 FROM (
                     SELECT SUM(\`money\`) as overall_total_money FROM minutes_1 WHERE \`phone\` = ? 
                     UNION 
                     SELECT SUM(\`money\`) as overall_total_money FROM result_k3 WHERE \`phone\` = ?
                     UNION 
                     SELECT SUM(\`money\`) as overall_total_money FROM result_5d WHERE \`phone\` = ?
                 ) combined_table`,
        [user.phone, user.phone, user.phone]
      );
      totalBetAmount =
        userCombinedTotal[0].total_bet_amount !== null
          ? userCombinedTotal[0].total_bet_amount
          : 0;

      // Collect the results for each user
      results.push({
        phone: user.phone,
        name: user.name_user,
        userLevel: user.user_level, // Include user level
        userId: user.id_user,
        totalRechargeAmount,
        totalBetAmount,
        totalCommsionsAmount,
        dates,
      });

      // Optionally, update the user's total money in the database
      // await connection.query('UPDATE users SET `total_money` = ? WHERE `phone` = ?', [totalBetAmount, user.phone]);
    }

    // Return the results
    return res.status(200).json({
      message: "Success",
      datas: results,
      success: true,
      timeStamp: timeNow,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};
// subordinate data
const commissiondata = async (req, res) => {
  let auth = req.cookies.auth;
  try {
    // Fetch user info based on token
    const [user] = await connection.query(
      "SELECT `phone`, `money`, `code`, `invite`, `user_level` FROM users WHERE `token` = ?",
      [auth]
    );
    let userInfo = user[0];
    if (!userInfo) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }

    const [commsions] = await connection.query(
      "SELECT * FROM `subordinatedata` WHERE `phone` = ?",
      [userInfo.phone]
    );
    // Return the results
    return res.status(200).json({
      message: "Success",
      datas: commsions,
      success: true,
      timeStamp: timeNow,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

const vipLevel = async (req, res) => {
  let auth = req.cookies.auth;
  try {
    // Fetch user info based on token
    const [user] = await connection.query(
      "SELECT `phone`, `money`, `code`, `invite`, `user_level` FROM users WHERE `token` = ?",
      [auth]
    );
    let userInfo = user[0];
    if (!userInfo) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }

    // Sum money for the current user in the recharge table
    // const [userRechargeData] = await connection.query(
    //     `SELECT SUM(money) as total_money_sum
    //      FROM recharge
    //      WHERE \`phone\` = ? AND \`status\` = 1`,
    //     [userInfo.phone]
    // );

    // let totalMoneySum = userRechargeData[0].total_money_sum !== null ? userRechargeData[0].total_money_sum : 0;

    //     const [data] = await connection.query(
    //         "SELECT * FROM vip_record WHERE `phone` = ?",
    //         [userInfo.phone]
    //     );
    //     return res.status(200).json({
    //         message: "Success",
    //         data: data,
    //         levels:totalMoneySum,
    //         success: true,
    //         timeStamp: timeNow,
    //     });

    let validDepositsCount = 0;
    const [userCombinedTotal] = await connection.query(
      `SELECT SUM(overall_total_money) as total_bet_amount
             FROM (
                 SELECT SUM(\`money\`) as overall_total_money FROM minutes_1 WHERE \`phone\` = ? 
                 UNION 
                 SELECT SUM(\`money\`) as overall_total_money FROM result_k3 WHERE \`phone\` = ?
                 UNION 
                 SELECT SUM(\`money\`) as overall_total_money FROM result_5d WHERE \`phone\` = ?
             ) combined_table`,
      [userInfo.phone, userInfo.phone, userInfo.phone]
    );
    validDepositsCount =
      userCombinedTotal[0].total_bet_amount !== null
        ? userCombinedTotal[0].total_bet_amount
        : 0;

    const [data] = await connection.query(
      "SELECT * FROM vip_record WHERE `phone` = ?",
      [userInfo.phone]
    );
    return res.status(200).json({
      message: "Success",
      data: data,
      levels: Math.ceil(validDepositsCount),
      success: true,
      timeStamp: timeNow,
    });
  } catch (err) {
    return res.status(500).json({
      message: "internal server error",

      success: true,
      timeStamp: timeNow,
    });
  }
};

const vipLevelEvery = async () => {
  try {
    // Fetch data from tables
    //       const [alldata] = await connection.execute('SELECT phone, money FROM recharge WHERE status=1');

    // let validDepositsCount = {}; // Total money per person

    // let phoneCount = {}; // Count of records per phone

    // // Process all data
    // for (const item of alldata) {
    //     const { phone, money } = item;
    //     const moneyValue = parseInt(money); // Convert money to a float number

    //     // If phone already exists in validDepositsCount, add the money value
    //     if (validDepositsCount[phone]) {
    //         validDepositsCount[phone] += moneyValue;
    //         phoneCount[phone] += 1; // Increment the count for that phone number
    //     } else {
    //         // Otherwise, initialize the money value and count for that phone number
    //         validDepositsCount[phone] = moneyValue;
    //         phoneCount[phone] = 1; // Initialize the count for that phone number
    //     }
    // }

    const [minutesData] = await connection.execute(
      "SELECT phone, money FROM minutes_1"
    );
    const [resultK3Data] = await connection.execute(
      "SELECT phone, money FROM result_k3"
    );
    const [result5DData] = await connection.execute(
      "SELECT phone, money FROM result_5d"
    );

    const alldata = [...minutesData, ...resultK3Data, ...result5DData];

    let validDepositsCount = {}; // Total money per person
    let phoneCount = {}; // Count of records per phone

    // Process all data
    for (const item of alldata) {
      const { phone, money } = item;
      const moneyValue = parseInt(money); // Convert money to a float number

      // If phone already exists in validDepositsCount, add the money value
      if (validDepositsCount[phone]) {
        validDepositsCount[phone] += moneyValue;
        phoneCount[phone] += 1; // Increment the count for that phone number
      } else {
        // Otherwise, initialize the money value and count for that phone number
        validDepositsCount[phone] = moneyValue;
        phoneCount[phone] = 1; // Initialize the count for that phone number
      }
    }

    const sumdate = timerJoin2(Date.now());

    // Update user's money and insert bonus record if eligible and not already given
    for (const phone in validDepositsCount) {
      const totalAmount = validDepositsCount[phone]; // Get the total amount for this phone number
      let bonusAmount = 0;
      let level = 0;

      // Determine bonus amount based on the total amount for this phone number
      if (totalAmount >= 9999999999) {
        bonusAmount = 1690000;
        level = 10;
      } else if (totalAmount >= 5000000000) {
        bonusAmount = 690000;
        level = 9;
      } else if (totalAmount >= 1000000000) {
        bonusAmount = 169000;
        level = 8;
      } else if (totalAmount >= 100000000) {
        bonusAmount = 69000;
        level = 7;
      } else if (totalAmount >= 50000000) {
        bonusAmount = 16900;
        level = 6;
      } else if (totalAmount >= 20000000) {
        bonusAmount = 6900;
        level = 5;
      } else if (totalAmount >= 2000000) {
        bonusAmount = 12900;
        level = 4;
      } else if (totalAmount >= 200000) {
        bonusAmount = 690;
        level = 3;
      } else if (totalAmount >= 30000) {
        bonusAmount = 180;
        level = 2;
      } else if (totalAmount >= 3000) {
        bonusAmount = 60;
        level = 1;
      }

      if (bonusAmount > 0) {
        const [user] = await connection.execute(
          "SELECT * FROM users WHERE phone = ?",
          [phone]
        );

        let userInfo = user[0];

        if (userInfo) {
          console.log("dd", phone, level);
          if (userInfo.vip_level === 0 && totalAmount >= 3000) {
            await connection.execute(
              "UPDATE users SET money = money + ?, vip_level = ?, recharge = recharge + ? WHERE phone = ?",
              [bonusAmount, level, bonusAmount, phone]
            );

            await connection.execute(
              "INSERT INTO vip_record (phone, amount, level, date) VALUES (?, ?, ?, ?)",
              [phone, bonusAmount, level, sumdate]
            );
          } else if (userInfo.vip_level === 1 && totalAmount >= 30000) {
            await connection.execute(
              "UPDATE users SET money = money + ?, vip_level = ?, recharge = recharge + ? WHERE phone = ?",
              [bonusAmount, level, bonusAmount, phone]
            );
            await connection.execute(
              "INSERT INTO vip_record (phone, amount, level, date) VALUES (?, ?, ?, ?)",
              [phone, bonusAmount, level, sumdate]
            );
          } else if (userInfo.vip_level === 2 && totalAmount >= 200000) {
            await connection.execute(
              "UPDATE users SET money = money + ?, vip_level = ?, recharge = recharge + ? WHERE phone = ?",
              [bonusAmount, level, bonusAmount, phone]
            );

            await connection.execute(
              "INSERT INTO vip_record (phone, amount, level, date) VALUES (?, ?, ?, ?)",
              [phone, bonusAmount, level, sumdate]
            );
          } else if (userInfo.vip_level === 3 && totalAmount >= 2000000) {
            await connection.execute(
              "UPDATE users SET money = money + ?, vip_level = ?, recharge = recharge + ? WHERE phone = ?",
              [bonusAmount, level, bonusAmount, phone]
            );

            await connection.execute(
              "INSERT INTO vip_record (phone, amount, level, date) VALUES (?, ?, ?, ?)",
              [phone, bonusAmount, level, sumdate]
            );
          } else if (userInfo.vip_level === 4 && totalAmount >= 20000000) {
            await connection.execute(
              "UPDATE users SET money = money + ?, vip_level = ?, recharge =recharge + ? WHERE phone = ?",
              [bonusAmount, level, bonusAmount, phone]
            );

            await connection.execute(
              "INSERT INTO vip_record (phone, amount, level, date) VALUES (?, ?, ?, ?)",
              [phone, bonusAmount, level, sumdate]
            );
          } else if (userInfo.vip_level === 5 && totalAmount >= 50000000) {
            await connection.execute(
              "UPDATE users SET money = money + ?, vip_level = ?, recharge = recharge + ? WHERE phone = ?",
              [bonusAmount, level, bonusAmount, phone]
            );

            await connection.execute(
              "INSERT INTO vip_record (phone, amount, level, date) VALUES (?, ?, ?, ?)",
              [phone, bonusAmount, level, sumdate]
            );
          } else if (userInfo.vip_level === 6 && totalAmount >= 100000000) {
            await connection.execute(
              "UPDATE users SET money = money + ?, vip_level = ?, recharge = recharge+ ? WHERE phone = ?",
              [bonusAmount, level, bonusAmount, phone]
            );

            await connection.execute(
              "INSERT INTO vip_record (phone, amount, level, date) VALUES (?, ?, ?, ?)",
              [phone, bonusAmount, level, sumdate]
            );
          } else if (userInfo.vip_level === 7 && totalAmount >= 1000000000) {
            await connection.execute(
              "UPDATE users SET money = money + ?, vip_level = ?, recharge = recharge + ? WHERE phone = ?",
              [bonusAmount, level, bonusAmount, phone]
            );

            await connection.execute(
              "INSERT INTO vip_record (phone, amount, level, date) VALUES (?, ?, ?, ?)",
              [phone, bonusAmount, level, sumdate]
            );
          } else if (userInfo.vip_level === 8 && totalAmount >= 5000000000) {
            await connection.execute(
              "UPDATE users SET money = money + ?, vip_level = ?, recharge = recharget + ? WHERE phone = ?",
              [bonusAmount, level, bonusAmount, phone]
            );

            await connection.execute(
              "INSERT INTO vip_record (phone, amount, level, date) VALUES (?, ?, ?, ?)",
              [phone, bonusAmount, level, sumdate]
            );
          } else if (userInfo.vip_level === 9 && totalAmount >= 9999999999) {
            await connection.execute(
              "UPDATE users SET money = money + ?, vip_level = ?, recharge = recharge + ? WHERE phone = ?",
              [bonusAmount, level, bonusAmount, phone]
            );

            await connection.execute(
              "INSERT INTO vip_record (phone, amount, level, date) VALUES (?, ?, ?, ?)",
              [phone, bonusAmount, level, sumdate]
            );
          }
        }
      }
      console.log("VIP bonuses processed successfully.");
    }
  } catch (err) {
    console.error(err);
  }
};

//  vipLevelEvery()

const vipLevelMonthly = async (req, res) => {
  try {
    // Fetch user info based on token
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0"); // Months are zero-indexed
    const day = String(now.getDate()).padStart(2, "0");
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    const sumdate = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;

    // Fetch users with vip_level >= 1
    const [userData] = await connection.query(
      "SELECT * FROM users WHERE vip_level >= 1"
    );

    // Bonus amounts corresponding to VIP levels 1-10
    const bonusAmounts = [
      60, 90, 290, 690, 1690, 6900, 16900, 69000, 169000, 690000,
    ];

    // Iterate through the fetched user data
    for (const userInfo of userData) {
      const level = userInfo.vip_level;

      // Ensure level is between 1 and 10
      if (level >= 1 && level <= 10) {
        const bonusAmount = bonusAmounts[level - 1]; // Get corresponding bonus amount
        console.log("ddd", bonusAmount, "lebe", level, userInfo.phone);

        // Update user's money
        await connection.query(
          "UPDATE `users` SET `money` = `money` + ? WHERE `phone` = ?",
          [bonusAmount / 2, userInfo.phone]
        );
        await connection.query(
          "UPDATE `users` SET `recharge` = `recharge` + ? WHERE `phone` = ?",
          [bonusAmount / 2, userInfo.phone]
        );

        // Insert bonus record
        await connection.query(
          "INSERT INTO vip_record SET phone=?, amount=?, level=?, type=?, date=?",
          [userInfo.phone, bonusAmount / 2, level, "Month", sumdate]
        );

        const datasql =
          "INSERT INTO transaction_history SET phone = ?, detail = ?, balance = ?, `time` =?";
        await connection.execute(datasql, [
          userInfo.phone,
          "Monthly  VIP",
          bonusAmount / 2,
          sumdate,
        ]);
      }
    }
    console.log("VIP monthly bonuses processed successfully.");
    res.send({ message: "VIP monthly bonuses processed successfully." });
  } catch (err) {
    console.error("Error processing VIP bonuses:", err);
    res
      .status(500)
      .send({ error: "An error occurred while processing VIP bonuses." });
  }
};

//  vipLevelMonthly()

// subordinate data
const newSubordinateData = async (req, res) => {
  let auth = req.cookies.auth;
  try {
    const [user] = await connection.query(
      "SELECT `phone`,`money`, `code`,`invite` FROM users WHERE `token` = ? ",
      [auth]
    );
    let userInfo = user[0];
    if (!user) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }

    let [data] = await connection.query(
      "SELECT * FROM users WHERE invite = ?  ORDER BY id DESC ",
      [userInfo.code]
    );
    return res.status(200).json({
      message: "new subordinate Successfull",
      datas: data,
      success: true,
      timeStamp: timeNow,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server",

      success: false,
    });
  }
};

const calculateDownlineBonuses = async (req, res) => {
  try {
    let auth = req.cookies.auth;
    if (!auth) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: new Date().getTime(),
      });
    }

    // Fetch user details based on token
    const [user] = await connection.query(
      "SELECT `phone`, `code`, `invite` FROM `users` WHERE `token` = ?",
      [auth]
    );

    if (!user || !user.length) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: new Date().getTime(),
      });
    }

    const userinfo = user[0];

    // Fetch all downline users for the given invite code
    const [downlineUsers] = await connection.query(
      "SELECT `id`, `phone`, `invite` FROM `users` WHERE `invite` = ?",
      [userinfo.code]
    );

    // Function to get total deposits for a given user phone
    const getTotalDeposits = async (phone) => {
      const [firstDeposit] = await connection.query(
        "SELECT money FROM recharge WHERE phone = ? AND status = 1 ORDER BY id ASC LIMIT 1",
        [phone]
      );
      return firstDeposit[0] ? firstDeposit[0].money : null;
    };

    // Function to check if a bonus has already been given
    const hasBonusBeenGiven = async (userPhone, bonusAmount) => {
      const [bonusRecord] = await connection.query(
        "SELECT COUNT(*) as count FROM `activity_bonus` WHERE `phone` = ? AND `amount` = ?",
        [userPhone, bonusAmount]
      );
      return bonusRecord[0].count > 0;
    };

    var validDepositsCount = 0;

    // Calculate the valid deposits count for downline users
    for (const downlineUser of downlineUsers) {
      const totalDeposits = await getTotalDeposits(downlineUser.phone);
      if (totalDeposits >= 500) {
        validDepositsCount++;
      }
    }

    // Define bonus tiers
    const bonusTiers = [
      { count: 50000, amount: 3555555 },
      { count: 20000, amount: 1555555 },
      { count: 10000, amount: 755555 },
      { count: 5000, amount: 355555 },
      { count: 1000, amount: 48555 },
      { count: 500, amount: 25555 },
      { count: 200, amount: 10955 },
      { count: 70, amount: 3355 },
      { count: 30, amount: 1555 },
      { count: 10, amount: 555 },
      { count: 3, amount: 155 },
      { count: 1, amount: 55 },
    ];

    const now = new Date();
    const sumDate = timerJoin2(now.getTime());

    // Process each bonus tier in order
    for (const tier of bonusTiers) {
      if (validDepositsCount >= tier.count) {
        const bonusGiven = await hasBonusBeenGiven(userinfo.phone, tier.amount);

        if (!bonusGiven) {
          // Update user's money and insert bonus record
          await connection.query(
            "UPDATE `users` SET `money` = `money` + ? WHERE `phone` = ?",
            [tier.amount, userinfo.phone]
          );

          await connection.query(
            "INSERT INTO `activity_bonus` (`phone`, `amount`, `description`, `type`, `status`, `date`) VALUES (?, ?, ?, ?, ?, ?)",
            [
              userinfo.phone,
              tier.amount,
              "Downline deposit bonus",
              "Downline",
              1,
              sumDate,
            ]
          );

          await connection.query(
            "INSERT INTO transaction_history SET phone = ?, detail = ?, balance = ?, time = ?",
            [userinfo.phone, "Invitation Bonus", tier.amount, sumDate]
          );

          // console.log(`Bonus of ${tier.amount} inserted for valid deposits count: ${validDepositsCount}`);
        }
      }
    }

    const [bonusRecordAll] = await connection.query(
      "SELECT * FROM `activity_bonus` WHERE `phone` = ?",
      [userinfo.phone]
    );

    return res.status(200).json({
      message: "Success",
      status: true,
      timeStamp: new Date().getTime(),
      validDepositsCount: validDepositsCount,
      downline: downlineUsers.length,
      data: bonusRecordAll,
    });
  } catch (error) {
    console.error("Error in calculateDownlineBonuses function:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      status: false,
      error: error.message,
      timeStamp: new Date().getTime(),
    });
  }
};

const feedback = async (req, res) => {
  let auth = req.cookies.auth;
  const { title } = req.body;
  try {
    if (!auth) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }
    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ",
      [auth]
    );
    let userInfo = user[0];
    if (!user) {
      return res.status(200).json({
        message: "Invalid user",
        status: false,
        timeStamp: timeNow,
      });
    }

    const sumdate = timerJoin2(Date.now());
    const [feedback] = await connection.query(
      "INSERT INTO  feedback SET phone = ?,title=?,date=",
      [userInfo.phone, title, sumdate]
    );
    return res.status(200).json({
      message: "Feedback successful",
      data: feedback,
      status: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      status: false,
    });
  }
};

const listWithdraw = async (req, res) => {
  let auth = req.cookies.auth;
  if (!auth) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }
  try {
    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ",
      [auth]
    );
    let userInfo = user[0];
    if (!user) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }
    const [recharge] = await connection.query(
      "SELECT * FROM withdraw WHERE phone = ? ORDER BY id DESC ",
      [userInfo.phone]
    );
    return res.status(200).json({
      message: "Receive success",
      datas: recharge,
      status: true,
      timeStamp: timeNow,
    });
  } catch (e) {
    console.log(e);
  }
};

const useRedenvelope = async (req, res) => {
  try {
    let auth = req.cookies.auth;
    let code = req.body.code;
    const timeNow = new Date();

    if (!auth || !code) {
      return res.status(400).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }

    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ?",
      [auth]
    );
    if (!user.length) {
      return res.status(404).json({
        message: "User not found",
        status: false,
        timeStamp: timeNow,
      });
    }
    let userInfo = user[0];

    const [redenvelopes_usedbyuser] = await connection.query(
      "SELECT * FROM redenvelopes_used WHERE id_redenvelops = ? AND phone_used = ?",
      [code, userInfo.phone]
    );
    if (redenvelopes_usedbyuser.length === 1) {
      return res.status(200).json({
        message: "Gift code already used on your id",
        status: true,
        timeStamp: timeNow,
      });
    }

    const [redenvelopes] = await connection.query(
      "SELECT * FROM redenvelopes WHERE id_redenvelope = ?",
      [code]
    );
    if (redenvelopes.length === 0) {
      return res.status(200).json({
        message: "Red envelope not found",
        status: true,
        timeStamp: timeNow,
      });
    }

    if (redenvelopes[0].used == 0) {
      return res.status(200).json({
        message: "Red envelope already used",
        status: true,
        timeStamp: timeNow,
      });
    }

    const infoRe = redenvelopes[0];

    // Combine date and time components into the desired format
    const currentTime = timerJoin2(Date.now());

    if (infoRe.used !== 0) {
      await connection.query(
        "UPDATE redenvelopes SET used=used-?, status = 0 WHERE `id_redenvelope` = ? ",
        [1, infoRe.id_redenvelope]
      );
      await connection.query(
        "UPDATE users SET money = money + ? WHERE `phone` = ? ",
        [infoRe.money, userInfo.phone]
      );

      const sql =
        "INSERT INTO redenvelopes_used SET phone = ?, phone_used = ?, id_redenvelops = ?, money = ?, `time` = ? ";
      await connection.query(sql, [
        infoRe.phone,
        userInfo.phone,
        infoRe.id_redenvelope,
        infoRe.money,
        currentTime,
      ]);

      await connection.query(
        `INSERT INTO transaction_history SET phone=?, detail=?,balance=?, time = NOW()`,
        [userInfo.phone, "Red envelope", infoRe.money]
      );
      return res.status(200).json({
        message: `Successfully received +${infoRe.money}`,
        status: true,
        timeStamp: timeNow,
      });
    } else {
      return res.status(200).json({
        message: "Gift code already used",
        status: false,
        timeStamp: timeNow,
      });
    }
  } catch (error) {
    console.error("Error in useRedenvelope:", error);
    return res.status(200).json({
      message: "Internal Server Error",
      error: error,
      status: false,
      timeStamp: timeNow,
    });
  }
};

const getRedenvelope = async (req, res) => {
  let auth = req.cookies.auth;

  if (!auth) {
    return res.status(200).json({
      message: "Invalid token ",
      status: false,
      timeStamp: timeNow,
    });
  }

  try {
    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ",
      [auth]
    );
    let userInfo = user[0];
    if (!user) {
      return res.status(200).json({
        message: "Invalid user",
        status: false,
        timeStamp: timeNow,
      });
    }
    const [redenvelopes] = await connection.query(
      "SELECT * FROM redenvelopes_used WHERE phone_used = ?",
      [userInfo?.phone]
    );

    return res.status(200).json({
      message: "get redenvelopes_used successfull",
      datas: redenvelopes,
      status: true,
    });
  } catch (e) {
    console.log(e);
  }
};

const callback_bank = async (req, res) => {
  let transaction_id = req.body.transaction_id;
  let client_transaction_id = req.body.client_transaction_id;
  let amount = req.body.amount;
  let requested_datetime = req.body.requested_datetime;
  let expired_datetime = req.body.expired_datetime;
  let payment_datetime = req.body.payment_datetime;
  let status = req.body.status;
  if (!transaction_id) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }
  if (status == 2) {
    await connection.query(
      `UPDATE recharge SET status = 1 WHERE id_order = ?`,
      [client_transaction_id]
    );
    const [info] = await connection.query(
      `SELECT * FROM recharge WHERE id_order = ?`,
      [client_transaction_id]
    );
    // await connection.query('UPDATE users SET money = money + ?, total_money = total_money + ? WHERE phone = ? ', [info[0].money, info[0].money, info[0].phone]);
    // return res.status(200).json({
    //     message: 0,
    //     status: true,
    // });
  } else {
    await connection.query(`UPDATE recharge SET status = 2 WHERE id = ?`, [id]);

    return res.status(200).json({
      message: "Cancellation successful",
      status: true,
      datas: recharge,
    });
  }
};

const confirmRecharge = async (req, res) => {
  let auth = req.cookies.auth;
  //let money = req.body.money;
  //let paymentUrl = req.body.payment_url;
  let client_txn_id = req.body?.client_txn_id;

  if (!client_txn_id) {
    return res.status(200).json({
      message: "client_txn_id is required",
      status: false,
      timeStamp: timeNow,
    });
  }

  if (!auth) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }

  const [user] = await connection.query(
    "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ",
    [auth]
  );
  let userInfo = user[0];

  if (!user) {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }

  const [recharge] = await connection.query(
    "SELECT * FROM recharge WHERE phone = ? AND status = ? ",
    [userInfo.phone, 0]
  );

  if (recharge.length != 0) {
    const rechargeData = recharge[0];
    const date = new Date(rechargeData.today);
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yyyy = date.getFullYear();
    const formattedDate = `${dd}-${mm}-${yyyy}`;
    const apiData = {
      key: "0c79da69-fdc1-4a07-a8b4-7135a0168385",
      client_txn_id: client_txn_id,
      txn_date: formattedDate,
    };
    try {
      const apiResponse = await axios.post(
        "https://api.ekqr.in/api/check_order_status",
        apiData
      );
      console.log(apiResponse.data);
      const apiRecord = apiResponse.data.data;
      if (apiRecord.status === "scanning") {
        return res.status(200).json({
          message: "Waiting for confirmation",
          status: false,
          timeStamp: timeNow,
        });
      }
      if (
        apiRecord.client_txn_id === rechargeData.id_order &&
        apiRecord.customer_mobile === rechargeData.phone &&
        apiRecord.amount === rechargeData.money
      ) {
        if (apiRecord.status === "success") {
          await connection.query(
            `UPDATE recharge SET status = 1 WHERE id = ? AND id_order = ? AND phone = ? AND money = ?`,
            [
              rechargeData.id,
              apiRecord.client_txn_id,
              apiRecord.customer_mobile,
              apiRecord.amount,
            ]
          );
          // const [code] = await connection.query(`SELECT invite, total_money from users WHERE phone = ?`, [apiRecord.customer_mobile]);
          // const [data] = await connection.query('SELECT recharge_bonus_2, recharge_bonus FROM admin WHERE id = 1');
          // let selfBonus = info[0].money * (data[0].recharge_bonus_2 / 100);
          // let money = info[0].money + selfBonus;
          let money = apiRecord.amount;
          await connection.query(
            "UPDATE users SET money = money + ?, total_money = total_money + ? WHERE phone = ? ",
            [money, money, apiRecord.customer_mobile]
          );
          // let rechargeBonus;
          // if (code[0].total_money <= 0) {
          //     rechargeBonus = apiRecord.customer_mobile * (data[0].recharge_bonus / 100);
          // }
          // else {
          //     rechargeBonus = apiRecord.customer_mobile * (data[0].recharge_bonus_2 / 100);
          // }
          // const percent = rechargeBonus;
          // await connection.query('UPDATE users SET money = money + ?, total_money = total_money + ? WHERE code = ?', [money, money, code[0].invite]);

          return res.status(200).json({
            message: "Successful application confirmation",
            status: true,
            datas: recharge,
          });
        } else if (
          apiRecord.status === "failure" ||
          apiRecord.status === "close"
        ) {
          console.log(apiRecord.status);
          await connection.query(
            `UPDATE recharge SET status = 2 WHERE id = ? AND id_order = ? AND phone = ? AND money = ?`,
            [
              rechargeData.id,
              apiRecord.client_txn_id,
              apiRecord.customer_mobile,
              apiRecord.amount,
            ]
          );
          return res.status(200).json({
            message: "Payment failure",
            status: true,
            timeStamp: timeNow,
          });
        }
      } else {
        return res.status(200).json({
          message: "Mismtach data",
          status: true,
          timeStamp: timeNow,
        });
      }
    } catch (error) {
      console.error(error);
    }
  } else {
    return res.status(200).json({
      message: "Failed",
      status: false,
      timeStamp: timeNow,
    });
  }
};

const confirmUSDTRecharge = async (req, res) => {
  console.log(res?.body);
  console.log(res?.query);
  console.log(res?.cookies);
  // let auth = req.cookies.auth;
};

const updateRecharge = async (req, res) => {
  let auth = req.cookies.auth;
  let money = req.body.money;
  let order_id = req.body.id_order;
  let data = req.body.inputData;

  // if (type != 'upi') {
  //     if (!auth || !money || money < 300) {
  //         return res.status(200).json({
  //             message: 'upi failed',
  //             status: false,
  //             timeStamp: timeNow,
  //         })
  //     }
  // }
  try {
    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ",
      [auth]
    );
    let userInfo = user[0];
    if (!user) {
      return res.status(200).json({
        message: "user not found",
        status: false,
        timeStamp: timeNow,
      });
    }
    const [utr] = await connection.query(
      "SELECT * FROM recharge WHERE `utr` = ? ",
      [data]
    );
    let utrInfo = utr[0];

    if (!utrInfo) {
      await connection.query(
        "UPDATE recharge SET utr = ? WHERE phone = ? AND id_order = ?",
        [data, userInfo.phone, order_id]
      );
      return res.status(200).json({
        message: "UTR updated",
        status: true,
        timeStamp: timeNow,
      });
    } else {
      return res.status(200).json({
        message: "UTR is already in use",
        status: false,
        timeStamp: timeNow,
      });
    }
  } catch (e) {
    console.log(e);
  }
};

const userProblem = async (req, res) => {
  let auth = req.cookies.auth;
  var { gameId, orderNo, amount, issue, utr } = req.body;

  if (orderNo == "") {
    orderNo = 0;
  } else if (utr == "") {
    utr = 0;
  }
  // try {

  if (!auth) {
    return res.status(200).json({
      message: "user Not found",
      status: false,
    });
  }
  const [user] = await connection.query(
    "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ",
    [auth]
  );
  let userInfo = user[0];
  if (!user) {
    return res.status(200).json({
      message: "user not found",
      status: false,
      timeStamp: timeNow,
    });
  }

  const data = await connection.query(
    "INSERT INTO user_problem SET phone=?,user_id=?,issue=?,	amount=?,orderNo=?,utr=?,today=NOW()",
    [userInfo.phone, gameId, issue, amount, orderNo, utr]
  );
  return res.status(200).json({
    message: "Requst submited successfull",
    status: true,
    data: data,
  });
  // } catch (error) {

  // }
};

const userProblemGet = async (req, res) => {
  let auth = req.cookies.auth;
  var { id, issue } = req.body;

  try {
    if (!auth) {
      return res.status(200).json({
        message: "user Not found",
        status: false,
      });
    }
    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ",
      [auth]
    );

    if (!user) {
      return res.status(200).json({
        message: "user not found",
        status: false,
      });
    }

    const datas = await connection.execute(
      "SELECT * FROM user_problem WHERE user_id=? AND issue=?",
      [id, issue]
    );
    return res.status(200).json({
      message: "Requst submited successfull",
      success: true,
      data: datas[0],
    });
  } catch (error) {}
};

const adminProblemGet = async (req, res) => {
  let auth = req.cookies.auth;
  try {
    if (!auth) {
      return res.status(200).json({
        message: "user Not found",
        status: false,
      });
    }
    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ",
      [auth]
    );

    if (!user) {
      return res.status(200).json({
        message: "user not found",
        status: false,
      });
    }

    const datas = await connection.execute(
      "SELECT * FROM user_problem WHERE status=0"
    );
    return res.status(200).json({
      message: "Requst submited successfull",
      success: true,
      data: datas[0],
    });
  } catch (error) {}
};

const adminProblemSubmit = async (req, res) => {
  let auth = req.cookies.auth;
  const { type, remark, id } = req.body;
  try {
    if (!auth) {
      return res.status(200).json({
        message: "user Not found",
        status: false,
      });
    }
    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite` FROM users WHERE `token` = ? ",
      [auth]
    );

    if (!user) {
      return res.status(200).json({
        message: "user not found",
        status: false,
      });
    }

    if (type === "confirm") {
      await connection.execute("UPDATE user_problem SET status=1 WHERE id=?", [
        id,
      ]);
      return res.status(200).json({
        message: "Requst submited successful",
        success: true,
      });
    }

    if (type === "delete") {
      await connection.execute(
        "UPDATE user_problem SET status=2,remark=? WHERE id=?",
        [remark, id]
      );
      return res.status(200).json({
        message: "Requst submited successful",
        success: true,
      });
    }
  } catch (error) {}
};

const getpromotiondata = async (req, res) => {
  try {
    let auth = req.cookies.auth;

    if (!auth) {
      return res.status(200).json({
        message: "user Not found",
        status: false,
      });
    }
    const [user] = await connection.query(
      "SELECT `phone` FROM users WHERE `token` = ? ",
      [auth]
    );

    if (!user) {
      return res.status(200).json({
        message: "user not found",
        status: false,
      });
    }

    const [rows] = await connection.query(
      "SELECT * FROM promotion WHERE phone = ?",
      [user[0].phone]
    );

    if (!rows) {
      return res.status(200).json({
        message: "user not found",
        status: false,
      });
    }
    return res.status(200).json({
      message: "get promotion ",
      success: true,
      data: rows[0],
    });
  } catch (error) {
    return res.status(200).json({
      message: "internal server error",
      success: false,
      error: error.message,
    });
  }
};

const updateRandomPromotion = async (req, res) => {
  try {
    const {
      phone,
      dregister,
      damount,
      ddeposit,
      dfirst,
      tregister,
      tamount,
      tdeposit,
      tfirst,
      type,
      commission,
      weekBalance,
      totalBalance,
      direct,
      team,
    } = req.body;
    const [rows] = await connection.query(
      "SELECT * FROM promotion WHERE phone = ?",
      [phone]
    );
    const checkTime = timerJoin2(Date.now());

    if (rows?.length === 0) {
      await connection.query(
        "INSERT INTO promotion SET phone = ?,dregister=?,damount=?,ddeposit=?,dfirst=?,tregister=?,tamount=?,tdeposit=?,tfirst=?,commission=?,weekBalance=?,totalBalance=?,direct=?,team=?,time=? ",
        [
          phone,
          dregister,
          damount,
          ddeposit,
          dfirst,
          tregister,
          tamount,
          tdeposit,
          tfirst,
          commission,
          weekBalance,
          totalBalance,
          direct,
          team,
          checkTime,
        ]
      );

      return res.status(200).json({
        message: "promotion update success",
        success: true,
      });
    }

    await connection.query(
      "UPDATE promotion SET dregister=?,damount=?,ddeposit=?,dfirst=?,tregister=?,tamount=?,tdeposit=?,tfirst=?,commission=?,weekBalance=?,totalBalance=?,direct=?,team=? WHERE phone=? ",
      [
        dregister,
        damount,
        ddeposit,
        dfirst,
        tregister,
        tamount,
        tdeposit,
        tfirst,
        commission,
        weekBalance,
        totalBalance,
        direct,
        team,
        phone,
      ]
    );

    return res.status(200).json({
      message: "promotion update success",
      success: true,
    });
  } catch (error) {
    return res.status(200).json({
      message: "internal server error",
      success: false,
      error: error.message,
    });
  }
};

const updateRandomSubordinate = async (req, res) => {
  try {
    const {
      phone,
      sdnumber,
      sdamount,
      sbetter,
      stotalamount,
      sfirstnumber,
      stotalbet,
    } = req.body;
    const [rows] = await connection.query(
      "SELECT * FROM promotion WHERE phone = ?",
      [phone]
    );
    const checkTime = timerJoin2(Date.now());

    if (rows?.length === 0) {
      return res.status(200).json({
        message: "promotion update success",
        success: true,
      });
    }

    await connection.query(
      "UPDATE promotion SET sdnumber=?,sdamount=?,sbetter=?,stotalamount=?,sfirstnumber=?,stotalbet=? WHERE phone=? ",
      [
        sdnumber,
        sdamount,
        sbetter,
        stotalamount,
        sfirstnumber,
        stotalbet,
        phone,
      ]
    );

    return res.status(200).json({
      message: "promotion update success",
      success: true,
    });
  } catch (error) {
    return res.status(200).json({
      message: "internal server error",
      success: false,
      error: error.message,
    });
  }
};

const makePromotion = async (req, res) => {
  try {
    const { phone, rank } = req.body;
    const [rows] = await connection.query(
      "SELECT * FROM users WHERE phone = ?",
      [phone]
    );

    if (!rows) {
      return res.status(200).json({
        message: "user not found",
        success: false,
      });
    }

    await connection.query("UPDATE users SET rank=? WHERE  phone=?", [
      rank,
      phone,
    ]);

    return res.status(200).json({
      message: "promotion update success",
      success: true,
    });
  } catch (error) {
    return res.status(200).json({
      message: "internal server error",
      success: false,
      error: error.message,
    });
  }
};

const commissionsreport = async (req, res) => {
  const { userId, fromDate, toDate } = req.body;

  try {
    const [user] = await connection.query(
      "SELECT * FROM users WHERE id_user = ?",
      [userId]
    );
    if (user.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    let userInfo = user[0];

    const [recharge] = await connection.query(
      `SELECT IFNULL(SUM(\`money\`), 0) AS totalMoney FROM recharge WHERE phone = ? AND status = 1 AND DATE(today) BETWEEN ? AND ?`,
      [userInfo.phone, fromDate, toDate]
    );
    const [withdraw] = await connection.query(
      `SELECT IFNULL(SUM(\`money\`), 0) AS totalMoney FROM withdraw WHERE phone = ? AND status = 1 AND DATE(today) BETWEEN ? AND ?`,
      [userInfo.phone, fromDate, toDate]
    );
    const [salary] = await connection.query(
      `SELECT IFNULL(SUM(\`amount\`), 0) AS totalMoney FROM salary WHERE phone = ? AND DATE(time) BETWEEN ? AND ?`,
      [userInfo.phone, fromDate, toDate]
    );

    const [allUsers] = await connection.query(
      `WITH RECURSIVE InviteCTE AS (
        SELECT id_user, name_user, phone, code, invite, rank, total_money, 1 AS depth
        FROM users WHERE invite = ?
        UNION ALL
        SELECT u.id_user, u.name_user, u.phone, u.code, u.invite, u.rank, u.total_money, c.depth + 1
        FROM users u INNER JOIN InviteCTE c ON u.invite = c.code WHERE c.depth < 6
      )
      SELECT * FROM InviteCTE;`,
      [userInfo.code]
    );

    const rechargePromises = allUsers.map(async (user) => {
      const [rechargeRecord] = await connection.query(
        `SELECT IFNULL(SUM(\`money\`), 0) AS grand_total_money FROM recharge WHERE phone = ? AND status = 1 AND DATE(today) BETWEEN ? AND ?`,
        [user.phone, fromDate, toDate]
      );
      const [withdrawRecord] = await connection.query(
        `SELECT IFNULL(SUM(\`money\`), 0) AS grand_total_money FROM withdraw WHERE phone = ? AND status = 1 AND DATE(today) BETWEEN ? AND ?`,
        [user.phone, fromDate, toDate]
      );

      return {
        userId: user.id_user,
        phone: user.phone,
        userLevel: user.depth,
        totalWithdrawAmount: parseFloat(
          withdrawRecord[0]?.grand_total_money || 0
        ).toFixed(2),
        totalRechargeAmount: parseFloat(
          rechargeRecord[0]?.grand_total_money || 0
        ).toFixed(2),
      };
    });

    let rechargeData = await Promise.all(rechargePromises);
    rechargeData = rechargeData.filter(
      (data) => data.totalWithdrawAmount > 0 || data.totalRechargeAmount > 0
    );

    // Create Excel workbook and worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Commissions Report");

    // Add header row
    worksheet.addRow([
      "User ID",
      "Phone",
      "User Level",
      "Total Withdraw Amount",
      "Total Recharge Amount",
      "AgentWithdraw",
      "AgentRecharge",
      "AgentSalary",
    ]);

    // Add data rows
    rechargeData.forEach((data) => {
      worksheet.addRow([
        data.userId,
        data.phone,
        data.userLevel,
        data.totalWithdrawAmount,
        data.totalRechargeAmount,
        withdraw[0].totalMoney,
        recharge[0].totalMoney,
        salary[0].totalMoney,
      ]);
    });

    // Set response headers and send the file
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=commissions_report.xlsx"
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error", error });
  }
};

const getSpinData = async (req, res) => {
  let auth = req.cookies.auth;
  const { id } = req.params; // Get 'id' from request paramsa
  // console.log("auth", auth);
  try {
    if (!auth) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }
    const [user] = await connection.query(
      "SELECT * FROM users WHERE `token` = ? ",
      [auth]
    );
    if (user.length == 0) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }
    let userInfo = user[0];

    const today = new Date();
    const formattedToday = today.toISOString().split("T")[0];

    console.log("formattedToday", formattedToday);

    const [todayRecharge] = await connection.query(
      "SELECT SUM(money) AS total_money FROM recharge WHERE phone = ? AND status = 1 AND DATE(today) = ?",
      [userInfo.phone, formattedToday]
    );

    const totalTodayRecharge = todayRecharge[0].total_money || 0; // Default to 0 if no result

    let sql;
    let values = [];

    if (id) {
      sql = "SELECT * FROM spin_data WHERE id = ?";
      values = [id];
    } else {
      sql = "SELECT * FROM spin_data";
    }

    const [rows] = await connection.execute(sql, values);

    if (rows.length === 0) {
      return res.status(404).json({
        message: "No data found",
        status: false,
      });
    }

    return res.status(200).json({
      message: "Spin data retrieved successfully",
      status: true,
      data: { rows, totalTodayRecharge },
    });
  } catch (error) {
    console.error("Error fetching data:", error);
    return res.status(500).json({
      message: "Internal server error",
      status: false,
      error: error.message,
    });
  }
};

// const claimSpin = async (req, res) => {
//   let auth = req.cookies.auth;
//   try {
//     if (!auth) {
//       return res.status(200).json({
//         message: "Failed",
//         status: false,
//         timeStamp: timeNow,
//       });
//     }
//     const [user] = await connection.query(
//       "SELECT * FROM users WHERE `token` = ? ",
//       [auth]
//     );
//     if (user.length === 0) {
//       return res.status(200).json({
//         message: "Failed",
//         status: false,
//         timeStamp: timeNow,
//       });
//     }
//     let userInfo = user[0];

//     if (userInfo.money <=0 ) {
//       return res.status(200).json({
//         message: "Rechage Now",
//         success: false,
//       });
//     }
//     if (userInfo.redeem_spin >= userInfo.total_spin) {
//       return res.status(200).json({
//         message: "Your have redeem all spin",
//         success: false,
//       });
//     }

//     // Select the three lowest values from sec1 to sec8
//     const [rows] = await connection.query(`
//       SELECT sec_value, sec_column FROM (
//           SELECT sec1 AS sec_value, 1 AS sec_column FROM spin_data UNION ALL
//           SELECT sec2, 2 FROM spin_data UNION ALL
//           SELECT sec3, 3 FROM spin_data UNION ALL
//           SELECT sec4, 4 FROM spin_data UNION ALL
//           SELECT sec5, 5 FROM spin_data UNION ALL
//           SELECT sec6, 6 FROM spin_data UNION ALL
//           SELECT sec7, 7 FROM spin_data UNION ALL
//           SELECT sec8, 8 FROM spin_data
//       ) AS sec_values
//       ORDER BY sec_value ASC
//       LIMIT 8;
//     `);

//     if (rows.length === 0) {
//       return res.status(404).json({
//         message: "No spin values found",
//         success: false,
//         data: [],
//       });
//     }

//     // Function to get a random spin value from the retrieved data
//     const getRandomSpinValue = (spinData) => {
//       const allowedValues = [0, 1, 2, 4, 5, 7];
//       const randomIndex =
//         allowedValues[Math.floor(Math.random() * allowedValues.length)];

//       console.log("ddd", randomIndex);
//       return spinData[randomIndex];
//     };

//     // Pick a random value from the selected lowest three
//     const randomSelection = getRandomSpinValue(rows);

//    const parseSpinValue = (value) => {
//       if (!value) return 0;

//       // Agar "No Win" hai → 0
//       if (value.toLowerCase() === "no win") return 0;

//       // Agar "$" laga hai → remove karo aur number banao
//       return Number(value.replace("$", "")) || 0;
//     };

//     const finalAmount = parseSpinValue(randomSelection.sec_value);

//     console.log("randiom", randomSelection, rows);

//     await connection.query(
//       "UPDATE users SET money = money + ?, redeem_spin = redeem_spin + 1 WHERE phone = ?",
//       [finalAmount, userInfo.phone]
//     );

//     let checkTime = timerJoin2(Date.now());
//     const datasql =
//       "INSERT INTO transaction_history SET phone = ?, detail = ?, balance = ?, `time` = ?";
//     await connection.query(datasql, [
//       userInfo.phone,
//       "Spin Weel Winning",
//       finalAmount,
//       checkTime,
//     ]);

//     const datasql2 =
//       "INSERT INTO wheel_spine SET phone = ?,  amount = ?,type=?, `time` = ?";
//     await connection.query(datasql2, [
//       userInfo.phone,
//       finalAmount,
//       "Spin Weel Winning",
//       checkTime,
//     ]);

//     return res.status(200).json({
//       message: "Get daily bet commission",
//       success: true,
//       data: {
//         value: finalAmount, // Randomly selected value
//         index: randomSelection.sec_column - 1, // Randomly selected index
//       },
//     });
//   } catch (error) {
//     console.error("Error fetching minimum values:", error);
//     return res.status(500).json({
//       message: "Internal server error",
//       success: false,
//       error: error.message,
//     });
//   }
// };



const claimSpin = async (req, res) => {
  let auth = req.cookies.auth;

  try {
    if (!auth) {
      return res.status(200).json({
        message: "Failed",
        status: false,
      });
    }

    const [user] = await connection.query(
      "SELECT * FROM users WHERE `token` = ? ",
      [auth]
    );

    if (user.length === 0) {
      return res.status(200).json({
        message: "Failed",
        status: false,
      });
    }

    let userInfo = user[0];

    // ✅ Balance check
    if (userInfo.money < 1) {
      return res.status(200).json({
        message: "Insufficient balance",
        success: false,
      });
    }

    // ✅ Next spin count
    let newSpinCount = userInfo.redeem_spin + 1;

    // ✅ Reward Logic
    const getSpinReward = (spinCount) => {
      const rewardMap = {
        3: 1,
        5: 2,
        9: 5,
        20: 10,
        35: 20,
        80: 50,
        200: 100,
      };
      return rewardMap[spinCount] || 0;
    };

    const winAmount = getSpinReward(newSpinCount);

    // ✅ Index mapping (VERY IMPORTANT)
    const rewardIndexMap = {
      1: 0,
      2: 1,
      5: 2,
      10: 3,
      20: 4,
      50: 5,
      100: 6,
      0: 7,
    };

    const index = rewardIndexMap[winAmount] ?? 7;

    // ✅ Final amount logic
    let finalAmount = winAmount > 0 ? winAmount : -1;

    // ✅ Update DB
    await connection.query(
      "UPDATE users SET money = money + ?, redeem_spin = redeem_spin + 1 WHERE phone = ?",
      [finalAmount, userInfo.phone]
    );

    let checkTime = timerJoin2(Date.now());

    // ✅ Transaction history
    await connection.query(
      "INSERT INTO transaction_history SET phone = ?, detail = ?, balance = ?, `time` = ?",
      [
        userInfo.phone,
        winAmount > 0 ? "Spin Win" : "Spin Lose",
        finalAmount,
        checkTime,
      ]
    );

    // ✅ Wheel history
    await connection.query(
      "INSERT INTO wheel_spine SET phone = ?, amount = ?, type = ?, `time` = ?",
      [
        userInfo.phone,
        winAmount,
        winAmount > 0 ? "Spin Win" : "Spin Lose",
        checkTime,
      ]
    );

    return res.status(200).json({
      message: winAmount > 0 ? "You won 🎉" : "Better luck next time",
      success: true,
      data: {
        value: winAmount,
        index: index,
        spinCount: newSpinCount,
      },
    });
  } catch (error) {
    console.error("Spin error:", error);

    return res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message,
    });
  }
};

const redeemSpin = async (req, res) => {
  let auth = req.cookies.auth;
  try {
    if (!auth) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }
    const [user] = await connection.query(
      "SELECT * FROM users WHERE `token` = ? ",
      [auth]
    );
    if (user.length == 0) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }
    let userInfo = user[0];

    return res.status(200).json({
      message: "Spin data retrieved successfully",
      status: true,
      data: {
        totalrecharge: userInfo.spin_recharge,
        redeamspin: userInfo.redeem_spin,
        totalspin: userInfo.total_spin,
      },
    });
  } catch (error) {
    console.error("Error fetching minimum values:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message,
    });
  }
};

const spineHistory = async (req, res) => {
  let auth = req.cookies.auth;
  try {
    if (!auth) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }
    const [user] = await connection.query(
      "SELECT * FROM users WHERE `token` = ? ",
      [auth]
    );
    if (user.length == 0) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }
    let userInfo = user[0];

    const [history] = await connection.query(
      "SELECT * FROM wheel_spine WHERE phone = ? ",
      [userInfo.phone]
    );

    return res.status(200).json({
      message: "Spin data retrieved successfully",
      status: true,
      data: history,
    });
  } catch (error) {
    console.error("Error fetching minimum values:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message,
    });
  }
};

const zilpay = async (req, res) => {
  try {
    let auth = req.cookies.auth;

    //   let money = 2;
    let money = req.body.amount;
    let type = req.body.type;

    if (!auth || !money || money <= 199) {
      return res.status(200).json({
        message: "Minimum recharge 200",
        status: false,
        timeStamp: timeNow,
      });
    }

    const [user] = await connection.query(
      "SELECT `phone`, `code`,`invite`,`isdemo` FROM users WHERE `token` = ?",
      [auth]
    );
    let userInfo = user[0];
    if (!user) {
      return res.status(200).json({
        message: "Failed",
        status: false,
        timeStamp: timeNow,
      });
    }

    let checkTime = timerJoin2(Date.now());
    if (userInfo.isdemo == 1) {
      const date = new Date();

      let id_time =
        date.getUTCFullYear() +
        "" +
        date.getUTCMonth() +
        1 +
        "" +
        date.getUTCDate();
      let id_order =
        Math.floor(Math.random() * (99999999999999 - 10000000000000 + 1)) +
        10000000000000;
      // let vat = Math.floor(Math.random() * (2000 - 0 + 1) ) + 0;

      money = Number(money);
      let client_transaction_id = id_time + id_order;

      const sql = `INSERT INTO recharge SET
            id_order = ?,
            transaction_id = ?,
            phone = ?,
            money = ?,
            type = ?,
            status = ?,
            today = ?,
            url = ?,
            time = ?,
            isdemo=?
            
            `;
      await connection.execute(sql, [
        client_transaction_id,
        "0",
        userInfo.phone,
        money,
        type,
        1,
        checkTime,
        "1",
        checkTime,
        1,
      ]);

      await connection.execute(
        "UPDATE users SET money = money + ? WHERE phone = ? ",
        [money, userInfo.phone]
      );
      return res.status(200).json({
        message: "Demo Amount is added",
        status: false,
        timeStamp: timeNow,
      });
    }

    const params = {
      amount: Number(money),
      auth: "2BPBFVFDXLEFIE1FWARM",
      callback: "https://admin.bdg-club.vip/api/webapi/zilpayCallback",
      redirect_url: "https://bdg-club.vip/#/wallet/RechargeHistory",
      user: userInfo.phone,
    };

    // https://api.zilpay.live/api/payin2

    const data = await axios.post("https://api.zilpay.live/api/payin2", params);
    console.log("sss", data.data, params);
    if (data.data.status === "success") {
      const sql = `INSERT INTO recharge SET
        id_order = ?,
        transaction_id = ?,
        phone = ?,
        money = ?,
        type = ?,
        status = ?,
        today = ?,
        url = ?,
        time = ?,
  userStatus=?
        `;
      await connection.execute(sql, [
        data.data.order_id,
        data.data.order_id,
        userInfo.phone,
        money,
        type,
        0,
        checkTime,
        "0",
        checkTime,
        0,
      ]);

      return res.status(200).json({
        message: "Order creation successful",
        status: true,
        data: data.data,
      });
    }
  } catch (error) {
    console.log("hh", error);

    return res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message,
    });
  }
};

const zilpayCallback = async (req, res) => {
  const { request_user, amount, merchanttransid, status } = req.body;

  console.log("ddd", req.body);

  try {
    const [info] = await connection.query(
      "SELECT * FROM recharge WHERE id_order = ?",
      [merchanttransid]
    );

    if (info.length > 0) {
      if (info[0].status === 1) {
        console.log(
          "Recharge status is already completed. Skipping user money update."
        );
      } else {
        const checkTime = timerJoin2(Date.now());

        // Base deposit update
        await connection.query(
          "UPDATE users SET money = money + ?, total_money = total_money + ?, recharge = recharge + ?, totalRecharge = totalRecharge + ? WHERE phone = ?",
          [
            info[0].money,
            info[0].money,
            info[0].money,
            info[0].money,
            info[0].phone,
          ]
        );

        await connection.query(
          "UPDATE recharge SET status = 1 WHERE id_order = ?",
          [merchanttransid]
        );

        const depositLog =
          "INSERT INTO transaction_history SET phone = ?, detail = ?, balance = ?, `time` = ?";
        await connection.query(depositLog, [
          info[0].phone,
          "Deposit",
          info[0].money,
          checkTime,
        ]);

        // ---------- BONUS LOGIC ----------
        let userBonus = 0;
        let sponsorBonus = 0;

        if (info[0].money < 10000) {
          // Rule: Both get 4%
          userBonus = info[0].money * 0.04;
          sponsorBonus = info[0].money * 0.04;
        } else {
          // Slab-based system

          userBonus = info[0].money * 0.03;
          sponsorBonus = info[0].money * 0.03;
        }

        // Give bonus to user
        if (userBonus > 0) {
          await connection.query(
            "UPDATE users SET money = money + ?, total_money = total_money + ?, recharge = recharge + ? WHERE phone = ?",
            [userBonus, userBonus, userBonus, info[0].phone]
          );

          const bonusLogUser =
            "INSERT INTO transaction_history SET phone = ?, detail = ?, balance = ?, `time` = ?";
          await connection.query(bonusLogUser, [
            info[0].phone,
            "Deposit Bonus",
            userBonus,
            checkTime,
          ]);
        }

        // Give bonus to sponsor/upline
        if (sponsorBonus > 0) {
          const [userInfo] = await connection.query(
            "SELECT * FROM users WHERE phone = ?",
            [info[0].phone]
          );
          let referral = userInfo[0]?.invite;

          if (referral !== undefined) {
            let [refUser] = await connection.query(
              "SELECT * FROM users WHERE `code` = ? LIMIT 1",
              [referral]
            );

            if (refUser.length > 0) {
              await connection.query(
                "UPDATE users SET money = money + ?, total_money = total_money + ? WHERE phone = ?",
                [sponsorBonus, sponsorBonus, refUser[0].phone]
              );

              const bonusLogUpline =
                "INSERT INTO transaction_history SET phone = ?, detail = ?, balance = ?, `time` = ?";
              await connection.query(bonusLogUpline, [
                refUser[0].phone,
                "Referral Bonus",
                sponsorBonus,
                checkTime,
              ]);
            }
          }
        }

        return res.json("success");
      }
    } else {
      console.log("Transaction not found.");
      return res.status(404).json({
        message: "Transaction not found",
        success: false,
      });
    }
  } catch (error) {
    console.log("hh", error);

    return res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message,
    });
  }
};

const getExportds = async (req, res) => {
  try {
    const [rows] = await connection.execute(`
      SELECT * FROM recharge 
      WHERE money > 10000 
        AND status = 1 
        AND type = 'USDT' 
        AND today BETWEEN '2025-06-01' AND '2025-07-01' 
        AND isdemo = 0 
      ORDER BY id DESC
    `);

    // Create workbook and worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("USDT Recharge Export");

    // Dynamically generate headers from the row keys (if data exists)
    if (rows.length > 0) {
      worksheet.columns = Object.keys(rows[0]).map((key) => ({
        header: key,
        key: key,
        width: 20,
      }));

      // Add rows
      rows.forEach((row) => {
        worksheet.addRow(row);
      });
    } else {
      worksheet.addRow(["No data found"]);
    }

    // Set file path
    const filePath = path.join(__dirname, "usdt-recharge-export.xlsx");

    // Write to file
    await workbook.xlsx.writeFile(filePath);

    // Send file to client
    res.download(filePath, "usdt-recharge-export.xlsx", (err) => {
      if (err) {
        console.error("Download error:", err);
      } else {
        fs.unlinkSync(filePath); // Optional cleanup
      }
    });
  } catch (error) {
    console.error("Database Query Error:", error);
    res.status(500).send("Internal Server Error");
  }
};

module.exports = {
  getExportds,
  zilpayCallback,
  zilpay,
  commissionsreport,
  userInfo,
  changeUser,
  changePassword,
  changeUserPhoto,
  promotion,
  myTeam,
  wowpay,
  recharge,
  recharge2,
  listRecharge,
  listWithdraw,
  checkInHandling,
  infoUserBank,
  addBank,
  addUSDT,
  withdrawal3,
  transfer,
  transferHistory,
  callback_bank,
  listMyTeam,
  verifyCode,
  aviator,
  useRedenvelope,
  getRedenvelope,
  search,
  updateRecharge,
  confirmRecharge,
  addutr,
  cancelRecharge,
  downlinerecharge,
  downlinerecharge_data,
  confirmUSDTRecharge,
  totalCommission,
  transactionHistory,
  subordinatedata,
  newSubordinateData,
  calculateDownlineBonuses,
  getRebate,
  rebateCreate,
  feedback,
  vipLevel,
  vipLevelEvery,
  totalCommission,
  vipLevelMonthly,
  aviator,
  commissiondata,
  fetchPromotionData,
  userProblem,
  userProblemGet,
  adminProblemGet,
  adminProblemSubmit,
  getpromotiondata,
  updateRandomPromotion,
  makePromotion,
  downlinerecharge_new,
  updateRandomSubordinate,
  fetchPromotionDataUser,
  getSpinData,
  claimSpin,
  redeemSpin,
  spineHistory,
  getneedtobet,
};
