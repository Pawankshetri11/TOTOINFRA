import React from 'react';
import { Quote } from 'lucide-react';

const TestimonialCard = ({ name, role, company, text }) => {
  return (
    <div 
      className="bg-card border border-white/5 p-8 rounded-xl relative hover:border-primary/30 transition-all duration-300"
      data-aos="fade-up"
    >
      <Quote className="absolute top-6 right-6 text-primary/20 w-12 h-12" />
      <div className="mb-6">
        <div className="flex gap-1 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <span key={star} className="text-primary text-sm">★</span>
          ))}
        </div>
        <p className="text-muted-foreground italic leading-relaxed">"{text}"</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold font-serif">
          {name.charAt(0)}
        </div>
        <div>
          <h4 className="text-foreground font-bold font-serif">{name}</h4>
          <p className="text-xs text-primary uppercase tracking-wider">{role}, {company}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
