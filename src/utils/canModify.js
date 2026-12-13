const { roleHasPermission } = require("../config/roles ");

// Can this user perform 'action' (update or delete) on this article?

function canModify(user, article, action){
    //1. Users with the :any permission can modify ANY article
    if (roleHasPermission(user.role, `article:${action}:any`)) return true;

    //2. Users with ":own" can modify it only if they wrote it
    const isOwner = article.author.equals(user._id)//compare ObjectIds with .equals()
    return isOwner && roleHasPermission(user.role, `artcle: ${action}:own`);
}

module.exports = canModify;