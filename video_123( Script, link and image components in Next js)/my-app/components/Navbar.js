import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className="flex justify-between bg-slate-800 text-white py-4 px-2">
      <div className="logo font-bold">facebook</div>
      <ul className="flex gap-6">
        <Link href="/"><li className="text-xs">Home</li></Link>
        <Link href="/about"><li className="text-xs">About</li></Link>
        <Link href="/contact"><li className="text-xs">Contact</li></Link>
      </ul>
    </nav>
  )
}

export default Navbar
