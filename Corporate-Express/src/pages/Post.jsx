import { useParams } from 'react-router-dom'
import { posts } from '../blog/posts.js'

export default function Post() {
  const { slug } = useParams()
  const post = posts.find(p => p.slug === slug)

  if (!post) return <div className="p-10">Post not found.</div>

  return (
    <article className="max-w-3xl mx-auto px-4 py-16 prose">
      <h1>{post.title}</h1>
      <p className="text-sm text-gray-500">{post.date}</p>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  )
}
