import CTA from "./CTA";
import { contactEmail } from "../contact";
import { useState, useEffect } from "react";
import { fetchProfile, Profile } from "../services/service";

const portraits = ["/portrait.jpg", "/animated-profilex.png"];

function Hero() {
  const [portrait, setPortrait] = useState(0);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    fetchProfile()
      .then(({ data }) => {
        if (data) setProfile(data);
      })
      .catch(() => {});
  }, []);

  // Shows the second portrait once; after that it only changes on click.
  useEffect(() => {
    const timer = setTimeout(() => setPortrait(1), 5000);
    return () => clearTimeout(timer);
  }, []);

  const socialLinks = [
    { name: "LinkedIn", href: profile?.linkedin_url },
    { name: "Github", href: profile?.github_url },
    { name: "Twitter", href: profile?.twitter_url },
    { name: "View Resume", href: profile?.resume_url },
  ].filter(({ href }) => href);

  return (
    <section id="hero" className="grid gap-8 md:grid-cols-[1fr_auto] md:gap-16 md:items-end pt-12 pb-16 md:pt-28 md:pb-24">
      <div className="md:order-last">
        <button
          type="button"
          aria-label="profile"
          onClick={() => setPortrait((current) => 1 - current)}
          className="relative block size-28 md:size-56 lg:size-72 overflow-hidden rounded-sm bg-surface cursor-pointer"
        >
          {portraits.map((src, index) => (
            <img
              key={src}
              src={src}
              alt=""
              className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${
                portrait === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </button>
      </div>

      <div>
        <h1 className="text-[clamp(2.5rem,7vw,5rem)] leading-[1.02] font-medium tracking-[-0.04em]">
          <span className="text-secondary">Hello, I'm</span>{" "}
          <span className="block">{profile?.name ?? "Naman Sethi"}</span>
        </h1>
        {/* Minimum heights hold the space while the profile loads. */}
        <p className="mt-6 max-w-[54ch] min-h-[7.5rem] sm:min-h-[5.5rem] text-lg leading-relaxed text-secondary">
          {profile?.tagline}
        </p>
        <div className="mt-8">
          <CTA text="Contact Me!" email={profile?.email || contactEmail} />
        </div>
        <div className="mt-10 flex flex-wrap items-baseline gap-x-6 min-h-11">
          {socialLinks.map(({ name, href }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="text-link inline-block py-2">
              {name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
