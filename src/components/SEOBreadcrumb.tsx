import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { useJsonLd } from "@/hooks/use-json-ld";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

interface BreadcrumbItem {
  label: string;
  path: string;
}

const routeLabels: Record<string, string> = {
  "/": "Home",
  "/projects": "Projects",
  "/skills": "Skills",
  "/tools": "Tools",
  "/education": "Education",
  "/resume": "Resume",
  "/contact": "Contact",
  "/terminal": "Terminal",
  "/lyra": "Lyra AI",
};

export const SEOBreadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);
  const isHome = location.pathname === "/";

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Home", path: "/" },
  ];

  // Build breadcrumb trail
  let currentPath = "";
  pathnames.forEach((segment) => {
    currentPath += `/${segment}`;
    const label = routeLabels[currentPath] || segment.charAt(0).toUpperCase() + segment.slice(1);
    breadcrumbs.push({ label, path: currentPath });
  });

  // JSON-LD BreadcrumbList — index.html already carries the home-page one
  useJsonLd(
    isHome
      ? undefined
      : {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.label,
            item: `https://sujalamichhane.com.np${crumb.path === "/" ? "" : crumb.path}`,
          })),
        }
  );

  // Don't show breadcrumb on home page
  if (isHome) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <Breadcrumb>
        <BreadcrumbList className="flex items-center gap-1.5 text-sm">
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;

            return (
              <BreadcrumbItem key={crumb.path}>
                {index === 0 ? (
                  <>
                    <BreadcrumbLink asChild>
                      <Link
                        to={crumb.path}
                        className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Home className="h-3.5 w-3.5" />
                        <span className="sr-only sm:not-sr-only">{crumb.label}</span>
                      </Link>
                    </BreadcrumbLink>
                    <BreadcrumbSeparator>
                      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                    </BreadcrumbSeparator>
                  </>
                ) : isLast ? (
                  <BreadcrumbPage className="font-medium text-foreground">
                    {crumb.label}
                  </BreadcrumbPage>
                ) : (
                  <>
                    <BreadcrumbLink asChild>
                      <Link
                        to={crumb.path}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    </BreadcrumbLink>
                    <BreadcrumbSeparator>
                      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                    </BreadcrumbSeparator>
                  </>
                )}
              </BreadcrumbItem>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </nav>
  );
};

export default SEOBreadcrumb;
