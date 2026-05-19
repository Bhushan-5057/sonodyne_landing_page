import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiCheck, FiPackage, FiRadio, FiZap } from "react-icons/fi";
import { Navbar } from "@/components/Navbar";
import { MotionReveal } from "@/components/MotionReveal";
import { Footer } from "@/layouts/Footer";
import { getProductBySlug, productCatalog } from "@/lib/products";

type ProductDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return productCatalog.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | Sonodyne",
    };
  }

  return {
    title: `${product.name} | Sonodyne Product Details`,
    description: product.description,
    openGraph: {
      title: `${product.name} | Sonodyne`,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const featuredSpecs = product.specs.slice(0, 4);

  return (
    <>
      <Navbar />
      <main>
        <section id="home" className="relative overflow-hidden bg-frost pt-24 dark:bg-[#101719]">
          <div className="absolute inset-0 bg-radial-blue opacity-90" />
          <div className="container-premium relative z-10 grid min-h-[86dvh] items-center gap-12 py-14 lg:grid-cols-[0.92fr_1.08fr]">
            <MotionReveal>
              <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
                <div className="flex flex-col items-center gap-4 lg:items-start">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-royal transition hover:text-electric"
                  >
                    <FiArrowLeft />
                    Products
                  </Link>

                  <p className="inline-flex rounded-full border border-royal/20 bg-white/75 px-4 py-2 text-sm font-bold uppercase tracking-[0.18em] text-royal shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:text-white">
                    {product.badge}
                  </p>
                </div>
                <h1 className="mt-7 text-[clamp(2.50rem,6vw,4.6rem)] font-black uppercase leading-[0.94] tracking-[0.08em] text-ink dark:text-white">
                  {product.name}
                </h1>
                <h2 className="mt-5 text-xl font-bold text-royal md:text-2xl">{product.subtitle}</h2>
                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-ink/72 dark:text-white/72 md:text-lg lg:mx-0">
                  {product.description}
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                  {product.price ? (
                    <span className="rounded-full bg-ink px-5 py-3 text-sm font-black uppercase tracking-[0.12em] text-white dark:bg-white dark:text-ink">
                      {product.price}
                    </span>
                  ) : null}
                  <span className="rounded-full border border-royal/20 bg-white/80 px-5 py-3 text-sm font-black uppercase tracking-[0.12em] text-royal dark:border-white/10 dark:bg-white/10 dark:text-white">
                    {product.category}
                  </span>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.14} className="relative mx-auto w-full max-w-[720px]">
              <div className="absolute inset-8 bg-royal/20 blur-3xl" />
              <div className="relative aspect-[1.08/1] overflow-hidden border border-royal/12 bg-white shadow-soft dark:border-white/10 dark:bg-white/[0.06]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 50vw"
                  className="object-cover"
                />
              </div>
            </MotionReveal>
          </div>
        </section>

        <section className="bg-white py-16 dark:bg-[#101719] md:py-24">
          <div className="container-premium grid gap-5 md:grid-cols-4">
            {featuredSpecs.map((spec) => (
              <article key={spec.label} className="border border-ink/8 bg-frost p-5 dark:border-white/10 dark:bg-white/[0.06]">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-royal">{spec.label}</p>
                <p className="mt-3 text-sm font-bold leading-6 text-ink dark:text-white">{spec.value}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-frost py-20 dark:bg-[#151f22] md:py-28">
          <div className="container-premium grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="section-kicker">Highlights</p>
              <h2 className="section-title">What this product is built to do.</h2>
              <div className="mt-8 grid gap-4">
                {product.highlights.map((highlight) => (
                  <div key={highlight} className="flex gap-3 text-ink/76 dark:text-white/76">
                    <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-royal text-white">
                      <FiCheck />
                    </span>
                    <span className="leading-7">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-royal/12 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/[0.06] md:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-royal text-white">
                  <FiRadio />
                </span>
                <h2 className="text-2xl font-black text-ink dark:text-white">Technical Specifications</h2>
              </div>
              <div className="mt-7 grid gap-4">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="grid gap-2 border-b border-ink/8 pb-4 last:border-b-0 last:pb-0 dark:border-white/10 md:grid-cols-[0.38fr_0.62fr]">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-royal">{spec.label}</p>
                    <p className="text-sm font-semibold leading-6 text-ink/78 dark:text-white/78">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 dark:bg-[#101719] md:py-28">
          <div className="container-premium grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="section-kicker">In The Box</p>
              <h2 className="section-title">Ready for setup.</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {product.inTheBox.map((item) => (
                <div key={item} className="flex items-center gap-3 border border-ink/8 bg-frost px-4 py-3 text-sm font-bold text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
                  <FiPackage className="shrink-0 text-royal" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {product.comparison ? (
          <section className="bg-frost py-20 dark:bg-[#151f22] md:py-28">
            <div className="container-premium">
              <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="section-kicker">Comparison</p>
                  <h2 className="section-title">SAMA 7000 against familiar 5.1.2 systems.</h2>
                </div>
                <div className="flex items-center gap-2 text-sm font-bold text-ink/70 dark:text-white/70">
                  <FiZap className="text-royal" />
                  Data adapted from the supplied product information sheet.
                </div>
              </div>

              <div className="mt-9 overflow-x-auto border border-royal/12 bg-white shadow-soft dark:border-white/10 dark:bg-white/[0.06]">
                <table className="min-w-[980px] w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-ink/10 bg-ink text-white dark:border-white/10">
                      {["Product", "MRP", "Frequency", "Channels", "Interface", "Dimensions", "Weight"].map((heading) => (
                        <th key={heading} className="px-4 py-4 font-black uppercase tracking-[0.12em]">
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {product.comparison.map((item) => (
                      <tr key={item.name} className="border-b border-ink/8 last:border-b-0 dark:border-white/10">
                        <td className="px-4 py-4 font-black text-ink dark:text-white">{item.name}</td>
                        <td className="px-4 py-4 text-ink/72 dark:text-white/72">{item.mrp}</td>
                        <td className="px-4 py-4 text-ink/72 dark:text-white/72">{item.frequency}</td>
                        <td className="px-4 py-4 text-ink/72 dark:text-white/72">{item.channels}</td>
                        <td className="px-4 py-4 text-ink/72 dark:text-white/72">{item.interface}</td>
                        <td className="px-4 py-4 text-ink/72 dark:text-white/72">{item.dimensions}</td>
                        <td className="px-4 py-4 text-ink/72 dark:text-white/72">{item.weight}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
    </>
  );
}
