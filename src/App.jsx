import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Building, Globe, Shield, Bot, TrendingUp, DollarSign, BarChart3, MessageCircle, Phone, Mail, Video, Users, Brain, Target, AlertTriangle } from 'lucide-react'
import './App.css'

// Import images
import alhambra1 from './assets/images/alhambra1.jpg'
import alhambra2 from './assets/images/alhambra2.jpg'
import alhambra3 from './assets/images/alhambra3.jpg'
import alhambra4 from './assets/images/alhambra4.jpg'
import cayman1 from './assets/images/cayman1.jpg'
import cayman2 from './assets/images/cayman2.jpg'
import cayman3 from './assets/images/cayman3.jpg'
import cayman4 from './assets/images/cayman4.jpg'
import founderImage from './assets/founder-ali-al-sari-original.webp'

function App() {
  const [currentSection, setCurrentSection] = useState('home')
  const [alhambraIndex, setAlhambraIndex] = useState(0)
  const [caymanIndex, setCaymanIndex] = useState(0)
  const [language, setLanguage] = useState('🇺🇸 English')

  const alhambraImages = [alhambra1, alhambra2, alhambra3, alhambra4]
  const caymanImages = [cayman1, cayman2, cayman3, cayman4]
  const alhambraLabels = ['Court of the Lions', 'Court of the Lions - Detail', 'Palace Courtyard', 'Architectural Marvel']
  const caymanLabels = ['Seven Mile Beach Paradise', 'Grand Cayman Beach', 'Seven Mile Beach', 'Financial District']

  // Slideshow effect
  useEffect(() => {
    const alhambraTimer = setInterval(() => {
      setAlhambraIndex((prev) => (prev + 1) % alhambraImages.length)
    }, 4000)

    const caymanTimer = setInterval(() => {
      setCaymanIndex((prev) => (prev + 1) % caymanImages.length)
    }, 4000)

    return () => {
      clearInterval(alhambraTimer)
      clearInterval(caymanTimer)
    }
  }, [])

  const Slideshow = ({ images, currentIndex, labels, onDotClick, className }) => (
    <div className={`relative w-full h-80 rounded-xl overflow-hidden shadow-lg ${className}`}>
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={labels[index]}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-800 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => onDotClick(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentIndex ? 'bg-red-600' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
      {className.includes('cayman') && (
        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 text-center text-white">
          <div className="text-2xl font-bold drop-shadow-lg">Seven Mile Beach</div>
          <div className="text-lg italic text-yellow-300 drop-shadow-lg">Grand Cayman Island</div>
        </div>
      )}
    </div>
  )

  const renderHome = () => (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="grid lg:grid-cols-2 gap-12 items-center py-16">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl font-bold text-red-800 leading-tight">
              MANAGING YOUR<br />
              <span className="text-yellow-600">WEALTH</span>
            </h1>
            <h2 className="text-4xl font-bold text-red-800 leading-tight">
              PROTECTING YOUR<br />
              <span className="italic text-red-900">LEGACY</span>
            </h2>
          </div>
          <p className="text-lg text-gray-700 max-w-lg">
            Our mission is to build a borderless financial system that guarantees sovereignty, fosters inclusion, and protects and empowers every wealth journey.
          </p>
          <div className="flex space-x-4">
              <Button 
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 text-lg"
            onClick={() => alert('Open Account - Visit our office at Governors Square, 23 Lime Tree Bay Ave, West Bay, Grand Cayman or call +1-345-949-7089')}
          >
            Open Account
          </Button>
          <Button 
            variant="outline" 
            className="border-red-600 text-red-600 hover:bg-red-50 px-8 py-3 text-lg"
            onClick={() => alert('Schedule a Call - Contact us at +1-345-949-7089 or email info@alhambrabank.ky to schedule your consultation')}
          >
            Schedule a Call
          </Button>
          </div>
        </div>
        <div className="flex justify-end">
          <Slideshow
            images={alhambraImages}
            currentIndex={alhambraIndex}
            labels={alhambraLabels}
            onDotClick={setAlhambraIndex}
            className="max-w-md"
          />
        </div>
      </section>

      {/* Why Alhambra Section */}
      <section className="py-16">
        <h2 className="text-4xl font-bold text-red-800 text-center mb-12">Why Alhambra Bank & Trust</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-rose-50 p-8 rounded-xl border-l-4 border-red-600">
            <Building className="w-12 h-12 text-red-600 mb-4" />
            <h3 className="text-xl font-bold text-red-800 mb-2">Regulatory Excellence</h3>
            <p className="text-gray-700">Fully licensed and regulated by CIMA</p>
          </div>
          <div className="bg-rose-50 p-8 rounded-xl border-l-4 border-red-600">
            <Globe className="w-12 h-12 text-red-600 mb-4" />
            <h3 className="text-xl font-bold text-red-800 mb-2">Global Reach</h3>
            <p className="text-gray-700">Serving clients worldwide with local expertise</p>
          </div>
          <div className="bg-rose-50 p-8 rounded-xl border-l-4 border-red-600">
            <Shield className="w-12 h-12 text-red-600 mb-4" />
            <h3 className="text-xl font-bold text-red-800 mb-2">Privacy & Security</h3>
            <p className="text-gray-700">Bank-grade security and confidentiality</p>
          </div>
          <div className="bg-rose-50 p-8 rounded-xl border-l-4 border-red-600">
            <Bot className="w-12 h-12 text-red-600 mb-4" />
            <h3 className="text-xl font-bold text-red-800 mb-2">AI-Enhanced Banking</h3>
            <p className="text-gray-700">Cutting-edge technology for modern banking</p>
          </div>
        </div>
      </section>

      {/* Banking in Paradise Section */}
      <section className="py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-red-800">Banking in Paradise</h2>
            <p className="text-lg text-gray-700">
              Located in the prestigious Cayman Islands, we offer world-class banking services in one of the world's most respected financial centers. Our strategic location provides unparalleled access to global markets while maintaining the highest standards of financial privacy and regulatory compliance.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Zero corporate and personal income tax</li>
              <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Political and economic stability</li>
              <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Strong regulatory framework</li>
              <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>English common law jurisdiction</li>
              <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>No exchange controls</li>
            </ul>
          </div>
          <div className="flex justify-end">
            <Slideshow
              images={caymanImages}
              currentIndex={caymanIndex}
              labels={caymanLabels}
              onDotClick={setCaymanIndex}
              className="max-w-md cayman"
            />
          </div>
        </div>
      </section>

      {/* Connect With Us */}
      <section className="py-16">
        <h2 className="text-4xl font-bold text-red-800 text-center mb-12">Connect With Us</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-4xl mx-auto">
          {[
            { name: 'WhatsApp', icon: '💬', color: 'bg-green-500' },
            { name: 'Telegram', icon: '✈️', color: 'bg-blue-500' },
            { name: 'Facebook', icon: '📘', color: 'bg-blue-600' },
            { name: 'Twitter', icon: '🐦', color: 'bg-sky-400' },
            { name: 'Instagram', icon: '📷', color: 'bg-pink-500' },
            { name: 'LinkedIn', icon: '💼', color: 'bg-blue-700' },
            { name: 'YouTube', icon: '📺', color: 'bg-red-600' },
            { name: 'Live Chat', icon: '💭', color: 'bg-purple-500' },
            { name: 'Video Call', icon: '📹', color: 'bg-blue-500' },
            { name: 'Phone Call', icon: '📞', color: 'bg-green-600' },
          ].map((item, index) => (
            <div key={index} className={`${item.color} text-white p-6 rounded-lg text-center hover:scale-105 transition-transform cursor-pointer`}>
              <div className="text-2xl mb-2">{item.icon}</div>
              <div className="text-sm font-medium">{item.name}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )

  const renderAbout = () => (
    <div className="py-16">
      <h1 className="text-5xl font-bold text-red-800 text-center mb-16">About Alhambra Bank & Trust</h1>
      
      <div className="bg-rose-50 rounded-xl p-12 border-l-4 border-red-600">
        <h2 className="text-3xl font-bold text-red-800 text-center mb-8">A Letter from Our Founder</h2>
        
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="text-center">
            <div className="w-48 h-48 mx-auto mb-4 overflow-hidden rounded-full">
              <img 
                src={founderImage} 
                alt="Ali Al-Sari, Founder & CEO" 
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-2xl font-bold text-red-800">Ali Al-Sari</h3>
            <p className="text-red-600 font-semibold">Founder & Chief Executive Officer</p>
            <p className="text-sm text-gray-600 mt-2">Licensed by CIMA</p>
          </div>
          
          <div className="lg:col-span-2 space-y-6 text-gray-700">
            <p className="text-lg italic text-red-700">"Dear Valued Clients and Partners,"</p>
            
            <p>When I founded Alhambra Bank & Trust in the prestigious Cayman Islands, I envisioned creating more than just another financial institution. I sought to establish a beacon of excellence that would honor the timeless principles of trust, integrity, and sophisticated service that have defined the world's greatest banking traditions.</p>
            
            <p>Named after the magnificent Alhambra Palace in Granada, Spain—a masterpiece that represents the pinnacle of Islamic art, architecture, and cultural sophistication—our bank embodies these same principles of excellence, beauty, and enduring legacy. Just as the Alhambra has stood as a wonder of the world for centuries, we aspire to build lasting relationships that transcend generations.</p>
            
            <p>With over 25 years of experience in international banking and wealth management across Europe, the Middle East, and the Caribbean, I have witnessed firsthand the evolving needs of high-net-worth individuals and institutional clients. Today's global economy demands not just traditional banking services, but innovative solutions that protect and enhance wealth while navigating an increasingly complex regulatory landscape.</p>
            
            <p>Our strategic location in the Cayman Islands—one of the world's most respected and well-regulated financial centers—provides our clients with unparalleled access to global markets while maintaining the highest standards of financial privacy and regulatory compliance. We are fully licensed and regulated by the Cayman Islands Monetary Authority (CIMA), ensuring that every aspect of our operations meets the most stringent international standards.</p>
            
            <p>At Alhambra Bank & Trust, we believe that true wealth management extends far beyond mere asset accumulation. It encompasses the preservation of family legacies, the facilitation of philanthropic endeavors, and the creation of sustainable financial structures that serve multiple generations. Our comprehensive suite of services—from private banking and corporate finance to trust administration and estate planning—is designed to address every aspect of our clients' financial lives.</p>
            
            <p>What sets us apart is our unwavering commitment to personalized service. In an era of increasing digitization and automation, we maintain the human touch that discerning clients deserve. Every relationship is managed by experienced professionals who understand that your financial goals are as unique as your personal circumstances.</p>
            
            <p>Our investment philosophy is grounded in prudent risk management, diversification, and a deep understanding of global market dynamics. We leverage cutting-edge technology and artificial intelligence to enhance our analytical capabilities while never losing sight of the fundamental principles that have guided successful wealth management for centuries.</p>
            
            <p>As we look to the future, we remain committed to innovation while honoring tradition. We are continuously expanding our capabilities in digital banking, sustainable investing, and cross-border financial solutions to meet the evolving needs of our global clientele.</p>
            
            <p>I invite you to experience the Alhambra difference—where centuries-old principles of excellence meet modern innovation, where your financial aspirations become our shared mission, and where your legacy becomes our lasting commitment.</p>
            
            <p className="text-lg font-semibold text-red-800">Warmest regards,<br />Ali Al-Sari<br />Founder & Chief Executive Officer</p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderServices = () => (
    <div className="py-16">
      <h1 className="text-5xl font-bold text-red-800 text-center mb-16">Our Services</h1>
      
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <div className="bg-rose-50 p-8 rounded-xl border-l-4 border-red-600">
          <div className="flex items-center mb-4">
            <Building className="w-8 h-8 text-red-600 mr-3" />
            <h3 className="text-2xl font-bold text-red-800">Private Banking</h3>
          </div>
          <p className="text-gray-700 mb-6">Comprehensive wealth management solutions tailored to high-net-worth individuals and families.</p>
          <ul className="space-y-2 text-gray-700 mb-6">
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Personalized relationship management</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Investment advisory services</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Estate planning and trust services</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Multi-currency accounts</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Credit facilities and lending</li>
          </ul>
          <div className="flex space-x-3">
            <Button 
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={() => alert('Investment Management - Contact us at +1-345-949-7089 or investments@alhambrabank.ky for portfolio services')}
            >
              Learn More
            </Button>
            <Button 
              variant="outline" 
              className="border-red-600 text-red-600 hover:bg-red-50"
              onClick={() => alert('Schedule a call with our Investment Management team')}
            >
              Schedule a Call
            </Button>
          </div>
        </div>

        <div className="bg-rose-50 p-8 rounded-xl border-l-4 border-red-600">
          <div className="flex items-center mb-4">
            <Building className="w-8 h-8 text-red-600 mr-3" />
            <h3 className="text-2xl font-bold text-red-800">Corporate Banking</h3>
          </div>
          <p className="text-gray-700 mb-6">Sophisticated banking solutions for corporations, funds, and institutional clients.</p>
          <ul className="space-y-2 text-gray-700 mb-6">
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Corporate account opening</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Trade finance and letters of credit</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Cash management solutions</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Foreign exchange services</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Custody and safekeeping</li>
          </ul>
          <div className="flex space-x-3">
            <Button 
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={() => alert('Investment Management - Contact us at +1-345-949-7089 or investments@alhambrabank.ky for portfolio services')}
            >
              Learn More
            </Button>
            <Button 
              variant="outline" 
              className="border-red-600 text-red-600 hover:bg-red-50"
              onClick={() => alert('Schedule a call with our Investment Management team')}
            >
              Schedule a Call
            </Button>
          </div>
        </div>

        <div className="bg-rose-50 p-8 rounded-xl border-l-4 border-red-600">
          <div className="flex items-center mb-4">
            <TrendingUp className="w-8 h-8 text-red-600 mr-3" />
            <h3 className="text-2xl font-bold text-red-800">Investment Management</h3>
          </div>
          <p className="text-gray-700 mb-6">Professional investment management services to grow and preserve your wealth.</p>
          <ul className="space-y-2 text-gray-700 mb-6">
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Portfolio management</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Alternative investments</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Structured products</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Risk management</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Performance reporting</li>
          </ul>
          <div className="flex space-x-3">
            <Button 
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={() => alert('Investment Management - Contact us at +1-345-949-7089 or investments@alhambrabank.ky for portfolio services')}
            >
              Learn More
            </Button>
            <Button 
              variant="outline" 
              className="border-red-600 text-red-600 hover:bg-red-50"
              onClick={() => alert('Schedule a call with our Investment Management team')}
            >
              Schedule a Call
            </Button>
          </div>
        </div>

        <div className="bg-rose-50 p-8 rounded-xl border-l-4 border-red-600">
          <div className="flex items-center mb-4">
            <Shield className="w-8 h-8 text-red-600 mr-3" />
            <h3 className="text-2xl font-bold text-red-800">Trust & Fiduciary</h3>
          </div>
          <p className="text-gray-700 mb-6">Comprehensive trust and fiduciary services for wealth preservation and succession planning.</p>
          <ul className="space-y-2 text-gray-700 mb-6">
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Trust administration</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Estate planning</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Succession planning</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Family office services</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Philanthropic advisory</li>
          </ul>
          <div className="flex space-x-3">
            <Button 
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={() => alert('Trust & Fiduciary - Contact us at +1-345-949-7089 or trust@alhambrabank.ky for wealth preservation services')}
            >
              Learn More
            </Button>
            <Button 
              variant="outline" 
              className="border-red-600 text-red-600 hover:bg-red-50"
              onClick={() => alert('Schedule a call with our Trust & Fiduciary specialists')}
            >
              Schedule a Call
            </Button>
          </div>
        </div>
      </div>
    </div>
  )

  const renderTrading = () => (
    <div className="py-16">
      <h1 className="text-5xl font-bold text-red-800 text-center mb-16">Trading Services</h1>
      
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <div className="bg-rose-50 p-8 rounded-xl text-center">
          <BarChart3 className="w-16 h-16 text-red-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-red-800 mb-4">Equity Trading</h3>
          <p className="text-gray-700 mb-6">Access global equity markets with competitive pricing and expert execution.</p>
          <ul className="space-y-2 text-gray-700 text-left">
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Global stock exchanges</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Real-time market data</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Advanced order types</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Research and analysis</li>
          </ul>
        </div>

        <div className="bg-rose-50 p-8 rounded-xl text-center">
          <TrendingUp className="w-16 h-16 text-red-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-red-800 mb-4">Fixed Income</h3>
          <p className="text-gray-700 mb-6">Comprehensive bond trading across government, corporate, and municipal securities.</p>
          <ul className="space-y-2 text-gray-700 text-left">
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Government bonds</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Corporate bonds</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Municipal bonds</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Yield optimization</li>
          </ul>
        </div>

        <div className="bg-rose-50 p-8 rounded-xl text-center">
          <DollarSign className="w-16 h-16 text-red-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-red-800 mb-4">Foreign Exchange</h3>
          <p className="text-gray-700 mb-6">Professional FX trading services with competitive spreads and expert guidance.</p>
          <ul className="space-y-2 text-gray-700 text-left">
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Major currency pairs</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Exotic currencies</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Hedging strategies</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>24/7 trading</li>
          </ul>
        </div>
      </div>

      <div className="bg-rose-50 p-12 rounded-xl text-center">
        <h2 className="text-3xl font-bold text-red-800 mb-4">Ready to Start Trading?</h2>
        <p className="text-lg text-gray-700 mb-8">Open a trading account today and gain access to global markets with the support of our experienced team.</p>
        <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg">Open Trading Account</Button>
      </div>
    </div>
  )

  const renderAIServices = () => (
    <div className="py-16">
      <h1 className="text-5xl font-bold text-red-800 text-center mb-16">AI-Powered Banking Services</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-rose-50 p-8 rounded-xl border-l-4 border-red-600">
          <div className="flex items-center mb-4">
            <Brain className="w-8 h-8 text-red-600 mr-3" />
            <h3 className="text-2xl font-bold text-red-800">AI Portfolio Optimization</h3>
          </div>
          <p className="text-gray-700 mb-6">Advanced machine learning algorithms optimize your investment portfolio for maximum returns while managing risk.</p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Real-time portfolio rebalancing</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Risk-adjusted return optimization</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Market sentiment analysis</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Predictive analytics</li>
          </ul>
        </div>

        <div className="bg-rose-50 p-8 rounded-xl border-l-4 border-red-600">
          <div className="flex items-center mb-4">
            <Target className="w-8 h-8 text-red-600 mr-3" />
            <h3 className="text-2xl font-bold text-red-800">Intelligent Wealth Planning</h3>
          </div>
          <p className="text-gray-700 mb-6">AI-driven wealth planning that adapts to your changing financial goals and market conditions.</p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Goal-based financial planning</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Tax optimization strategies</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Retirement planning</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Estate planning assistance</li>
          </ul>
        </div>

        <div className="bg-rose-50 p-8 rounded-xl border-l-4 border-red-600">
          <div className="flex items-center mb-4">
            <AlertTriangle className="w-8 h-8 text-red-600 mr-3" />
            <h3 className="text-2xl font-bold text-red-800">Smart Risk Management</h3>
          </div>
          <p className="text-gray-700 mb-6">Proactive risk management using AI to identify and mitigate potential threats to your wealth.</p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Real-time risk monitoring</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Stress testing scenarios</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Correlation analysis</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Automated alerts</li>
          </ul>
        </div>

        <div className="bg-rose-50 p-8 rounded-xl border-l-4 border-red-600">
          <div className="flex items-center mb-4">
            <MessageCircle className="w-8 h-8 text-red-600 mr-3" />
            <h3 className="text-2xl font-bold text-red-800">Digital Assistant</h3>
          </div>
          <p className="text-gray-700 mb-6">24/7 AI-powered banking assistant for instant support and account management.</p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Natural language processing</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Account inquiries</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Transaction support</li>
            <li className="flex items-center"><span className="w-2 h-2 bg-red-600 rounded-full mr-3"></span>Investment guidance</li>
          </ul>
        </div>
      </div>
    </div>
  )

  const renderContent = () => {
    switch (currentSection) {
      case 'about': return renderAbout()
      case 'services': return renderServices()
      case 'trading': return renderTrading()
      case 'ai-services': return renderAIServices()
      default: return renderHome()
    }
  }

  return (
    <div className="min-h-screen bg-rose-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-red-800 rounded-lg flex items-center justify-center">
                <Building className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-red-800">Alhambra Bank & Trust</h1>
                <p className="text-sm text-gray-600">Excellence in Corporate Banking</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="🇺🇸 English">🇺🇸 English</SelectItem>
                  <SelectItem value="🇪🇸 Español">🇪🇸 Español</SelectItem>
                  <SelectItem value="🇸🇦 العربية">🇸🇦 العربية</SelectItem>
                  <SelectItem value="🇨🇳 中文">🇨🇳 中文</SelectItem>
                </SelectContent>
              </Select>
              <Button className="bg-red-600 hover:bg-red-700 text-white">Open Account ▼</Button>
            </div>
          </div>
          
          {/* Navigation */}
          <nav className="border-t">
            <div className="flex space-x-1 py-2">
              {[
                { id: 'home', label: 'Home', color: 'bg-red-600', number: '1' },
                { id: 'about', label: 'About', color: 'bg-purple-600', number: '2' },
                { id: 'services', label: 'Services', color: 'bg-teal-600', number: '3' },
                { id: 'trading', label: 'Trading', color: 'bg-pink-500', number: '4' },
                { id: 'market-insights', label: 'Market Insights', color: 'bg-indigo-600', number: '5' },
                { id: 'ai-services', label: 'AI Services', color: 'bg-orange-500', number: '6' },
                { id: 'portfolio-tracker', label: 'Portfolio Tracker', color: 'bg-green-600', number: '7' },
                { id: 'blog', label: 'Blog', color: 'bg-yellow-500', number: '8' },
                { id: 'contact', label: 'Contact', color: 'bg-blue-600', number: '9' },
                { id: 'customer-login', label: 'Customer', color: 'bg-red-600', number: '10' },
              ].map((item, index) => (
                <Button
                  key={item.id}
                  onClick={() => setCurrentSection(item.id)}
                  className={`${item.color} hover:opacity-90 text-white text-sm px-4 py-2 rounded-none ${
                    currentSection === item.id ? 'ring-2 ring-white' : ''
                  }`}
                >
                  {item.label}
                  <span className="ml-1 text-xs bg-white text-gray-800 px-1 rounded">{item.number}</span>
                </Button>
              ))}
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-red-800 font-semibold">© 2025 Alhambra Bank & Trust. All Rights Reserved to alhambrabank.ky</p>
          <p className="text-gray-600 mt-2">Excellence in Corporate Banking | Cayman Islands</p>
        </div>
      </footer>
    </div>
  )
}

export default App
