const ROLES = ['user', 'author', 'editor', 'admin'];

const user = ['article:read'];

const author = [
    ...user, //everything the user can do, plus:
    'article:create',
    'article:update:own', //edit MY articles
    'article:delete:own', //delete MY articles
];

const editor = [
    ...author,
    'article:update:any', //edit ANYONE's article
    'article:publish', //publish or unpublish
    'article:read:drafts', //see everyone's drafts
];

const admin = [
    ...editor,
    'article:delete:any',
    'user:manage' //list users, change roles, deactivate
];

const PERMISSIONS = {user, author, editor, admin};

function roleHasPermission(role, permission){
    const allowed = PERMISSIONS[role] || []; //unknown role = no permissions
    return allowed.includes(permission);
}

module.exports = { ROLES, PERMISSIONS, roleHasPermission};