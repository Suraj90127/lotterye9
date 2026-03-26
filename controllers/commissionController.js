import connection from "../config/connectDB";
// import jwt from 'jsonwebtoken'
// import md5 from "md5";
import axios from "axios";
import path from 'path';
import fs from 'fs';
// import e from "express";
require('dotenv').config();


const commissions = async (phone, money) => {
    try {
        const [user] = await connection.query(
            'SELECT `id_user`, `phone`, `code`, `invite` FROM users WHERE phone = ? LIMIT 1',
            [phone]
        );

        if (!user.length) return [];
        let userInfo = user[0];
        
        const formattedDate = getCurrentFormattedDate();
        
        const [existingRecord] = await connection.query('SELECT `id` FROM `subordinate_user` WHERE `uid` = ? AND DATE(`date`) = ?', [userInfo.id_user, formattedDate]);

        if (existingRecord.length > 0) {
            await connection.query(`
                UPDATE subordinate_user
                SET bet_amount = ?, date = ?
                WHERE uid = ? AND DATE(date) = ?
            `, [money, formattedDate, userInfo.id_user, formattedDate]);
        } else {
            await connection.query(`
                INSERT INTO subordinate_user (uid, bet_amount, date)
                VALUES (?, ?, ?)
            `, [userInfo.id_user, money, formattedDate]);
        }
            
        const [level] = await connection.query('SELECT * FROM level');

        let checkTime2 = timerJoin2(Date.now());
        let uplines2 = userInfo;
        let count = 0;

        let commissionInserts = [];
        let transactionInserts = [];
        let commissionUpdates = [];

        for (let i = 0; i < 6; i++) {
            if (!uplines2.invite) break;

            const [upline1] = await connection.query(
                'SELECT `phone`, `invite` FROM users WHERE code = ? LIMIT 1',
                [uplines2.invite]
            );

            if (!upline1.length) break;
            count++;

            let commissionAmount = (money / 100) * level[i].f1;

            commissionInserts.push([
                upline1[0].phone,
                uplines2.phone,
                'bet commission',
                commissionAmount,
                money,
                count,
                checkTime2
            ]);

            transactionInserts.push([
                upline1[0].phone,
                'Agent Commission',
                commissionAmount,
                checkTime2
            ]);

            let existing = commissionUpdates.find(c => c.phone === upline1[0].phone);
            if (existing) {
                existing.amount += commissionAmount;
            } else {
                commissionUpdates.push({
                    phone: upline1[0].phone,
                    amount: commissionAmount
                });
            }

            uplines2 = upline1[0];
        }

       if (commissionInserts.length) {
           await connection.query(
               'INSERT INTO subordinatedata (`phone`, `bonusby`, `type`, `commission`, `amount`, `level`, `date`) VALUES ?',
               [commissionInserts]
           );
       }

       if (transactionInserts.length) {
           await connection.query(
               'INSERT INTO transaction_history (`phone`, `detail`, `balance`, `time`) VALUES ?',
               [transactionInserts]
           );
       }

        return commissionUpdates;
        
    } catch (e) {
        console.error('Error in commissions function:', e);
        return [];
    }
};

