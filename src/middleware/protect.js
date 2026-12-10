const jwt = require("jsonwebtoken");
const User = require("../models/User");
const AppError = require("../utils/AppError");

async function protect(req, res, next){
    const header = req.headers.authorization || '';

    if (!header.startsWith('Bearer ')){
        throw new AppError("You are not logged in. Please provide a token", 401);
    }

    let decoded;
    try{
        decoded = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
    }catch{
        throw new AppError("Invalid or expired token. Please log in again.", 401);
    }

    //Load the user FRESH from the database on every request
    const user = await User.findById(decoded.id);

    if(!user){
        throw new AppError("The user for this token no longer exists.", 401);
    }

    if (!user.isActive){
        throw new AppError("Your account has been deactivated. Contact an admin", 403);
    }

    req.user = user;
    next();
}

module.exports = protect;