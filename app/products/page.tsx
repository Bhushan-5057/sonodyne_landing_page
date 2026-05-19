import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiBox, FiLayers, FiMapPin, FiRadio } from "react-icons/fi";
import { Navbar } from "@/components/Navbar";
import { MotionReveal } from "@/components/MotionReveal";
import { Footer } from "@/layouts/Footer";
import { productCatalog, productCategories } from "@/lib/products";

const sonodyneNotes = [
  {
    title: "Residential intent",
    body: "Sonodyne describes its residential range as high-fidelity home audio for music and cinema, with performance across personal audio and high-power theatre systems.",
    icon: FiRadio,
  },
  {
    title: "Indian engineering",
    body: "The brand notes R&D and manufacturing facilities in Mumbai and Kolkata, shaping products for homes, studios, venues, and installed spaces.",
    icon: FiMapPin,
  },
  {
    title: "Complete families",
    body: "The range spans wireless systems, speakers, soundbars, subwoofers, and amplifiers, so a customer can build from a single-room setup to a serious theatre.",
    icon: FiLayers,
  },
];

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main>
        <section id="home" className="relative min-h-[88dvh] overflow-hidden bg-frost pt-24 dark:bg-[#101719]">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,.98),rgba(245,250,253,.86),rgba(255,255,255,.94))] dark:bg-[linear-gradient(180deg,rgba(15,21,23,.96),rgba(15,21,23,.84),rgba(15,21,23,.94))]" />
          <div className="absolute inset-0 bg-radial-blue opacity-90" />

          <div className="container-premium relative z-10 flex min-h-[calc(88dvh-6rem)] items-center py-10 md:py-12">
            <div className="mx-auto grid w-full max-w-6xl items-center gap-8 text-center lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:text-left">
              <MotionReveal className="w-full">
              <div className="mx-auto max-w-2xl lg:mx-0">
                <p className="inline-flex rounded-full border border-royal/20 bg-white/75 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-royal shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:text-white sm:text-sm">
                  Sonodyne Residential
                </p>
                <h1 className="mx-auto mt-6 max-w-xl text-[clamp(2rem,3.7vw,3.45rem)] font-bold leading-[1.06] text-ink dark:text-white lg:mx-0">
                  Cinema-ready audio for modern homes.
                </h1>
                <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-ink/70 dark:text-white/70 md:text-lg lg:mx-0">
                  Explore soundbars, wireless systems, and room-filling Sonodyne products.
                </p>
                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                  <a href="#product-list" className="premium-button bg-royal text-white shadow-glow hover:bg-electric">
                    View Products <FiArrowRight />
                  </a>
                  <Link href="/" className="premium-button border border-royal/20 bg-white/80 text-ink shadow-sm backdrop-blur-xl hover:border-royal/60 hover:bg-white hover:text-royal dark:border-white/12 dark:bg-white/10 dark:text-white">
                    Back Home
                  </Link>
                </div>
              </div>
              </MotionReveal>

              <MotionReveal delay={0.14} className="relative mx-auto w-full max-w-[680px]">
              <div className="absolute left-1/2 top-1/2 h-[64%] w-[74%] -translate-x-1/2 -translate-y-1/2 bg-royal/18 blur-3xl dark:bg-royal/22" />
              <div className="relative mx-auto aspect-[1.38/1] w-full">
                <Image
                  src="/assets/sonodyne6.png"
                  alt="Sonodyne SAMA soundbar with wireless subwoofer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 56vw"
                  className="object-contain object-center drop-shadow-[0_36px_80px_rgba(0,0,0,.18)] dark:drop-shadow-[0_36px_90px_rgba(0,0,0,.42)]"
                />
              </div>
              </MotionReveal>
            </div>
          </div>
        </section>

        <section id="product-list" className="bg-white py-20 dark:bg-[#101719] md:py-28">
          <div className="container-premium">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-kicker">Product Listing</p>
                <h2 className="section-title max-w-3xl">Residential range from the navigation dropdown.</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {productCategories.map((category) => (
                  <span key={category} className="rounded-full border border-royal/16 bg-frost px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-royal dark:border-white/10 dark:bg-white/10 dark:text-white">
                    {category}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {productCatalog.map((product) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  className="group overflow-hidden border border-ink/8 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-royal/50 dark:border-white/10 dark:bg-white/[0.06]"
                >
                  <div className="relative aspect-[1.35/1] overflow-hidden bg-frost dark:bg-black/20">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-royal">
                      {product.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-black uppercase tracking-[0.08em] text-ink dark:text-white">
                          {product.name}
                        </h3>
                        <p className="mt-2 text-sm font-semibold text-ink/60 dark:text-white/60">
                          {product.subtitle}
                        </p>
                      </div>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-royal text-white transition group-hover:bg-electric">
                        <FiArrowRight />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-frost py-20 dark:bg-[#151f22] md:py-28">
          <div className="container-premium">
            <div className="max-w-3xl">
              <p className="section-kicker">Sonodyne Excellence</p>
              <h2 className="section-title">Built around sound first, then shaped for real rooms.</h2>
              <p className="mt-5 text-base leading-8 text-ink/68 dark:text-white/68 md:text-lg">
                Sonodyne&apos;s public product language centers on fidelity, adequate amplifier headroom, clean preamplification, and high quality transducers. The result is a range that can feel technical on paper but practical in the home: clear dialogue, controlled bass, simple installation, and finishes that sit comfortably in modern interiors.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {sonodyneNotes.map(({ title, body, icon: Icon }) => (
                <article key={title} className="border border-royal/12 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/[0.06]">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-royal text-xl text-white">
                    <Icon />
                  </span>
                  <h3 className="mt-5 text-lg font-black text-ink dark:text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink/66 dark:text-white/66">{body}</p>
                </article>
              ))}
            </div>

            <div className="mt-10 border border-royal/14 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/[0.06] md:p-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-royal">Product universe</p>
                  <h3 className="mt-2 text-2xl font-black text-ink dark:text-white">From a single wireless speaker to an Atmos theatre.</h3>
                </div>
                <div className="flex items-center gap-3 text-sm font-bold text-ink/70 dark:text-white/70">
                  <FiBox className="text-royal" />
                  Residential, studio, install, live, and cinema categories
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
