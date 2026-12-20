import Link from "next/link";
import { LuMails } from "react-icons/lu";
import { PiGithubLogo } from "react-icons/pi";
import { RiLinkedinLine } from "react-icons/ri";
import { navSections } from "../../content/sections";

const social = {
  github: "https://github.com/192Iridium77",
  linkedin: "https://www.linkedin.com/in/matthew-martin0108/",
  email: "mailto:matt.martin0108@gmail.com",
};

export default function Footer() {
  return (
    <footer className="mt-auto bg-[var(--frame-fill)]">
      <div className="site-frame">
        <div className="flex flex-col gap-8 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10 md:py-10">
          <div className="flex items-center gap-4">
            <img
              src="/images/mattmartinlogo.png"
              alt=""
              className="h-9 w-9 object-contain opacity-90"
            />
            <div>
              <p className="font-display text-base text-parchment md:text-lg">
                Matthew Martin
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-ochre/70">
                Portfolio
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {navSections.slice(0, 4).map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-xs uppercase tracking-[0.16em] text-parchment/60 transition hover:text-ochre"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4 text-ochre/80">
            <a
              className="transition hover:text-ochre"
              href={social.github}
              aria-label="GitHub"
            >
              <PiGithubLogo className="h-5 w-5" aria-hidden />
            </a>
            <a
              className="transition hover:text-ochre"
              href={social.linkedin}
              aria-label="LinkedIn"
            >
              <RiLinkedinLine className="h-5 w-5" aria-hidden />
            </a>
            <a
              className="transition hover:text-ochre"
              href={social.email}
              aria-label="Email"
            >
              <LuMails className="h-5 w-5" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
