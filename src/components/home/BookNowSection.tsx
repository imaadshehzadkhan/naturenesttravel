"use client";

import React from 'react';
import Image from 'next/image';
import AnimatedSection from '@/components/AnimatedSection';

const BookNowSection = () => {
  const handleBookNow = () => {
    window.open('https://wa.me/919320672872', '_blank');
  };

  return (
    <section className="py-24 relative overflow-hidden bg-white">
      {/* Background elements */}
      <div className="absolute inset-0 bg-amber-50/30 z-0"></div>
      
      {/* Mountain silhouette background */}
      <div className="absolute bottom-0 w-full z-0 opacity-10">
        <Image 
          src="/images/mountain-silhouette.svg"
          alt="Mountains"
          width={1920}
          height={300}
          className="w-full"
        />
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100 rounded-full opacity-20 blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100 rounded-full opacity-20 blur-3xl translate-y-1/2 -translate-x-1/3"></div>
      
      {/* Small decorative dots */}
      <div className="absolute inset-0 z-0">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute w-1 h-1 bg-amber-400 rounded-full animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.2,
              animationDuration: `${Math.random() * 4 + 2}s`
            }}
          ></div>
        ))}
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
              Ready for Your Next Adventure?
            </h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            Experience the magic of Kashmir with us – from snow-capped mountains to serene valleys, every moment is crafted to make your journey unforgettable. Book now and let us turn your dream vacation into reality
            </p>
            <div className="flex justify-center">
              <button 
                onClick={handleBookNow}
                className="group bg-amber-500 hover:bg-amber-600 text-white py-4 px-8 rounded-lg font-medium text-lg shadow-md transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center"
              >
                Book Now
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-5 w-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" 
                  viewBox="0 0 20 20" 
                  fill="currentColor"
                >
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default BookNowSection;
