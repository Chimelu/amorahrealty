"use client";

import AnimatedSection from "./AnimatedSection";
import Image from "next/image";
import Link from "next/link";

export default function MeetOurAgents() {
  return (
    <AnimatedSection delay={150}>
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8">
              MEET OUR AGENTS
            </h2>
          </div>

          {/* Contact Image */}
          <div className="max-w-2xl mx-auto">
            <Link href="/contact" className="block">
              <div className="relative w-full h-auto rounded-lg overflow-hidden border border-gray-800 shadow-lg hover:shadow-xl transition-shadow">
                <Image
                  src="/assests/contactusamorah.png"
                  alt="Contact Amorah Realty - Explore available lands and properties"
                  width={800}
                  height={400}
                  quality={100}
                  unoptimized
                  className="w-full h-auto object-contain"
                />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}