const count_commission = async (req, res) => {
    try {
        
        const formattedDate = getCurrentFormattedDate();
        
        const [betusers] = await connection.execute(
            'SELECT `phone`, SUM(`money`) AS total_money FROM `minutes_1` WHERE `iscommission` = 0 AND `isdemo` = 0 AND date(`today`) = ? GROUP BY `phone`',
            [formattedDate]
        );

        if (betusers.length === 0) {
            return res.status(200).json({
                message: 'No users with pending commission!',
                status: true
            });
        }

        let totalCommissionUpdates = [];
        let updateQueries = [];
        let insertQueries = [];
        let insertQueries_promotion = [];
        

        let sumdate = new Date().toISOString().slice(0, 19).replace('T', ' ');

        for (let user of betusers) {
            
            
            
            const updates = await commissions(user.phone, user.total_money);
            console.log("updates", updates);
            
            for (let update of updates) {
                let existing = totalCommissionUpdates.find(c => c.phone === update.phone);
                if (existing) {
                    existing.amount += update.amount;
                } else {
                    totalCommissionUpdates.push(update);
                }
            }
        }

        for (let user of totalCommissionUpdates) {
            updateQueries.push(
                connection.execute(
                    'UPDATE `users` SET `money` = `money` + ?, `pending_commission` = 0 WHERE `phone` = ?',
                    [user.amount, user.phone]
                )
            );
            
            insertQueries_promotion.push(
                connection.execute(
                    'INSERT INTO `promotion_data`(`phone`, `yesterday_commission`, `date`) VALUES (?, ?, ?)',
                    [user.phone, user.amount, formattedDate]
                )
            );

            insertQueries.push(
                connection.execute(
                    'INSERT INTO transaction_history (phone, detail, balance, `time`) VALUES (?, ?, ?, ?)',
                    [user.phone, 'Team trade commission', user.amount, sumdate]
                )
            );
        }

        await Promise.all([...updateQueries, ...insertQueries, ...insertQueries_promotion]);
        
        const totalAmount = totalCommissionUpdates.reduce((sum, entry) => sum + entry.amount, 0);


        return res.status(200).json({
            message: 'Commissions processed successfully!',
            totalCommissionUpdates,
            totalAmount,
            status: true
        });
    } catch (error) {
        console.error('Error processing commissions:', error);
        return res.status(500).json({
            message: 'Error processing commissions',
            status: false
        });
    }
};




const count_commission_review = async (req, res) => {
    try {
        const formattedDate = getCurrentFormattedDate();
        
        // Fetch users from promotion_data table
        const [betusers] = await connection.execute(
            'SELECT `phone`, `yesterday_commission` FROM `promotion_data` WHERE DATE(`date`) = ?',
            [formattedDate]
        );

        if (!betusers.length) {
            return res.status(200).json({
                message: 'No commissions to process',
                status: true
            });
        }

        let updateQueries = [];
        let totalCommissionUpdates = 0;
        let totalAmount = 0;

        for (let user of betusers) {
            if (user.yesterday_commission > 0) {
                updateQueries.push(
                    connection.execute(
                        'UPDATE `users` SET `money` = `money` - ? WHERE `phone` = ?',
                        [user.yesterday_commission, user.phone]
                    )
                );
                totalCommissionUpdates++;
                totalAmount += user.yesterday_commission;
            }
        }

        if (updateQueries.length > 0) {
            await Promise.all(updateQueries);
        }

        return res.status(200).json({
            message: 'Commissions processed successfully!',
            totalCommissionUpdates,
            totalAmount,
            status: true
        });
    } catch (error) {
        console.error('Error processing commissions:', error);
        return res.status(500).json({
            message: 'Error processing commissions',
            status: false
        });
    }
};





