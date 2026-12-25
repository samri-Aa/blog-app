
import { useState } from 'react'
import { useNavigate } from 'react-router'

function NewPost() {
    const navigate = useNavigate()

    const [title, setTitle] = useState('')
    const [body, setBody] = useState('')
    const [errors, setErrors] = useState({})

    function handleSubmit(e) {
        e.preventDefault()

        const newErrors = {}

        if (!title.trim()) {
            newErrors.title = 'Title is required'
        }

        if (!body.trim()) {
            newErrors.body = 'Content is required'
        }

        setErrors(newErrors)

        if (Object.keys(newErrors).length > 0) {
            return
        }

        const newPost = {
            id: Date.now(),
            title: 'My Journey into Web Development',
            body: body,
        }

        const savedPosts = JSON.parse(
            localStorage.getItem('myPosts') || '[]'
        )

        localStorage.setItem(
            'myPosts',
            JSON.stringify([...savedPosts, newPost])
        )

        navigate('/')
    }

    return (
        <div>
            <h1>Create a New Post</h1>

            <form className="post-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="title">Post Title</label>
                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    {errors.title && (
                        <p className="error-message">{errors.title}</p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="body">Post Content</label>
                    <textarea
                        id="body"
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                    />
                    {errors.body && (
                        <p className="error-message">{errors.body}</p>
                    )}
                </div>

                <button type="submit">Publish Post</button>
            </form>
        </div>
    )
}

export default NewPost
