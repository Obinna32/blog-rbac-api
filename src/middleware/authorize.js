const AppError = require("../utils/AppError");
const { roleHasPermission } = require("../config/roles");

//authorize('article:create') returns a middleware function
//If several permissions are given, having ANY ONE of them is enough
function authorize(...permissions){
    return function (req, res, next){
        if (!req.user){
            //protect must run BEFORE authorize
            throw new AppError("You are not logged in", 401);
        }

        const allowed = permissions.some((permission) => roleHasPermission(req.user.role, permission));

        if (!allowed){
            throw new AppError("You do not have permission to perform this action", 403);
        }

        next();
    };
};

module.exports = authorize;