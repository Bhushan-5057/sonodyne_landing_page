import Image from "next/image";
import type { ReactNode } from "react";
import { FiArrowRight, FiFacebook, FiInstagram, FiMail, FiMapPin, FiPhone, FiYoutube } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";

const about = ["50 Years of Sonodyne", "Privacy Policy", "Work at Sonodyne", "Press"];
const support = ["Where to Buy", "Register Your Product", "Partner with Us", "Tech Support", "Demo", "Submit Review"];

export function Footer() {
  return (
    <footer className="bg-black py-10 text-white md:py-12">
      <div className="mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-9 sm:flex-row sm:items-center sm:justify-between">
          <a href="#home" aria-label="Sonodyne home" className="group inline-flex w-fit items-center">
            <Image
              src="/assets/sonodyne_logo.png"
              alt="Sonodyne"
              width={180}
              height={48}
              className="h-auto w-40 brightness-0 invert transition group-hover:drop-shadow-[0_8px_20px_rgba(63,145,208,.45)]"
            />
          </a>

          <div className="flex flex-wrap items-center gap-3 sm:justify-end">
            {[FiFacebook, FaXTwitter, FiInstagram, FiYoutube, FiMail].map((Icon, index) => (
              <a key={index} href="#" aria-label="Social link" className="grid h-11 w-11 place-items-center rounded-full border border-white/18 bg-white/5 text-base text-white transition hover:-translate-y-1 hover:border-electric hover:bg-electric hover:shadow-[0_18px_36px_rgba(63,145,208,.25)]">
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-11 py-12 md:grid-cols-2 lg:grid-cols-[1fr_1.05fr_2.25fr_1.65fr] lg:gap-16">
          <FooterColumn title="ABOUT US" items={about} />
          <FooterColumn title="SUPPORT" items={support} />

          <div>
            <FooterHeading>SUBSCRIBE TO OUR NEWSLETTER</FooterHeading>
            <form className="mt-8 flex max-w-xl flex-col gap-4 sm:flex-row">
              <label className="sr-only" htmlFor="footer-email">Email address</label>
              <div className="flex min-h-12 flex-1 items-center rounded-full border border-white/14 bg-white/[0.06] px-5 transition focus-within:border-electric">
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Your e-mail..."
                  className="w-full bg-transparent text-sm font-semibold text-white placeholder:text-white/44 focus:outline-none"
                />
              </div>
              <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-white px-7 py-3 text-sm font-bold text-black transition hover:-translate-y-0.5 hover:bg-electric hover:text-white hover:shadow-[0_18px_36px_rgba(63,145,208,.25)]">
                Subscribe <FiArrowRight />
              </button>
            </form>
            <p className="mt-4 max-w-md text-xs leading-6 text-white/52">
              This site is protected by reCAPTCHA and the Google{" "}
              <a href="#" className="text-electric transition hover:text-white">Privacy Policy</a>{" "}
              and{" "}
              <a href="#" className="text-electric transition hover:text-white">Terms of Service</a>{" "}
              apply.
            </p>
          </div>

          <div>
            <FooterHeading>CONNECT WITH US</FooterHeading>
            <div className="mt-8 space-y-4">
              <p className="flex items-center gap-3 text-sm font-semibold text-white"><FiPhone className="text-electric" /> 1 800 313 3380</p>
              <p className="flex items-center gap-3 text-sm font-semibold text-white"><FiMail className="text-electric" /> response@sonodyne.com</p>
              <p className="flex items-start gap-3 text-sm font-semibold leading-6 text-white/78"><FiMapPin className="mt-1 text-electric" /> Engineered in India for homes, studios, venues, and cinematic spaces.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8 border-t border-white/10 pt-9 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-4">
            <FooterHeading>DEALER ZONE</FooterHeading>
            <a href="#" className="inline-flex items-center gap-2 text-sm font-bold text-white/72 transition hover:text-electric">
              Become a Sonodyne partner <FiArrowRight />
            </a>
          </div>
          <Image
            src="https://www.sonodyne.com/assest_frontend/template2/images/made-in-india-white.png"
            alt="Made in India since 1970"
            width={220}
            height={68}
            className="h-auto w-44 sm:w-48"
          />
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs font-semibold text-white/44 sm:flex-row sm:items-center sm:justify-between">
          <p>(c) 2026 Sonodyne. All rights reserved.</p>
          <p>Premium audio, crafted with five decades of acoustic discipline.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <FooterHeading>{title}</FooterHeading>
      <ul className="mt-8 space-y-3">
        {items.map((item) => (
          <li key={item}>
            <a href="#" className="inline-flex text-sm font-semibold text-white/72 transition hover:translate-x-1 hover:text-electric">{item}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-sm font-extrabold uppercase tracking-[0.28em] text-electric">
      {children}
      <span className="mt-2 block h-px w-5 bg-white/80" />
    </h3>
  );
}
