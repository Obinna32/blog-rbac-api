const Article = require("../models/Article");
const AppError = require("../utils/AppError");
const canModify = require("../utils/canModify");

const AUTHOR_FIELDS = "name" // only show the authors name publicly, never their email

//GET /api/articles (public)
async function getPublished(req, res){
    const articles = await Article.find({ status: 'published' })
    .populate('author', AUTHOR_FIELDS)
    .sort("-publishedAt");

    res.json({ success: true, count: articles.length, data: articles});

};

//GET /api/articles/:id (public, publised only)
async function getPublishedOne(req, res){
    const article = await Article.findOne({ _id: req.params.id, status: 'published' })
    .populate("author", AUTHOR_FIELDS);
    if(!article) throw new AppError("Article not found", 404);

    res.json({ success: true, data: article});
}

// GET /api/articles/mine
async function getMine(req, res){
    const articles = (await Article.find({ author: req.user._id})).toSorted('-updatedAt');
    res.json({ success: true, count: articles.length, data: articles});
}

// GET /api/articles/drafts
async function getDrafts(req, res){
    const articles = await Article.find({ status: 'draft'})
    .populate("author", "name email")//editors may see the email so they contact the writer
    .sort("-updatedAt");

    res.json({ success: true, count: articles.length, data: articles });
}





module.exports = { getPublished, getPublishedOne, getMine, getDrafts };