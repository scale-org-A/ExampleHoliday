import React from 'react'
import { Link } from 'react-router-dom'
import { SearchX, Home, ArrowLeft } from 'lucide-react'

export default function Error404() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{background: 'linear-gradient(135deg, #F8FBFF 0%, #EEF6FF 30%, #F2FBF8 65%, #F4F6FF 100%)'}}>
      <div className="fixed top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-purple-400/8 blur-[120px] pointer-events-none" />
      <div className="text-center max-w-md px-6 animate-fade-in">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-200">
          <SearchX className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-7xl font-black text-slate-900 mb-2">404</h1>
        <h2 className="text-2xl font-bold text-slate-700 mb-3">Page Not Found</h2>
        <p className="text-slate-500 mb-8 leading-relaxed">The page you're looking for doesn't exist or has been moved. Check the URL or navigate back to the dashboard.</p>
        <div className="flex items-center justify-center gap-3">
          <button onClick={() => window.history.back()} className="btn btn-secondary gap-2">
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
          <Link to="/dashboard">
            <button className="btn btn-primary gap-2">
              <Home className="w-4 h-4" />
              Dashboard
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
