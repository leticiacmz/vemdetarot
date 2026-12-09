/**
 * Predefined wave configurations for each section transition.
 * Maps section IDs to their wave color and variation.
 * This is a plain config object - no "use client" needed.
 */

export interface SectionWaveConfig {
  color: string;
  variation: 1 | 2 | 3 | 4;
}

export const sectionWaveConfig: Record<string, SectionWaveConfig> = {
  /** Consultations section - lilac-light background */
  consultations: {
    color: "#E9DDFB",
    variation: 1,
  },
  /** About section - white background */
  about: {
    color: "#FFFFFF",
    variation: 2,
  },
  /** HowItWorks section - bg-light background */
  howItWorks: {
    color: "#FAF7FF",
    variation: 3,
  },
  /** Testimonials section - white background */
  testimonials: {
    color: "#F6F0FB",
    variation: 4,
  },
  /** Experiencias section - white background */
  experiencias: {
    color: "#FFFFFF",
    variation: 1,
  },
  /** FAQ section - bg-light background */
  faq: {
    color: "#FAF7FF",
    variation: 2,
  },
  /** Contact section - purple-deep background (start of gradient) */
  contact: {
    color: "#24113D",
    variation: 3,
  },
} as const;

export type SectionWaveKey = keyof typeof sectionWaveConfig;