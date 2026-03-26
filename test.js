import 'dotenv/config';
require("./instrument.js");
import express from 'express';
import connection from "./config/connectDB";
import configViewEngine from './config/configEngine';
import winGoController from "./controllers/winGoController";
import k5Controller from "./controllers/k5Controller";
import k3Controller from "./controllers/k3Controller";
import routes from './routes/web';
import cronJobContronler from './controllers/cronJobContronler';
import socketIoController from './controllers/socketIoController';
import path from 'path';
import cors from "cors";
import bodyParser from 'body-parser';
import session from "express-session";
import { fileURLToPath } from "url";
import http from 'http';
import fs from 'fs';
import axios from "axios";
import { Server } from 'socket.io';


const Sentry = require("@sentry/node");




const cookieParser = require('cookie-parser');


const app = express();
const server = http.createServer(app);
const logFilePath = path.join(__dirname, 'server.log');

// Helper function to log to file
function logToFile(message) {
  const timestamp = new Date().toISOString();
  fs.appendFileSync(logFilePath, `[${timestamp}] ${message}\n`, 'utf8');
}



// Socket IO setup with CORS
const io = new Server(server, {
  cors: { 
    origin: "/", // Adjust to your actual client if needed
    methods: ["GET", "POST"],
  },
});

// Log when a client connects or disconnects
io.on('connection', (socket) => {
  //logToFile(`Socket connected - ID: ${socket.id}`);
  
  socket.on('disconnect', () => {
    //logToFile(`Socket disconnected - ID: ${socket.id}`);
  });
});

// Middleware for logging HTTP requests
app.use((req, res, next) => {
  //logToFile(`Request received - PID: ${process.pid}, Method: ${req.method}, URL: ${req.url}`);
  next();
});

// Enable CORS
app.use(cors({
  origin: "/",
  methods: ['GET', 'POST'],
  credentials: true
}));

// Middleware for static files
app.use(express.static(path.join(__dirname, 'public')));

// Disable cache
app.options('*', cors());
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.set('Pragma', 'no-cache');
  res.set('Surrogate-Control', 'no-store');
  next();
});

// Middleware setup
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(bodyParser.json());
app.use(session({
  secret: process.env.JWT_ACCESS_TOKEN,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    maxAge: 1000 * 60 * 60 * 24 // 1 day
  }
}));

// Set up view engine
configViewEngine(app);

// Set up routes
routes.initWebRouter(app);

// Log socket message for admin
socketIoController.sendMessageAdmin(io);
//logToFile('Socket message to admin sent');

// Serve client-side React application
app.use(express.static(path.join(__dirname, "/client/build")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "/client/build/index.html"));
});



// Cron game 1 Phut
// cronJobContronler.cronJobGame1p(io);


// Countdown logic for typeid1 === 1
let countdown = 60;
let winGoTriggered = false;
let winGoRunning = false;

