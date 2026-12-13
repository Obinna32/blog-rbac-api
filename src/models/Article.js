const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        maxlength: [150, "Title cannot be more than 150 characters"]
    },
    body: {
        type: String,
        required: [true, "Body is required"],
        minlength: [20, "Body must be at least 20 characters"]
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },
    status: {
        type: String,
        enum: ['draft', 'publised'],
        default: 'draft', //nothing goes published until an editor publishes it
    },
    publishedAt: { type: Date, default: null}
},
{timestamps: true});

module.exports = mongoose.model("Article", articleSchema);