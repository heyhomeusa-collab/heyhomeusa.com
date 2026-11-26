import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { contactEmail } from "@/components/site-content";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for the HeyHome LLC corporate website and its content.",
  alternates: { canonical: "/terms/" },
  openGraph: { title: "Terms of Use | HeyHome LLC", url: "/terms/" },
};

export default function Terms() {
  return (
    <LegalPage title="Terms of Use">
      <p>These terms govern your use of heyhomeusa.com, operated by HeyHome LLC in Florida, USA. By using this website, you agree to these terms. Separate agreements may apply to specific apps or services.</p>

      <h2>Using this website</h2>
      <p>You may use this site for lawful purposes and to learn about or contact HeyHome LLC. Do not interfere with its operation, misrepresent your identity, or submit unlawful material. Please avoid sending sensitive documents through the general contact form.</p>

      <h2>Product and program information</h2>
      <p>Descriptions of products and initiatives are informational. Planned features and release timing may change. Education institutions control their own application and admissions decisions. Information about quantitative research and software is for general information and does not constitute investment advice or a solicitation to trade.</p>

      <h2>Intellectual property and external links</h2>
      <p>Website content is owned by HeyHome LLC or its respective rights holders and may be used as permitted by applicable law. Third-party names and marks belong to their owners. Third-party websites and services have their own terms and policies.</p>

      <h2>Availability and liability</h2>
      <p>We provide the website as available and may change or discontinue it. To the extent permitted by applicable law, HeyHome LLC disclaims implied warranties and liability for indirect or consequential losses arising from use of the website. Rights that cannot lawfully be waived remain in effect.</p>

      <h2>Governing law and changes</h2>
      <p>Florida law governs these terms, subject to any mandatory protections that apply where you live. We will post changes on this page and update the date above. Send questions to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. For information about how we handle personal data, see the <a href="/privacy/">Privacy Policy</a>.</p>
    </LegalPage>
  );
}
