const express = require('express');
const protect = require("../middleware/protect");
const authorize = require("../middleware/authorize");

const { getPublished, getPublishedOne, getMine, getDrafts, createArticle, updateArticle, deleteArticle, setStatus } = require("../controllers/articleController");

const router = express.Router();

// Public: no protect
router.get("/", getPublished);

//Specific paths BEFORe '/:id'
router.get('/mine', protect, authorize('article:create'), getMine);
router.get('/drafts', protect, authorize("article:read:drafts"), getDrafts);

router.post("/", protect, authorize("article:create"), createArticle );

router.get("/:id", getPublishedOne );

router.patch("/:id", protect, authorize("article:update:own", "article:update:any"), updateArticle);

router.delete("/:id", protect, authorize("article:delete:own", "article:delete:any"), deleteArticle);

router.patch("/:id/status", protect, authorize("article:publish"), setStatus)


module.exports = router;