const countdownInterval = setInterval(async () => {
  // Calculate minutes and seconds
 const minute = Math.floor(countdown / 60);
  const secondtime1 = Math.floor((countdown % 60) / 10);
  const secondtime2 = countdown % 10;

  //io.emit('timeUpdate_11', { minute, secondtime1, secondtime2 });
  ////logToFile(`Countdown emitted - Minute: ${minute}, Second1: ${secondtime1}, Second2: ${secondtime2}`);

 if(countdown===59){
      winGoRunning = false;
    }

  // When countdown reaches 5, trigger winGo logic if not already triggered
  if (countdown === 5 && !winGoTriggered) {
    winGoTriggered = true;

    if (!winGoRunning) {
      winGoRunning = true;
      //logToFile('Starting winGo logic');

      try {
        // Wait for winGo logic to complete
        //await winGoController.addWinGo("11");
        //await winGoController.handlingWinGo1P("11");

        // wingo crons
        //await winGoController.addWinGo(1);
        //await winGoController.handlingWinGo1P(1);
//
        // 5d crons
        await k5Controller.add5D(1);
        await k5Controller.handling5D(1);

        // k3 crons
        await k3Controller.addK3(1);
        await k3Controller.handlingK3(1);

        //logToFile('winGo logic executed successfully');
      } catch (error) {
        console.error('Error in winGo logic:', error);
        //logToFile(`Error in winGo logic: ${error.message}`);
      } finally {
        winGoRunning = false;
      }
    }
  }

  // Decrement countdown
  countdown--;
  if (countdown === 0) {
    countdown = 60;
    winGoTriggered = false;

    try {
      // Wait for winGoController to finish if still running
      while (winGoRunning) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      // trx socket
      const [winGo11] = await connection.execute('SELECT * FROM `wingo` WHERE `game` = "trx" ORDER BY `id` DESC LIMIT 2');
      io.emit('data-server-trx', { data: winGo11 });
      io.emit('data-server-trx-1', { data: winGo11 });

      // wingo socket
     // const [winGo1] = await connection.execute('SELECT * FROM `wingo` WHERE `game` = "wingo" ORDER BY `id` DESC LIMIT 2');
     // io.emit('data-server', { data: winGo1 });
     // io.emit('data-server-1', { data: winGo1 });

      // 5d socket
      const [k5D] = await connection.execute('SELECT * FROM 5d WHERE `game` = 1 ORDER BY `id` DESC LIMIT 2');
      io.emit('data-server-5d', { data: k5D, game: '1' });
      io.emit('data-server-5d-1', { data: k5D, game: '1' });

      // k3 socket
      const [k3] = await connection.execute('SELECT * FROM k3 WHERE `game` = 1 ORDER BY `id` DESC LIMIT 2');
      io.emit('data-server-k3', { data: k3, game: '1' });

      //logToFile('Data fetched and emitted successfully');
    } catch (error) {
      console.error('Error fetching wingo data:', error);
      //logToFile(`Error fetching data: ${error.message}`);
    }
  }
}, 1000);

  let countdown_3 = 180; // Initial countdown (in seconds)
  let winGoTriggered_3 = false; // Flag to track if winGo logic has been triggered

  let winGoRunning_3 = false;

  const countdownInterval_3 = setInterval(async () => {
    // Calculate minutes and seconds
    const minute_3 = Math.floor(countdown_3 / 60); 
    const secondtime1_3 = Math.floor((countdown_3 % 60) / 10); 
    const secondtime2_3 = countdown_3 % 10;

    // Emit countdown to all clients
    //io.emit('timeUpdate_3', { minute: minute_3, secondtime1: secondtime1_3, secondtime2: secondtime2_3 });

 if(countdown_3===179){
      winGoRunning = false;
    }
    // When countdown reaches 5, trigger winGo logic if not already triggered
    if (countdown_3 === 5 && !winGoTriggered_3) {
      winGoTriggered_3 = true; // Set the flag to true to prevent re-triggering
 

      if (!winGoRunning_3) {
        winGoRunning_3 = true; // Set running flag
        try {
          // Wait for winGo logic to complete
          //await winGoController.addWinGo(3);
          //await winGoController.handlingWinGo1P(3);
//
          // wingo crons
         //await winGoController.addWinGo("33");
         //await winGoController.handlingWinGo1P("33");
//
          // 5d crons
          await k5Controller.add5D(3);
          await k5Controller.handling5D(3);

          // k3 crons
          await k3Controller.addK3(3);
          await k3Controller.handlingK3(3);
        } catch (error_3) {
          console.error('Error in winGo logic:', error_3);
        } finally {
          winGoRunning_3 = false; // Reset running flag when done
        }
      }
    }

    // Decrement countdown
    countdown_3--;

    // When countdown reaches 0, fetch data only if winGo logic has completed
    if (countdown_3 === 0) {
     
      countdown_3 = 180;
      winGoTriggered_3 = false;
   
      try {
        // Wait for winGoController to finish if it's still running
        if (winGoRunning_3) {

          while (winGoRunning_3) {
            await new Promise(resolve_3 => setTimeout(resolve_3, 100)); // Polling until winGoRunning is false
          }
     
        }

        // this is trx socket
        // Fetch the latest wingo data after winGoController logic has run
        const [winGo11_3] = await connection.execute('SELECT * FROM `wingo` WHERE `game` = "trx3" ORDER BY `id` DESC LIMIT 2', []);
        const data11_3 = winGo11_3; // Cầu mới chưa có kết quả
        io.emit('data-server-trx', { data: data11_3 });
 

        // this is wingo socket
       // const [winGo1_3] = await connection.execute('SELECT * FROM `wingo` WHERE `game` = "wingo3" ORDER BY `id` DESC LIMIT 2 ', []);
       // const data_3 = winGo1_3; // Cầu mới chưa có kết quả
       // io.emit('data-server', { data: data_3 });

        // 5d socket
        const [k5D_3] = await connection.execute('SELECT * FROM 5d WHERE `game` = 3 ORDER BY `id` DESC LIMIT 2 ', []);
        const data2_3 = k5D_3; // Cầu mới chưa có kết quả
        io.emit('data-server-5d', { data: data2_3, 'game': '3' });

        // k3 socket
        const [k3_3] = await connection.execute('SELECT * FROM k3 WHERE `game` = 3 ORDER BY `id` DESC LIMIT 2 ', []);
        const data3_3 = k3_3; // Cầu mới chưa có kết quả
        io.emit('data-server-k3', { data: data3_3, 'game': '3' });
      } catch (error_3) {
        console.error('Error fetching wingo data:', error_3);
      }
    }
  }, 1000);

  // Countdown logic for typeid5 === 5
  let countdown_5 = 300; // Initial countdown (in seconds)
  let winGoTriggered_5 = false; // Flag to track if winGo logic has been triggered
  let winGoRunning_5 = false;

  const countdownInterval_5 = setInterval(async () => {
    // Calculate minutes and seconds
    const minute_5 = Math.floor(countdown_5 / 60);
    const secondtime1_5 = Math.floor((countdown_5 % 60) / 10);
    const secondtime2_5 = countdown_5 % 10;

    // Emit countdown to all clients
    //io.emit('timeUpdate_5', { minute: minute_5, secondtime1: secondtime1_5, secondtime2: secondtime2_5 });

 if(countdown_5===299){
      winGoRunning = false;
    }
    // When countdown reaches 5, trigger winGo logic if not already triggered
    if (countdown_5 === 5 && !winGoTriggered_5) {
      winGoTriggered_5 = true;


      if (!winGoRunning_5) {
        winGoRunning_5 = true;
        try {
          // WinGo logic for trx 5
          //await winGoController.addWinGo(5);
          //await winGoController.handlingWinGo1P(5);
//
          // Additional cron logic
         //await winGoController.addWinGo("55");
         //await winGoController.handlingWinGo1P("55");

          await k5Controller.add5D(5);
          await k5Controller.handling5D(5);

          await k3Controller.addK3(5);
          await k3Controller.handlingK3(5);
        } catch (error_5) {
          console.error('Error in winGo logic:', error_5);
        } finally {
          winGoRunning_5 = false;
        }
      }
    }

    // Decrement countdown
    countdown_5--;

    // When countdown reaches 0, fetch data only if winGo logic has completed
    if (countdown_5 === 0) {
      countdown_5 = 300;
      winGoTriggered_5 = false;

      try {
        if (winGoRunning_5) {
       
          while (winGoRunning_5) {
            await new Promise(resolve_5 => setTimeout(resolve_5, 100));
          }
        
        }

        // Fetch data for trx 5
        const [winGo11_5] = await connection.execute('SELECT * FROM `wingo` WHERE `game` = "trx5" ORDER BY `id` DESC LIMIT 2', []);
        const data11_5 = winGo11_5;
        io.emit('data-server-trx', { data: data11_5 });

       // const [winGo1_5] = await connection.execute('SELECT * FROM `wingo` WHERE `game` = "wingo5" ORDER BY `id` DESC LIMIT 2', []);
       // const data_5 = winGo1_5;
       // io.emit('data-server', { data: data_5 });

        const [k5D_5] = await connection.execute('SELECT * FROM 5d WHERE `game` = 5 ORDER BY `id` DESC LIMIT 2', []);
        const data2_5 = k5D_5;
        io.emit('data-server-5d', { data: data2_5, 'game': '5' });

        const [k3_5] = await connection.execute('SELECT * FROM k3 WHERE `game` = 5 ORDER BY `id` DESC LIMIT 2', []);
        const data3_5 = k3_5;
        io.emit('data-server-k3', { data: data3_5, 'game': '5' });
      } catch (error_5) {
        console.error('Error fetching wingo data:', error_5);
      }
    }
  }, 1000);


  // Countdown logic for typeid10 === 10
  let countdown_10 = 600; // Initial countdown (in seconds)
  let winGoTriggered_10 = false; // Flag to track if winGo logic has been triggered
  let winGoRunning_10 = false;

  const countdownInterval_10 = setInterval(async () => {
    // Calculate minutes and seconds
    const minute_10 = Math.floor(countdown_10 / 60);
    const secondtime1_10 = Math.floor((countdown_10 % 60) / 10);
    const secondtime2_10 = countdown_10 % 10;

    // Emit countdown to all clients
    //io.emit('timeUpdate_10', { minute: minute_10, secondtime1: secondtime1_10, secondtime2: secondtime2_10 });

 if(countdown_10===599){
      winGoRunning = false;
    }
    // When countdown reaches 5, trigger winGo logic if not already triggered
    if (countdown_10 === 5 && !winGoTriggered_10) {
      winGoTriggered_10 = true;


      if (!winGoRunning_10) {
        winGoRunning_10 = true;
        try {
          // WinGo logic for trx 10
          //await winGoController.addWinGo(10);
          //await winGoController.handlingWinGo1P(10);


          await k5Controller.add5D(10);
          await k5Controller.handling5D(10);

          await k3Controller.addK3(10);
          await k3Controller.handlingK3(10);
        } catch (error_10) {
     
        } finally {
          winGoRunning_10 = false;
        }
      }
    }

    // Decrement countdown
    countdown_10--;

    // When countdown reaches 0, fetch data only if winGo logic has completed
    if (countdown_10 === 0) {
      countdown_10 = 600;
      winGoTriggered_10 = false;

      try {
        if (winGoRunning_10) {
 
          while (winGoRunning_10) {
            await new Promise(resolve_10 => setTimeout(resolve_10, 100));
          }
        
        }

        // Fetch data for trx 10
        const [winGo11_10] = await connection.execute('SELECT * FROM `wingo` WHERE `game` = "trx10" ORDER BY `id` DESC LIMIT 2', []);
        const data11_10 = winGo11_10;
        io.emit('data-server-trx', { data: data11_10 });

       // const [winGo1_10] = await connection.execute('SELECT * FROM `wingo` WHERE `game` = "wingo10" ORDER BY `id` DESC LIMIT 2', []);
       // const data_10 = winGo1_10;
       // io.emit('data-server', { data: data_10 });

        const [k5D_10] = await connection.execute('SELECT * FROM 5d WHERE `game` = 10 ORDER BY `id` DESC LIMIT 2', []);
        const data2_10 = k5D_10;
        io.emit('data-server-5d', { data: data2_10, 'game': '10' });

        const [k3_10] = await connection.execute('SELECT * FROM k3 WHERE `game` = 10 ORDER BY `id` DESC LIMIT 2', []);
        const data3_10 = k3_10;
        io.emit('data-server-k3', { data: data3_10, 'game': '10' });
      } catch (error_10) {
        console.error('Error fetching wingo data:', error_10);
      }
    }
  }, 1000);
  
  
    const bearerToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOiIxNzM3OTUxMzgxIiwibmJmIjoiMTczNzk1MTM4MSIsImV4cCI6IjE3Mzc5NTMxODEiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL2V4cGlyYXRpb24iOiIxLzI3LzIwMjUgMTA6MTY6MjEgQU0iLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJBY2Nlc3NfVG9rZW4iLCJVc2VySWQiOiIxNTAwMDQyNyIsIlVzZXJOYW1lIjoiOTEzNDYzNTY1MTY0IiwiVXNlclBob3RvIjoiMSIsIk5pY2tOYW1lIjoiTWVtYmVyTk5HWkhGSVQiLCJBbW91bnQiOiI1OC4wMCIsIkludGVncmFsIjoiMCIsIkxvZ2luTWFyayI6Ikg1IiwiTG9naW5UaW1lIjoiMS8yNy8yMDI1IDk6NDY6MjEgQU0iLCJMb2dpbklQQWRkcmVzcyI6IjIyMy4xMjMuMTkuODYiLCJEYk51bWJlciI6IjAiLCJJc3ZhbGlkYXRvciI6IjAiLCJLZXlDb2RlIjoiNiIsIlRva2VuVHlwZSI6IkFjY2Vzc19Ub2tlbiIsIlBob25lVHlwZSI6IjAiLCJVc2VyVHlwZSI6IjAiLCJVc2VyTmFtZTIiOiIiLCJpc3MiOiJqd3RJc3N1ZXIiLCJhdWQiOiJsb3R0ZXJ5VGlja2V0In0.sBtbtPw0DOQ9h3Ii13ry4v_U5eAFAXspI26rT-otMx8";


