export function PersonStructuredData() {
  const personData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Eduardo Espino",
    alternateName: "Eddie Espino",
    url: "https://eddiespino.com",
    image: "https://eddiespino.com/images/profile.jpg",
    sameAs: [
      "https://linkedin.com/in/eddiespino",
      "https://github.com/eddiespino",
      "https://x.com/eddiespino",
    ],
    jobTitle: "Technical Project Manager",
    worksFor: {
      "@type": "Organization",
      name: "Available for Hire",
    },
    description:
      "Technical Project Manager with 7+ years in platform operations, infrastructure management, and distributed team leadership.",
    knowsAbout: [
      "Project Management",
      "Infrastructure Management",
      "DevOps",
      "Platform Operations",
      "Release Management",
      "Remote Team Leadership",
      "CDN Architecture",
      "Cost Optimization",
    ],
    nationality: {
      "@type": "Country",
      name: "Germany",
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "MX",
      addressLocality: "Mexico",
    },
    email: "e.espinodeeke@gmail.com",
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
