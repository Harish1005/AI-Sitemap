import React from 'react'
import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <div className='min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-[#2E026D] to-[#15162C]'>
      <h1 className='text-6xl font-extrabold mb-4 text-white'>
        AI SiteMap Builder</h1>
      <p className='text-xl text-white/80 max-w-xl mb-8'>Turn your application idea to interesting sitemaps using AI...</p>

      <Link className='px-6 py-3 bg-white/10 text-white hover:bg-white/20 rounded-full'
      to={"/generate"}>
      🚀Generate You Map🔥
      </Link>
    </div>
  )
}

export default HomePage
