import React from 'react'
import { Link } from 'react-router-dom'
import { Salad } from "lucide-react"

const Header = () => {
  return (
    <header className="flex justify-between items-center p-4 mb-10 max-w-400 mx-auto">
      <Link to="/">
        <div className="flex items-center gap-2">
          <Salad size={30} className='inline' /> 
          <h1 className="text-3xl font-semibold">KitchenMate</h1>
        </div>
      </Link>

      <Link to="/stats"><p className='text-xl font-semibold'>Stats</p></Link>
    </header>
  )
}

export default Header