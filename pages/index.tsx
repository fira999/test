import GradientBg from '../components/GradientBg'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import GlassCard from '../components/GlassCard'
import Image from 'next/image'

export default function Home() {
  return (
    <GradientBg>
      <Navbar />
      <main className="max-w-7xl mx-auto p-4">
        {/* Hero Section */}
        <section className="flex flex-col items-center mt-20 text-center space-y-2">
          <h1 className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 drop-shadow-lg mb-2 animate-fade-in-up">Empowering Innovation</h1>
          <p className="text-lg md:text-2xl text-gray-200 animate-fade-in">Modern SaaS solutions for ambitious companies.</p>
          <a href="/contact" className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-pink-400 text-white font-semibold shadow-lg transition hover:scale-105 animate-bounce">
            Request Consultation
          </a>
        </section>

        {/* Services Preview */}
        <section className="mt-16">
          <h2 className="section-title">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <GlassCard>
              <h3 className="font-bold text-xl mb-2">Development</h3>
              <p className="text-gray-200">Web & Mobile App Development, API & Cloud solutions.</p>
            </GlassCard>
            <GlassCard>
              <h3 className="font-bold text-xl mb-2">Design</h3>
              <p className="text-gray-200">UI/UX Design, Branding, Product Strategy.</p>
            </GlassCard>
            <GlassCard>
              <h3 className="font-bold text-xl mb-2">Marketing</h3>
              <p className="text-gray-200">Growth Campaigns, SEO, Content Creation.</p>
            </GlassCard>
          </div>
        </section>

        {/* Portfolio Section */}
        <section className="mt-16">
          <h2 className="section-title">Portfolio</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <GlassCard>
              <Image src="/project1.png" alt="Project 1" width={400} height={200} className="rounded-xl" />
              <h4 className="mt-2 font-semibold text-lg">FinTech Dashboard</h4>
              <p className="text-gray-200">A scalable dashboard for managing finances.</p>
            </GlassCard>
            {/* Add more portfolio items */}
          </div>
        </section>

        {/* Company Process */}
        <section className="mt-16">
          <h2 className="section-title">Our Process</h2>
          <ol className="flex flex-col md:flex-row items-center gap-5 justify-center">
            <GlassCard><span>1. Discovery</span></GlassCard>
            <GlassCard><span>2. Design</span></GlassCard>
            <GlassCard><span>3. Development</span></GlassCard>
            <GlassCard><span>4. Launch & Support</span></GlassCard>
          </ol>
        </section>

        {/* Testimonials */}
        <section className="mt-16">
          <h2 className="section-title">Testimonials</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <GlassCard>
              <p className="text-gray-100 italic">“Otiyan delivered beyond our expectations. The SaaS dashboard is beautiful and fast!”</p>
              <div className="mt-2 text-gray-400">— CEO, StartupX</div>
            </GlassCard>
            {/* Add more testimonials similarly */}
          </div>
        </section>

        {/* Statistics */}
        <section className="mt-16">
          <h2 className="section-title">Stats</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <GlassCard>
              <div className="text-3xl font-bold text-indigo-400">150+</div>
              <div className="text-gray-300">Projects Delivered</div>
            </GlassCard>
            <GlassCard>
              <div className="text-3xl font-bold text-pink-400">100K+</div>
              <div className="text-gray-300">Users Impacted</div>
            </GlassCard>
            {/* Add more stats */}
          </div>
        </section>
      </main>
      <Footer />
    </GradientBg>
  )
}