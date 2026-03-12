import GradientBg from '../components/GradientBg'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import GlassCard from '../components/GlassCard'

export default function About() {
  return (
    <GradientBg>
      <Navbar />
      <main className="max-w-6xl mx-auto p-4">
        <h1 className="section-title mt-10">About Us</h1>
        {/* Story, Mission, Vision */}
        <GlassCard>
          <h2 className="font-bold text-lg mb-2">Our Story</h2>
          <p className="text-gray-200">Founded in 2016, Otiyan Software accelerates business with modern, scalable SaaS solutions.</p>
        </GlassCard>
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <GlassCard>
            <h2 className="font-bold text-lg mb-2">Mission</h2>
            <p className="text-gray-200">To empower businesses through technology, design, and innovation.</p>
          </GlassCard>
          <GlassCard>
            <h2 className="font-bold text-lg mb-2">Vision</h2>
            <p className="text-gray-200">Creating solutions that drive lasting impact and growth.</p>
          </GlassCard>
        </div>
        {/* Team, Stack, Timeline */}
        <div className="mt-12">
          <h2 className="section-title">Our Team</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <GlassCard><p>Jane Doe<br/>CEO</p></GlassCard>
            <GlassCard><p>John Smith<br/>Lead Developer</p></GlassCard>
            {/* Add more team members */}
          </div>
        </div>
        <div className="mt-12">
          <h2 className="section-title">Technology Stack</h2>
          <GlassCard>
            <ul className="flex flex-wrap gap-4 text-gray-200">
              <li>Next.js</li><li>React</li><li>Tailwind CSS</li><li>Node.js</li><li>AWS</li><li>Docker</li>
              {/* Add more */}
            </ul>
          </GlassCard>
        </div>
        <div className="mt-12">
          <h2 className="section-title">Timeline</h2>
          <GlassCard>
            <ul className="list-inside list-disc text-gray-200">
              <li>2016 - Company Founded</li>
              <li>2018 - First SaaS Platform Launched</li>
              <li>2022 - 100+ Clients Reached</li>
              {/* Add more */}
            </ul>
          </GlassCard>
        </div>
      </main>
      <Footer />
    </GradientBg>
  )
}