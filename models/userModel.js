const db = require("../config/db");

function findUser(username, callback) {

    db.query(
        "SELECT * FROM users WHERE username = ?",
        [username],
        callback
    );

}

module.exports = {
    findUser
};