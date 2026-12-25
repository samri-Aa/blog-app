import { Link } from 'react-router'

import { useEffect, useState } from 'react'

function Home() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchPosts() {
            try {
                const response = await fetch(
                    'https://jsonplaceholder.typicode.com/posts'
                )

                if (!response.ok) {
                    throw new Error('Failed to fetch posts')
                }

                const data = await response.json()
                const savedPosts = JSON.parse(
                    localStorage.getItem('myPosts') || '[]'
                )

                setPosts([...savedPosts, ...data])
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchPosts()
    }, [])

    if (loading) return <p>Loading posts...</p>
    if (error) return <p>Error: {error}</p>
    if (posts.length === 0) return <p>No posts found.</p>

    return (
        <div className="home-container">
            <h1>Latest Blog Posts</h1>

            {posts.map((post) => (
                <div className="post-card" key={post.id}>
                    <h2>
                        <Link to={`/posts/${post.id}`}>
                            {post.title}
                        </Link>
                    </h2>

                    <p>{post.body}</p>
                </div>
            ))}
        </div>
    )
}

export default Home
