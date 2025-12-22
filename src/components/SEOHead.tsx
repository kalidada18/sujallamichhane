import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  type?: "website" | "article" | "profile";
  image?: string;
  jsonLd?: Record<string, unknown>;
}

const BASE_URL = "https://sujalamichhane.com.np";
const DEFAULT_IMAGE = "/sujal-og-image.jpg";

export const SEOHead = ({
  title,
  description,
  canonicalPath,
  type = "website",
  image = DEFAULT_IMAGE,
  jsonLd,
}: SEOHeadProps) => {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update meta description
    updateMetaTag("description", description);
    
    // Update canonical URL
    updateLink("canonical", `${BASE_URL}${canonicalPath}`);

    // Open Graph tags
    updateMetaTag("og:title", title, "property");
    updateMetaTag("og:description", description, "property");
    updateMetaTag("og:url", `${BASE_URL}${canonicalPath}`, "property");
    updateMetaTag("og:type", type, "property");
    updateMetaTag("og:image", `${BASE_URL}${image}`, "property");

    // Twitter Card tags
    updateMetaTag("twitter:title", title, "name");
    updateMetaTag("twitter:description", description, "name");
    updateMetaTag("twitter:image", `${BASE_URL}${image}`, "name");

    // Clean up on unmount - restore defaults
    return () => {
      document.title = "Sujal Lamichhane | Cybersecurity Enthusiast | Certified Ethical Hacker";
    };
  }, [title, description, canonicalPath, type, image]);

  // Inject page-specific JSON-LD
  if (jsonLd) {
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    );
  }

  return null;
};

function updateMetaTag(
  name: string,
  content: string,
  attribute: "name" | "property" = "name"
) {
  let element = document.querySelector(`meta[${attribute}="${name}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function updateLink(rel: string, href: string) {
  let element = document.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

export default SEOHead;
