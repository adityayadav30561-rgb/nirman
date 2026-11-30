import { AppsHero } from "@/components/apps/hero";
import { AppsFeatures, AppsKinds, AppsPlatforms, AppsProof, AppsStory, AppsWall } from "@/components/apps/sections";
import { AppsMotion } from "@/components/motion/apps-motion";
import { ServiceDeliverables, ServiceOthers, ServiceQuestions, ServiceQuote, ServiceSteps } from "@/components/services/service-page";
import { ServiceMotion } from "@/components/services/service-motion";
import { serviceJsonLd, serviceMetadata } from "@/components/services/service-route";
import { servicePages } from "@/content/service-pages";

// /services/apps/ (docs/sections/p1b-apps.md): its own page around the real
// screens of the three apps we built, then the shared service sections.
export const metadata = serviceMetadata("apps");

export default function Page() {
  const s = servicePages.apps;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd("apps")).replace(/</g, "\\u003c") }} />
      <ServiceMotion>
        <AppsMotion>
          <AppsHero s={s} />
          <AppsProof />
          <AppsStory />
          <AppsKinds />
          <AppsWall />
          <AppsFeatures />
          <AppsPlatforms />
          <ServiceSteps steps={s.steps} title="Five clear steps, and something in your hands after each" line="No surprises: you know what happens next and what you receive at every step." />
          <ServiceDeliverables s={s} />
          <ServiceQuestions faqs={s.faqs} title="Questions about app development" tool={{ label: "See the apps we built", href: "/work/apps/" }} />
          <ServiceQuote s={s} />
          <ServiceOthers s={s} />
        </AppsMotion>
      </ServiceMotion>
    </>
  );
}
