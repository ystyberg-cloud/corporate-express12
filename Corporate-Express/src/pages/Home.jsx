import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section 
      className="relative bg-cover bg-center text-white" 
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=1650&q=80')" }}
    >
      <div className="bg-black/50">
        <div className="max-w-6xl mx-auto px-4 py-32 text-center">
          <h1 className="text-5xl font-bold">
            Your Fast Track To Incorporation — Start Your Success Now
          </h1>
          <p className="mt-6 text-xl max-w-2xl mx-auto">
            We help entrepreneurs form LLCs, C-Corps, S-Corps, Partnerships, and DBAs quickly and affordably.
          </p>
          <div className="mt-8">
            <Link 
              to="/intake" 
              className="px-6 py-3 bg-brand-navy text-white font-semibold rounded-2xl shadow-lg hover:bg-brand-navy/90 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
