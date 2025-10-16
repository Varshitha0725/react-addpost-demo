import React, { useState } from 'react';
import axios from 'axios';

const AddPost = () => {
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim() || !body.trim()) {
            setMessage('❌ Please fill in both title and body fields.');
            return;
        }

        setLoading(true);
        setMessage('');

        try {
            const response = await axios.post('https://jsonplaceholder.typicode.com/posts', {
                title: title,
                body: body,
                userId: 1
            });

            setMessage(`✅ Post created successfully! Post ID: ${response.data.id}`);
            console.log('Response:', response.data);

            setTitle('');
            setBody('');

        } catch (error) {
            setMessage('❌ Error creating post: ' + error.message);
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-post-container">
            <h2>Create New Post</h2>
            <form onSubmit={handleSubmit} className="post-form">
                <div className="form-group">
                    <label htmlFor="title">Title:</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter post title"
                        disabled={loading}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="body">Body:</label>
                    <textarea
                        id="body"
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        placeholder="Enter post content"
                        rows="5"
                        disabled={loading}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="submit-btn"
                >
                    {loading ? 'Creating Post...' : 'Create Post'}
                </button>
            </form>

            {message && (
                <div className={`message ${message.includes('✅') ? 'success' : 'error'}`}>
                    {message}
                </div>
            )}

            <style jsx>{`
                .add-post-container {
                    background: white;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                    max-width: 600px;
                    margin: 0 auto;
                }
                
                h2 {
                    color: #333;
                    margin-bottom: 20px;
                    text-align: center;
                }
                
                .post-form {
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                }
                
                .form-group {
                    display: flex;
                    flex-direction: column;
                    text-align: left;
                }
                
                label {
                    font-weight: bold;
                    margin-bottom: 5px;
                    color: #555;
                }
                
                input, textarea {
                    padding: 12px;
                    border: 2px solid #ddd;
                    border-radius: 5px;
                    font-size: 16px;
                    transition: border-color 0.3s;
                }
                
                input:focus, textarea:focus {
                    outline: none;
                    border-color: #4CAF50;
                }
                
                input:disabled, textarea:disabled {
                    background-color: #f5f5f5;
                    cursor: not-allowed;
                }
                
                .submit-btn {
                    background-color: #4CAF50;
                    color: white;
                    padding: 12px 30px;
                    border: none;
                    border-radius: 5px;
                    font-size: 16px;
                    cursor: pointer;
                    transition: background-color 0.3s;
                }
                
                .submit-btn:hover:not(:disabled) {
                    background-color: #45a049;
                }
                
                .submit-btn:disabled {
                    background-color: #cccccc;
                    cursor: not-allowed;
                }
                
                .message {
                    margin-top: 20px;
                    padding: 15px;
                    border-radius: 5px;
                    font-weight: bold;
                    text-align: center;
                }
                
                .success {
                    background-color: #d4edda;
                    color: #155724;
                    border: 1px solid #c3e6cb;
                }
                
                .error {
                    background-color: #f8d7da;
                    color: #721c24;
                    border: 1px solid #f5c6cb;
                }
            `}</style>
        </div>
    );
};

export default AddPost;