const express = require('express');
const protect = require("../middleware/protect");
const authorize = require("../middleware/authorize");

const { getPublished, getPublishedOne, getMine, getDrafts } = require("../controllers/articleController");

const router = express.Router();

// Public: no protect
router.get("/", getPublished);

//Specific paths BEFORe '/:id'
router.get('/mine', protect, authorize('article:create'), getMine);
router.get('/drafts', protect, authorize("article:read:drafts"), getDrafts);


router.get("/:id", getPublishedOne );




module.exports = router;