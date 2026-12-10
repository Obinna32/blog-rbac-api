const express = require("express");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.get("/test-api", (req, res) => {
    res.json({message: "Blog RBAC API is running"});
})

app.use(notFound);
app.use(errorHandler);

module.exports = app;