import { useState, useRef } from 'react';
import { Mail, Phone, MapPin, Send, Play, Download, Shield, Instagram, Facebook, Target, Users, Award, CheckCircle, BarChart, MessageCircle } from 'lucide-react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const videoRef = useRef(null);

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

  const campaignObjectives = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Expand Awareness",
      description: "Educate target audiences about UTIs, prevention strategies, and the benefits of using Utipro Plus AF as a clinically proven medical device."
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Increase Engagement",
      description: "Encourage interaction on social media through relatable content, short lifestyle videos, and infographics."
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Strengthen Trust",
      description: "Build credibility by combining evidence-based information, testimonials, and approachable messaging."
    },
    {
      icon: <BarChart className="w-6 h-6" />,
      title: "Drive Action",
      description: "Encourage consideration and purchase through accessible online channels and pharmacies."
    }
  ];

  const targetAudience = [
    {
      group: "Students (18–24 years)",
      description: "Both male and female students who value convenience, privacy, and clear, relatable advice."
    },
    {
      group: "Women (25–40 years)",
      description: "Health-conscious women seeking practical preventive measures for recurring UTIs."
    }
  ];

  const messagingPillars = [
    {
      title: "Education",
      description: "Share UTI facts, prevention tips, and symptom awareness through visually appealing infographics."
    },
    {
      title: "Empowerment",
      description: "Position users as in control of their health and lifestyle decisions."
    },
    {
      title: "Normalization",
      description: "Remove stigma by highlighting the commonality of UTIs and presenting relatable stories."
    },
    {
      title: "Evidence-Based",
      description: "Emphasize that Utipro Plus AF is a regulated medical device with clinical backing."
    }
  ];

  const platforms = [
    {
      name: "Instagram",
      description: "Ideal for visually driven infographics, lifestyle images, and carousel posts."
    },
    {
      name: "TikTok",
      description: "Short, engaging clips targeting younger audiences with relatable, shareable content."
    },
    {
      name: "Facebook",
      description: "Longer content, testimonials, and community engagement for older demographics."
    }
  ];

  const differentiators = [
    "Clinical Evidence – Unlike many supplements, Utipro Plus AF has clinical trials supporting efficacy",
    "Medical Device Regulation Compliance – All messaging adheres to HPRA and MDR standards",
    "Lifestyle-Oriented Messaging – Balances educational, empathetic, and empowering content"
  ];

  const kpis = [
    "Reach & Impressions – Number of people exposed to campaign content",
    "Engagement Rate – Likes, comments, shares, and video views",
    "Click-Through Rate – Website visits and infographic downloads",
    "Conversion Rate – Online purchases or inquiries",
    "Audience Feedback – Qualitative responses and testimonials"
  ];

  const socialMediaPosts = [
    {
      platform: "Instagram",
      icon: <Instagram className="w-6 h-6" />,
      title: "DID YOU KNOW?",
      description: "Women are naturally more prone to UTI's. Utipro® Plus AF helps prevent recurrent UTI's.",
      image: "/images/instagram1.jpg",
      color: "from-pink-50 to-pink-100"
    },
    {
      platform: "Facebook",
      icon: <Facebook className="w-6 h-6" />,
      title: "QUICK TIPS",
      description: "Prevention Strategies: Stay hydrated and use clinically-proven Utipro Plus AF.",
      image: "/images/facebook1.jpg",
      color: "from-blue-50 to-blue-100"
    },
    {
      platform: "Instagram",
      icon: <Instagram className="w-6 h-6" />,
      title: "Real Stories",
      description: "Hear from women who've taken control of their urinary health.",
      image: "/images/instagram2.jpg",
      color: "from-purple-50 to-purple-100"
    },
    {
      platform: "TikTok",
      icon: <Play className="w-6 h-6" />,
      title: "Let's Talk About UTIs",
      description: "1 in 2 women will experience UTIs. It's time to normalize the conversation.",
      image: "/images/tiktok1.jpg",
      color: "from-gray-900 to-black text-white"
    }
  ];

  const tiktokPosts = [
    {
      title: "Daily Prevention Tips",
      description: "Quick 15-second videos showing easy UTI prevention habits",
      engagement: "High engagement from students and young adults"
    },
    {
      title: "Myth vs Fact Series",
      description: "Debunking common UTI misconceptions in an entertaining format",
      engagement: "Educational content that drives shares and saves"
    },
    {
      title: "User Testimonials",
      description: "Real stories from young women about their UTI journey",
      engagement: "Builds trust and relatability with target audience"
    },
    {
      title: "Challenge Content",
      description: "#UTIPreventionChallenge encouraging healthy habits",
      engagement: "Viral potential with dance and lifestyle trends"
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

      {/* Hero Section with Dark Background Image */}
      <section id="overview" className="relative py-20">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-background.jpg')" }}
        ></div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
            Feel Better, Live Freely
          </h1>
          <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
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
            <button className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg border-2 border-white hover:bg-gray-100 transition-colors">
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

      {/* Campaign Rationale Section */}
      <section id="rationale" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Utipro Plus AF Campaign Rationale</h2>
            <div className="bg-blue-50 rounded-2xl p-8 mb-12">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">Campaign Theme: Feel Better, Live Freely</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                This campaign focuses on optimistic, lifestyle-driven messaging that empowers individuals, particularly women,
                to take practical steps to prevent urinary tract infections (UTIs) and live confidently without the worry of recurring symptoms.
              </p>
            </div>
          </div>

          {/* Campaign Objectives */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">1. Campaign Objectives</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {campaignObjectives.map((objective, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4 text-white">
                    {objective.icon}
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{objective.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{objective.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Target Audience */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">2. Target Audience</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {targetAudience.map((audience, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-2xl">
                  <h4 className="text-xl font-bold text-blue-600 mb-3">{audience.group}</h4>
                  <p className="text-gray-700 leading-relaxed">{audience.description}</p>
                  <p className="text-sm text-gray-600 mt-3">
                    <strong>Insight:</strong> Responds well to educational content, empathetic messaging, and bite-sized visual information.
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Messaging Strategy */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">3. Messaging Strategy</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {messagingPillars.map((pillar, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-blue-200">
                  <h4 className="text-lg font-bold text-blue-600 mb-3">{pillar.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Selection */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">4. Platform Selection</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {platforms.map((platform, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 text-center">
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{platform.name}</h4>
                  <p className="text-gray-600 leading-relaxed">{platform.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Competitor Analysis */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">5. Key Differentiators</h3>
            <div className="bg-blue-50 rounded-2xl p-8">
              <div className="space-y-4">
                {differentiators.map((differentiator, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                    <p className="text-gray-700">{differentiator}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Regulatory Compliance */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">6. Regulatory Compliance</h3>
            <div className="bg-green-50 rounded-2xl p-8 border border-green-200">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xl font-bold text-green-700 mb-4">Compliance Standards</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Medical Device Regulation (MDR)</li>
                    <li>• HPRA Guidelines</li>
                    <li>• Clinical Trial References</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-green-700 mb-4">Key Requirements</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Avoid misleading or exaggerated claims</li>
                    <li>• Focus on prevention rather than treatment</li>
                    <li>• Reference clinical trials to support claims</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">7. Performance Metrics</h3>
            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {kpis.map((kpi, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                    <p className="text-gray-700 text-sm">{kpi}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <p className="text-lg font-semibold text-blue-600">
                  KPI targets aim to increase reach by 30% and engagement by 25% over the campaign duration.
                </p>
              </div>
            </div>
          </div>

          {/* Conclusion */}
          <div className="bg-gradient-to-br from-blue-600 to-teal-600 rounded-2xl p-12 text-white text-center">
            <h3 className="text-3xl font-bold mb-6">Campaign Conclusion</h3>
            <p className="text-lg leading-relaxed mb-6">
              The <strong>Feel Better, Live Freely</strong> campaign combines empathy, education, empowerment, and evidence
              to create a strong, relatable, and compliant marketing presence for Utipro Plus AF.
            </p>
            <p className="text-lg leading-relaxed">
              By integrating infographics, video, and social content across carefully selected digital platforms,
              the campaign enhances awareness, builds trust, and encourages proactive prevention among key audience groups.
            </p>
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
            <div className="relative">
              <video
                ref={videoRef}
                className="w-full h-auto"
                controls
                controlsList="nodownload"
              >
                <source src="/videos/video1.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="p-6 text-center bg-gray-50">
              <p className="text-gray-600 font-medium">
                Take Control of Your Health
                Empowering women with clinically-proven UTI prevention
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section id="social" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Social Media Campaign</h3>
            <p className="text-lg text-gray-600">Follow our campaign across social media platforms</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {socialMediaPosts.map((post, index) => (
              <div key={index} className={`rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 ${post.color}`}>
                {/* Image Display */}
                <div className="h-48 relative bg-gray-200">
                  <div className="absolute top-3 left-3 flex items-center space-x-1 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 z-10">
                    {post.icon}
                    <span className="text-sm font-medium">{post.platform}</span>
                  </div>
                  <img
                    src={post.image}
                    alt={`${post.platform} post: ${post.title}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      const fallback = e.target.nextElementSibling;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  {/* Fallback if image doesn't exist */}
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300 hidden">
                    <div className="text-center text-gray-500">
                      <div className="text-3xl mb-2">📱</div>
                      <p className="text-sm">{post.platform} Post</p>
                      <p className="text-xs mt-1">Image {index + 1}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-gray-900 mb-2">{post.title}</h4>
                  <p className="text-sm text-gray-600">{post.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Social Media Links */}
          <div className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#" className="inline-flex items-center px-8 py-4 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700 transition-colors">
                <Instagram className="w-6 h-6 mr-3" />
                Follow on Instagram
              </a>
              <a href="#" className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                <Facebook className="w-6 h-6 mr-3" />
                Follow on Facebook
              </a>
              <a href="#" className="inline-flex items-center px-8 py-4 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors">
                <Play className="w-6 h-6 mr-3" />
                Follow on TikTok
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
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