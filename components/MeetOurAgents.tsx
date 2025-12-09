"use client";

import AnimatedSection from "./AnimatedSection";
import Image from "next/image";

const agents = [
  {
    id: 1,
    name: "Adeola Akintayo",
    role: "Sales Executive",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&q=80",
  },
  {
    id: 2,
    name: "Babakayode Alex Lateef-Ibrahim",
    role: "Senior Sales Executive",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&q=80",
  },
  {
    id: 3,
    name: "Tobenna Modebelu",
    role: "Rent Manager",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&q=80",
  },
];

export default function MeetOurAgents() {
  return (
    <AnimatedSection delay={150}>
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8">
              MEET OUR AGENTS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {agents.map((agent) => (
              <div
                key={agent.id}
                className="text-center"
              >
                <div className="relative w-48 h-48 mx-auto mb-6">
                  <div className="absolute inset-0 bg-primary-black rounded-full"></div>
                  <div className="relative w-full h-full rounded-full overflow-hidden">
                    <Image
                      src={agent.image}
                      alt={agent.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {agent.name}
                </h3>
                <p className="text-lg text-gray-300 mb-4">
                  {agent.role}
                </p>
                <a
                  href="/contact"
                  className="text-primary-gold hover:text-primary-red transition-colors font-semibold"
                >
                  View Profile
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}

