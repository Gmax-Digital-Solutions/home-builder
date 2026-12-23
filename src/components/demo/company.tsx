"use client";

import { site } from "@/config/site";
import { useTrial } from "./store";

/** The builder's name. In the demo, a visitor can swap in their own. */
export function CompanyName() {
  return useTrial().company.trim() || site.name;
}

export function CompanyCity() {
  return useTrial().city.trim() || `${site.contact.city}, ${site.contact.state}`;
}

export function CompanyArea() {
  return useTrial().city.trim() || site.area;
}

export function DemoNote() {
  const { company } = useTrial();
  return company.trim()
    ? `Demo site by ${site.agency.name}, previewed with your company’s name. Names, prices, schedules and projects are samples. Photos are from Unsplash and don’t show your work.`
    : `${site.name} is a made-up company, designed by ${site.agency.name} to show what a builder’s website can do. Names, prices, schedules and projects are samples. Photos are from Unsplash and don’t show work by ${site.name}.`;
}
