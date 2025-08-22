'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Eye } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface PortfolioCardProps {
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  caseStudyUrl?: string;
  delay?: number;
}

/**
 * PortfolioCard component with hover effects and project information
 * Features: Project image, title, category, technologies, CTA links
 */
const PortfolioCard = ({
  title,
  category,
  description,
  image,
  technologies,
  liveUrl,
  caseStudyUrl,
  delay = 0
}: PortfolioCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="group cursor-pointer"
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-primary-200">
        {/* Project Image */}
        <div className="relative h-64 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Hover Actions */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
            <div className="flex space-x-4">
              {liveUrl && (
                <motion.a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors duration-300 group/btn"
                >
                  <ExternalLink className="w-5 h-5 text-gray-700 group-hover/btn:text-primary-600 transition-colors" />
                </motion.a>
              )}
              
              {caseStudyUrl && (
                <motion.a
                  href={caseStudyUrl}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors duration-300 group/btn"
                >
                  <Eye className="w-5 h-5 text-gray-700 group-hover/btn:text-primary-600 transition-colors" />
                </motion.a>
              )}
            </div>
          </div>
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-primary-600 text-white text-sm font-medium rounded-full">
              {category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-300">
            {title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 mb-4 leading-relaxed">
            {description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-4">
            {technologies.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: delay + (index * 0.1) }}
                viewport={{ once: true }}
                className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full hover:bg-primary-100 hover:text-primary-700 transition-colors duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          {/* CTA Links */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            {caseStudyUrl ? (
              <Link
                href={caseStudyUrl}
                className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-300 group/link"
              >
                View Case Study
                <motion.svg
                  className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </motion.svg>
              </Link>
            ) : (
              <div></div>
            )}
            
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-gray-500 hover:text-primary-600 transition-colors duration-300"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioCard;