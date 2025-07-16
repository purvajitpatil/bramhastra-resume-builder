import { ResumeBuilder } from '@/components/ResumeBuilder';
import { useEffect } from 'react';

const Index = () => {
  // SEO optimization for single page app
  useEffect(() => {
    // Update page title dynamically if needed
    document.title = "Professional Resume Builder - Create ATS-Friendly Resumes | ProResumeBuilder";
    
    // Add JSON-LD structured data for better SEO
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "ProResumeBuilder",
      "description": "Create professional, ATS-optimized resumes with our free online resume builder",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web Browser",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "ratingCount": "1250"
      },
      "featureList": [
        "ATS-Optimized Templates",
        "AI Resume Analysis", 
        "PDF Export",
        "Real-time Preview",
        "Professional Templates"
      ]
    };

    // Add structured data script if not already present
    const existingScript = document.querySelector('script[type="application/ld+json"]');
    if (!existingScript) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, []);

  return <ResumeBuilder />;
};

export default Index;
