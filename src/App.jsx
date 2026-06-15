import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ProblemSolution from './components/ProblemSolution.jsx'
import Features from './components/Features.jsx'
import Pricing from './components/Pricing.jsx'
import Testimonials from './components/Testimonials.jsx'
import LeadForm from './components/LeadForm.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSolution />
        <Features />
        <Pricing />
        <Testimonials />
        <LeadForm />
      </main>
      <Footer />
    </>
  )
}

export default App