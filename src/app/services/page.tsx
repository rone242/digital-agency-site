'use client';

import { motion } from 'framer-motion';
import { 
  Code, 
  Palette, 
  Smartphone, 
  TrendingUp, 
  Search, 
  Megaphone,
  Shield,
  Zap,
  Users,
  BarChart3,
  Globe,
  Camera
} from 'lucide-react';
import Link from 'next/link';

import Navbar from '@/components/Navbar';
import ServiceCard from '@/components/ui/ServiceCard';
import Footer from '@/components/Footer';

/**
 * Services page component with comprehensive service offerings
 * Features: Service grid, detailed descriptions, pricing info, CTA sections
 */
export default function Services() {
  // Main services data
  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Custom websites and web applications built with cutting-edge technologies for optimal performance and user experience.',
      features: [
        'Responsive Design',
        'Fast Loading Speed',
        'SEO Optimized',
        'Cross-browser Compatible',
        'Mobile-first Approach',
        'Progressive Web Apps'
      ],
      href: '#web-development'
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive designs that enhance user experience and drive conversions through thoughtful interface design.',
      features: [
        'User Research & Analysis',
        'Wireframing & Prototyping',
        'Visual Design Systems',
        'Usability Testing',
        'Brand Integration',
        'Accessibility Standards'
      ],
      href: '#ui-ux-design'
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android with seamless performance and user engagement.',
      features: [
        'Native iOS & Android',
        'Cross-platform Solutions',
        'App Store Optimization',
        'Push Notifications',
        'Offline Functionality',
        'Performance Optimization'
      ],
      href: '#mobile-apps'
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing',
      description: 'Comprehensive digital marketing strategies to increase your online presence and drive qualified traffic to your business.',
      features: [
        'Social Media Marketing',
        'Content Strategy',
        'Email Marketing',
        'PPC Advertising',
        'Analytics & Reporting',
        'Conversion Optimization'
      ],
      href: '#digital-marketing'
    },
    {
      icon: Search,
      title: 'SEO Services',
      description: 'Search engine optimization strategies to improve your website\'s visibility and ranking in search results.',
      features: [
        'Keyword Research',
        'On-page Optimization',
        'Technical SEO',
        'Link Building',
        'Local SEO',
        'SEO Audits & Reports'
      ],
      href: '#seo-services'
    },
    {
      icon: Megaphone,
      title: 'Brand Strategy',
      description: 'Complete brand identity development and strategy to establish a strong, memorable presence in your market.',
      features: [
        'Brand Identity Design',
        'Logo & Visual Assets',
        'Brand Guidelines',
        'Market Positioning',
        'Brand Messaging',
        'Rebranding Services'
      ],
      href: '#brand-strategy'
    },
    {
      icon: Shield,
      title: 'Web Security',
      description: 'Comprehensive security solutions to protect your website and applications from threats and vulnerabilities.',
      features: [
        'Security Audits',
        'SSL Certificates',
        'Malware Protection',
        'Regular Updates',
        'Backup Solutions',
        'Monitoring & Alerts'
      ],
      href: '#web-security'
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Speed up your website and applications for better user experience and improved search engine rankings.',
      features: [
        'Speed Optimization',
        'Code Minification',
        'Image Optimization',
        'CDN Implementation',
        'Caching Strategies',
        'Performance Monitoring'
      ],
      href: '#performance-optimization'
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Data-driven insights and analytics to help you make informed decisions and optimize your digital strategy.',
      features: [
        'Google Analytics Setup',
        'Custom Dashboards',
        'Conversion Tracking',
        'User Behavior Analysis',
        'A/B Testing',
        'Monthly Reports'
      ],
      href: '#analytics-insights'
    }
  ];

  // Process steps
  const processSteps = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We start by understanding your business goals, target audience, and project requirements through detailed consultation.'
    },
    {
      step: '02',
      title: 'Design & Strategy',
      description: 'Our team creates wireframes, mockups, and strategic plans tailored to your specific needs and objectives.'
    },
    {
      step: '03',
      title: 'Development & Testing',
      description: 'We build your solution using best practices, followed by rigorous testing to ensure quality and performance.'
    },
    {
      step: '04',
      title: 'Launch & Support',
      description: 'After successful deployment, we provide ongoing support and maintenance to keep your project running smoothly.'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our <span className="text-gradient">Services</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              We offer comprehensive digital solutions to help your business thrive in the modern world. 
              From web development to digital marketing, we've got you covered.
            </p>
            <Link href="#services-grid" className="btn-primary inline-flex items-center">
              Explore Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services-grid" className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What We <span className="text-gradient">Offer</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our comprehensive suite of services is designed to meet all your digital needs under one roof.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                features={service.features}
                href={service.href}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-gradient">Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We follow a proven methodology to ensure your project is delivered on time, within budget, and exceeds expectations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-lg">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Why Choose <span className="text-gradient">Agenci</span>?
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                We're not just another digital agency. We're your strategic partner committed to your success.
              </p>
              
              <div className="space-y-6">
                {[
                  {
                    icon: Users,
                    title: 'Expert Team',
                    description: 'Our skilled professionals bring years of experience and cutting-edge expertise to every project.'
                  },
                  {
                    icon: Zap,
                    title: 'Fast Delivery',
                    description: 'We pride ourselves on delivering high-quality results within agreed timelines without compromising quality.'
                  },
                  {
                    icon: Shield,
                    title: 'Quality Assurance',
                    description: 'Rigorous testing and quality control processes ensure your project meets the highest standards.'
                  }
                ].map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.2 }}
                      viewport={{ once: true }}
                      className="flex items-start space-x-4"
                    >
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-primary-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary-500 to-secondary-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Ready to Get Started?</h3>
                <p className="mb-8 opacity-90">
                  Let's discuss your project and see how we can help bring your vision to life.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>Free consultation call</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>Custom project proposal</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>Transparent pricing</span>
                  </div>
                </div>
                <Link href="/contact" className="btn-secondary bg-white text-primary-600 hover:bg-gray-100 mt-8">
                  Start Your Project
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding gradient-bg text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Build Something Amazing Together
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
              Ready to take your business to the next level? Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-secondary bg-white text-primary-600 hover:bg-gray-100">
                Get Free Consultation
              </Link>
              <Link href="/portfolio" className="btn-secondary border-2 border-white text-white hover:bg-white hover:text-primary-600">
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}