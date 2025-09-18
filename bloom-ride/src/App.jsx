import React, { useState } from 'react'

const NavLink = ({ href, children }) => (
  <a href={href} className="text-white/80 hover:text-white transition-colors px-3 py-2">
    {children}
  </a>
)

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/60 backdrop-blur border-b border-black/5">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-accent grid place-items-center text-white font-bold shadow-elegant">桜</div>
          <span className="text-navy font-semibold font-display">Kurose / Rental-Hiraizumi</span>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <NavLink href="#home">Home</NavLink>
          <NavLink href="#vehicles">Pricing</NavLink>
          <NavLink href="#how">Features</NavLink>
          <NavLink href="#contact">Contact</NavLink>
        </div>
        <div className="hidden md:block">
          <a href="#booking" className="bg-accent text-white px-4 py-2 rounded-md shadow-elegant hover:opacity-90">Book Now</a>
        </div>
        <button onClick={() => setOpen(v=>!v)} className="md:hidden text-white p-2" aria-label="Toggle menu">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </nav>
      {open && (
        <div className="md:hidden bg-navy border-t border-white/10 px-4 pb-4">
          <div className="flex flex-col">
            <NavLink href="#home">Home</NavLink>
            <NavLink href="#vehicles">Vehicles</NavLink>
            <NavLink href="#about">About</NavLink>
            <NavLink href="#contact">Contact</NavLink>
            <a href="#booking" className="mt-2 bg-accent text-white px-4 py-2 rounded-md text-center">Book Now</a>
          </div>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="pt-16">
      <div className="h-[84vh] bg-cover bg-center relative" style={{backgroundImage:'var(--bg-hero)'}}>
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 h-full flex flex-col items-start justify-center text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight font-display">
            <span className="mr-2">黒瀬</span>
            <span className="sakura-accent">K Car</span>
            <span className="ml-2">レンタル</span>
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white/90 max-w-2xl">Cherry Blossom K Car Rental — explore Hiraizumi's gardens and scenic routes with ease.</p>
          <div className="mt-6 flex gap-3">
            <a href="#vehicles" className="bg-white text-navy px-5 py-3 rounded-md font-medium shadow hover:opacity-90">View Vehicles</a>
            <a href="#booking" className="bg-accent text-white px-5 py-3 rounded-md font-medium shadow-elegant">Book Now</a>
          </div>
        </div>
        {/* Floating petals */}
        {Array.from({length:12}).map((_,i)=> (
          <div key={i} className="petal" style={{left:`${(i*8)%100}%`, animationDuration:`${10 + (i%6)}s`, animationDelay:`${i*0.6}s`}} />
        ))}
      </div>
    </section>
  )
}

function VehicleCard({car}){
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5 border border-cream">
      <img src={car.image} alt={car.name} className="w-full h-44 object-cover rounded-t-lg" />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{car.name}</h3>
        <p className="text-gray-600 mt-1">{car.features}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-bold text-navy">${car.price}/day</span>
          <a href="#booking" className="bg-accent text-white px-3 py-2 rounded-md text-sm shadow-elegant">Book Now</a>
        </div>
      </div>
    </div>
  )
}

const cars = [
  {name:'Suzuki Alto (K-Car)', price:38, features:'4 seats • Auto • AC', image:'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=1200&auto=format&fit=crop'},
  {name:'Daihatsu Move', price:42, features:'4 seats • Auto • Eco', image:'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop'},
  {name:'Honda N-Box', price:49, features:'4 seats • Auto • Spacious', image:'https://images.unsplash.com/photo-1549923746-c502d488b3ea?q=80&w=1200&auto=format&fit=crop'},
  {name:'Subaru R2', price:39, features:'4 seats • Auto • Compact', image:'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=1200&auto=format&fit=crop'},
]

function Vehicles(){
  return (
    <section id="vehicles" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-navy">Vehicles</h2>
        <p className="text-gray-600 mt-2">Choose from our comfortable and efficient K-cars.</p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((c,i)=>(<VehicleCard key={i} car={c} />))}
        </div>
      </div>
    </section>
  )
}

