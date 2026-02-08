const jwt = require('jsonwebtoken');


// ---------------- Auth Middleware ----------------
const verifyToken = (req, res, next) => {
    const token = req.headers["authorization"];
    if (!token) return res.status(401).json({ error: "Missing token" });

    jwt.verify(token, "SECRET123", (err, decoded) => {
        if (err) return res.status(401).json({ error: "Invalid token" });
        req.user = decoded;
        next();
    });
};
module.exports = verifyToken