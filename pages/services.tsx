import GradientBg from '../components/GradientBg'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import GlassCard from '../components/GlassCard'

const services = {
  Development: [
    "Web Application Development",
    "Mobile Apps",
    "API & Microservices",
    "Cloud Deployment",
    "DevOps",
  ],
  Design: [
    "UI/UX Design",
    "Brand Identity",
    "Product Strategy",
    "Design Systems",
  ],
  MediaProduction: [
    "Video Production",
    "Animation",
    "Podcast Editing",
    "Photography",
  ],
  Marketing: [
    "SEO",
    "Content Marketing",
    "Paid Campaigns",
    "Social Media Strategy",
  ],
  Technology: [
    "AI & ML Solutions",
    "IoT Integration",
    "BlockChain Development",
    "Consulting",
  ]
}

export default function Services() {
  return (
    <GradientBg>
      <Navbar />
      <main className="max-w-6xl mx-auto p-4">
        <h1 className="section-title mt-10">Services</h1>
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          {Object.entries(services).map(([category, items]) => (
            <GlassCard key={category}>
              <h2 className="font-bold text-xl mb-4">{category.replace(/([A-Z])/g, ' $1')}</h2>
              <ul className="list-disc list-inside text-gray-200">
                {items.map(service => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </main>
      <Footer />
    </GradientBg>
  )
}