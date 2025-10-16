import React, { useState } from 'react';
import axios from 'axios';

function AddPost() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('https://jsonplaceholder.typicode.com/posts', {
        title: title,
        body: body,
      });
      console.log(response.data);
      setMessage('Post added successfully!');
    } catch (error) {
      console.error(error);
      setMessage('Error adding post.');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Add New Post</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br /><br />
        <textarea
          placeholder="Enter body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        ></textarea>
        <br /><br />
        <button type="submit">Submit Post</button>
      </form>
      <p>{message}</p>
    </div>
  );
}

export default AddPost;
