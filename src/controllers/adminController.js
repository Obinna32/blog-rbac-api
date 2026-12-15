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

// PATCH /api/admin/users/:id/role  body: { "role": "editor" }
async function changeRole(req, res){
    const { role } = req.body || {};

    if (!ROLES.includes(role)) {
        throw new AppError(`role must be one of: ${ROLES.join(', ')}`, 400);
    }

    const user = await User.findById(req.params.id);
    if (!user) throw new AppError("User not found", 404);

    //Rule 1: you cannot change your own role
    if (user._id.equals(req.user._id)){
        throw new AppError("You cannot change your own role", 400);
    }

    // Rule 2: never remove the last active admin
    if (user.role === "admin" && role !== "admin"){
        const otherAdmins = await User.countDocuments({ role: 'admin', isActive: true, _id: {$ne: user._id}});
        if (otherAdmins === 0){
            throw new AppError("Cannot demote the last active admin", 400);
        }
    }

    user.role = role;
    await user.save();

    res.json({ success: true, data: user });
}

//PATCH /api/admin/users/:id/status     body: {"isActive": false}
async function changeStatus(req, res){
    const { isActive } = req.body || {};

    if (typeof isActive !== "boolean"){
        throw new AppError("isActive must be true or false", 400);
    }

    const user = await User.findById(req.params.id);
    if (!user) throw new AppError("User not found", 404);

    if (user._id.equals(req.user._id)){
        throw new AppError("You cannot deactivate your own account", 400);
    }

    user.isActive = isActive;
    await user.save();

    res.json({ success: true, data: user});
}

module.exports = { listUsers, changeRole, changeStatus };