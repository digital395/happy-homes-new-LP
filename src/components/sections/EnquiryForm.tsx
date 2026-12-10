"use client";

import LeadFormCard from "@/components/leads/LeadFormCard";

export default function EnquiryForm({ onClose }: { onClose?: () => void }) {
  return (
    <LeadFormCard
      compact
      titleLead="Let's Start Your"
      titleMark="Property Journey"
      subtitle="Tell us a little about yourself and our property experts will get back to you shortly."
      submitLabel="Enroll Now"
      source="hero-form"
      onClose={onClose}
      closeMobileOnly
    />
  );
}
