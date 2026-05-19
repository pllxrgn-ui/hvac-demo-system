import { getBusinessBySlug } from "@/data/businesses";
import { DemoPage } from "@/features/demo-pages/DemoPage";
import { ShowroomPage } from "@/features/showroom/ShowroomPage";

function getRouteSlug() {
  const pathname = window.location.pathname.replace("/hvac-demo-system", "");
  const match = pathname.match(/^\/demo\/([^/]+)/);
  return match?.[1] ?? null;
}

export function App() {
  const slug = getRouteSlug();
  const business = slug ? getBusinessBySlug(slug) : null;

  if (business) {
    document.title = `${business.name} Demo | GEMFIELD CONSULTING`;
    return <DemoPage business={business} />;
  }

  document.title = "Niche Demo System | GEMFIELD CONSULTING";

  return <ShowroomPage />;
}
