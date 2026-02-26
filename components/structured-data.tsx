export function PersonStructuredData() {
  const personData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Eduardo Espino",
    alternateName: "Eddie Espino",
    url: "https://eddiespino.com",
    image: "https://eddiespino.com/images/profile.jpg",
    sameAs: [
      "https://www.linkedin.com/in/eddiespino/",
      "https://github.com/eddiespino",
      "https://x.com/eddiespino",
      "https://new.3speak.tv/p/eddiespino",
      "https://peakd.com/@eddiespino/posts",
      "https://t.me/eddiespino",
    ],
    jobTitle: "Technical Project Manager & Co-Founder",
    worksFor: {
      "@type": "Organization",
      name: "Mantequilla-Soft",
    },
    description:
      "Technical Project Manager and Co-Founder with 5+ years rescuing, building, and scaling platforms. Expertise in video streaming, DevOps, open-source, and Web3. Available for remote roles.",
    knowsAbout: [
      "Project Management",
      "Platform Operations",
      "Infrastructure Management",
      "DevOps",
      "Release Management",
      "Remote Team Leadership",
      "CDN Architecture",
      "Cost Optimization",
      "Web3",
      "Open Source",
      "Community Building",
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "MX",
      addressLocality: "Mexico",
    },
    email: "hello@eddiespino.com",
    knowsLanguage: [
      {
        "@type": "Language",
        name: "English",
        proficiency: "Fluent",
      },
      {
        "@type": "Language",
        name: "Spanish",
        proficiency: "Native",
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personData) }}
    />
  )
}
