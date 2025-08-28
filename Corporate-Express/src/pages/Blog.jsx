import { Link } from 'react-router-dom'
import { posts } from '../blog/posts.js'

export default function Blog() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-brand-navy mb-6">Blog</h2>
      <ul className="space-y-6">
        {posts.map(post => (
          <li key={post.slug} className="p-6 border rounded-xl shadow-sm bg-white">
            <h3 className="text-xl font-semibold">
              <Link to={`/blog/${post.slug}`} className="text-brand-teal hover:underline">{post.title}</Link>
            </h3>
            <p className="text-sm text-brand-gray">{post.date}</p>
            <p className="mt-2">{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
