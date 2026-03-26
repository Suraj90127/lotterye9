const downlinerecharge_new = async (req, res) => {

    const date = getCurrentFormattedDate();
    
    
  //   const [allUsers] = await connection.query('SELECT `id` FROM users');  
    const [allUsers] = await connection.query('SELECT `id` FROM users WHERE DATE(login_at) BETWEEN DATE_SUB(CURDATE(), INTERVAL 1 MONTH) AND CURDATE()');
    
    
  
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
          console.log(`No downline users found for invite code: ${userInfo.code}. Skipping...`);
          continue; // Skip to the next user
        }
  
        const userIds = selectedData.map(user => user.id_user);
        const [existingRecords] = userIds.length > 0 
          ? await connection.query(
              `SELECT userId, totalBetAmount, totalRechargeAmount, deposits_count, bet_count
               FROM downline_recharges
               WHERE userId IN (?) AND date(dates) = ?`,
              [userIds, date]
            )
          : [];
      
        const existingMap = new Map(existingRecords.map(record => [record.userId, record]));
      
        let total_first_recharge_count = 0;
        let total_recharge_count = 0;
        let total_recharge_amount = 0;
        let total_bet_count = 0;
        let total_bet_amount = 0;
        let better_number = 0;
      
        const rechargeData_record = [];
        const downline_user = selectedData.map(user => ({ userId: user.id_user, level: user.level }));
      
        const newRecords = [];
      
        for (const user of selectedData) {
          const existingRecord = existingMap.get(user.id_user);
      
          if (existingRecord) {
            total_bet_count += existingRecord.bet_count;
            total_recharge_amount += parseFloat(existingRecord.totalRechargeAmount);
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
          } else if (!newRecords.some(record => record.id_user === user.id_user)) {
            newRecords.push(user);
          }
        }
      
        if (newRecords.length) {
          const phones = newRecords.map(user => user.phone);
      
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
      
          const phoneMap = new Map(combinedData.map(record => [record.phone, record]));
      
          for (const user of newRecords) {
            const record = phoneMap.get(user.phone) || { grand_total_money: 0, row_count: 0 };
      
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
      
            const rechargeAmount = parseFloat(rechargeRecord[0].grand_total_money || 0);
      
            total_bet_count += record.row_count;
            total_recharge_amount += rechargeAmount;
            if (rechargeAmount > 0) total_first_recharge_count++;
            if (record.grand_total_money > 0) better_number++;
            total_recharge_count += deposits[0].row_count;
            total_bet_amount += parseFloat(record.grand_total_money);
      
            await connection.query(
              `INSERT INTO downline_recharges (userId, totalBetAmount, totalRechargeAmount, deposits_count, bet_count, dates)
               VALUES (?, ?, ?, ?, ?, ?)` ,
              [user.id_user, record.grand_total_money, rechargeAmount, deposits[0].row_count, record.row_count, date]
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
              date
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
              date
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
    
    
    console.log("All done evryting fine");
  };
  