import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Code, Palette, Database, Cpu, Globe, Zap, Users, Trophy, Rocket } from 'lucide-react';

gsap.registerPlugin(useGSAP);

export default function ButtonGrid() {
  const container = useRef();

  const buttons = [
    { name: 'Development', icon: Code, color: 'from-blue-500 to-blue-600' },
    { name: 'Design', icon: Palette, color: 'from-purple-500 to-purple-600' },
    { name: 'Database', icon: Database, color: 'from-green-500 to-green-600' },
    { name: 'AI/ML', icon: Cpu, color: 'from-orange-500 to-orange-600' },
    { name: 'Web Dev', icon: Globe, color: 'from-cyan-500 to-cyan-600' },
    { name: 'Performance', icon: Zap, color: 'from-yellow-500 to-yellow-600' },
    { name: 'Community', icon: Users, color: 'from-pink-500 to-pink-600' },
    { name: 'Competition', icon: Trophy, color: 'from-red-500 to-red-600' },
    { name: 'Innovation', icon: Rocket, color: 'from-indigo-500 to-indigo-600' },
  ];

  // useGSAP hook handles cleanup automatically
  const { contextSafe } = useGSAP(() => {
    // Initial stagger animation when component loads
    gsap.from('.button-card', {
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out'
    });
  }, { scope: container }); // scope ensures selectors only work within container

  // contextSafe ensures this animation is properly cleaned up
  const handleMouseEnter = contextSafe((e) => {
    gsap.to(e.currentTarget, {
      scale: 1.05,
      duration: 0.3,
      ease: 'power2.out'
    });
  });

  const handleMouseLeave = contextSafe((e) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    });
  });

  const handleClick = contextSafe((e, name) => {
    gsap.to(e.currentTarget, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'power2.inOut'
    });

    console.log(`Clicked ${name}`);
  });

  return (
    <div ref={container} className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8">
      <h1 className="text-4xl font-bold text-center mb-12 text-white">
        Choose Your Track
      </h1>

      <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
        {buttons.map((button, index) => {
          // Calculate if this is in an odd row (for brick layout offset)
          const isOddRow = Math.floor(index / 3) % 2 === 1;
          const Icon = button.icon;
          return (
            <button
              key={button.name}
              className="button-card relative overflow-hidden bg-gradient-to-br rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow group w-64"
              style={{
                backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))`,
                transform: isOddRow ? 'translateX(8rem)' : 'translateX(0)',
                marginBottom: '1.5rem'
              }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onClick={(e) => handleClick(e, button.name)}
            >
              {/* Background pattern/texture */}
              <div className="absolute inset-0 opacity-10">
                <div className={`absolute inset-0 bg-gradient-to-br ${button.color}`}></div>
                <div className="absolute inset-0 bg-gradient-to-br from-white to-transparent"></div>
              </div>

              {/* Main gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${button.color}`}></div>

              {/* Content */}
              <div className="relative flex flex-col items-center justify-center text-white z-10">
                <div className="mb-4 p-4 bg-white/20 rounded-full backdrop-blur-sm">
                  <Icon size={48} strokeWidth={2} />
                </div>
                <h3 className="text-xl font-bold">{button.name}</h3>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity bg-white rounded-2xl"></div>
            </button>
          );
        })}
      </div>
    </div>
  );
}