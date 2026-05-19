import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  FiArrowRight,
  FiFacebook,
  FiHeadphones,
  FiInstagram,
  FiMail,
  FiMapPin,
  FiPhone,
  FiShield,
  FiYoutube,
} from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";

const footerLinks = [
  {
    title: "Company",
    links: ["50 Years of Sonodyne", "About Sonodyne", "Press", "Work at Sonodyne"],
  },
  {
    title: "Support",
    links: ["Where to Buy", "Register Product", "Tech Support", "Submit Review"],
  },
  {
    title: "Experience",
    links: ["Book a Demo", "Residential Audio", "Partner with Us", "Dealer Zone"],
  },
];

const socialLinks = [
  { label: "Facebook", href: "#", icon: FiFacebook },
  { label: "X Twitter", href: "#", icon: FaXTwitter },
  { label: "Instagram", href: "#", icon: FiInstagram },
  { label: "YouTube", href: "#", icon: FiYoutube },
  { label: "Email", href: "mailto:response@sonodyne.com", icon: FiMail },
];

const contactLinks = [
  { label: "1 800 313 3380", href: "tel:18003133380", icon: FiPhone },
  { label: "response@sonodyne.com", href: "mailto:response@sonodyne.com", icon: FiMail },
  { label: "Engineered in India", href: "#", icon: FiMapPin },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-royal/10 bg-[linear-gradient(150deg,#ffffff_0%,#eef7fb_46%,#dceff7_100%)] text-ink transition-colors dark:border-white/10 dark:bg-[linear-gradient(150deg,#070c0e_0%,#10191c_50%,#17282e_100%)] dark:text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_12%,rgba(0,153,215,.2),transparent_24rem),radial-gradient(circle_at_88%_24%,rgba(63,145,208,.16),transparent_26rem),linear-gradient(90deg,rgba(255,255,255,.76),transparent_44%,rgba(0,153,215,.08))] dark:bg-[radial-gradient(circle_at_12%_12%,rgba(0,153,215,.22),transparent_24rem),radial-gradient(circle_at_88%_24%,rgba(63,145,208,.16),transparent_26rem),linear-gradient(90deg,rgba(255,255,255,.035),transparent_44%,rgba(0,153,215,.1))]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-royal/70 to-transparent" />

      <div className="relative mx-auto w-full max-w-[1450px] px-4 py-12 sm:px-6 md:py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_1.55fr] lg:gap-16">
          <div>
            <Link href="/" aria-label="Sonodyne home" className="inline-flex w-fit items-center">
              <Image
                src="/assets/sonodyne_logo.png"
                alt="Sonodyne"
                width={190}
                height={50}
                className="h-auto w-40 transition duration-300 hover:drop-shadow-[0_12px_26px_rgba(0,153,215,.25)] dark:brightness-0 dark:invert sm:w-48"
              />
            </Link>

            <p className="mt-6 max-w-xl text-base leading-7 text-ink/70 dark:text-white/70">
              Premium audio systems shaped by five decades of acoustic engineering for homes,
              studios, venues, and cinematic listening spaces.
            </p>

            <div className="mt-8 grid gap-5 border-y border-royal/15 py-6 dark:border-white/12 sm:grid-cols-2 lg:max-w-lg">
              <FooterBadge icon={<FiHeadphones />} title="50+ years" text="Acoustic discipline" />
              <FooterBadge icon={<FiShield />} title="Trusted support" text="Guidance after purchase" />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="group inline-flex items-center gap-2 text-sm font-bold text-ink/64 transition duration-300 hover:-translate-y-0.5 hover:text-royal dark:text-white/60 dark:hover:text-electric"
                >
                  <span className="grid h-9 w-9 place-items-center border border-royal/20 text-base text-royal transition group-hover:border-royal group-hover:bg-royal group-hover:text-white dark:border-white/15 dark:text-electric">
                    <Icon />
                  </span>
                  <span className="hidden sm:inline">{label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:border-l lg:border-royal/15 lg:pl-12 dark:lg:border-white/12">
            <div className="grid gap-9 sm:grid-cols-3">
              {footerLinks.map((group) => (
                <FooterColumn key={group.title} title={group.title} items={group.links} />
              ))}
            </div>

            <div className="mt-11 border-t border-royal/15 pt-9 dark:border-white/12">
              <div className="grid gap-7 xl:grid-cols-[.9fr_1.25fr] xl:items-end">
                <div>
                  <p className="section-kicker text-[0.72rem]">Newsletter</p>
                  <h3 className="mt-2 text-2xl font-bold leading-tight text-ink dark:text-white sm:text-3xl">
                    Hear new launches first.
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-ink/62 dark:text-white/62">
                    Product stories, audio notes, and curated updates from Sonodyne.
                  </p>
                </div>

                <form className="flex flex-col gap-3 sm:flex-row">
                  <label className="sr-only" htmlFor="footer-email">
                    Email address
                  </label>
                  <div className="flex min-h-12 flex-1 items-center gap-3 border-b border-royal/25 text-ink/55 transition focus-within:border-royal dark:border-white/20 dark:text-white/60">
                    <FiMail className="shrink-0" />
                    <input
                      id="footer-email"
                      type="email"
                      placeholder="Email address"
                      className="w-full min-w-0 bg-transparent text-sm font-semibold text-ink placeholder:text-ink/42 focus:outline-none dark:text-white dark:placeholder:text-white/42"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 border border-ink px-6 text-sm font-extrabold text-ink transition hover:-translate-y-0.5 hover:border-royal hover:bg-royal hover:text-white dark:border-white/70 dark:text-white dark:hover:border-royal dark:hover:bg-royal"
                  >
                    Subscribe <FiArrowRight />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-8 border-y border-royal/15 py-8 dark:border-white/12 md:grid-cols-[1.15fr_.85fr] md:items-center">
          <div className="grid gap-5 sm:grid-cols-3">
            {contactLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                className="group flex min-h-12 items-center gap-3 text-sm font-bold text-ink/72 transition hover:-translate-y-0.5 hover:text-royal dark:text-white/66 dark:hover:text-electric"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center border border-royal/20 text-royal transition group-hover:border-royal group-hover:bg-royal group-hover:text-white dark:border-white/15 dark:text-electric">
                  <Icon />
                </span>
                <span className="min-w-0 break-words">{label}</span>
              </a>
            ))}
          </div>

          <div className="flex items-center md:justify-end">
            <div className="relative h-20 w-56 overflow-visible sm:h-24 sm:w-64">
              <Image
                src="/assets/made-in-india-black.png"
                alt="Made in India since 1970"
                fill
                sizes="(min-width: 640px) 256px, 224px"
                className="object-contain object-left dark:hidden md:object-right"
              />
              <Image
                src="/assets/made-in-india-white.png"
                alt="Made in India since 1970"
                fill
                sizes="(min-width: 640px) 256px, 224px"
                className="hidden object-contain object-left dark:block md:object-right"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-xs font-semibold text-ink/52 dark:text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>(c) 2026 Sonodyne. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="#" className="transition hover:text-royal">Privacy Policy</a>
            <a href="#" className="transition hover:text-royal">Terms of Service</a>
            <a href="#" className="transition hover:text-royal">Cookie Preferences</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <FooterHeading>{title}</FooterHeading>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item}>
            <a
              href="#"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ink/66 transition hover:text-royal dark:text-white/64 dark:hover:text-electric"
            >
              <span className="h-px w-0 bg-royal transition-all duration-300 group-hover:w-4" />
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterBadge({
  icon,
  title,
  text,
}: {
  icon: ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-11 w-11 shrink-0 place-items-center bg-royal text-lg text-white shadow-glow">
        {icon}
      </span>
      <span>
        <span className="block text-sm font-extrabold text-ink dark:text-white">{title}</span>
        <span className="mt-1 block text-xs font-semibold text-ink/52 dark:text-white/48">
          {text}
        </span>
      </span>
    </div>
  );
}

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-royal dark:text-electric">
      {children}
      <span className="mt-3 block h-px w-8 bg-gradient-to-r from-royal to-transparent dark:from-electric" />
    </h3>
  );
}
