const Post = require('../src/models/Post');

const createPost = async (req, res) => {
  try {
    const newPost = await Post.create({
      title: req.body.title,
      content: req.body.content,
      author: req.user.id
    });
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ message: "Erro ao criar post", error });
  }
};

const getPosts = async (req, res) => {
  try {
    const posts = await Post.find();
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar posts", error });
  }
};

module.exports = { createPost, getPosts };
