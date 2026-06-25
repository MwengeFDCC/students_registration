const db = require("../config/db");

exports.login = (req, res) => {

    const { username, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE username = ?",
        [username],
        (err, result) => {

            // 1. Database error
            if (err) {
                return res.status(500).json({
                    message: "Database error"
                });
            }

            // 2. User not found
            if (!result || result.length === 0) {
                return res.status(400).json({
                    message: "User not found"
                });
            }

            const user = result[0];

            // 3. Debug (optional but useful)
            console.log("DB USER:", user);

            // 4. Password check (plain text version)
            if (password !== user.password) {
                return res.status(400).json({
                    message: "Invalid Password"
                });
            }

            // 5. Save session
            req.session.userId = user.id;

            res.json({
                message: "Login Success"
            });
        }
    );
};