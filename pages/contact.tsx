import GradientBg from '../components/GradientBg'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import GlassCard from '../components/GlassCard'

export default function Contact() {
  return (
    <GradientBg>
      <Navbar />
      <main className="max-w-5xl mx-auto p-4">
        <h1 className="section-title mt-10">Contact Us</h1>
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          {/* Form */}
          <GlassCard>
            <form className="flex flex-col space-y-4">
              <input className="rounded-lg px-4 py-2 bg-black bg-opacity-20 border" type="text" placeholder="Your Name" required />
              <input className="rounded-lg px-4 py-2 bg-black bg-opacity-20 border" type="email" placeholder="Your Email" required />
              <textarea className="rounded-lg px-4 py-2 bg-black bg-opacity-20 border" placeholder="Your Message" required rows={5} />
              <button className="bg-gradient-to-r from-indigo-500 to-pink-400 text-white rounded-full px-6 py-2 font-semibold shadow-lg transition hover:scale-105" type="submit">Send Message</button>
            </form>
          </GlassCard>
          {/* Details */}
          <GlassCard>
            <div className="mb-3">
              <h3 className="font-bold text-lg">Contact Details</h3>
              <p className="text-gray-200">Email: contact@otiyan.com</p>
              <p className="text-gray-200">Phone: +1 555 123 4567</p>
            </div>
            <div>
              <h3 className="font-bold text-lg">Social</h3>
              <div className="flex space-x-4">
                <a href="#">Twitter</a>
                <a href="#">LinkedIn</a>
                <a href="#">Facebook</a>
              </div>
            </div>
            <div className="mt-4">
              <h3 className="font-bold text-lg">Map</h3>
              {/* Embed Map - Example Google Maps iframe */}
              <div className="rounded-xl overflow-hidden mt-2">
                <iframe
                  src="https://maps.google.com/maps?q=Silicon%20Valley&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="200"
                  className="rounded-xl border-none"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </GlassCard>
        </div>
      </main>
      <Footer />
    </GradientBg>
  )
}