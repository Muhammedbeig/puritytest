import type { ButtonHTMLAttributes } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-label transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";

export const btn = {
  primary: `${base} bg-light-primary text-light-on-primary px-6 py-3 text-label-lg hover:bg-light-primary-container focus-visible:ring-offset-2`,
  primarySm: `${base} bg-light-primary text-light-on-primary px-5 py-2.5 text-label-lg hover:bg-light-primary-container`,
  tonal: `${base} bg-light-secondary-container text-light-on-surface px-5 py-2.5 text-label-lg hover:bg-light-surface-container-high`,
  secondary: `${base} border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface px-5 py-2.5 text-label-lg hover:bg-light-surface-container`,
  secondarySm: `${base} border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface px-3.5 py-1.5 sm:px-4 text-label-md hover:bg-light-surface-container`,
  icon: `${base} w-10 h-10 border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low shrink-0`,
};

export function Button({ variant = "secondary", className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof btn }) {
  return <button type="button" className={`${btn[variant]} ${className}`} {...props} />;
}

export const card = "rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 sm:p-6";
export const cardLow = "rounded-xl border border-light-outline-variant bg-light-surface-container-low p-5 sm:p-6";
export const eyebrow = "font-label text-label-md text-light-on-surface-variant uppercase tracking-wider";
