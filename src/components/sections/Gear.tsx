"use client";

import { personalInfo } from "@/data/portfolioData";
import { Smartphone, Camera } from "lucide-react";

export default function Gear() {
  const phones = personalInfo.gear;

  return (
    <section
      id="gear"
      className="py-20 bg-bg-primary border-t border-border-light"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12">
          <h2 className="text-[32px] md:text-[40px] leading-[1.15] tracking-[-0.02em] font-serif text-text-light">
            Kit and workflow
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="ui-card p-6 md:p-8">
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

          <div className="ui-card p-6 md:p-8">
            <div className="flex items-center gap-2 text-text-secondary mb-6 pb-4 border-b border-border-light">
              <Camera size={16} strokeWidth={1.5} />
              <h3 className="font-sans text-sm font-medium text-text-light">
                Editing and support
              </h3>
            </div>
            <div className="space-y-4">
              <h4 className="text-[15px] font-medium text-text-light">
                Straight out of the phone
              </h4>
              <p className="text-sm text-text-secondary leading-relaxed">
                No editing software, no presets, and no external accessories.
                Every photo and video here is captured raw and directly from the
                phone.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
