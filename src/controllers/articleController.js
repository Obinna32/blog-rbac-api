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

// POST /api/articles
async function createArticle(req, res){
    const {title, body } = req.body || {};
    const article = await Article.create({ title, body, author: req.user._id});

    res.status(201).json({ success: true, data: article});
}

//PATCH /api/articles/:id
async function updateArticle(req, res){
    const article = await Article.findById(req.params.id);
    if (!article) throw new AppError("Article not found", 404);

    if (!canModify(req.user, article, 'update')){
        throw new AppError("You can only edit your own articles", 403);
    }

    const { title, body } = req.body || {};

    if (title !== undefined) article.title = title;
    if (body !== undefined ) article.body = body;


    await article.save()
}

// DELETE /api/articles/:id
async function deleteArticle(req, res){
    const article = await Article.findById(req.params.id);
    if (!article) throw new AppError("Article not found", 404);

    if (!canModify(req.user, article, "delete")){
        throw new AppError("You can only delete your own articles", 403);
    }

    await article.deleteOne();
    res.json({ success: true, message: "Article deleted"});
}


//PATCH /api/articles/:id/status        body: {"status": "published"} or { "status": "draft" }
async function setStatus(req, res){
    const { status } = req.body || {};
    if (status !== "published" && status !=="draft"){
        throw new AppError("Status must be 'published' or 'draft' ", 400);
    }

    const article = await Article.findById(req.params.id);
    if (!article) throw new AppError("Article not found", 404);

    article.status = status;
    article.publishedAt = status === 'published' ? new Date() : null;
    await article.save();

    res.json({ success: true, data: article});
}

module.exports = { getPublished, getPublishedOne, getMine, getDrafts, createArticle, updateArticle, deleteArticle, setStatus };