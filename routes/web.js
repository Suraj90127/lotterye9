import express from 'express';
import connection from "../config/connectDB";
import accountController from '../controllers/accountController';
import homeController from '../controllers/homeController';
import winGoController from '../controllers/winGoController';
import userController from '../controllers/userController';
import bettingController from '../controllers/bettingController';
import jilliController from '../controllers/jilliController';
import commissionController from '../controllers/commissionController';
import middlewareController from '../controllers/middlewareController';
import adminController from '../controllers/adminController';
import dailyController from '../controllers/dailyController';
import k5Controller from '../controllers/k5Controller';
import k3Controller from '../controllers/k3Controller';
import paymentController from '../controllers/paymentController';
import saveController from '../controllers/saveController';
import { rateLimit } from 'express-rate-limit'
import allGameController from "../controllers/allGameController";
import carController from "../controllers/carController";

import { addBonus, addProblem, addUSDTAddress, bankModification, bankName, depositNotReceived, ifscModification, sendOtp, updatePassword, updatePassword2 ,getDepositNotReceived,getifscModification,getUserBank,getBankModification,bonusDetails,problemsDetails,getUsdtAddress,problemAcceptOrReject,bonusAcceptOrReject,addressAcceptOrReject,modifyBankAcceptorReject,depositAcceptOrReject,getwithdrawlProblems,withdrawlProblemsAcceptOrReject,getRecharge,getwithdrawl2,withdrawlProblems} from "../controllers/depositNotRecieved";


const multer = require('multer');
const upload = multer();

let router = express.Router();
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later'
});



const allowedIps = ['154.80.91.199', '45.249.85.170', '122.161.49.40', '117.98.26.94', '223.123.9.68', '223.123.19.125', '223.123.3.223', '37.111.151.182'];

router.get('/gettime_now', (req, res) => {
    const currentDate = getCurrentDateInIndia();
    res.json({
        message: 'Current date and time in India',
        currentDate,
    });
});

router.get("/loaderio-758397d7bac6174ab38d77318fde3cad", (req, res) => {
    res.send("loaderio-758397d7bac6174ab38d77318fde3cad")
})


