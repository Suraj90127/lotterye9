import connection from "../config/connectDB";
import winGoController from "./winGoController";
import k5Controller from "./k5Controller";
import k3Controller from "./k3Controller";
import userController from './userController';
import commissionController from './commissionController';

import cron from 'node-cron';
const cronJobGame1p = (io) => {


  // Every day at 2 AM server time 10pm
     cron.schedule('0 22 * * *', async () => {
    //       await commissionController.count_commission();
    //       await commissionController.promotion();
    //       await userController.downlinerecharge_new();
    //   await  userController.vipLevelEvery();
           });
           
           
     // one month
     cron.schedule('0 0 1 * *',async()=>{
       await userController.vipLevelMonthly() 
     } )
     
     


    cron.schedule('0 1 * * *', async() => {
        await connection.execute('UPDATE users SET roses_today = ?', [0]);
        await connection.execute('UPDATE point_list SET money = ?', [0]);
        await connection.execute('UPDATE turn_over SET daily_turn_over = ?', [0]);
    });
}

module.exports = {
    cronJobGame1p
};