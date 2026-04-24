import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {

    const token = req.headers.token;

    if (!token) return res.json({ message: "Token required" });

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return res.json({ message: "Invalid token" });

        req.userId = decoded.userId;
        next();
    });
};
