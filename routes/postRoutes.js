const express = require("express");
const router = express.Router();

const Post = require("../models/Post");


// GET all posts
router.get("/", async (req, res) => {

    try {

        const posts = await Post.find();

        res.json(posts);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
});


// CREATE post
router.post("/", async (req, res) => {

    const { title, summary, content } = req.body;

    if (!title || !content) {

        return res.status(400).json({
            message: "Title and content required",
        });
    }

    try {

        const newPost = new Post({
            title,
            summary,
            content,
        });

        const savedPost = await newPost.save();

        res.status(201).json(savedPost);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
});

module.exports = router;

// GET single post
router.get("/:id", async (req, res) => {

    try {

        const post = await Post.findById(req.params.id);

        if (!post) {

            return res.status(404).json({
                message: "Post not found",
            });
        }

        res.json(post);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
});

// UPDATE post
router.put("/:id", async (req, res) => {

    try {

        const updatedPost = await Post.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedPost);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
});

// DELETE post
router.delete("/:id", async (req, res) => {

    try {

        await Post.findByIdAndDelete(req.params.id);

        res.json({
            message: "Post deleted successfully",
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
});
