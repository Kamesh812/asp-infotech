/**
 * Privacy Policy page text: the client's approved wording (supplied
 * 19 December 2026), reproduced exactly. Do not reword, shorten or add to
 * it without the client's approval. Bold labels are kept as `label`.
 */

type Bullet = string | { label: string; text: string };
type Block = { type: "p"; text: string } | { type: "ul"; items: Bullet[] };

export const privacyPolicy = {
  title: "Privacy Policy",
  /** Page meta description (search results), not part of the policy text. */
  metaDescription:
    "Privacy Policy of ASP Information Technologies: how we collect, use, share and protect information when you visit our website or contact us.",
  lastUpdated: "Last Updated: 19 December 2026",
  intro: [
    'ASP Information Technologies ("we", "our", or "us") respects your privacy and is committed to protecting the personal information you share through our website.',
    "This Privacy Policy explains how we collect, use, disclose and protect information when you visit our website or contact us regarding our services.",
  ],
  sections: [
    {
      heading: "1. Information We Collect",
      blocks: [
        { type: "p", text: "We may collect the following information when you interact with our website:" },
        {
          type: "ul",
          items: [
            { label: "Personal Information:", text: "Name, email address, phone number and company name." },
            {
              label: "Enquiry Information:",
              text: "Service requirements, messages and other details you voluntarily provide through our contact forms or chatbot.",
            },
            {
              label: "Technical Information:",
              text: "IP address, browser type, device information and website usage data, where collected through analytics or technical systems.",
            },
          ],
        },
        {
          type: "p",
          text: "Please do not submit confidential business documents or sensitive personal information through general website enquiry forms or chat.",
        },
      ],
    },
    {
      heading: "2. How We Use Your Information",
      blocks: [
        { type: "p", text: "We may use the information collected to:" },
        {
          type: "ul",
          items: [
            "Respond to customer enquiries and requests.",
            "Provide information about our services.",
            "Understand customer requirements.",
            "Communicate regarding potential business opportunities.",
            "Improve our website and customer experience.",
            "Maintain website security and prevent misuse.",
            "Meet applicable legal and regulatory requirements.",
          ],
        },
      ],
    },
    {
      heading: "3. Cookies and Website Analytics",
      blocks: [
        {
          type: "p",
          text: "Our website may use cookies and similar technologies to improve website functionality and understand visitor behaviour.",
        },
        {
          type: "p",
          text: "Third-party analytics or website services may also collect technical information in accordance with their respective privacy policies.",
        },
        {
          type: "p",
          text: "You can manage cookies through your browser settings. Disabling certain cookies may affect website functionality.",
        },
      ],
    },
    {
      heading: "4. Sharing of Information",
      blocks: [
        { type: "p", text: "We do not sell personal information to third parties." },
        {
          type: "p",
          text: "We may share information with trusted service providers when necessary to operate our website, manage enquiries, provide communication services or maintain business operations.",
        },
        {
          type: "p",
          text: "Information may also be disclosed where required by applicable law or a lawful request from an authorised authority.",
        },
      ],
    },
    {
      heading: "5. Data Security",
      blocks: [
        {
          type: "p",
          text: "We take reasonable technical and organisational measures to protect information submitted through our website against unauthorised access, misuse, alteration or disclosure.",
        },
        {
          type: "p",
          text: "However, no method of internet transmission or electronic storage can be guaranteed to be completely secure.",
        },
      ],
    },
    {
      heading: "6. Data Retention",
      blocks: [
        {
          type: "p",
          text: "We retain personal information only for as long as reasonably necessary for the purposes described in this policy, or as required by applicable law.",
        },
      ],
    },
    {
      heading: "7. Your Privacy Rights",
      blocks: [
        { type: "p", text: "Subject to applicable law, you may request to:" },
        {
          type: "ul",
          items: [
            "Access personal information you have provided.",
            "Correct inaccurate information.",
            "Request deletion of information where legally applicable.",
            "Withdraw consent where processing is based on consent.",
            "Raise concerns regarding the handling of your personal information.",
          ],
        },
      ],
    },
    {
      heading: "8. Third-Party Links and Services",
      blocks: [
        {
          type: "p",
          text: "Our website may contain links to third-party websites or use third-party services such as communication tools, analytics platforms and chatbot services.",
        },
        {
          type: "p",
          text: "We are not responsible for the privacy practices of external websites. Please review their respective privacy policies before sharing information.",
        },
      ],
    },
    {
      heading: "9. Children's Privacy",
      blocks: [
        {
          type: "p",
          text: "Our website is intended for general business and professional audiences. We do not knowingly seek to collect personal information from children without appropriate legal authorisation.",
        },
      ],
    },
    {
      heading: "10. Changes to This Privacy Policy",
      blocks: [
        {
          type: "p",
          text: "We may update this Privacy Policy periodically to reflect changes in our business practices, website functionality or applicable legal requirements.",
        },
        { type: "p", text: "Updates will be published on this page with a revised date." },
      ],
    },
  ] satisfies { heading: string; blocks: Block[] }[],
  /** Section 11, with clickable email, phone and website. */
  contact: {
    heading: "11. Contact Us",
    text: "For questions, concerns or requests relating to this Privacy Policy, contact:",
    company: "ASP Information Technologies",
    lines: [
      { label: "Email:", value: "arun@aspinfotechs.com", href: "mailto:arun@aspinfotechs.com" },
      { label: "Phone:", value: "+91 89404 83217", href: "tel:+918940483217" },
      { label: "Website:", value: "https://aspinfotechs.com", href: "https://aspinfotechs.com" },
    ],
  },
};
