const jwt = require("jsonwebtoken");

function middleware(req, res, next) {
    const token = req.headers.token;

    const decoded = jwt.verify(token, "123random");
    if (decoded.userId) {
        req.userId = decoded.userId;
        next();
    } else {
        res.status(403).json({
            message: "Incorrect credentials"
        })
    }
}

module.exports = {
    middleware
}