import React from 'react';
import { Wind, Users, CheckCircle, ChefHat, Wallet } from 'lucide-react';
import { Feature } from '../types';

const features: Feature[] = [
  {
    id: '1',
    title: 'Hygienic Environment',
    description: 'A well-ventilated, sparkling clean dining hall ensuring health and safety standards.',
    icon: Wind,
  },
  {
    id: '2',
    title: 'Inclusive Dining',
    description: 'Thoughtfully arranged separate seating areas for vegetarians and non-vegetarians.',
    icon: Users,
  },
  {
    id: '3',
    title: 'Balanced Nutrition',
    description: 'Menus designed by nutritionists to provide balanced meals for Breakfast, Lunch & Dinner.',
    icon: CheckCircle,
  },
  {
    id: '4',
    title: 'Modern Kitchen',
    description: 'State-of-the-art kitchen with steam cookers and high-grade stainless-steel utensils.',
    icon: ChefHat,
  },
  {
    id: '5',
    title: 'Student Friendly',
    description: 'Affordable pricing models with unlimited meal options to suit student budgets.',
    icon: Wallet,
  },
];

export const Features: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-2">Why Choose Us</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900">Premium Mess Facilities</h3>
          <div className="mt-4 max-w-2xl mx-auto text-slate-600">
            We go beyond just serving food. We create a community dining experience that prioritizes your health and comfort.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div 
              key={feature.id} 
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl border border-slate-100 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                <feature.icon size={24} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};