import React from 'react';
import Link from 'next/link';
import { Code2, Laptop, ShieldCheck, ArrowRight } from 'lucide-react';

export const CORE_SOLUTIONS = [
  {
    id: 'software-solutions',
    title: 'Software Solutions.',
    description:
      'Custom web development, business applications, digital workflow automation, and responsive software systems.',
    icon: Code2,
    targetUrl: '/services?pillar=SOFTWARE_DIGITAL',
  },
  {
    id: 'it-hardware-solutions',
    title: 'IT Hardware Solutions.',
    description:
      'Desktop computers, laptops, chip-level diagnostics, component upgrades, high-speed storage, and genuine hardware supplies.',
    icon: Laptop,
    targetUrl: '/products',
  },
  {
    id: 'networking-security-solutions',
    title: 'Networking and Security Solutions.',
    description:
      'High-definition CCTV surveillance, IP cameras, DVR/NVR infrastructure, structured network cabling, and AMC maintenance.',
    icon: ShieldCheck,
    targetUrl: '/services?pillar=SECURITY_CCTV',
  },
];

export function PillarGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {CORE_SOLUTIONS.map((item) => {
        const IconComponent = item.icon;

        return (
          <Link
            key={item.id}
            href={item.targetUrl}
            className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white border border-zinc-200 hover:border-zinc-950 hover:shadow-lg transition-all duration-300"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-zinc-950 text-white flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300 shadow-sm">
                <IconComponent className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-zinc-950 group-hover:text-zinc-800 transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-zinc-600 mt-2.5 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-zinc-900 group-hover:text-zinc-950">
              <span>Explore Solutions</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