const apiUrl = "https://lottery7api.com/api/webapi/GetGameIssue";


const headers = {
  accept: "application/json, text/plain, */*",
  "content-type": "application/json;charset=UTF-8",
  authorization: `Bearer ${bearerToken}`,
  origin: "https://www.lottery7j.com",
  referer: "https://www.lottery7j.com/",
  "user-agent":
    "Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1",
};

//async function calculateTimeDifference(endTime, serviceTime) {
//  const end = new Date(endTime);
//  const service = new Date(serviceTime);
//
//  if (isNaN(end.getTime()) || isNaN(service.getTime())) {
//    console.error("Invalid date format:", { endTime, serviceTime });
//    return NaN;
//  }
//
//  const endWithOffset = end.getTime() + 2000; // Add 2 seconds
//  return (endWithOffset - service.getTime()) / 1000; // Return difference in seconds
//}
//
//async function fetchTime(requestData) {
//  try {
//    const response = await axios.post(apiUrl, requestData, { headers });
//    const data = response.data.data;
//    return calculateTimeDifference(data.endTime, data.serviceTime);
//  } catch (error) {
//    console.error("Error occurred while fetching time:", error.message);
//    return NaN;
//  }
//}

async function startCountdown(gameId, requestData) {
    
  var response = await axios.post(apiUrl, requestData, { headers });
  var data = response.data.data;
  
 
  
  var end = new Date(data.endTime);
  var service = new Date(data.serviceTime);

  if (isNaN(end.getTime()) || isNaN(service.getTime())) {
    console.error("Invalid date format GameID " , gameId);
   
  }

  let endWithOffset = end.getTime() + 2000; 
  var countdown = (endWithOffset - service.getTime()) / 1000; 
    
    console.log("endWithOffset",countdown)
    // let countdown = Math.floor((end.getTime() - Date.now()) / 1000);
    
  
  let winGoTriggered = false;
  let winGoRunning = false;

  const countdownInterval = setInterval(async () => {
    if (isNaN(countdown) || countdown <= 0) {
    console.log(`Countdown finished for game ${gameId}`);
    clearInterval(countdownInterval);
    return;
  }

    const minute = Math.floor(countdown / 60);
    const secondtime1 = Math.floor((countdown % 60) / 10);
    const secondtime2 = countdown % 10;



    if(gameId == 10)
    {
   
        io.emit(`timeUpdate_30`, { minute, secondtime1, secondtime2 });
        
    } else if(gameId == 1)
    {
        io.emit(`timeUpdate_11`, { minute, secondtime1, secondtime2 });
        
    }else{
        io.emit(`timeUpdate_${gameId}`, { minute, secondtime1, secondtime2 });
    }
    

    if (countdown === 29) {
      winGoRunning = false;
    }

    if (countdown === 4 && !winGoTriggered) {
      await connection.execute(
        "UPDATE wingo SET stop = ? WHERE game = ? AND status = ?",
        [1, `wingo${gameId}`, 0]
      );

      winGoTriggered = true;
      if (!winGoRunning) {
        winGoRunning = true;
        try {
         await winGoController[`addWinGo_${gameId}`]();
         await winGoController.handlingWinGo1P(gameId);
         
         
          
        } catch (error) {
          console.error(`Error in winGo logic for game ${gameId}:`, error);
        } finally {
          winGoRunning = false;
        }
      }
    }
    
    if(countdown == 2)
    {
        if(gameId == 10)
         {
               const [winGo1_10] = await connection.execute('SELECT * FROM `wingo` WHERE `game` = "wingo10" ORDER BY `id` DESC LIMIT 2', []);
               const data_10 = winGo1_10;
               io.emit('data-server', { data: data_10 });
         }
         else if (gameId == 5)
         {
                 const [winGo1_5] = await connection.execute('SELECT * FROM `wingo` WHERE `game` = "wingo5" ORDER BY `id` DESC LIMIT 2', []);
                 const data_5 = winGo1_5;
                 io.emit('data-server', { data: data_5 });
         }
         else if(gameId == 3)
         {
                 const [winGo1_3] = await connection.execute('SELECT * FROM `wingo` WHERE `game` = "wingo3" ORDER BY `id` DESC LIMIT 2 ', []);
                 const data_3 = winGo1_3; // Cầu mới chưa có kết quả
                 io.emit('data-server', { data: data_3 });
         }
         else if(gameId ==1 )
         {
                 const [winGo1] = await connection.execute('SELECT * FROM `wingo` WHERE `game` = "wingo" ORDER BY `id` DESC LIMIT 2');
                 io.emit('data-server', { data: winGo1 });
                 io.emit('data-server-1', { data: winGo1 });
         }
    }

    countdown--;
    
    //console.log("countdown", countdown);

    //console.log(`countdown_${gameId}`, countdown);

    if (countdown == 1) {
      // console.log("countdown");
    
      let response, data;
      console.log(`Waiting 900ms before making API call for game ${gameId}...`);
      //await new Promise((resolve) => setTimeout(resolve, 900)); // Fake waiting
      
      try {
        response = await Promise.race([
          axios.post(apiUrl, requestData, { headers }),
          new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), 900))
        ]);
    
        data = response.data.data;
        end = new Date(data.endTime);
        service = new Date(data.serviceTime);
    
        if (isNaN(end.getTime()) || isNaN(service.getTime())) {
          console.error("Invalid date format for GameID", gameId);
          throw new Error("Invalid API response");
        }
    
        console.log(`API responded successfully for game ${gameId}`);
      } catch (error) {
        
        console.error(`API delay or error for GameID ${gameId}, using fallback.`);
       
        if(gameId == 10)
         {
                end = new Date(Date.now() + 30000);
                service = new Date();
         }
         else if (gameId == 5)
         {
                end = new Date(Date.now() + 300000);
                service = new Date();
         }
         else if(gameId == 3)
         {
                 end = new Date(Date.now() + 180000);
                 service = new Date();
         }
         else if(gameId ==1 )
         {
                 end = new Date(Date.now() + 60000);
                 service = new Date();
         }
        
      }
    
      endWithOffset = end.getTime() + 2000;
      countdown = (endWithOffset - service.getTime()) / 1000;
      winGoTriggered = false;
    
      console.log(`New countdown set for game ${gameId}: ${countdown} seconds`);
    
      try {
        if (winGoRunning) {
          console.log(`Waiting for winGoRunning to finish for game ${gameId}...`);
          while (winGoRunning) {
            await new Promise((resolve) => setTimeout(resolve, 100));
          }
        }
    
        const [winGoData] = await connection.execute(
          `SELECT * FROM wingo WHERE game = ? ORDER BY id DESC LIMIT 2`,
          [`wingo${gameId}`]
        );
        io.emit("data-server", { data: winGoData });
        console.log(`Emitted winGo data for game ${gameId}`);
      } catch (error) {
        console.error(`Error fetching wingo data for game ${gameId}:`, error);
      }
    }

  }, 1000);
}


