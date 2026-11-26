import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { contactEmail } from "@/components/site-content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How HeyHome LLC handles information on its website and in its mobile apps.",
  alternates: { canonical: "/privacy/" },
  openGraph: { title: "Privacy Policy | HeyHome LLC", url: "/privacy/" },
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>This policy describes how HeyHome LLC handles personal information on heyhomeusa.com and in mobile apps that link to this policy. Where an app handles additional information, read its app-specific notices and App Store privacy disclosure alongside this policy.</p>

      <h2>Information we receive</h2>
      <p>The website contact form prepares a draft in your email app. When you send it, we receive the name, email address, division, message, and attachments you choose to share. Our hosting and email providers may process technical information, such as IP addresses and request or delivery logs, to operate and secure their services.</p>
      <p>Mobile app features vary. An app may store preferences or progress on your device. If an app offers an account, diagnostics, or an integration that sends information off your device, its notices will describe the data, purpose, and available controls. You can manage applicable device permissions in your device settings.</p>

      <h2>How we use and share information</h2>
      <p>We use submitted information to respond to inquiries, provide support, and follow up about the topic you contacted us about. We may use technical records to troubleshoot issues, protect our services, and meet legal obligations. Hosting and email providers process information to deliver their services. We may also disclose information when legally required or to protect the rights and safety of users and others. We do not sell personal information received through this website.</p>

      <h2>Cookies and third-party services</h2>
      <p>This website uses no advertising cookies or analytics scripts. Links and app features that take you to another service are subject to that service’s privacy policy. This includes any separate enrollment services operated by educational institutions.</p>

      <h2>Retention and your choices</h2>
      <p>We retain correspondence as long as reasonably necessary to handle the inquiry, maintain relevant business records, or meet legal obligations. You may contact us to request access, correction, or deletion of personal information we hold, or to withdraw permission you previously gave. We may need to verify your identity and retain records required by law. You can also clear locally stored app data using the controls available in your app or device.</p>

      <h2>Children’s privacy</h2>
      <p>The corporate website is intended for a general audience. We do not knowingly collect personal information online from children under 13 through this website. A parent or guardian who believes a child provided personal information may contact us to request deletion. Refer to each app’s privacy notices for practices specific to that app.</p>

      <h2>Changes and contact</h2>
      <p>We will post updates to this policy at this address and revise the date above. Contact HeyHome LLC in Florida, USA, with questions or privacy requests at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
    </LegalPage>
  );
}
