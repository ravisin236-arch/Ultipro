import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Play, Download, Shield } from 'lucide-react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your interest in Utipro Plus AF! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const utiFacts = [
    {
      number: "50%",
      description: "of women experience a UTI",
      detail: "UTIs are one of the most common infections affecting women worldwide"
    },
    {
      number: "30%",
      description: "experience recurrent UTIs",
      detail: "Many women face multiple UTIs, requiring preventative strategies"
    },
    {
      number: "5x",
      description: "shorter urethra in women",
      detail: "Anatomical differences make women more susceptible to UTIs"
    },
    {
      number: "24-48h",
      description: "symptom relief timeframe",
      detail: "Early intervention can lead to faster symptom management"
    }
  ];

  const keyFeatures = [
    {
      title: "Clinically proven medical device",
      description: "Backed by clinical trials and regulated for urinary health support."
    },
    {
      title: "Prevention first",
      description: "Designed to reduce recurrence and help people stay symptom free."
    },
    {
      title: "Easy daily use",
      description: "Capsules that fit into everyday routines for long-term peace of mind."
    }
  ];

  const benefits = [
    {
      title: "Confidence",
      description: "Live without constant worry about recurring symptoms."
    },
    {
      title: "Evidence backed",
      description: "Clinical data supports product positioning and claims."
    },
    {
      title: "Convenience",
      description: "Simple dosing that integrates with your lifestyle."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <Shield className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">Utipro Plus AF</h1>
            </div>
            <nav className="hidden lg:flex space-x-8">
              <button
                onClick={() => scrollToSection('overview')}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm"
              >
                Campaign Overview
              </button>
              <button
                onClick={() => scrollToSection('rationale')}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm"
              >
                Campaign Rationale
              </button>
              <button
                onClick={() => scrollToSection('infographic')}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm"
              >
                Infographic
              </button>
              <button
                onClick={() => scrollToSection('video')}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm"
              >
                Video
              </button>
              <button
                onClick={() => scrollToSection('social')}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm"
              >
                Social Media
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section - Exact from your image */}
      <section id="overview" className="bg-gradient-to-br from-blue-50 to-teal-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Feel Better, Live Freely
          </h1>
          <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
            Utipro Plus AF supports urinary health so you can feel confident and keep living life on your terms.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => scrollToSection('video')}
              className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
            >
              <Play className="w-5 h-5 mr-3" />
              Watch Video
            </button>
            <button className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors">
              <Download className="w-5 h-5 mr-3" />
              Download Infographic
            </button>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-gray-200"></div>

      {/* Key Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {keyFeatures.map((feature, index) => (
              <div key={index} className="text-center p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UTI Facts & Prevention Section */}
      <section id="infographic" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Utipro Plus Campaign</h2>
            <h3 className="text-3xl font-bold text-blue-600 mb-4">UTI Facts & Prevention</h3>
            <p className="text-lg text-gray-600 mb-8">Everything you need to know about UTI prevention</p>

            {/* Navigation Links */}
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              <button
                onClick={() => scrollToSection('overview')}
                className="text-blue-600 font-semibold hover:text-blue-700 text-sm"
              >
                Campaign Overview
              </button>
              <button
                onClick={() => scrollToSection('rationale')}
                className="text-blue-600 font-semibold hover:text-blue-700 text-sm"
              >
                Campaign Rationale
              </button>
              <button
                onClick={() => scrollToSection('infographic')}
                className="text-blue-600 font-semibold hover:text-blue-700 text-sm"
              >
                Infographic
              </button>
              <button
                onClick={() => scrollToSection('video')}
                className="text-blue-600 font-semibold hover:text-blue-700 text-sm"
              >
                Video
              </button>
              <button
                onClick={() => scrollToSection('social')}
                className="text-blue-600 font-semibold hover:text-blue-700 text-sm"
              >
                Social Media
              </button>
            </div>

            {/* Download & Share Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="w-5 h-5 mr-2" />
                Download
              </button>
              <button className="inline-flex items-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors">
                Share
              </button>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-300 pt-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Understanding UTIs</h2>
              <p className="text-xl text-gray-600 mb-12">Clinically-proven prevention with Utipro Plus AF</p>
            </div>
          </div>

          {/* UTI Facts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {utiFacts.map((fact, index) => (
              <div key={index} className="text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-blue-600 mb-3">{fact.number}</div>
                <p className="font-semibold text-gray-900 mb-3 text-lg">{fact.description}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{fact.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Benefits</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-6">
                <h3 className="text-xl font-bold text-blue-600 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section id="video" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Campaign Video</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A short lifestyle film showing how small prevention steps help people live freely.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="aspect-w-16 aspect-h-9 bg-gray-200 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <Play className="w-16 h-16 mx-auto mb-4" />
                <p>Video Player - video1.mp4</p>
                <p className="text-sm mt-2">Place your video file in public/videos/video1.mp4</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h3>
            <p className="text-lg text-gray-600">Have questions about Utipro Plus AF? We're here to help.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Mail className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-semibold text-gray-900 mb-1">Email</h5>
                  <a href="mailto:info@utipro.ie" className="text-gray-600 hover:text-blue-600 transition-colors">
                    info@utipro.ie
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-semibold text-gray-900 mb-1">Website</h5>
                  <a href="https://www.utipro.ie" className="text-gray-600 hover:text-blue-600 transition-colors">
                    www.utipro.ie
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-semibold text-gray-900 mb-1">Available At</h5>
                  <p className="text-gray-600">
                    Pharmacies nationwide<br />
                    and online retailers
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                  placeholder="How can we help you today?"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 Utipro Plus AF. All rights reserved. | www.utipro.ie</p>
          <p className="mt-2 text-sm">Clinically proven medical device for urinary health support</p>
        </div>
      </footer>
    </div>
  );
}

export default App;