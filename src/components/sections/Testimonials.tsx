'use client';

import { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, User } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Alex Reed',
    role: 'Porsche Owner',
    content:
      "I've owned Porsches for over a decade but modern diagnostics are different. Griffin helped pinpoint an issue I couldn't solve myself—clearly explained.",
    avatar: null,
  },
  {
    id: 2,
    name: 'Mark Lane',
    role: 'Independent Shop Owner',
    content:
      'After body repairs, electrical faults consume time and money. Griffin isolated CAN communication issues quickly, saving labor time and reducing rework.',
    avatar: null,
  },
  {
    id: 3,
    name: 'Luke Nash',
    role: 'Shop Owner',
    content:
      "Without a dedicated foreman, diagnostics bottleneck us. Griffin became our remote shop foreman, providing diagnostic strategy and confidence to techs.",
    avatar: null,
  },
  {
    id: 4,
    name: 'Paul Gray',
    role: 'DIY Enthusiast',
    content:
      "When electronics get weird, I need data, not guesses. Griffin provided live data analysis and fault logic—like having a master tech in my garage.",
    avatar: null,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 md:py-32 bg-[#0F0F0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#F0F0F0] mb-4">
            What Clients Say
          </h2>
          <p className="text-lg text-[#A0A0A0] max-w-2xl mx-auto">
            From DIY enthusiasts to professional shops, see how Griffin Diagnostics has helped solve complex Porsche issues.
          </p>
        </div>

        {/* Desktop Grid View */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-[#1A1A1A] border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-colors"
            >
              <Quote className="w-8 h-8 text-[#3461D2]/50 mb-4" />
              <p className="text-[#A0A0A0] text-sm leading-relaxed mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#3461D2]/20 flex items-center justify-center">
                  <User className="w-5 h-5 text-[#3461D2]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#F0F0F0]">{testimonial.name}</p>
                  <p className="text-xs text-[#A0A0A0]">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel View */}
        <div className="md:hidden">
          <div className="relative">
            <div className="bg-[#1A1A1A] border border-white/5 rounded-2xl p-6">
              <Quote className="w-8 h-8 text-[#3461D2]/50 mb-4" />
              <p className="text-[#A0A0A0] text-base leading-relaxed mb-6">
                &ldquo;{testimonials[currentIndex].content}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#3461D2]/20 flex items-center justify-center">
                  <User className="w-5 h-5 text-[#3461D2]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#F0F0F0]">
                    {testimonials[currentIndex].name}
                  </p>
                  <p className="text-xs text-[#A0A0A0]">{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={prevTestimonial}
                className="p-2 rounded-lg bg-[#1A1A1A] border border-white/10 text-[#A0A0A0] hover:text-[#F0F0F0] hover:border-white/20 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentIndex ? 'bg-[#3461D2]' : 'bg-white/20'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-2 rounded-lg bg-[#1A1A1A] border border-white/10 text-[#A0A0A0] hover:text-[#F0F0F0] hover:border-white/20 transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
