import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Nova Engine privacy policy. No personal data is collected.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="No data collected."
        description="Nova Engine's privacy policy is simple: this website does not collect personal data."
      />

      <div className="mx-auto max-w-2xl px-6 py-16 lg:px-10 space-y-6">
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400 mb-3">
            Privacy statement
          </p>
          <p className="text-base text-text-muted leading-relaxed">
            This website does not use cookies, analytics trackers, or any third-party
            tracking services. No personal data is collected, stored, or shared.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface-1 p-8 space-y-4 text-sm text-text-muted leading-relaxed">
          <p><strong className="text-text-primary">Hosting:</strong> This site is hosted on Vercel. Vercel may collect server-side access logs as part of normal hosting operations. See <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-bright transition-colors">Vercel's privacy policy</a> for details.</p>
          <p><strong className="text-text-primary">Fonts:</strong> Fonts are served by Google Fonts. See <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-bright transition-colors">Google's privacy policy</a> for details.</p>
          <p><strong className="text-text-primary">Contact:</strong> If you contact us directly (via GitHub or email), any information you provide is used only to respond to your message.</p>
          <p><strong className="text-text-primary">Last updated:</strong> November 2026.</p>
        </div>
      </div>
    </>
  );
}
