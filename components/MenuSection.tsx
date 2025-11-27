import React from 'react';
import { MenuItem } from '../types';
import { Sun, CloudSun, Moon } from 'lucide-react';

const menuItems: MenuItem[] = [
  {
    id: 'breakfast',
    category: 'Breakfast',
    items: ['Idli & Sambar', 'Crispy Dosa', 'Ven Pongal', 'Masala Tea / Coffee'],
    calories: 450,
    image: 'https://picsum.photos/400/300?random=1'
  },
  {
    id: 'lunch',
    category: 'Lunch',
    items: ['Steamed Rice', 'Arachuvitta Sambar', 'Carrot Poriyal', 'Fresh Curd & Pickle'],
    calories: 750,
    image: 'https://picsum.photos/400/300?random=2'
  },
  {
    id: 'dinner',
    category: 'Dinner',
    items: ['Soft Chapati', 'Vegetable Kurma', 'Veg Fried Rice', 'Hot Milk'],
    calories: 600,
    image: 'https://picsum.photos/400/300?random=3'
  }
];

const getIcon = (category: string) => {
    switch(category) {
        case 'Breakfast': return <Sun className="w-5 h-5" />;
        case 'Lunch': return <CloudSun className="w-5 h-5" />;
        case 'Dinner': return <Moon className="w-5 h-5" />;
        default: return <Sun className="w-5 h-5" />;
    }
}

export const MenuSection: React.FC = () => {
  return (
    <section id="menu" className="py-20 bg-white">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-2">Daily Delights</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900">Today's Menu</h3>
          <p className="mt-4 text-slate-600">Freshly prepared, serving hot now.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {menuItems.map((item) => (
                <div key={item.id} className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col">
                    <div className="h-48 overflow-hidden relative">
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10"></div>
                        <img 
                            src={item.image} 
                            alt={item.category} 
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-900 flex items-center gap-2">
                            {getIcon(item.category)}
                            {item.category}
                        </div>
                    </div>
                    
                    <div className="p-8 flex-1 flex flex-col">
                        <ul className="space-y-3 mb-6 flex-1">
                            {item.items.map((food, idx) => (
                                <li key={idx} className="flex items-center text-slate-700">
                                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></span>
                                    {food}
                                </li>
                            ))}
                        </ul>
                        <div className="pt-6 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
                            <span>~ {item.calories} kcal</span>
                            <span className="text-blue-600 font-medium cursor-pointer hover:underline">View Nutrition info</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
       </div>
    </section>
  );
};