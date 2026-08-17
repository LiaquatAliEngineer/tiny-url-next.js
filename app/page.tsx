'use client';
import { useState, FormEvent } from 'react';

export default function Home() {
  const [url, setUrl] = useState<string>('');
  const [alias, setAlias] = useState<string>('');
  const [shortUrl, setShortUrl] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('link'); // 'link' or 'qr'
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Auth States
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [showSignupModal, setShowSignupModal] = useState<boolean>(false);
  const [showUserMenu, setShowUserMenu] = useState<boolean>(false);

  // Form inputs for Login/Signup
  const [loginEmail, setLoginEmail] = useState<string>('');
  const [signupName, setSignupName] = useState<string>('');
  const [signupEmail, setSignupEmail] = useState<string>('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalUrl: url, alias }),
      });

      const data = await res.json();
      if (res.ok) {
        const fullShortUrl = `${window.location.origin}/${data.shortId}`;
        setShortUrl(fullShortUrl);
      } else {
        alert(data.error || 'Something went wrong');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setUser({ name: loginEmail.split('@')[0], email: loginEmail });
    setShowLoginModal(false);
    setLoginEmail('');
  };

  const handleSignup = (e: FormEvent) => {
    e.preventDefault();
    setUser({ name: signupName, email: signupEmail });
    setShowSignupModal(false);
    setSignupName('');
    setSignupEmail('');
  };

  const faqs = [
    { q: "What Is a URL Shortener?", a: "A URL shortener, also known as a link shortener, is a useful tool that trims long and intricate URLs into shorter and more understandable links." },
    { q: "How Does a URL Shortener Work?", a: "It creates a unique redirect short link that points directly to your original destination URL." },
    { q: "What Are the Benefits of Using a Short URL?", a: "Short URLs are cleaner, easier to share on social media, and allow you to track click analytics." },
    { q: "What Is a Custom URL Shortener?", a: "It allows you to customize the back-half (alias) and domain of your links for branding." },
    { q: "How Do I Shorten a URL for Free?", a: "You can simply paste your long link above and click 'Shorten Link' for free!" }
  ];

  return (
    <div className="min-h-screen bg-[#002845] text-white font-sans relative">
      
      {/* 1. Header / Navbar */}
      <header className="flex items-center justify-between px-8 py-5 bg-[#00385c] relative sticky top-0 z-40 shadow-md">
        <div className="flex items-center gap-10">
          <h1 className="text-2xl font-black tracking-wider text-white">TINYURL</h1>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-200">
            <a href="#plans" className="hover:text-white transition">Plans</a>
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#domains" className="hover:text-white transition">Domains</a>
            <a href="#resources" className="hover:text-white transition">Resources</a>
          </nav>
        </div>

        {/* Dynamic Auth Section */}
        <div className="flex items-center gap-4 relative">
          {user ? (
            <div>
              <button 
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 bg-[#002845] hover:bg-[#001f35] border border-[#004c7a] px-3 py-1.5 rounded-md text-sm transition"
              >
                <span className="w-7 h-7 bg-[#00838f] text-white rounded-full flex items-center justify-center font-bold text-xs uppercase">
                  {user.name.charAt(0)}
                </span>
                <span className="max-w-[120px] truncate">{user.name}</span>
                <span>▼</span>
              </button>

              {/* User Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-72 bg-white text-gray-800 rounded-lg shadow-2xl border p-4 z-50">
                  <div className="flex items-center justify-between border-b pb-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-700 text-white rounded-full flex items-center justify-center font-bold uppercase">
                        {user.name.charAt(0)}
                      </div>
                      <div className="overflow-hidden">
                        <p className="font-bold text-sm truncate">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                        <span className="text-[10px] bg-gray-200 text-gray-700 px-1.5 py-0.5 rounded font-semibold">Free</span>
                      </div>
                    </div>
                  </div>
                  <button className="w-full bg-[#1b7339] hover:bg-[#145a2d] text-white text-xs font-bold py-2 rounded mb-2 transition">
                    Upgrade
                  </button>
                  <button className="w-full bg-[#00838f] hover:bg-[#006972] text-white text-sm font-bold py-2 rounded mb-2 transition">
                    Manage Account
                  </button>
                  <button 
                    onClick={() => { setUser(null); setShowUserMenu(false); }}
                    className="w-full border border-gray-300 hover:bg-gray-100 text-gray-700 text-sm font-bold py-2 rounded transition"
                  >
                    Log Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setShowLoginModal(true)}
                className="text-sm font-semibold hover:text-gray-300 transition"
              >
                Log In
              </button>
              <button 
                onClick={() => setShowSignupModal(true)}
                className="bg-[#00838f] hover:bg-[#006972] text-white px-5 py-2 rounded-md text-sm font-semibold transition"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </header>

      {/* 2. Hero Section & Form */}
      <section className="px-8 md:px-16 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
            URL Shortener, Branded Short Links & Analytics
          </h1>
          <p className="text-gray-300 text-lg mb-4">
            Welcome to the original link shortener — simplifying the Internet through the power of the URL since 2002.
          </p>
          <p className="text-gray-300 text-base mb-8">
            You can use branded domains for fully custom links, track link analytics, and enjoy other powerful features with our paid plans.
          </p>
          <div className="flex gap-4">
            <a href="#plans" className="bg-white text-[#002845] px-6 py-3 rounded-md font-bold hover:bg-gray-100 transition text-center">
              View Plans
            </a>
            <button 
              onClick={() => setShowSignupModal(true)}
              className="bg-[#00838f] text-white px-6 py-3 rounded-md font-bold hover:bg-[#006972] transition"
            >
              Create Free Account
            </button>
          </div>
        </div>

        {/* Shortener Card Box */}
        <div className="bg-white text-gray-800 rounded-xl shadow-2xl p-6">
          <div className="flex border-b mb-6">
            <button 
              onClick={() => setActiveTab('link')}
              className={`flex-1 pb-3 font-bold text-center border-b-2 ${activeTab === 'link' ? 'border-[#002845] text-[#002845]' : 'border-transparent text-gray-400'}`}>
              🔗 Shorten a Link
            </button>
            <button 
              onClick={() => setActiveTab('qr')}
              className={`flex-1 pb-3 font-bold text-center border-b-2 ${activeTab === 'qr' ? 'border-[#002845] text-[#002845]' : 'border-transparent text-gray-400'}`}>
              🔲 Generate QR Code
            </button>
          </div>

          {activeTab === 'link' ? (
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-bold text-gray-700 mb-1">Long URL *</label>
                <input
                  type="url"
                  placeholder="Paste long URL here..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded-md p-3 text-sm focus:outline-none focus:border-[#00838f]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Domain</label>
                  <select className="w-full border border-gray-300 rounded-md p-3 text-sm bg-white">
                    <option>tinyurl.com</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Alias (optional)</label>
                  <input
                    type="text"
                    placeholder="Add alias here"
                    value={alias}
                    onChange={(e) => setAlias(e.target.value)}
                    className="w-full border border-gray-300 rounded-md p-3 text-sm focus:outline-none focus:border-[#00838f]"
                  />
                  <span className="text-xs text-gray-400 mt-1 block">Must be at least 5 characters</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#2e7d32] hover:bg-[#1b5e20] text-white font-bold py-3.5 rounded-md transition text-center"
              >
                {loading ? 'Shortening Link...' : 'Shorten Link'}
              </button>
            </form>
          ) : (
            <div className="text-center py-10">
              <p className="text-gray-600 font-medium mb-4">Enter your URL in the link tab first to generate a custom branded QR Code!</p>
            </div>
          )}

          {shortUrl && (
            <div className="mt-6 p-4 bg-gray-50 border rounded-md">
              <p className="text-sm font-semibold text-gray-600 mb-1">Your Shortened URL:</p>
              <a href={shortUrl} target="_blank" rel="noopener noreferrer" className="text-[#00838f] font-bold break-all underline">
                {shortUrl}
              </a>
            </div>
          )}

          <p className="text-xs text-gray-400 mt-4 text-center">
            By clicking Shorten Link, you agree with our <span className="underline cursor-pointer">Terms of Service</span>, <span className="underline cursor-pointer">Privacy Policy</span>, and <span className="underline cursor-pointer">Use of Cookies</span>.
          </p>
        </div>
      </section>

      {/* --- IMAGE SECTION 1: figure-5.webp --- */}
      <section className="bg-[#001f35] py-16 px-8 md:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-extrabold mb-4">Send Links Your Audiences Will Trust</h2>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Enhance brand recognition and build high trust with your customers by sharing clean, custom, and secure short links.
            </p>
            <button onClick={() => setShowSignupModal(true)} className="bg-[#00838f] hover:bg-[#006972] text-white px-6 py-3 rounded font-bold transition">
              Get Started Free
            </button>
          </div>
          <div>
            <img 
              src="/images/figure-5.webp" 
              alt="Branded Link Preview" 
              className="w-full h-auto rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* 3. Plans Section */}
      <section className="bg-[#001c30] text-white py-20 px-8 md:px-16" id="plans">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold mb-4">Choose Your Plan</h2>
          <p className="text-gray-300">Simple and transparent pricing for individuals and businesses.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-[#002845] p-8 rounded-xl border border-[#004c7a]">
            <h3 className="text-xl font-bold mb-2">Free</h3>
            <p className="text-3xl font-black mb-6">$0 <span className="text-sm font-normal text-gray-300">/mo</span></p>
            <ul className="space-y-3 text-sm text-gray-300 mb-8">
              <li>✓ Unlimited Free Short Links</li>
              <li>✓ Basic Link Analytics</li>
              <li>✓ Standard Support</li>
            </ul>
            <button onClick={() => setShowSignupModal(true)} className="w-full bg-[#00838f] hover:bg-[#006972] text-white py-2.5 rounded font-bold transition">
              Get Started
            </button>
          </div>

          <div className="bg-[#002845] p-8 rounded-xl border-2 border-[#00838f] relative shadow-xl">
            <span className="absolute -top-3 right-6 bg-[#00838f] text-xs uppercase px-3 py-1 rounded-full font-bold">Popular</span>
            <h3 className="text-xl font-bold mb-2">Pro</h3>
            <p className="text-3xl font-black mb-6">$9 <span className="text-sm font-normal text-gray-300">/mo</span></p>
            <ul className="space-y-3 text-sm text-gray-300 mb-8">
              <li>✓ 125 Branded Links / mo</li>
              <li>✓ Advanced Click Analytics</li>
              <li>✓ Custom Back-halves</li>
            </ul>
            <button onClick={() => setShowSignupModal(true)} className="w-full bg-[#1b7339] hover:bg-[#145a2d] text-white py-2.5 rounded font-bold transition">
              Upgrade to Pro
            </button>
          </div>

          <div className="bg-[#002845] p-8 rounded-xl border border-[#004c7a]">
            <h3 className="text-xl font-bold mb-2">Bulk 50K</h3>
            <p className="text-3xl font-black mb-6">$69 <span className="text-sm font-normal text-gray-300">/mo</span></p>
            <ul className="space-y-3 text-sm text-gray-300 mb-8">
              <li>✓ 50,000 Links / mo</li>
              <li>✓ Bulk API Access</li>
              <li>✓ Priority Support</li>
            </ul>
            <button onClick={() => setShowSignupModal(true)} className="w-full bg-[#00838f] hover:bg-[#006972] text-white py-2.5 rounded font-bold transition">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* 4. Features Grid Section */}
      <section className="bg-white text-gray-900 py-20 px-8 md:px-16" id="features">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold mb-4">TinyURL Plans Include:</h2>
          <p className="text-gray-600">Everything you need to build, track, and manage your links efficiently.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="p-6 rounded-lg bg-gray-50 border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-3">Detailed Link Analytics</h3>
            <p className="text-gray-600 text-sm">Stay on top of your links' performance and get deep insights into the clicks you earn.</p>
          </div>
          <div className="p-6 rounded-lg bg-gray-50 border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-3">Fully Branded Domains</h3>
            <p className="text-gray-600 text-sm">Customize every part of your links with branded domains — say goodbye to default links.</p>
          </div>
          <div className="p-6 rounded-lg bg-gray-50 border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-3">Bulk Short URLs</h3>
            <p className="text-gray-600 text-sm">Scale your communications with our API, and create thousands of unique short links instantly.</p>
          </div>
          <div className="p-6 rounded-lg bg-gray-50 border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-3">Link Management</h3>
            <p className="text-gray-600 text-sm">Take full control of your links: search, edit, and manage thousands at a time.</p>
          </div>
        </div>

        {/* --- IMAGE SHOWCASE SECTIONS INSIDE FEATURES (figure-7, figure-6, figure-8) --- */}
        <div className="space-y-20 max-w-6xl mx-auto">
          {/* figure-7.webp */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img src="/images/figure-7.webp" alt="Top Referrer Analytics" className="w-full h-auto rounded-lg shadow-xl" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Deep Click Analytics & Referrers</h3>
              <p className="text-gray-600 mb-4">Track exactly where your audience is coming from. View comprehensive pie charts and statistics for traffic sources like Google, Facebook, and Direct SMS.</p>
            </div>
          </div>

          {/* figure-6.webp */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h3 className="text-2xl font-bold mb-4">Serve Short Links With Big Personality</h3>
              <p className="text-gray-600 mb-4">Customize your link workflows, set up custom parameters, and adjust settings smoothly with intuitive interactive control dashboards.</p>
            </div>
            <div className="order-1 lg:order-2">
              <img src="/images/figure-6.webp" alt="Link Personality Control" className="w-full h-auto rounded-lg shadow-xl" />
            </div>
          </div>

          {/* figure-8.webp */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img src="/images/figure-8.webp" alt="Recent TinyURLs Management" className="w-full h-auto rounded-lg shadow-xl" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Advanced Link Management & Filtering</h3>
              <p className="text-gray-600 mb-4">Filter your links by tags, quickly search through campaigns, and manage thousands of URLs with real-time click tracking counters.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Domains Section (domains-video.webp) */}
      <section className="bg-[#001f35] py-20 px-8 md:px-16 text-center" id="domains">
        <h2 className="text-3xl font-extrabold mb-4 text-white">Branded Domains</h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-10">Stand out with custom domains that build trust and increase click-through rates on your short links.</p>
        
        <div className="max-w-4xl mx-auto mb-12">
          <img src="/images/domains-video.webp" alt="Domains Video Showcase" className="w-full h-auto rounded-xl shadow-2xl border border-[#004c7a]" />
        </div>

        <div className="bg-[#002845] p-8 rounded-xl max-w-xl mx-auto border border-[#004c7a]">
          <p className="text-lg font-semibold text-gray-200 mb-4">Want your own custom domain like <span className="text-[#00838f] font-bold">yourbrand.co</span>?</p>
          <button onClick={() => setShowSignupModal(true)} className="bg-[#00838f] hover:bg-[#006972] text-white px-6 py-3 rounded font-bold transition">
            Connect Custom Domain
          </button>
        </div>
      </section>

      {/* --- CUSTOM DOMAINS BRANDING SECTION (figure-1.webp) --- */}
      <section className="bg-white text-gray-900 py-20 px-8 md:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-extrabold mb-4">Custom Domains. Your Links. Your Branding.</h2>
            <p className="text-gray-600 mb-6">
              Empower your marketing strategy with custom domain choices like .com, .net, and .org. Everything is streamlined to elevate your brand presence.
            </p>
            <button onClick={() => setShowSignupModal(true)} className="bg-[#00838f] hover:bg-[#006972] text-white px-6 py-3 rounded font-bold transition">
              Explore Domains
            </button>
          </div>
          <div>
            <img src="/images/figure-1.webp" alt="Custom Domains Branding" className="w-full h-auto rounded-lg shadow-xl" />
          </div>
        </div>
      </section>

      {/* 6. Resources Section */}
      <section className="bg-gray-50 text-gray-900 py-20 px-8 md:px-16 border-t" id="resources">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold mb-4">Resources & Guides</h2>
          <p className="text-gray-600">Learn how to make the most of your link shortener and marketing analytics.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="p-6 bg-white rounded-xl border shadow-sm">
            <h3 className="font-bold text-lg mb-2 text-[#002845]">Developer API Docs</h3>
            <p className="text-gray-600 text-sm mb-4">Integrate TinyURL directly into your applications using our powerful REST API.</p>
            <span className="text-[#00838f] font-bold text-sm cursor-pointer hover:underline">Learn more →</span>
          </div>
          <div className="p-6 bg-white rounded-xl border shadow-sm">
            <h3 className="font-bold text-lg mb-2 text-[#002845]">Link Building Blog</h3>
            <p className="text-gray-600 text-sm mb-4">Read expert tips on how short links improve social media marketing conversions.</p>
            <span className="text-[#00838f] font-bold text-sm cursor-pointer hover:underline">Read articles →</span>
          </div>
          <div className="p-6 bg-white rounded-xl border shadow-sm">
            <h3 className="font-bold text-lg mb-2 text-[#002845]">Help & Support Desk</h3>
            <p className="text-gray-600 text-sm mb-4">Got questions? Find answers or talk to our customer support team 24/7.</p>
            <span className="text-[#00838f] font-bold text-sm cursor-pointer hover:underline">Get help →</span>
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="bg-white text-gray-900 py-20 px-8 md:px-16 border-t">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h2 className="text-3xl font-extrabold">Frequently Asked Questions</h2>
          </div>
          <div className="md:col-span-2 space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b pb-4">
                <button 
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex justify-between items-center w-full font-bold text-left py-2 text-lg">
                  {faq.q}
                  <span>{openFaq === index ? '▲' : '▼'}</span>
                </button>
                {openFaq === index && (
                  <p className="text-gray-600 mt-2 text-sm">{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Footer Section */}
      <footer className="bg-gradient-to-b from-[#00385c] to-[#001829] text-gray-300 px-8 md:px-16 py-16 border-t border-[#004c7a]">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div>
            <h4 className="font-bold text-white mb-4">Features</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-white">Link Editor</a></li>
              <li><a href="#features" className="hover:text-white">Link Management</a></li>
              <li><a href="#domains" className="hover:text-white">Branded Links</a></li>
              <li><a href="#features" className="hover:text-white">Short URL Tracking</a></li>
              <li><a href="#" className="hover:text-white">QR Code Generator</a></li>
              <li><a href="#resources" className="hover:text-white">Short URL API</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#resources" className="hover:text-white">Blog</a></li>
              <li><a href="#resources" className="hover:text-white">For Developers</a></li>
              <li><a href="#resources" className="hover:text-white">Our Proven Process</a></li>
              <li><a href="#" className="hover:text-white">About Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#resources" className="hover:text-white">Help Desk</a></li>
              <li><a href="#" className="hover:text-white">Contact Sales</a></li>
              <li><a href="#" className="hover:text-white">Contact Support</a></li>
              <li><a href="#" className="hover:text-white">Report Abuse</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-white">Accessibility Statement</a></li>
              <li><a href="#" className="hover:text-white">Privacy Manager</a></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1 flex flex-col items-start md:items-end justify-between">
            <div className="flex gap-4 mb-6 text-lg">
              <a href="#" className="hover:text-white">f</a>
              <a href="#" className="hover:text-white">📸</a>
              <a href="#" className="hover:text-white">in</a>
              <a href="#" className="hover:text-white">𝕏</a>
            </div>
            <div className="text-left md:text-right">
              <h2 className="text-xl font-black tracking-widest text-white mb-2">TINYURL</h2>
              <p className="text-xs text-gray-400">© 2026 TinyURL LLC<br />All Rights Reserved</p>
            </div>
          </div>
        </div>
      </footer>

      {/* --- LOGIN MODAL POPUP --- */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white text-gray-800 rounded-xl max-w-md w-full p-6 relative shadow-2xl">
            <button 
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black text-xl font-bold"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-6 text-[#002845]">Log In to TinyURL</h2>
            <form onSubmit={handleLogin}>
              <div className="mb-4">
                <label className="block text-sm font-bold mb-1">Email Address</label>
                <input 
                  type="email" 
                  required 
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="name@example.com" 
                  className="w-full border rounded-md p-3 text-sm focus:outline-none focus:border-[#00838f]" 
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-bold mb-1">Password</label>
                <input type="password" required placeholder="********" className="w-full border rounded-md p-3 text-sm focus:outline-none focus:border-[#00838f]" />
              </div>
              <button type="submit" className="w-full bg-[#00838f] text-white font-bold py-3 rounded-md hover:bg-[#006972] transition">
                Log In
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- SIGNUP MODAL POPUP --- */}
      {showSignupModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white text-gray-800 rounded-xl max-w-md w-full p-6 relative shadow-2xl">
            <button 
              onClick={() => setShowSignupModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black text-xl font-bold"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-6 text-[#002845]">Create a Free Account</h2>
            <form onSubmit={handleSignup}>
              <div className="mb-4">
                <label className="block text-sm font-bold mb-1">Full Name</label>
                <input 
                  type="text" 
                  required 
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  placeholder="John Doe" 
                  className="w-full border rounded-md p-3 text-sm focus:outline-none focus:border-[#00838f]" 
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-bold mb-1">Email Address</label>
                <input 
                  type="email" 
                  required 
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  placeholder="name@example.com" 
                  className="w-full border rounded-md p-3 text-sm focus:outline-none focus:border-[#00838f]" 
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-bold mb-1">Password</label>
                <input type="password" required placeholder="********" className="w-full border rounded-md p-3 text-sm focus:outline-none focus:border-[#00838f]" />
              </div>
              <button type="submit" className="w-full bg-[#2e7d32] text-white font-bold py-3 rounded-md hover:bg-[#1b5e20] transition">
                Sign Up
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}