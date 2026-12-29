"use client";

import { personalInfo } from "@/data/portfolioData";
import { Smartphone, SlidersHorizontal } from "lucide-react";

export default function Gear() {
  const phones = personalInfo.gear.filter((g) => g.category === "Phone");
  const workflow = personalInfo.gear.filter((g) => g.category !== "Phone");

  return (
    <section id="gear" className="py-20 bg-bg-primary border-t border-border-light">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12">
          <h2 className="text-[32px] md:text-[40px] leading-[1.15] tracking-[-0.02em] font-serif text-text-light">
            Kit and workflow
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 md:p-8 rounded-xl bg-bg-secondary border border-border-light">
            <div className="flex items-center gap-2 text-text-secondary mb-6 pb-4 border-b border-border-light">
              <Smartphone size={16} strokeWidth={1.5} />
              <h3 className="font-sans text-sm font-medium text-text-light">
                Phones
              </h3>
            </div>
            <ul className="space-y-6">
              {phones.map((item) => (
                <li key={item.name}>
                  <h4 className="text-[15px] font-medium text-text-light">
                    {item.name}
                  </h4>
                  <p className="text-sm text-text-secondary mt-1 leading-relaxed">
                    {item.spec}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 md:p-8 rounded-xl bg-bg-secondary border border-border-light">
            <div className="flex items-center gap-2 text-text-secondary mb-6 pb-4 border-b border-border-light">
              <SlidersHorizontal size={16} strokeWidth={1.5} />
              <h3 className="font-sans text-sm font-medium text-text-light">
                Editing and support
              </h3>
            </div>
            <ul className="space-y-6">
              {workflow.map((item) => (
                <li key={item.name}>
                  <div className="flex items-center justify-between gap-4">
                    <h4 className="text-[15px] font-medium text-text-light">
                      {item.name}
                    </h4>
                    <span className="font-mono text-xs text-text-muted">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary mt-1 leading-relaxed">
                    {item.spec}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
