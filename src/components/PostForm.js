import React, { useState, useEffect } from "react";
import { createPost, updatePost } from "../services/PostService";

export default function PostForm({
  posts,
  setPosts,
  editingPost,
  setEditingPost,
}) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setBody(editingPost.body);
    }
  }, [editingPost]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingPost) {
      editPost();
    } else {
      addPost();
    }
    setTitle("");
    setBody("");
  };

  const editPost = () => {
    updatePost(editingPost.id, { title, body })
      .then((response) => {
        setEditingPost(
          posts.map((post) =>
            post.id === editingPost.id ? response.data : post,
          ),
        );
      })
      .catch((error) => {
        console.error("Error updating post:", error);
      });
  };

  const addPost = () => {
    createPost({ title, body })
      .then((response) => {
        setPosts([...posts, response.data]);
      })
      .catch((error) => {
        console.error("Error creating post:", error);
      });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create New Post</h2>
      <div>
        <label>Title:</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div>
        <label>Body:</label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        />
      </div>
      <div>
        <button type="submit">
          {editingPost ? "Update Post" : "Create Post"}
        </button>
      </div>
    </form>
  );
}
