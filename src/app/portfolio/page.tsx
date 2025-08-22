'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Eye, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import Navbar from '@/components/Navbar';
import PortfolioCard from '@/components/ui/PortfolioCard';
import Footer from '@/components/Footer';

/**
 * Portfolio page component showcasing projects and case studies
 * Features: Project filtering, detailed project cards, case studies
 */
export default function Portfolio() {
  // Portfolio projects data
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'Web Development',
      description: 'A modern e-commerce platform built with Next.js and Stripe integration for seamless online shopping experience.',
      image: '/api/placeholder/600/400',
      technologies: ['Next.js', 'React', 'Tailwind CSS', 'Stripe', 'MongoDB'],
      liveUrl: 'https://example-ecommerce.com',
      githubUrl: 'https://github.com/example/ecommerce',
      featured: true
    },
    {
      id: 2,
      title: 'Healthcare Mobile App',
      category: 'Mobile Development',
      description: 'Cross-platform mobile application for healthcare providers with appointment scheduling and patient management.',
      image: '/api/placeholder/600/400',
      technologies: ['React Native', 'Firebase', 'Node.js', 'Express', 'PostgreSQL'],
      liveUrl: 'https://example-healthcare.com',
      githubUrl: 'https://github.com/example/healthcare-app',
      featured: true
    },
    {
      id: 3,
      title: 'Brand Identity Design',
      category: 'Design',
      description: 'Complete brand identity redesign for a tech startup including logo, color palette, and marketing materials.',
      image: '/api/placeholder/600/400',
      technologies: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop', 'Brand Strategy'],
      liveUrl: 'https://example-brand.com',
      githubUrl: null,
      featured: false
    },
    {
      id: 4,
      title: 'SaaS Dashboard',
      category: 'Web Development',
      description: 'Analytics dashboard for SaaS companies with real-time data visualization and reporting features.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'D3.js', 'Node.js', 'GraphQL', 'Redis'],
      liveUrl: 'https://example-saas.com',
      githubUrl: 'https://github.com/example/saas-dashboard',
      featured: true
    },
    {
      id: 5,
      title: 'Restaurant Website',
      category: 'Web Development',
      description: 'Responsive restaurant website with online ordering system and table reservation functionality.',
      image: '/api/placeholder/600/400',
      technologies: ['WordPress', 'PHP', 'MySQL', 'WooCommerce', 'Custom Theme'],
      liveUrl: 'https://example-restaurant.com',
      githubUrl: null,
      featured: false
    },
    {
      id: 6,
      title: 'Fitness Tracking App',
      category: 'Mobile Development',
      description: 'iOS and Android app for fitness enthusiasts with workout tracking and social features.',
      image: '/api/placeholder/600/400',
      technologies: ['Flutter', 'Dart', 'Firebase', 'Google Fit API', 'Apple HealthKit'],
      liveUrl: 'https://example-fitness.com',
      githubUrl: 'https://github.com/example/fitness-app',
      featured: false
    },
    {
      id: 7,
      title: 'Corporate Website Redesign',
      category: 'Design',
      description: 'Modern corporate website redesign with improved UX/UI and conversion optimization.',
      image: '/api/placeholder/600/400',
      technologies: ['Figma', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Contentful'],
      liveUrl: 'https://example-corporate.com',
      githubUrl: 'https://github.com/example/corporate-site',
      featured: false
    },
    {
      id: 8,
      title: 'Real Estate Platform',
      category: 'Web Development',
      description: 'Comprehensive real estate platform with property listings, virtual tours, and agent management.',
      image: '/api/placeholder/600/400',
      technologies: ['Vue.js', 'Laravel', 'MySQL', 'Google Maps API', 'AWS S3'],
      liveUrl: 'https://example-realestate.com',
      githubUrl: 'https://github.com/example/realestate-platform',
      featured: true
    },
    {
      id: 9,
      title: 'Educational Learning App',
      category: 'Mobile Development',
      description: 'Interactive learning application for students with gamification and progress tracking.',
      image: '/api/placeholder/600/400',
      technologies: ['React Native', 'Redux', 'Node.js', 'MongoDB', 'Socket.io'],
      liveUrl: 'https://example-education.com',
      githubUrl: 'https://github.com/example/education-app',
      featured: false
    }
  ];

  // Filter categories
  const categories = ['All', 'Web Development', 'Mobile Development', 'Design'];
  const [activeFilter, setActiveFilter] = useState('All');

  // Filter projects based on active category
  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  // Featured projects for hero section
  const featuredProjects = projects.filter(project => project.featured);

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
              Our <span className="text-gradient">Portfolio</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Explore our latest projects and see how we've helped businesses transform their digital presence 
              with innovative solutions and cutting-edge technology.
            </p>
            <Link href="#portfolio-grid" className="btn-primary inline-flex items-center">
              View Projects
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Highlighting some of our most successful and innovative projects that showcase our expertise.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {featuredProjects.slice(0, 4).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-video bg-gradient-to-br from-primary-100 to-secondary-100 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                    <div className="flex space-x-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
                        >
                          <Github className="w-4 h-4" />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="text-xs font-medium text-gray-500 px-2 py-1">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section id="portfolio-grid" className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              All <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
              Browse through our complete portfolio of successful projects across different industries and technologies.
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === category
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-600 shadow-sm'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <PortfolioCard
                key={project.id}
                title={project.title}
                category={project.category}
                description={project.description}
                image={project.image}
                technologies={project.technologies}
                liveUrl={project.liveUrl}
                caseStudyUrl={project.githubUrl || undefined}
                delay={index * 0.1}
              />
            ))}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <Eye className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No projects found</h3>
              <p className="text-gray-600">Try selecting a different category to see more projects.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Project <span className="text-gradient">Statistics</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Numbers that reflect our commitment to delivering exceptional results for our clients.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '150+', label: 'Projects Completed' },
              { number: '98%', label: 'Client Satisfaction' },
              { number: '50+', label: 'Happy Clients' },
              { number: '24/7', label: 'Support Available' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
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
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
              Let's discuss your ideas and create something amazing together. Get in touch for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-secondary bg-white text-primary-600 hover:bg-gray-100">
                Start Your Project
              </Link>
              <Link href="/services" className="btn-secondary border-2 border-white text-white hover:bg-white hover:text-primary-600">
                View Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}