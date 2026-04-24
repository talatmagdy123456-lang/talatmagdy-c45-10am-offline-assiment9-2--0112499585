import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import CryptoJS from "crypto-js";


// 1️⃣ Signup
export const signup = async (req, res) => {

    const { name, email, password, phone, age } = req.body;

    const exist = await User.findOne({ email });
    if (exist) return res.json({ message: "Email already exists" });

    const hashedPassword = bcrypt.hashSync(password, 8);

    const encryptedPhone = CryptoJS.AES.encrypt(phone, process.env.ENC_KEY).toString();

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        phone: encryptedPhone,
        age
    });

    res.json({ message: "Done", user });
};


// 2️⃣ Login
export const login = async (req, res) => {

    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.json({ message: "Invalid email" });

    const match = bcrypt.compareSync(password, user.password);
    if (!match) return res.json({ message: "Invalid password" });

    const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );

    res.json({ message: "Logged in", token });
};


// 3️⃣ Update User
export const updateUser = async (req, res) => {

    if (req.body.email) {
        const exist = await User.findOne({ email: req.body.email });
        if (exist) return res.json({ message: "Email exists" });
    }

    const user = await User.findByIdAndUpdate(
        req.userId,
        req.body,
        { new: true }
    );

    res.json({ message: "Updated", user });
};


// 4️⃣ Delete User
export const deleteUser = async (req, res) => {

    await User.findByIdAndDelete(req.userId);

    res.json({ message: "Deleted" });
};


// 5️⃣ Get User
export const getUser = async (req, res) => {

    const user = await User.findById(req.userId);

    res.json({ user });
};
