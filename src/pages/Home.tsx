import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Certificates from '../components/Certificates'
import { About, Skills, Experience, Mindset, Profiles, Contact, Footer } from '../components/Sections'

export default function Home() {
  return (<><a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-black">Skip to content</a><Navbar /><main><Hero /><About /><Skills /><Projects /><Certificates /><Experience /><Mindset /><Profiles /><Contact /></main><Footer /></>)
}
