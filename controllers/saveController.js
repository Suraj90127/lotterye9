import connection from "../config/connectDB";


function timerJoin2(params = '', addHours = 0, addMonths = 0) {
    let date = params ? new Date(Number(params)) : new Date();

    if (addHours !== 0) {
        date.setHours(date.getHours() + addHours);
    }

    if (addMonths !== 0) {
        date.setMonth(date.getMonth() + addMonths);
    }

    const options = {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
    };

    const formatter = new Intl.DateTimeFormat('en-GB', options);
    const parts = formatter.formatToParts(date);

    const getPart = (type) => parts.find(part => part.type === type).value;

    const formattedDate = `${getPart('year')}-${getPart('month')}-${getPart('day')} ${getPart('hour')}:${getPart('minute')}:${getPart('second')}`;

    return formattedDate;
}

const createSafeWallet = async (req, res) => {
    const { amount } = req.body;
    const auth = req.cookies.auth;

    try {
        if (!auth) {
            return res.status(200).json({
                message: 'Token undefined',
                status: false,
                timeStamp: timeNow,
            });
        }

        // // Query user information using the token
        const [users] = await connection.query(
            'SELECT * FROM users WHERE `token` = ?',
            [auth]
        );
        const userInfo = users[0]
        let check = userInfo.money - amount;

        if (check < 0) {
            return res.status(400).json({ message: 'The amount is not enough', status: false });
        }


        const checkTime = timerJoin2(Date.now())
        const expiration_time = timerJoin2(Date.now(), 0, 1); // Adds 1 month

        const commission =  0.1

        await connection.query(
            'INSERT INTO saleWallet (`phone`, `deposit_amount`, `interest_rate`, `deposit_time`,`expiration_time`,`time`) VALUES (?,?,?,?,?,?)',
            [userInfo.phone, amount, commission, checkTime, expiration_time, checkTime]
        );


        await connection.query('UPDATE users SET money = money - ?,safe_wallet=safe_wallet+? WHERE phone = ?', [amount, amount, userInfo.phone])
        return res.status(200).json({ message: 'Safe wallet deposit successfully', status: true });
    } catch (error) {

    }

}


const recievedSafeWallet = async (req, res) => {
    const { id } = req.body;
    const auth = req.cookies.auth;

    try {
        if (!auth) {
            return res.status(200).json({
                message: 'Token undefined',
                status: false,
            });
        }

        // Fetch user by token
        const [users] = await connection.query(
            'SELECT * FROM users WHERE `token` = ?',
            [auth]
        );
        const userInfo = users[0];

        // Check if already received
        const [wallets2] = await connection.query(
            'SELECT * FROM saleWallet WHERE id = ? AND phone = ? AND status = ?',
            [id, userInfo.phone, 1]
        );

        // Get pending wallet data
        const [wallets] = await connection.query(
            'SELECT * FROM saleWallet WHERE id = ? AND phone = ? AND status = ?',
            [id, userInfo.phone, 0]
        );

        console.log("Wallet request:", id, "Wallet data:", wallets);

        if (wallets2.length >= 1) {
            return res.status(400).json({ message: 'You have already received', status: false });
        }

        if (wallets.length === 0) {
            return res.status(404).json({ message: 'Wallet not found', status: false });
        }

        const checkTime = timerJoin2(Date.now());

        // Calculate interest for 30 days
        const depositAmount = parseFloat(wallets[0].deposit_amount);
        const dailyRate = parseFloat(wallets[0].interest_rate); // e.g. 0.15 for 0.15%
        const totalInterest = (depositAmount * dailyRate / 100) * 30;
        const withdrawalAmount = depositAmount + totalInterest;

        // Update saleWallet
        await connection.query(
            'UPDATE saleWallet SET withdrawal_amount = ?, withdrawal_time = ?, get_benefits = ?, status = ? WHERE id = ?',
            [withdrawalAmount, checkTime, totalInterest, 1, id]
        );

        // Update user's wallet
        await connection.query(
            'UPDATE users SET money = money + ?, safe_wallet = safe_wallet - ?, safe_commission = safe_commission + ? WHERE phone = ?',
            [withdrawalAmount, withdrawalAmount, totalInterest, userInfo.phone]
        );

        return res.status(200).json({ message: 'Safe wallet deposit successfully', status: true });

    } catch (error) {
        console.error("Error in recievedSafeWallet:", error);
        return res.status(500).json({ message: 'Internal server error', status: false, error: error.message });
    }
};


const walletList = async (req, res) => {
    const auth = req.cookies.auth;

    try {
        if (!auth) {
            return res.status(200).json({
                message: 'Token undefined',
                status: false,
            });
        }

        // // Query user information using the token
        const [users] = await connection.query(
            'SELECT * FROM users WHERE `token` = ?',
            [auth]
        );
        const userInfo = users[0]
        const [wallets] = await connection.query(
            'SELECT * FROM saleWallet WHERE phone=? AND status=?',
            [userInfo.phone, 1]
        );

        const [wallets2] = await connection.query(
            'SELECT * FROM saleWallet WHERE phone=? AND status=?',
            [userInfo.phone, 0]
        );


        return res.status(200).json({
            message: 'Safe wallet deposit successfully', status: true,
            data: wallets,
            data2: wallets2


        });
    } catch (error) {

    }

}

module.exports = {
    createSafeWallet,
    recievedSafeWallet,
    walletList
}