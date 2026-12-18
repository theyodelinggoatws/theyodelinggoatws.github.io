import Hero from '../components/Hero'
import Events from '../components/Events'
import VenueInfo from '../components/VenueInfo'
import Gallery from '../components/Gallery'
import Contact from '../components/Contact'
import GoatMemorial from '../components/GoatMemorial'
import Footer from '../components/Footer'
import Navigation from '../components/Navigation'
import { usePageTitle } from '../hooks/usePageTitle'

function Home() {
  usePageTitle()
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <VenueInfo />
        <Events />
        <Gallery />
        <GoatMemorial />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default Home

