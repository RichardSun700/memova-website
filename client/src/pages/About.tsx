import { useEffect } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { aboutCopy, founders } from "@/content/about";
import { APP_STORE_URL } from "@/seo/brandIdentity";
import { useLegalLanguage, withLegalLanguage } from "@/seo/legalLanguage";
import "@/styles/about.css";

const moments = ["08:15", "09:30", "22:30"];

function ProfileLink({
  name,
  label,
  href,
}: {
  name: string;
  label: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} · ${label}`}
    >
      {label}
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

export default function About() {
  const language = useLegalLanguage();
  const copy = aboutCopy[language];
  const demoLink =
    language === "zh"
      ? withLegalLanguage("/#experience", language)
      : "/#experience";

  // React replaces the static snapshot on mount, including any fragment target.
  useEffect(() => {
    const section = window.location.hash.slice(1);
    if (!["mission", "team", "product"].includes(section)) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="memova-home-theme memova-about">
      <SiteHeader current="about" />
      <main className="about-main" data-no-translate>
        <div className="about-intro">
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
          <div className="about-moments" aria-hidden="true">
            {moments.map((time, i) => (
              <div key={time} className="about-print">
                <div className="about-caption">
                  <time>{time}</time>
                  <span>{copy.moments[i]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <section className="about-section" aria-labelledby="mission">
          <h2 id="mission">{copy.missionTitle}</h2>
          <p>{copy.mission}</p>
        </section>
        <section className="about-section" aria-labelledby="team">
          <h2 id="team">{copy.teamTitle}</h2>
          <ul className="about-founders">
            {founders.map(founder => {
              const { name, role } = founder[language];
              return (
                <li key={founder.linkedin}>
                  <h3>{name}</h3>
                  <p>{role}</p>
                  <div className="about-profiles">
                    <ProfileLink
                      name={name}
                      label="LinkedIn"
                      href={founder.linkedin}
                    />
                    {founder.website && (
                      <ProfileLink
                        name={name}
                        label={copy.website}
                        href={founder.website}
                      />
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
        <section className="about-section" aria-labelledby="product">
          <h2 id="product">{copy.productTitle}</h2>
          <div>
            <p>{copy.product}</p>
            <div className="about-actions">
              <a
                className="about-store"
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.store}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a href={demoLink}>
                {copy.demos}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
