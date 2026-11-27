import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div><p className="font-mono text-cyan">HTTP 404</p><h1 className="grad-text mt-2 text-6xl font-bold">Page not found</h1>
        <p className="mt-4 text-slate-400">This route doesn't exist, but the portfolio does.</p><Link to="/" className="btn-primary mt-8">Back to home</Link></div>
    </main>
  )
}
