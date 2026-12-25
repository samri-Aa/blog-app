
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'

function PostDetail() {
    const { id } = useParams()

    const [post, setPost] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchPost() {
            try {
                setLoading(true)
                setError('')
                setPost(null)

                // Check saved posts first
                const savedPosts = JSON.parse(
                    localStorage.getItem('myPosts') || '[]'
                )

                const savedPost = savedPosts.find(
                    (item) => String(item.id) === String(id)
                )

                if (savedPost) {
                    setPost(savedPost)
                    return
                }

                // If not saved, fetch from API
                const response = await fetch(
                    `https://jsonplaceholder.typicode.com/posts/${id}`
                )

                if (!response.ok) {
                    throw new Error('Post not found')
                }

                const data = await response.json()
                setPost(data)

            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchPost()
    }, [id])

    if (loading) return <p>Loading post...</p>
    if (error) return <p>Error: {error}</p>
    if (!post || !post.id) return <p>Post not found.</p>

    return (
        <div className="post-detail">
            <Link to="/">← Back to Home</Link>

            <h1>{post.title}</h1>
            <p>{post.body}</p>
        </div>
    )
}

export default PostDetail
