export default function Footer() {
  return (
    <footer className="flex flex-col items-center py-8 mt-10 text-center glassmorphism border-t">
      <div className="mb-4 text-sm text-gray-400">© 2026 Otiyan Software. All rights reserved.</div>
      <div className="flex space-x-3">
        <a href="https://twitter.com/otiyan" className="hover:text-indigo-400">Twitter</a>
        <a href="https://linkedin.com/company/otiyan" className="hover:text-indigo-400">LinkedIn</a>
        <a href="mailto:contact@otiyan.com" className="hover:text-indigo-400">Email</a>
      </div>
    </footer>
  )
}