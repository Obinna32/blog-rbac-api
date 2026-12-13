const express = require("express");
const { notFound, errorHandler } = require("./middleware/errorHandler");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const articleRoutes = require("./routes/articleRoutes");

const app = express();

app.use(express.json());

app.get("/test-api", (req, res) => {
    res.json({message: "Blog RBAC API is running"});
})

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/articles", articleRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;