const maintenanceMode = (req, res, next) => {
    const clientIp = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    if (allowedIps.includes(clientIp)) {
        // Allow access if IP is in the allowed list
        return next();
    }

    // Return a beautiful HTML page for maintenance mode
    res.status(503).send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Maintenance Mode</title>
            <style>
                body {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                    font-family: Arial, sans-serif;
                    background-color: #f4f4f4;
                    color: #333;
                }
                .container {
                    text-align: center;
                }
                h1 {
                    font-size: 3em;
                    margin-bottom: 0.5em;
                }
                p {
                    font-size: 1.2em;
                }
                .logo {
                    width: 100px;
                    height: auto;
                    margin-bottom: 1em;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <img src="https://img.lovepik.com/free-png/20211215/lovepik-child-asleep-waiting-for-a-gift-png-image_401649100_wh1200.png" alt="Logo" class="logo">
                <h1>We're currently undergoing maintenance</h1>
                <p>Our site is currently being updated. We'll be back online shortly. Thank you for your patience!</p>
            </div>
        </body>
        </html>
    `);
};

const checkMaintenanceTime = (req, res, next) => {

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

        const formattedDate = `${getPart('hour')}`;

        return formattedDate;
    }
    let currentHour = timerJoin2(Date.now())

    // console.log("ddd",currentHour)
    // Check if the current time is between 12 AM (0) and 6 AM (5)
    if (currentHour >= 0 && currentHour < 6) {
        maintenanceMode(req, res, next);
    } else {
        next(); // Proceed if not in maintenance time
    }
};


const initWebRouter = (app) => {



    //   app.use(checkMaintenanceTime);

    // app.use(maintenanceMode); 
    // page account
    router.get('/keFuMenu', accountController.keFuMenu);
    
    router.get('/modes', async (req, res) => {
        try {
            const [row] = await connection.query('SELECT trx_mode, wingo30_mode, wingo1_mode, wingo3_mode, wingo5_mode FROM admin LIMIT 1');
            res.json({ status: true, data: row });
        } catch (error) {
            res.status(500).json({ status: false, message: 'Server Error', error: error.message });
        }
    });
    
    // POST /modes - update game mode status
    router.post('/modes', async (req, res) => {
        const { trx_mode, wingo30_mode, wingo1_mode, wingo3_mode, wingo5_mode } = req.body;
    
        try {
            await connection.query(
                `UPDATE admin SET 
                    trx_mode = ?, 
                    wingo30_mode = ?, 
                    wingo1_mode = ?, 
                    wingo3_mode = ?, 
                    wingo5_mode = ? 
                 LIMIT 1`,
                [trx_mode, wingo30_mode, wingo1_mode, wingo3_mode, wingo5_mode]
            );
    
            res.json({ status: true, message: 'Modes updated successfully.' });
        } catch (error) {
            res.status(500).json({ status: false, message: 'Update failed', error: error.message });
        }
    });
    
        router.get('/commissionController/promotion', commissionController.promotion);
        
    router.get('/commissionController', commissionController.count_commission);
    router.get('/commissionControllerreview', commissionController.count_commission_review);
    router.get('/commissionsearch', commissionController.promotion_search);
    router.get('/game/login', accountController.login2Page);
    router.get('/api/webapi/logout', accountController.logoutController);

    router.post('/api/sent/otp/verify', accountController.verifyCode);
    router.post('/api/sent/otp/verify/reset', accountController.verifyCodePass);
    router.post('/api/resetPasword', accountController.forGotPassword);

    // router.get('/salery_send', homeController.salerySend); 
    router.post('/api/sent/otp/verify1', accountController.verifyCodeforregister);
    router.post('/api/addutr', userController.addutr);

    router.get('/aviator', userController.aviator);


    // page home
    // router.get('/', (req, res) => {
    //     return res.redirect('/#');
    // });



    router.get('/checkDes', middlewareController, homeController.checkDes);
    router.get('/checkRecord', middlewareController, homeController.checkRecord);


    router.get(
        "/api/webapi/downlinerecharge/list",
        middlewareController,
        userController.downlinerecharge
    );
    
    router.get(
        "/api/webapi/downlinerecharge/downlinerecharge_new",
        userController.downlinerecharge_new
    );
    
    router.get(
        "/api/webapi/downlinerecharge/fetchPromotionData",
        userController.fetchPromotionData
    );
    
    router.post(
        "/api/webapi/downlinerecharge-data/list-data",
        middlewareController,
        userController.downlinerecharge_data
    );





 router.get("/export-usdt-recharge",  userController.getExportds);
 

    router.get("/api/webapi/commissiondata", middlewareController, userController.commissiondata);
   router.post("/api/webapi/fetchPromotionDataUser", middlewareController, userController.fetchPromotionDataUser);
   
   
    router.get("/api/webapi/subordinatedata", middlewareController, userController.subordinatedata);
    router.get("/api/webapi/get-Notification", adminController.getNotification);
    router.get("/api/webapi/vip-level", middlewareController, userController.vipLevel);
    router.post("/api/webapi/email-otp", middlewareController, accountController.sendOTPOnEmail);
    router.post("/api/webapi/email", middlewareController, accountController.submitEmail);
    router.post("/api/webapi/login-email", accountController.loginEmail);
    router.post("/api/webapi/login-admin", accountController.loginAdmin);

     // all game apis
     router.post("/api/spribeapi/checkBalance", allGameController.checkBalance);
     router.post("/api/spribeapi/transferBalance", allGameController.transferBalance);
     router.post("/api/spribeapi/launchGame", allGameController.launchGame);
     router.get("/api/spribeapi/gamelist", allGameController.getgamedetails);
     router.get("/api/spribeapi/gameProvider", allGameController.gameProvider);
     router.get("/api/spribeapi/gameType", allGameController.gameType);
     router.get("/api/spribeapi/gameListByProvider", allGameController.gameListByProvider);
     router.get("/api/spribeapi/gameListByGameType", allGameController.gameListByGameType);
     router.get("/api/spribeapi/gameListByGameTypeAndProvider", allGameController.gameListByGameTypeAndProvider);
     
     router.post("/api/spribeapi/gameHistory", allGameController.gameHistory);   
     

 router.post("/api/spribeapi/gameHistory/:id", allGameController.gameHistoryUser);  

    router.post('/api/admin/enableWithdraw', adminController.middlewareAdminController, adminController.enableWithdraw);

    router.get('/admin/manager/promotions', adminController.middlewareAdminController, adminController.promotionsPage);

    router.get('/api/webapi/random-promotion', middlewareController, userController.getpromotiondata);
    router.post('/api/webapi/update-promotion', adminController.middlewareAdminController, userController.updateRandomPromotion);

    router.post('/api/webapi/update-subordinates', adminController.middlewareAdminController, userController.updateRandomSubordinate);

    router.post('/api/webapi/update-rank', adminController.middlewareAdminController, userController.makePromotion);


    router.get('/wallet', middlewareController, homeController.walletPage);
    router.get('/wallet/recharge', middlewareController, homeController.rechargePage);
    router.get('/wallet/withdrawal', middlewareController, homeController.withdrawalPage);
    router.get('/wallet/rechargerecord', middlewareController, homeController.rechargerecordPage);
    router.get('/wallet/withdrawalrecord', middlewareController, homeController.withdrawalrecordPage);
    router.get('/wallet/addBank', middlewareController, homeController.addBank);
    router.get('/wallet/downlinerecharge', middlewareController, homeController.downlinerechargePage);
    router.get('/wallet/transactionhistory', middlewareController, homeController.transactionhistoryPage);


    router.get('/wallet/paynow/manual_upi', middlewareController, paymentController.initiateManualUPIPayment);
    router.get('/wallet/paynow/manual_usdt', middlewareController, paymentController.initiateManualUSDTPayment);
    router.post('/wallet/paynow/manual_upi_request', middlewareController, paymentController.addManualUPIPaymentRequest);
    router.post('/wallet/paynow/manual_usdt_request', middlewareController, paymentController.addManualUSDTPaymentRequest);
    router.post('/wallet/paynow/wowpay', middlewareController, paymentController.initiateWowPayPayment);
    router.post('/wallet/verify/wowpay', middlewareController, paymentController.verifyWowPayPayment);
    router.get('/wallet/verify/wowpay', middlewareController, paymentController.verifyWowPayPayment);
    router.post('/wallet/paynow/upi', middlewareController, paymentController.initiateUPIPayment);
    router.post('/wallet/paynow/verify-sunpay', limiter, paymentController.verifySunpayPayment);
    router.post('/wallet/paynow/sunpay', middlewareController, paymentController.initiateSunpayPayment);
    router.get('/wallet/verify/upi', middlewareController, paymentController.verifyUPIPayment);

    // safe waller
    router.get('/api/walletList',middlewareController, saveController.walletList );
    router.post('/api/createSafeWallet', middlewareController, saveController.createSafeWallet);
    router.post('/api/recievedSafeWallet', middlewareController, saveController.recievedSafeWallet);

    router.get('/mian', middlewareController, homeController.mianPage);

    router.get('/recordsalary', middlewareController, homeController.recordsalary);
    router.get('/getrecord', middlewareController, homeController.getSalaryRecord);
    router.get('/about', middlewareController, homeController.aboutPage);
    router.get('/redenvelopes', middlewareController, homeController.redenvelopes);
    router.get('/mian/forgot', middlewareController, homeController.forgot);
    router.get('/newtutorial', homeController.newtutorial);
    router.get('/about/privacyPolicy', middlewareController, homeController.privacyPolicy);
    router.get('/about/riskAgreement', middlewareController, homeController.riskAgreement);

    router.get('/myProfile', middlewareController, homeController.myProfilePage);

    router.post('/admin/manager/settings/demo', adminController.middlewareAdminController, adminController.settingdemo);




    // BET K5D
    router.get('/5d', middlewareController, k5Controller.K5DPage);
    router.post('/api/webapi/action/5d/join', middlewareController, k5Controller.betK5D); // register
    router.post('/api/webapi/5d/GetNoaverageEmerdList', middlewareController, k5Controller.listOrderOld); // register
    router.post('/api/webapi/5d/GetMyEmerdList', middlewareController, k5Controller.GetMyEmerdList); // register

    // BET K3
    router.get('/k3', middlewareController, k3Controller.K3Page);

    router.post('/api/webapi/action/k3/join', middlewareController, k3Controller.betK3); // register
    router.post('/api/webapi/k3/GetNoaverageEmerdList', middlewareController, k3Controller.listOrderOld); // register
    router.post('/api/webapi/k3/GetMyEmerdList', middlewareController, k3Controller.GetMyEmerdList); // register


    // login | register 
    router.post('/api/webapi/login', accountController.login); // login
    router.post('/api/webapi/notification', middlewareController, accountController.deleteLoginDetail); // delete
    router.get('/api/webapi/notification', middlewareController, accountController.getLoginDetail); //show
    router.post('/api/webapi/register', accountController.register); // register
    router.get('/aviator', middlewareController, userController.aviator);
    router.get('/api/webapi/GetUserInfo', middlewareController, userController.userInfo); // get info account
    
    router.get('/api/webapi/getneedtobet', middlewareController, userController.getneedtobet);
    
    router.post('/api/webapi/change/userInfo', middlewareController, userController.changeUser); // get info account
    router.post('/api/webapi/change/pass', middlewareController, userController.changePassword); // get info account
    router.post('/api/webapi/change/userPhoto', middlewareController, userController.changeUserPhoto); // get info account

    router.post('/api/webapi/rebateCreate', middlewareController, userController.rebateCreate); // get info account
    router.get('/api/webapi/getRebate', middlewareController, userController.getRebate); // get info account

    // bet wingo
    router.post('/api/webapi/action/join', winGoController.betWinGo); // register
    router.post('/api/webapi/GetNoaverageEmerdList', middlewareController, winGoController.listOrderOld); // register
    
    
       router.get('/api/webapi/listOrderOld2', winGoController.listOrderOld2); // register
    
    router.post('/api/webapi/GetMyEmerdList', middlewareController, winGoController.GetMyEmerdList); // register
    
      router.post(
    "/api/webapi/action/cargame/join",
    middlewareController,
    carController.betcargame
  ); // register
  router.post(
    "/api/webapi/cargame/GetNoaverageEmerdList",
    middlewareController,
    carController.listOrderOld
  ); // register
  router.post(
    "/api/webapi/cargame/GetMyEmerdList",
    middlewareController,
    carController.GetMyEmerdList
  ); // register


    router.get('/api/webapi/totalcommission', middlewareController, userController.totalCommission); // register
    // promotion
    router.get('/api/webapi/promotion', middlewareController, userController.promotion); // register
    router.get('/api/webapi/totalcommission', middlewareController, userController.totalCommission); // register
    router.get('/api/webapi/transactionhistory', middlewareController, userController.transactionHistory); // register
    router.post('/api/webapi/checkIn', middlewareController, userController.checkInHandling); // register
    router.get('/api/webapi/check/Info', middlewareController, userController.infoUserBank); // register
    router.post('/api/webapi/addBank', middlewareController, userController.addBank); // register
      router.post(
    "/api/webapi/addusdt",
    middlewareController,
    userController.addUSDT
  ); // register
  
    router.post('/api/webapi/otp', middlewareController, userController.verifyCode); // register
    router.post('/api/webapi/use/redenvelope', middlewareController, userController.useRedenvelope); // register
    router.get('/api/webapi/get/redenvelope', middlewareController, userController.getRedenvelope); // register
    router.get('/api/webapi/new-subordinate', middlewareController, userController.newSubordinateData); // register
    router.get('/api/webapi/calculateDownlineBonuses', middlewareController, userController.calculateDownlineBonuses);
    // wallet   upload.none(),
    router.post('/api/webapi/recharge', middlewareController,  userController.recharge);
    
    
        router.post(
  "/api/webapi/zilpayCallback",

  userController.zilpayCallback
);


  
   router.post(
    "/api/webapi/zilpay",
 middlewareController,
    userController.zilpay
  );
  
  
  
    router.post('/api/webapi/cancel_recharge', middlewareController, userController.cancelRecharge); // register
    router.post('/wowpay/create', middlewareController, userController.wowpay);
    router.post('/api/webapi/confirm_recharge', middlewareController, userController.confirmRecharge);
    router.get('/api/webapi/myTeam', middlewareController, userController.listMyTeam); // register
    router.get('/api/webapi/recharge/list', middlewareController, userController.listRecharge); // register
    router.get('/api/webapi/withdraw/list', middlewareController, userController.listWithdraw); // register
    router.get('/api/webapi/recharge/check', middlewareController, userController.recharge2); // register
    router.post('/api/webapi/withdrawal', middlewareController, userController.withdrawal3); // register
    router.post('/api/webapi/callback_bank', middlewareController, userController.callback_bank); // register
    router.post('/api/webapi/recharge/update', middlewareController, userController.updateRecharge); // update recharge
    // router.post('/api/webapi/transfer', middlewareController, userController.transfer); // register
    // router.get('/api/webapi/transfer_history', middlewareController, userController.transferHistory); //
    router.get('/api/webapi/confirm_recharge_usdt', middlewareController, userController.confirmUSDTRecharge); //
    router.post('/api/webapi/confirm_recharge_usdt', middlewareController, userController.confirmUSDTRecharge); //

    router.post('/api/webapi/search', middlewareController, userController.search); // register


    // daily
    router.get('/manager/index', dailyController.middlewareDailyController, dailyController.dailyPage);
    router.get('/manager/listRecharge', dailyController.middlewareDailyController, dailyController.listRecharge);
    router.get('/manager/listWithdraw', dailyController.middlewareDailyController, dailyController.listWithdraw);
    router.get('/manager/members', dailyController.middlewareDailyController, dailyController.listMeber);
    router.get('/manager/profileMember', dailyController.middlewareDailyController, dailyController.profileMember);
    router.get('/manager/settings', dailyController.middlewareDailyController, dailyController.settingPage);
    router.get('/manager/gifts', dailyController.middlewareDailyController, dailyController.giftPage);
    router.get('/manager/support', dailyController.middlewareDailyController, dailyController.support);
    router.get('/manager/member/info/:phone', dailyController.middlewareDailyController, dailyController.pageInfo);



    router.post('/manager/member/info/:phone', dailyController.middlewareDailyController, dailyController.userInfo);
    router.post('/manager/member/listRecharge/:phone', dailyController.middlewareDailyController, dailyController.listRechargeMem);
    router.post('/manager/member/listWithdraw/:phone', dailyController.middlewareDailyController, dailyController.listWithdrawMem);
    router.post('/manager/member/redenvelope/:phone', dailyController.middlewareDailyController, dailyController.listRedenvelope);
    router.post('/manager/member/bet/:phone', dailyController.middlewareDailyController, dailyController.listBet);


    router.post('/manager/settings/list', dailyController.middlewareDailyController, dailyController.settings);
    router.post('/manager/createBonus', dailyController.middlewareDailyController, dailyController.createBonus);
    router.post('/manager/listRedenvelops', dailyController.middlewareDailyController, dailyController.listRedenvelops);

    router.post('/manager/listRecharge', dailyController.middlewareDailyController, dailyController.listRechargeP);
    router.post('/manager/listWithdraw', dailyController.middlewareDailyController, dailyController.listWithdrawP);

    router.post('/api/webapi/statistical', dailyController.middlewareDailyController, dailyController.statistical);
    router.post('/manager/infoCtv', dailyController.middlewareDailyController, dailyController.infoCtv); // get info account
    router.post('/manager/infoCtv/select', dailyController.middlewareDailyController, dailyController.infoCtv2); // get info account
    router.post('/api/webapi/manager/listMember', dailyController.middlewareDailyController, dailyController.listMember); // get info account

    router.post('/api/webapi/manager/buff', dailyController.middlewareDailyController, dailyController.buffMoney); // get info account


    router.post('/admin/manager/settings/need', adminController.middlewareAdminController, adminController.settingneed);

    // admin

    //  user problem
    router.post('/api/webapi/userProblem', middlewareController, userController.userProblem); // register
    router.post('/api/webapi/userProblem-get', middlewareController, userController.userProblemGet); // register
    router.get('/api/webapi/admin/livechat', middlewareController, userController.adminProblemGet); // register
    router.post('/api/webapi/admin/livechatupdate', middlewareController, userController.adminProblemSubmit); // register

    router.get('/api/webapi/admin/get-commission', middlewareController, winGoController.tradeCommissionGet); // register

    router.get('/api/webapi/admin/update-commission', middlewareController, winGoController.tradeCommissionadmin); // register


    router.get('/admin/manager/agent-report', adminController.agentReportPage);

    router.post('/commissionsreport', userController.commissionsreport);


  // spiner
    router.post(
        "/admin/manager/set-spin-data",
        // adminController.middlewareAdminController,
        adminController.spinController
    );
    router.get(
        "/api/webapi/get-spin-data",
        middlewareController,
        userController.getSpinData
    );
    router.post(
        "/api/webapi/clime-spin-data",
        middlewareController,
        userController.claimSpin
    );

    router.get(
        "/api/webapi/getweeldetails",
        middlewareController,
        userController.redeemSpin
    );
     router.get(
    "/api/webapi/spin-history",
    middlewareController,
    userController.spineHistory
  );
    
      router.get(
    "/admin/manager/spinwheel",
    adminController.middlewareAdminController,
    adminController.spinwheel
  );
  

    router.get('/admin/manager/lives', adminController.middlewareAdminController, adminController.livePage); // get info account

    router.get('/admin/manager/userlevel', adminController.middlewareAdminController, adminController.userlevelPage); // get info account


    router.post('/api/webapi/admin/manager/user-data', adminController.middlewareAdminController, adminController.downlinerecharge_data_admin); // get promotion data       

    router.post('/admin/manager/addust', adminController.middlewareAdminController, adminController.adminaddUSDT);

    router.get('/admin/manager/banner', adminController.bannerPage);
    router.get('/admin/manager/activity-banner', adminController.activitybannerPage);
    router.get('/admin/manager/logo-setting', adminController.logoSettingPage);
    router.get('/admin/manager/chennal-setting', adminController.chennalSettingPage);


    router.get('/api/webapi/banner', adminController.getBanner);
    router.post('/api/webapi/banners', adminController.updateBanner);
    router.post('/api/webapi/activity-banners', adminController.updateActivityBanner);
    router.post('/api/webapi/logo-banners', adminController.updateLogo);
    router.post('/api/webapi/update-chennal', adminController.updateChennal);


    router.post('/api/webapi/getDataRecharge', adminController.getDataRecharge);


   router.get(
    "/admin/manager/carIndex",
    adminController.middlewareAdminController,
    adminController.adminCarPage
  ); // get info account
  router.get(
    "/admin/manager/carIndex/3",
    adminController.middlewareAdminController,
    adminController.adminCarPage3
  ); // get info account
  router.get(
    "/admin/manager/carIndex/5",
    adminController.middlewareAdminController,
    adminController.adminCarPage5
  ); // get info account
  router.get(
    "/admin/manager/carIndex/10",
    adminController.middlewareAdminController,
    adminController.adminCarPage10
  ); // get info account
  
  
  
    router.get('/admin/manager/index', adminController.middlewareAdminController, adminController.adminPage); // get info account
    router.get('/admin/manager/index/3', adminController.middlewareAdminController, adminController.adminPage3); // get info account
    router.get('/admin/manager/index/5', adminController.middlewareAdminController, adminController.adminPage5); // get info account
    router.get('/admin/manager/index/10', adminController.middlewareAdminController, adminController.adminPage10); // get info account

    // trx
    router.get('/admin/manager/trx', adminController.middlewareAdminController, adminController.admintrxPage); // get info account
    router.get('/admin/manager/trx/3', adminController.middlewareAdminController, adminController.admintrxPage3); // get info account
    router.get('/admin/manager/trx/5', adminController.middlewareAdminController, adminController.admintrxPage5); // get info account
    router.get('/admin/manager/trx/10', adminController.middlewareAdminController, adminController.admintrxPage10); // get info account

    router.get('/admin/manager/5d', adminController.middlewareAdminController, adminController.adminPage5d); // get info account
    router.get('/admin/manager/k3', adminController.middlewareAdminController, adminController.adminPageK3); // get info account


    router.get('/admin/manager/members', adminController.middlewareAdminController, adminController.membersPage); // get info account
    router.get('/admin/manager/createBonus', adminController.middlewareAdminController, adminController.giftPage); // get info account
    router.get('/admin/manager/ctv', adminController.middlewareAdminController, adminController.ctvPage); // get info account
    router.get('/admin/manager/ctv/profile/:phone', adminController.middlewareAdminController, adminController.ctvProfilePage); // get info account

    router.get('/admin/manager/turnover', adminController.middlewareAdminController, adminController.turnover); // get info account
    router.get('/admin/manager/betting', adminController.middlewareAdminController, adminController.betting); // get info account
    router.get('/admin/manager/today_report', adminController.middlewareAdminController, adminController.todayreport); // get info account
    router.post('/admin/manager/settings/message', adminController.middlewareAdminController, adminController.settingMessage); // get info account
    router.get('/admin/manager/settings', adminController.middlewareAdminController, adminController.settings); // get info account
    router.get('/admin/manager/listRedenvelops', adminController.middlewareAdminController, adminController.listRedenvelops); // get info account
    router.post('/admin/manager/infoCtv', adminController.middlewareAdminController, adminController.infoCtv); // get info account
    router.post('/admin/manager/infoCtv/select', adminController.middlewareAdminController, adminController.infoCtv2); // get info account
    router.post('/admin/manager/settings/bank', adminController.middlewareAdminController, adminController.settingBank); // get info account
    router.post('/admin/manager/settings/cskh', adminController.middlewareAdminController, adminController.settingCskh); // get info account
    router.post('/admin/manager/settings/buff', adminController.middlewareAdminController, adminController.settingbuff); // get info account
    router.post('/admin/manager/create/ctv', adminController.middlewareAdminController, adminController.register); // get info account
    router.post('/admin/manager/settings/get', adminController.middlewareAdminController, adminController.settingGet); // get info account
    router.post('/admin/manager/createBonus', adminController.middlewareAdminController, adminController.createBonus); // get info account

    router.post('/admin/member/listRecharge/:phone', adminController.middlewareAdminController, adminController.listRechargeMem);
    router.post('/admin/member/listWithdraw/:phone', adminController.middlewareAdminController, adminController.listWithdrawMem);
    router.post('/admin/member/redenvelope/:phone', adminController.middlewareAdminController, adminController.listRedenvelope);
    router.post('/admin/member/bet/:phone', adminController.middlewareAdminController, adminController.listBet);


    router.get('/admin/manager/export/todayrecharge', adminController.middlewareAdminController, adminController.todayrechargeexport); // get info account
    router.get('/admin/manager/recharge', adminController.middlewareAdminController, adminController.rechargePage); // get info account
    router.get('/admin/manager/withdraw', adminController.middlewareAdminController, adminController.withdraw); // get info account
    router.get('/admin/manager/autoWithdrawal', adminController.middlewareAdminController, adminController.autoWithdrawal);    
    
    // router.get('/admin/manager/level', adminController.middlewareAdminController, adminController.level); // get info account
    router.get('/admin/manager/levelSetting', adminController.middlewareAdminController, adminController.levelSetting);
    router.get('/admin/manager/CreatedSalaryRecord', adminController.middlewareAdminController, adminController.CreatedSalaryRecord);
    router.get('/admin/manager/rechargeRecord', adminController.middlewareAdminController, adminController.rechargeRecord); // get info account
    router.get('/admin/manager/withdrawRecord', adminController.middlewareAdminController, adminController.withdrawRecord); // get info account
    router.get('/admin/manager/statistical', adminController.middlewareAdminController, adminController.statistical); // get info account
    router.get('/admin/member/info/:id', adminController.middlewareAdminController, adminController.infoMember);
    router.get('/api/webapi/admin/getLevelInfo', adminController.middlewareAdminController, adminController.getLevelInfo);
    router.get('/api/webapi/admin/getSalary', adminController.middlewareAdminController, adminController.getSalary);


    router.post('/admin/member/editbank', adminController.middlewareAdminController, adminController.editbank);
    router.post('/api/webapi/admin/updateLevel', adminController.middlewareAdminController, adminController.updateLevel); // get info account
    router.post('/api/webapi/admin/CreatedSalary', adminController.middlewareAdminController, adminController.CreatedSalary); // get info account
    router.post('/api/webapi/admin/listMember', adminController.middlewareAdminController, adminController.listMember); // get info account
    router.post('/api/webapi/admin/listctv', adminController.middlewareAdminController, adminController.listCTV); // get info account
    router.post('/api/webapi/admin/withdraw', adminController.middlewareAdminController, adminController.handlWithdraw); // get info account
   
   
    router.post('/api/webapi/admin/withdrawauto', adminController.middlewareAdminController, adminController.handlWithdrawauto); // get info account
     router.post('/api/webapi/admin/handlWithdrawCallback',upload.none(), adminController.handlWithdrawCallback); // get info account
    
    
    router.post('/api/webapi/admin/recharge', adminController.middlewareAdminController, adminController.recharge); // get info account
    router.post('/api/webapi/admin/rechargepending', adminController.middlewareAdminController, adminController.rechargepending); // get info account
    
    router.post('/api/webapi/admin/withdrawpending', adminController.middlewareAdminController, adminController.withdrawpending);     
        
    router.post('/api/webapi/admin/rechargeDuyet', adminController.middlewareAdminController, adminController.rechargeDuyet); // get info account
    
     router.post(
    "/api/webapi/admin/spinset",
    adminController.middlewareAdminController,
    adminController.spinset
  ); // get info account
  
    
    router.post('/api/webapi/admin/member/info', adminController.middlewareAdminController, adminController.userInfo); // get info account
    router.post('/api/webapi/admin/statistical', adminController.middlewareAdminController, adminController.statistical2); // get info account

    router.post('/api/webapi/admin/banned', adminController.middlewareAdminController, adminController.banned); // get info account
    router.post('/api/webapi/admin/turnover', adminController.middlewareAdminController, adminController.turnover_report); // get info account
    router.post('/api/webapi/admin/betting', adminController.middlewareAdminController, adminController.betting_report); // get info account
    router.post('/api/webapi/admin/todayreport', adminController.middlewareAdminController, adminController.today_report); // get info account

  router.post(
    "/api/webapi/admin/racing/totalJoin",
    adminController.middlewareAdminController,
    adminController.totalJoinRacing
  ); // get info account
  
    router.post('/api/webapi/admin/totalJoin', adminController.middlewareAdminController, adminController.totalJoin); // get info account
    router.post('/api/webapi/admin/change', adminController.middlewareAdminController, adminController.changeAdmin); // get info account
     router.post(
    "/api/webapi/admin/racing/change",
    adminController.middlewareAdminController,
    adminController.changeAdminRacing
  ); // get info account
  
  
    router.post('/api/webapi/admin/profileUser', adminController.middlewareAdminController, adminController.profileUser); // get info account

    // admin 5d 
    router.post('/api/webapi/admin/5d/listOrders', adminController.middlewareAdminController, adminController.listOrderOld); // get info account
    router.post('/api/webapi/admin/k3/listOrders', adminController.middlewareAdminController, adminController.listOrderOldK3); // get info account
    router.post('/api/webapi/admin/5d/editResult', adminController.middlewareAdminController, adminController.editResult); // get info account
    router.post('/api/webapi/admin/k3/editResult', adminController.middlewareAdminController, adminController.editResult2); // get info account
    // my admin code
    router.get('/admin/manager/notification', adminController.middlewareAdminController, adminController.notificationPage); // get info account
    router.post('/api/webapi/admin/create-notification', adminController.middlewareAdminController, adminController.createNotification); // get info account
    router.post('/api/webapi/admin/delete-notification/:id', adminController.middlewareAdminController, adminController.singleNotificationDelete); // get info account


    router.post('/api/webapi/admin/democommission', adminController.middlewareAdminController, adminController.addDemoTradecommission); // get info account
    router.get('/api/webapi/getCopyWithdraw', adminController.middlewareAdminController, adminController.getCopyWithdraw); // get info account


    router.get('/api/webapi/GetTopBettingboardGame/:app_id', middlewareController, bettingController.boardGame);
    router.get('/api/webapi/jilihistory/:account', jilliController.gamehistory);
    // router.get('/api/webapi/GetJilliboardGame/:gameId', middlewareController, jilliController.boardGame);
    // router.get('/api/webapi/getboardGameInfo', middlewareController, jilliController.getboardGameInfo);
    // router.get('/api/webapi/transferMoneyToMainWallet', middlewareController, jilliController.transferMoneyToMainWallet);


    router.get('/api/webapi/GetJilliboardGame/:gameId', middlewareController, jilliController.jillistart);
    router.get('/api/webapi/getboardGameInfo', middlewareController, jilliController.jillimoney);
    router.get('/api/webapi/transferMoneyToMainWallet', middlewareController, jilliController.jillitransfermoney);
    
    
       
        //   pages
  router.get(
    "/admin/manager/deposite",
    adminController.middlewareAdminController,
    adminController.depositePage
  );
  router.get(
    "/admin/manager/withdrawal",
    adminController.middlewareAdminController,
    adminController.withdrawalPage
  );

  router.get(
    "/admin/manager/changeloginid",
    adminController.middlewareAdminController,
    adminController.changeloginIdPass
  );
  router.get(
    "/admin/manager/modifyBankInfo",
    adminController.middlewareAdminController,
    adminController.modifyBankInfo
  );
  router.get(
    "/admin/manager/usdtAddress",
    adminController.middlewareAdminController,
    adminController.usdtaddress
  );
  router.get(
    "/admin/manager/activityBonus",
    adminController.middlewareAdminController,
    adminController.activityBonus
  );

  router.get(
    "/admin/manager/gameproblems",
    adminController.middlewareAdminController,
    adminController.gameProblems
  );
  
// suport system  
   router.get("/api/recharge/:auth",getRecharge);
router.get("/api/withdrawl2/:auth",getwithdrawl2);

  
  
  
  router.post("/api/deposit" ,depositNotReceived ) ;
  
  router.post("/api/ifsc" , ifscModification );
  
  router.post("/api/bankName" , bankName)
  
  router.post("/api/modification",bankModification);
  
  router.post("/api/usdt", addUSDTAddress);
  
  router.post("/api/bonus" ,  addBonus);
  
  router.post("/api/problem", addProblem);
  
  router.post("/api/sendotp", sendOtp);
  
  router.post("/api/updatepassword", updatePassword )
  
  router.post("/api/password", updatePassword2)
  
  
  //get details api
  router.get("/api/webapi/getdetails", getDepositNotReceived ); //
 router.get("/api/webapi/usdtdetails",getUsdtAddress)



  router.get("/api/webapi/modificationdetails",getifscModification);
  router.get("/api/webapi/userbankdetails",getUserBank);



  router.get("/api/webapi/bankdetails",getBankModification);//
  router.get("/api/webapi/bonusdetails",bonusDetails); //
  router.get("/api/webapi/problemsdetails" ,problemsDetails);//
  router.get("/api/webapi/withproblem",getwithdrawlProblems);

router.post("/api/withdrawlproblem" ,withdrawlProblems)


  //Admin 
 router.post("/api/webapi/status/:status/:id" ,depositAcceptOrReject);

router.post("/api/webapi/bankstatus/:status/:id",modifyBankAcceptorReject);


router.post("/api/webapi/addressstatus/:status/:id",addressAcceptOrReject);

router.post("/api/webapi/bonusstatus/:status/:id",bonusAcceptOrReject);

router.post("/api/webapi/problemsstatus/:status/:id",problemAcceptOrReject);

router.post("/api/webapi/withprob/:status/:id",withdrawlProblemsAcceptOrReject);


    return app.use('/', router);
}

module.exports = {
    initWebRouter,
};