// Request data for different games
const requestData_30 = {
  typeId: 30,
  language: 0,
  random: "54b62524c66b4f64b7890d6a4e59ff78",
  signature: "BC7CE0CA59E69E8C5BEA6F198EBCDC3E",
  timestamp: 1737370579,
};

const requestData_1 = {
  typeId: 1,
  language: 0,
  random: "7da339925f8c449d8de871aa2a650248",
  signature: "6E4C6BC8353A49D861007900022CA13B",
  timestamp: 1737370579,
};

const requestData_3 = {
  typeId: 2,
  language: 0,
  random: "80dc1455763f493488f08286bf65fb6f",
  signature: "FBA6634AB477F8D7435BA0DAC9E64277",
  timestamp: 1737370579,
};

const requestData_5 = {
  typeId: 3,
  language: 0,
  random: "6931e25a1af94196a38eb9c7ffcb449b",
  signature: "CEB52D88DE5F0A638E97BBEC6CB811FD",
  timestamp: 1737370579,
};

// Start countdowns for different games
startCountdown(10, requestData_30);

startCountdown(1, requestData_1);

startCountdown(3, requestData_3);

startCountdown(5, requestData_5);



// issue problem
//Sentry.setupExpressErrorHandler(app);

//app.use(Sentry.Handlers.requestHandler());


// Optional fallthrough error handler
app.use(function onError(err, req, res, next) {
  // The error id is attached to `res.sentry` to be returned
  // and optionally displayed to the user for support.
  res.statusCode = 500;
  res.end(res.sentry + "\n");
});
// Capture all unhandled errors
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
  Sentry.captureException(err);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection:", reason);
  Sentry.captureException(reason);
});




const port = process.env.PORT || 7803;
server.listen(port, () => {
  //logToFile(`Server running on port ${port} - PID: ${process.pid}`);
  console.log(`Server running on port ${port}`);
});


// Graceful shutdown on SIGINT
process.on('SIGINT', () => {
  console.log('Received SIGINT. Forcefully shutting down server.');
  clearInterval(countdownInterval);
  process.exit(0); // Forcefully stop the server
});

// Error handling
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  //logToFile(`Uncaught Exception - Error: ${err.stack}`);
  process.exit(1); // Forcefully exit on uncaught exceptions
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
  //logToFile(`Unhandled Rejection - Error: ${reason.stack}`);
  process.exit(1); // Forcefully exit on unhandled rejections
});


//logToFile(`Starting application with PID: ${process.pid}`);
