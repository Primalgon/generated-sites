/**
 * Industry presets (subset for this build).
 */

export type CommerceModel = 'one_time' | 'subscription' | 'booking' | 'quote' | 'none';
export type AuthRequirement = 'required' | 'optional' | 'none';

export interface IndustryPreset {
  id: string;
  label: string;
  category: string;
  commerce: CommerceModel;
  auth: AuthRequirement;
  sections: string[];
  subjects: string[];
  note?: string;
}

export const INDUSTRY_PRESETS: IndustryPreset[] = [
  {
    id: "pizzeria", label: "Pizzeria", category: "food_beverage",
    commerce: "one_time", auth: "optional",
    sections: ["hero3d", "feature_grid", "pricing", "location_hours", "proof", "faq", "cta_band"],
    subjects: ["signature_dish", "oven_or_kitchen"],
    note: "Menu is the pricing section — items come from the products table, never markup.",
  },
];

export const getPreset = (id: string): IndustryPreset | undefined =>
  INDUSTRY_PRESETS.find((p) => p.id === id);

export const needsAuth = (p: IndustryPreset): boolean =>
  p.auth === 'required' || p.commerce === 'subscription' || p.commerce === 'booking';