const promotion = async (req, res) => {
    try {
        const [allUsers] = await connection.query('SELECT `id` FROM users');
        
        // const [allUsers] = await connection.query('SELECT `id` FROM users WHERE DATE(login_at) BETWEEN DATE_SUB(CURDATE(), INTERVAL 1 MONTH) AND CURDATE()');
        

        for (let ui of allUsers) {
            try {
                let auth = ui.id;
                
                console.log("auth ji", auth);

                if (!auth) {
                    console.warn(`Skipping user with missing auth token`);
                    continue;
                }

                const [user] = await connection.query('SELECT `phone`, `code`, `invite`, `roses_f`, `roses_f1`, `roses_today` FROM users WHERE `id` = ?', [auth]);

                if (!user || user.length === 0) {
                    console.warn(`User not found for token: ${auth}`);
                    continue;
                }

                let userInfo = user[0];
                let selectedData = [];
                let level2to6activeuser = 0;

                let currentDate = getCurrentFormattedDate();
                

                async function fetchInvitesByCode(code, depth = 1) {
                    if (depth > 6) return;

                    const [inviteData] = await connection.query('SELECT `id_user`,`name_user`,`phone`, `code`, `invite`, `rank`, `user_level`, `total_money` FROM users WHERE `invite` = ?', [code]);
                    const [activeToday] = await connection.query('SELECT `phone`, `code`, `invite`, `time` FROM users WHERE `invite` = ? AND DATE(`today`) = ?', [code, currentDate]);

                    level2to6activeuser += activeToday.length;

                    for (const invite of inviteData) {
                        selectedData.push(invite);
                        await fetchInvitesByCode(invite.code, depth + 1);
                    }
                }

                const [level1_today_rows] = await connection.query('SELECT `phone`, `code`, `invite`, `time` FROM users WHERE `invite` = ?', [userInfo.code]);
                const [level1_today_rows_today] = await connection.query('SELECT `phone`, `code`, `invite`, `time` FROM users WHERE `invite` = ? AND DATE(`today`) = ?', [userInfo.code, currentDate]);

                let totalDepositCount = 0;
                let totalDepositAmount = 0;
                let firstDepositCount = 0;

                for (const user of level1_today_rows) {
                    await fetchInvitesByCode(user.code);
                    const [deposits] = await connection.query('SELECT `money` FROM `recharge` WHERE `phone` = ? AND DATE(`today`) = ? AND `status` = 1', [user.phone, currentDate]);

                    totalDepositCount += deposits.length;
                    totalDepositAmount += deposits.reduce((sum, dep) => sum + parseFloat(dep.money), 0);
                    if (deposits.length > 0) firstDepositCount++;
                }

                const level2_to_level6_today_rows = selectedData;
                let level2_to_level6totalDepositCount = 0;
                let level2_to_level6totalDepositAmount = 0;
                let level2_to_level6firstDepositCount = 0;

                for (const user of level2_to_level6_today_rows) {
                    const [deposits] = await connection.query('SELECT `money` FROM `recharge` WHERE `phone` = ? AND DATE(`today`) = ? AND `status` = 1', [user.phone, currentDate]);

                    level2_to_level6totalDepositCount += deposits.length;
                    level2_to_level6totalDepositAmount += deposits.reduce((sum, dep) => sum + parseFloat(dep.money), 0);
                    if (deposits.length > 0) level2_to_level6firstDepositCount++;
                }

                const formattedNextDate = new Date().toISOString().split('T')[0];
                const [existingUser] = await connection.query('SELECT `id` FROM `promotion_data` WHERE `phone` = ? AND date(`date`) = ?', [userInfo.phone, currentDate]);

                if (existingUser.length > 0) {
                    await connection.query('UPDATE `promotion_data` SET `direct_register` = ?, `direct_deposit_num` = ?, `direct_deposit_amount` = ?, `direct_deposit_first` = ?, `indirect_register` = ?, `indirect_deposit_num` = ?, `indirect_deposit_amount` = ?, `indirect_deposit_first` = ?, `levelonealltimeactive` = ?, `level2to6alltimeactive` = ? WHERE `phone` = ? AND date(`date`) = ?', [
                        level1_today_rows_today.length, totalDepositCount, totalDepositAmount, firstDepositCount,
                        level2to6activeuser, level2_to_level6totalDepositCount, level2_to_level6totalDepositAmount, level2_to_level6firstDepositCount,
                        level1_today_rows.length, selectedData.length,
                        userInfo.phone, currentDate
                    ]);
                } else {
                    await connection.query('INSERT INTO `promotion_data` (`phone`, `direct_register`, `direct_deposit_num`, `direct_deposit_amount`, `direct_deposit_first`, `indirect_register`, `indirect_deposit_num`, `indirect_deposit_amount`, `indirect_deposit_first`, `levelonealltimeactive`, `level2to6alltimeactive`, date) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [
                        userInfo.phone, level1_today_rows_today.length, totalDepositCount, totalDepositAmount, firstDepositCount,
                        level2to6activeuser, level2_to_level6totalDepositCount, level2_to_level6totalDepositAmount, level2_to_level6firstDepositCount,
                        level1_today_rows.length, selectedData.length, currentDate
                    ]);
                }
            } catch (innerError) {
                console.error(`Error processing user token: ${ui.token}`, innerError);
                continue;
            }
        }

        console.log("All done every thing okay done promo");
        
        return "All done"
    } catch (error) {
        console.error("An error occurred:", error);
    }
};

//  promotion()

let promotionInterval;

function timerJoin6(params = '', addHours = 0) {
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
    
    const hour = parseInt(getPart('hour'), 10); // Convert to number
    
    // Run promotion() between 1 AM - 3 AM
    if (hour >= 1 && hour < 2) {
        // const result = promotion();
        console.log(result);
        
        // Stop interval if promotion() returns "All done"
        if (result === "All done") {
            clearInterval(promotionInterval);
            console.log("Interval stopped.");
        }
    } else {
        console.log("Not Allowed");
    }
}


