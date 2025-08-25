import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from '../models/userModel.js'

export const register = async(req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({
            error: 'All fields are required',
            success: false,
        });
    }

    try {
        const userExists = await User.findOne({ email });

        if (userExists) return res.status(400).json({ error: 'User already registered', success: false },

        );

        const hashed = await bcrypt.hash(password, 10);
        await User.create({ name, email, password: hashed });

        res.status(201).json({
            message: 'User registered',
            success: true
        });
    } catch {
        res.status(500).json({
            error: 'Registration error',
            success: false,
        });
    }
};

export const login = async(req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            error: "All fields are required",
        });
    }

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                success: false,
                error: "Invalid credentials",
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                success: false,
                error: "Invalid credentials",
            });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "3h",
        });

        return res.json({
            success: true,
            token,
            message: "Login successful",
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            error: "Login error",
        });
    }
};