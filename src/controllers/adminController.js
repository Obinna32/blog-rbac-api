const User = require("../models/User");
const AppError = require("../utils/AppError");
const { ROLES } = require("../config/roles");

//GET /api/adminusers?role=author
async function listUsers(req, res){
    const filter = {};
    if (typeof req.query.role === 'string' && ROLES.includes(req.query.role)){
        filter.role = req.query.role;
    }

    const users = await User.find(filter).sort('name');
    res.json({ success: true, count: users.length, data: users });
}

module.exports = { listUsers };