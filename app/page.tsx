import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Ticker from '@/components/Ticker'
import Classes from '@/components/Classes'
import Coaches from '@/components/Coaches'
import BookingSection from '@/components/BookingSection'
import InstagramCarousel from '@/components/InstagramCarousel'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Ticker />
      <Classes />
      <Coaches />
      <BookingSection />
      <InstagramCarousel />
      <Footer />
    </main>
  )
}
