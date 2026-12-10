const User = require("../models/User");
const AppError = require("../utils/AppError");
const generateToken = require("../utils/generateToken");

// POST /api/auth/register
async function register(req, res){
    const { name, email, password } = req.body || {}; //AVOID reading "role"

    if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string'){
        throw new AppError("name, email and password are required", 400);
    }

    //role is never taken from the request. It is always the default: 'user'
    const user = await User.create({ name, email, password });

    res.status(201).json({ success: true, token: generateToken(user._id), user});
}

//POST /api/auth/login
async function login(req, res){
    const {email, password} = req.body || {};
    if (typeof email !== "string" || typeof password !== "string"){
        throw new AppError('email and password are required', 400);
    }

    const user = await User.findOne({ email: email.toLowerCase().trim()}).select("+password");

    if (!user || (!await user.comparePassword(password))){
        throw new AppError("Invalid email or password", 401);
    }

    if(!user.isActive){
        throw new AppError("Your account has been deactivated. Contact an admin.", 403);
    }

    res.json({success: true, token: generateToken(user._id), user})
}

// GET /api/auth/me
async function getMe(req, res){
    res.json({ success: true, user: req.user});
}

module.exports = { register, login, getMe }