// setInterval(timerJoin6, 60 * 1000);





const getCurrentFormattedDate = () => {
    const date = new Date();
    date.setDate(date.getDate() - 1);
    const options = { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' };
    const formattedDate = new Intl.DateTimeFormat('en-CA', options).format(date); // 'en-CA' gives YYYY-MM-DD format
    return formattedDate;
};

//const promotion = async (req, res) => {
//    try {
//        const formattedDate = getCurrentFormattedDate();
//
//        const [alluser] = await connection.query(`
//            SELECT 
//                r.phone,
//                COUNT(r.id) AS total_success_recharges,
//                SUM(r.money) AS total_success_amount,
//                DATE((SELECT MIN(today) FROM recharge WHERE phone = r.phone AND status = 1)) AS first_success_deposit_date,
//                CASE 
//                    WHEN DATE((SELECT MIN(today) FROM recharge WHERE phone = r.phone AND status = 1)) = ? THEN 1
//                    ELSE 0
//                END AS is_first_deposit
//            FROM 
//                recharge r
//            WHERE 
//                r.status = 1
//                AND DATE(r.today) = ?
//                AND r.isdemo = 0
//            GROUP BY 
//                r.phone
//        `, [formattedDate, formattedDate]);
//        
//        
//        
//        for (let user_recharge of alluser) {
//            const [user] = await connection.query('SELECT id_user, phone, code, invite FROM users WHERE phone = ?', [user_recharge.phone]);
//            if (!user.length) continue;
//
//            const userInfo = user[0];
//            const [level1_upline] = await connection.query('SELECT phone, invite FROM users WHERE code = ?', [userInfo.invite]);
//            
//            
//            const [existingRecord] = await connection.query('SELECT `id` FROM `subordinate_user` WHERE `uid` = ? AND DATE(`date`) = ?', [userInfo.id_user, formattedDate]);
//
//            if (existingRecord.length > 0) {
//                await connection.query(`
//                    UPDATE subordinate_user
//                    SET recharge_amount = ?, date = ?
//                    WHERE uid = ? AND DATE(date) = ?
//                `, [user_recharge.total_success_amount, formattedDate, userInfo.id_user, formattedDate]);
//            } else {
//                await connection.query(`
//                    INSERT INTO subordinate_user (uid, recharge_amount, date)
//                    VALUES (?, ?, ?)
//                `, [userInfo.id_user, user_recharge.total_success_amount, formattedDate]);
//            }
//
//            if (level1_upline.length) {
//                await updateOrInsertPromotionData(level1_upline[0].phone, user_recharge, formattedDate, 'direct');
//            }
//
//            let uplines2 = level1_upline[0];
//
//            for (let i = 0; i < 6 && uplines2?.invite; i++) {
//                const [upline1] = await connection.query('SELECT phone, invite FROM users WHERE code = ? LIMIT 1', [uplines2.invite]);
//                if (!upline1.length) break;
//
//                uplines2 = upline1[0];
//                await updateOrInsertPromotionData(uplines2.phone, user_recharge, formattedDate, 'indirect');
//            }
//        }
//
//        const [allUsers_register] = await connection.query(`
//            SELECT 
//                u.phone,
//                u.invite,
//                u.today AS registration_date
//            FROM 
//                users u
//            WHERE 
//                DATE(u.today) = ?
//                AND u.isdemo = 0
//        `, [formattedDate]);
//
//        for (let user of allUsers_register) {
//            const [level1Upline] = await connection.query('SELECT `phone`, `invite` FROM users WHERE `code` = ?', [user.invite]);
//
//            if (level1Upline.length > 0) {
//                await updateOrInsertRegisterData(level1Upline[0].phone, formattedDate, true);
//
//                let uplines2 = level1Upline[0];
//
//                for (let i = 0; i < 6; i++) {
//                    if (!uplines2.invite) break;
//
//                    const [upline] = await connection.query('SELECT `phone`, `invite` FROM users WHERE `code` = ? LIMIT 1', [uplines2.invite]);
//
//                    if (!upline.length) break;
//                    uplines2 = upline[0];
//
//                    await updateOrInsertRegisterData(uplines2.phone, formattedDate, false);
//                }
//            }
//        }
//    } catch (error) {
//        console.error('An error occurred:', error);
//        //res.status(500).json({ message: 'Internal server error', status: false });
//    }
//};

const updateOrInsertPromotionData = async (phone, user_recharge, date, type) => {
    const [existingUser] = await connection.query('SELECT id FROM promotion_data WHERE phone = ? AND DATE(date) = ?', [phone, "2025-03-10"]);

    const fields = type === 'direct' ? ['direct_deposit_num', 'direct_deposit_amount', 'direct_deposit_first'] : ['indirect_deposit_num', 'indirect_deposit_amount', 'indirect_deposit_first'];

    if (existingUser.length > 0) {
        await connection.query(`
            UPDATE promotion_data
            SET 
                ${fields[0]} = ${fields[0]} + ?,
                ${fields[1]} = ${fields[1]} + ?,
                ${fields[2]} = ${fields[2]} + ?,
                date = ?
            WHERE 
                phone = ? AND DATE(date) = ?
        `, [
            user_recharge.total_success_recharges,
            user_recharge.total_success_amount,
            user_recharge.is_first_deposit,
            "2025-03-10 00:17:15",
            phone,
            "2025-03-10"
        ]);
    } else {
        await connection.query(`
            INSERT INTO promotion_data (phone, ${fields[0]}, ${fields[1]}, ${fields[2]}, date)
            VALUES (?, ?, ?, ?, ?)
        `, [
            phone,
            user_recharge.total_success_recharges,
            user_recharge.total_success_amount,
            user_recharge.is_first_deposit,
            "2025-03-10 00:17:15"
        ]);
    }
};

const updateOrInsertRegisterData = async (phone, date, isDirect) => {
    const [existingUser] = await connection.query('SELECT `id` FROM `promotion_data` WHERE `phone` = ? AND DATE(`date`) = ?', [phone, date]);

    const field = isDirect ? 'direct_register' : 'indirect_register';

    if (existingUser.length > 0) {
        await connection.query(`
            UPDATE promotion_data
            SET 
                ${field} = ${field} + 1,
                date = ?
            WHERE 
                phone = ?
                AND DATE(date) = ?
        `, ["2025-03-10 00:17:15", phone, "2025-03-10"]);
    } else {
        await connection.query(`
            INSERT INTO promotion_data (phone, ${field}, ${isDirect ? 'indirect_register' : 'direct_register'}, date)
            VALUES (?, 1, 0, ?)
        `, [phone, "2025-03-10 00:17:15"]);
    }
};



const promotion_search = async (req, res) => {
    try {
        
        const uid = req.query.uid;

        if (!uid) {
            return res.status(400).json({ error: 'UID is required' });
        }

        const [userdata] = await connection.query('SELECT `token` FROM users WHERE `id_user` = ?', [uid]);
        
        
            
            if (!userdata[0].token) {
                return res.status(200).json({
                    message: 'Invalid user',
                    status: false,
                    timeStamp: timeNow,
                });
            }
            
            let auth = userdata[0].token;
            
            
            
            if (!auth) {
                return res.status(200).json({
                    message: 'Failed',
                    status: false,
                    timeStamp: timeNow,
                });
            }
    
            const [user] = await connection.query('SELECT `phone`, `code`,`invite`, `roses_f`, `roses_f1`, `roses_today` FROM users WHERE `token` = ? ', [auth]);
            const [level] = await connection.query('SELECT * FROM level');
    
            if (!user) {
                return res.status(200).json({
                    message: 'Invalid user',
                    status: false,
                    timeStamp: timeNow,
                });
            }
    
            if (!user || user.length === 0) {
                return res.status(200).json({
                    message: 'No users with pending commission!',
                    status: true,
                });
            }
            
            let userInfo = user[0];
            
            let selectedData = [];
            let level2to6activeuser = 0;
            let currentDate = new Date();
            

            const previousDate = new Date(currentDate);
            previousDate.setDate(currentDate.getDate() - 1);
            currentDate = previousDate.toISOString().slice(0, 10);
    
            async function fetchInvitesByCode(code, depth = 1) {
                if (depth > 6) {
                    return;
                }
    
                const [inviteData] = await connection.query('SELECT `id_user`,`name_user`,`phone`, `code`, `invite`, `rank`, `user_level`, `total_money` FROM users WHERE `invite` = ?', [code]);
    
                const [level2to6activeuser_today] = await connection.query('SELECT `phone`, `code`, `invite`, `time` FROM users WHERE `invite` = ? AND DATE(`today`) = ?', [code, currentDate]);
    
                if (level2to6activeuser_today.length > 0) {
                    level2to6activeuser += level2to6activeuser_today.length;
                }
                if (inviteData.length > 0) {
                    for (const invite of inviteData) {
                        selectedData.push(invite);
                        await fetchInvitesByCode(invite.code, depth + 1);
                    }
                }
            }
    
            const [level1_today_rows] = await connection.query('SELECT `phone`, `code`, `invite`, `time` FROM users WHERE `invite` = ?', [userInfo.code]);
            const [level1_today_rows_today] = await connection.query('SELECT `phone`, `code`, `invite`, `time` FROM users WHERE `invite` = ? AND DATE(`today`) = ?', [userInfo.code, currentDate]);
    
            let totalDepositCount = 0;
            let totalDepositAmount = 0;
            let firstDepositCount = 0;
    
            for (const user of level1_today_rows) {
                await fetchInvitesByCode(user.code);
                const [deposits] = await connection.query('SELECT `id`, `id_order`, `transaction_id`, `utr`, `phone`, `money`, `type`, `status`, `today`, `url`, `time` FROM `recharge` WHERE `phone` = ? AND DATE(`today`) = ? AND `status` = 1', [user.phone, currentDate]);
    
                totalDepositCount += deposits.length;
    
                deposits.forEach((deposit) => {
                    totalDepositAmount += parseFloat(deposit.money);
                });
    
                if (deposits.length > 0) {
                    firstDepositCount++;
                }
            }
    
            const level2_to_level6_today_rows = selectedData;
    
            let level2_to_level6totalDepositCount = 0;
            let level2_to_level6totalDepositAmount = 0;
            let level2_to_level6firstDepositCount = 0;
    
            let level2_to_level6count = 0;
    
            for (const user of level2_to_level6_today_rows) {
                const [deposits] = await connection.query('SELECT `id`, `id_order`, `transaction_id`, `utr`, `phone`, `money`, `type`, `status`, `today`, `url`, `time` FROM `recharge` WHERE `phone` = ? AND DATE(`today`) = ? AND `status` = 1', [user.phone, currentDate]);
    
                level2_to_level6count++;
    
                deposits.forEach((deposit) => {
                    level2_to_level6totalDepositAmount += parseFloat(deposit.money);
                });
    
                if (deposits.length > 0) {
                    level2_to_level6firstDepositCount++;
                }
                level2_to_level6totalDepositCount += deposits.length;
            }
    
            const total_today_count = level2_to_level6count + level1_today_rows.length;
            const rosesF1 = parseFloat(userInfo.roses_f);
            const rosesAll = parseFloat(userInfo.roses_f1);
            let rosesAdd = rosesF1 + rosesAll;
    
            let direct_register = level1_today_rows_today.length;
            let direct_deposit_num = totalDepositCount;
            let direct_deposit_amount = totalDepositAmount;
            let direct_deposit_first = firstDepositCount;
    
            let indirect_register = level2to6activeuser;
            let indirect_deposit_num = level2_to_level6totalDepositCount;
            let indirect_deposit_amount = level2_to_level6totalDepositAmount;
            let indirect_deposit_first = level2_to_level6firstDepositCount;
            
            let levelonealltimeactive = level1_today_rows.length;
            let level2to6alltimeactive = selectedData.length;
                
                
                
            const htmlResponse = `
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Promotion Stats</title>
                    <style>
                        body { font-family: Arial, sans-serif; margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #f4f4f9; }
                        .container { background: #fff; padding: 20px; border-radius: 12px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); width: 100%; max-width: 600px; }
                        h2 { text-align: center; color: #333; }
                        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
                        th { background-color: #007bff; color: #fff; }
                        tr:hover { background-color: #f1f1f1; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <h2>Promotion Statistics</h2>
                        <table>
                            <tr><th>Metric</th><th>Value</th></tr>
                            <tr><td>Direct Register</td><td>${direct_register}</td></tr>
                            <tr><td>Direct Deposit Number</td><td>${direct_deposit_num}</td></tr>
                            <tr><td>Direct Deposit Amount</td><td>${direct_deposit_amount}</td></tr>
                            <tr><td>Direct First Deposit</td><td>${direct_deposit_first}</td></tr>
                            <tr><td>Indirect Register</td><td>${indirect_register}</td></tr>
                            <tr><td>Indirect Deposit Number</td><td>${indirect_deposit_num}</td></tr>
                            <tr><td>Indirect Deposit Amount</td><td>${indirect_deposit_amount}</td></tr>
                            <tr><td>Indirect First Deposit</td><td>${indirect_deposit_first}</td></tr>
                            <tr><td>Level 1 All-time Active</td><td>${levelonealltimeactive}</td></tr>
                            <tr><td>Level 2-6 All-time Active</td><td>${level2to6alltimeactive}</td></tr>
                            <tr><td>Date</td><td>${currentDate}</td></tr>
                        </table>
                    </div>
                </body>
                </html>
            `;
    
            res.send(htmlResponse);
        
        
        
        console.log("all done");

    } catch (error) {
        console.error("An error ommkk:", error);

    }
}


const totalCommission = async (req, res) => {
    
    

    let auth = req.cookies.auth;
    if (!auth) {
        return res.status(200).json({
            message: 'Failed',
            status: false,
            timeStamp: timeNow,
        });
    }
    try {

    const [user] = await connection.query('SELECT `phone`, `code`,`invite`, `roses_f`, `roses_f1`, `roses_today` FROM users WHERE `token` = ? ', [auth]);
    // Query for total balance
    const [total] = await connection.execute(
        `SELECT commission FROM subordinatedata WHERE phone = ? AND type = "bet commission"`,
        [user[0].phone]
    );

    const totalBalance = total.reduce((sum, record) => {
        return sum + parseFloat(record.commission);
    }, 0);

    // Query for yesterday's balance
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const formattedDate = yesterday.toISOString().split('T')[0];

    const [datas] = await connection.execute(
        `SELECT commission FROM subordinatedata WHERE phone = ? AND DATE(date) = ? AND type = "bet commission"`,
        [user[0].phone, formattedDate]
    );

    const yesterdayBalance = datas.reduce((sum, record) => {
        return sum + parseFloat(record.commission);
    }, 0);

    // Query for last 7 days' balance
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    const formattedStartDate = sevenDaysAgo.toISOString().split('T')[0];

    const [weeks] = await connection.execute(
        `SELECT commission FROM subordinatedata WHERE phone = ? AND DATE(date) >= ? AND type = "bet commission"`,
        [user[0].phone, formattedStartDate]
    );

    const weekBalance = weeks.reduce((sum, record) => {
        const balance = parseFloat(record.commission);
        return sum + (isNaN(balance) ? 0 : balance);
    }, 0);

    return res.status(200).send({
        success: true,
        message: "Transaction commissions retrieved successfully",
        totalBalance,
        yesterdayBalance,
        weekBalance
    });
    
    } catch (error) {
        return res.status(500).send({
            success: false,
            message: "Server error",
        });
    }
};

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

const tradeCommission = async () => {

    try {
        
        // Fetch users with pending commission
        const [users] = await connection.execute(
            'SELECT * FROM `users` WHERE `pending_commission` > 0'
        );

        if (users.length === 0) {
            //console.log('No users with pending commission.');
            return res.status(200).json({
                message: 'No users with pending commission!',
                status: true,
            });

        }

        const sumdate = timerJoin2(Date.now());

        // Prepare bulk update and insert statements
        const updateQueries = [];
        const insertQueries = [];

        for (let user of users) {
            
            updateQueries.push(
                connection.execute(
                    'UPDATE `users` SET `money` = `money` + ?, `pending_commission` = 0 WHERE `phone` = ?',
                    [user.pending_commission, user.phone]
                )
            );

            insertQueries.push(
                connection.execute(
                    'INSERT INTO transaction_history (phone, detail, balance, `time`) VALUES (?, ?, ?, ?)',
                    [user.phone, 'Team trade commission', user.pending_commission, sumdate]
                )
            );
            
        }

        



    } catch (error) {

        console.error('Error processing commissions:', error);
    } finally {

    }
};


module.exports = {
    count_commission,
    promotion_search,
    count_commission_review,
    promotion

}