function HowItWorks(){
  const steps = [
    {title:'Select Car', desc:'Pick the perfect K-car for your trip.', icon:'📌'},
    {title:'Book Online', desc:'Reserve in minutes with instant confirmation.', icon:'🧾'},
    {title:'Pickup & Drive', desc:'Collect your car and enjoy the ride!', icon:'🚗'},
  ]
  return (
    <section id="how" className="py-16 floral-pattern">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-navy text-center">How It Works</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s,i)=> (
            <div key={i} className="bg-white/90 backdrop-blur rounded-lg shadow p-6 text-center border border-cream">
              <div className="text-4xl">{s.icon}</div>
              <h3 className="mt-3 font-semibold text-lg">{s.title}</h3>
              <p className="text-gray-600 mt-1">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About(){
  return (
    <section id="about" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
        <img src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=1200&auto=format&fit=crop" alt="About Bloom Ride" className="rounded-lg shadow" />
        <div>
          <h2 className="text-3xl font-bold text-navy">About Bloom Ride</h2>
          <p className="mt-4 text-gray-700">We provide reliable, well-maintained K-cars perfect for exploring Hiraizumi’s scenic routes and historic sites. Our focus is simplicity, comfort, and great value.</p>
          <p className="mt-2 text-gray-700">With easy online booking and friendly support, you can hit the road with confidence.</p>
        </div>
      </div>
    </section>
  )
}

function Booking(){
  return (
    <section id="booking" className="py-16">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-navy">Book Your Ride</h2>
        <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-6 rounded-lg shadow border border-cream">
          <div>
            <label className="block text-sm text-gray-600">Pickup Date</label>
            <input type="date" className="mt-1 w-full border rounded-md px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm text-gray-600">Return Date</label>
            <input type="date" className="mt-1 w-full border rounded-md px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm text-gray-600">Car Selection</label>
            <select className="mt-1 w-full border rounded-md px-3 py-2">
              {cars.map((c,i)=>(<option key={i}>{c.name}</option>))}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-600">Name</label>
            <input type="text" placeholder="Your Name" className="mt-1 w-full border rounded-md px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm text-gray-600">Email</label>
            <input type="email" placeholder="you@example.com" className="mt-1 w-full border rounded-md px-3 py-2" />
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="w-full bg-accent text-white py-3 rounded-md font-medium shadow-elegant">Submit</button>
          </div>
        </form>
      </div>
    </section>
  )
}

function Contact(){
  return (
    <section id="contact" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-3xl font-bold text-navy">Contact Us</h2>
          <p className="mt-2 text-gray-700">Phone: +81 90-1234-5678</p>
          <p className="text-gray-700">Email: hello@bloomride.jp</p>
          <p className="text-gray-700">Address: Hiraizumi, Iwate, Japan</p>
          <div className="mt-4 bg-gray-200 h-52 rounded-md grid place-items-center text-gray-600">Map placeholder</div>
        </div>
        <form className="bg-white p-6 rounded-lg shadow grid grid-cols-1 gap-3">
          <input type="text" placeholder="Your Name" className="border rounded-md px-3 py-2" />
          <input type="email" placeholder="Email" className="border rounded-md px-3 py-2" />
          <textarea placeholder="Message" rows="4" className="border rounded-md px-3 py-2" />
          <button type="submit" className="bg-navy text-white py-3 rounded-md">Send</button>
        </form>
      </div>
    </section>
  )
}

function Footer(){
  return (
    <footer className="bg-navy text-white py-10 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6 items-center">
        <div className="font-semibold">Bloom Ride</div>
        <div className="flex gap-4 justify-center">
          <a href="#home" className="text-white/70 hover:text-white">Home</a>
          <a href="#vehicles" className="text-white/70 hover:text-white">Vehicles</a>
          <a href="#about" className="text-white/70 hover:text-white">About</a>
          <a href="#contact" className="text-white/70 hover:text-white">Contact</a>
        </div>
        <div className="text-right text-white/70">© {new Date().getFullYear()} Bloom Ride</div>
      </div>
    </footer>
  )
}

export default function App(){
  return (
    <div className="min-h-screen bg-white text-gray-900 scroll-smooth">
      <Navbar />
      <Hero />
      <main>
        <Vehicles />
        <HowItWorks />
        <About />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}


