import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-glassDark dark:bg-glass backdrop-blur-lg rounded-xl shadow-lg mt-4 mx-auto max-w-7xl">
      <div className="font-bold text-lg text-white">Otiyan Software</div>
      <ul className="flex space-x-6">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/services">Services</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>
      <button className="ml-4 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-semibold shadow-lg transition hover:scale-105">Get Started</button>
    </nav>
  )
}