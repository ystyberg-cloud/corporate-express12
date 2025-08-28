import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-5xl font-bold text-brand-navy mb-4">404</h1>
      <p className="text-lg text-brand-gray mb-6">Page not found.</p>
      <Link to="/" className="text-brand-teal underline">Go back home</Link>
    </div>
  )
}
