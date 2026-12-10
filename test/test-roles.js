const { roleHasPermission } = require("../src/config/roles");

//USER test
console.log("USER ROLE TEST")
console.log(roleHasPermission("user", "article:read"));
console.log(roleHasPermission("user", "article:create"));
console.log(roleHasPermission("user", "article:update:own"));
console.log(roleHasPermission("user", "article:delete:own"));
console.log(roleHasPermission("user", "article:update:any"));
console.log(roleHasPermission("user", "article:update:any"));
console.log(roleHasPermission("user", "article:publish"));
console.log(roleHasPermission("user", "article:read:drafts"));
console.log(roleHasPermission("user", "article:delete:any"));
console.log(roleHasPermission("user", "user:manage"));
console.log();
console.log();

//AUTHOR test
console.log("AUTHOR ROLE TEST")
console.log(roleHasPermission("author", "article:read"));
console.log(roleHasPermission("author", "article:create"));
console.log(roleHasPermission("author", "article:update:own"));
console.log(roleHasPermission("author", "article:delete:own"));
console.log(roleHasPermission("author", "article:update:any"));
console.log(roleHasPermission("author", "article:update:any"));
console.log(roleHasPermission("author", "article:publish"));
console.log(roleHasPermission("author", "article:read:drafts"));
console.log(roleHasPermission("author", "article:delete:any"));
console.log(roleHasPermission("author", "user:manage"));
console.log();
console.log();

//EDITOR test
console.log("EDITOR ROLE TEST")
console.log(roleHasPermission("editor", "article:read"));
console.log(roleHasPermission("editor", "article:create"));
console.log(roleHasPermission("editor", "article:update:own"));
console.log(roleHasPermission("editor", "article:delete:own"));
console.log(roleHasPermission("editor", "article:update:any"));
console.log(roleHasPermission("editor", "article:update:any"));
console.log(roleHasPermission("editor", "article:publish"));
console.log(roleHasPermission("editor", "article:read:drafts"));
console.log(roleHasPermission("editor", "article:delete:any"));
console.log(roleHasPermission("editor", "user:manage"));
console.log();
console.log();

//ADMIN ROLE TEST
console.log("ADMIN ROLE TEST")
console.log(roleHasPermission("admin", "article:read"));
console.log(roleHasPermission("admin", "article:create"));
console.log(roleHasPermission("admin", "article:update:own"));
console.log(roleHasPermission("admin", "article:delete:own"));
console.log(roleHasPermission("admin", "article:update:any"));
console.log(roleHasPermission("admin", "article:update:any"));
console.log(roleHasPermission("admin", "article:publish"));
console.log(roleHasPermission("admin", "article:read:drafts"));
console.log(roleHasPermission("admin", "article:delete:any"));
console.log(roleHasPermission("admin", "user:manage"));
console.log();
console.log();

//UNKNOWN ROLE
console.log("UNKNOWN ROLE TEST")
console.log(roleHasPermission("hacker", "article:read"));
console.log(roleHasPermission("hacker", "article:create"));
console.log(roleHasPermission("hacker", "article:update:own"));
console.log(roleHasPermission("hacker", "article:delete:own"));
console.log(roleHasPermission("hacker", "article:update:any"));
console.log(roleHasPermission("hacker", "article:update:any"));
console.log(roleHasPermission("hacker", "article:publish"));
console.log(roleHasPermission("hacker", "article:read:drafts"));
console.log(roleHasPermission("hacker", "article:delete:any"));
console.log(roleHasPermission("hacker", "user:manage"));
console.log();
console.log();
