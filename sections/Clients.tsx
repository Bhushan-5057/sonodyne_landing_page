import Image from "next/image";
import { clientLogos } from "@/constants/site";

export function Clients() {
  const logos = [...clientLogos, ...clientLogos];

  return (
    <section
      id="clients"
      className="overflow-hidden bg-white py-20 transition-colors dark:bg-[#101719] md:py-28"
    >
      <div className="container-premium">
        <p className="section-kicker">
          NOW PLAYING AT
        </p>

        <div className="relative mt-14 overflow-hidden">
          <div className="client-track flex w-max items-center gap-2 md:gap-4 lg:gap-6">
            {logos.map((logo, index) => (
              <div
                key={`${logo}-${index}`}
                className="
                  relative
                  flex
                  h-36
                  w-56
                  sm:h-40
                  sm:w-64
                  md:h-44
                  md:w-72
                  lg:h-48
                  lg:w-80
                  shrink-0
                  items-center
                  justify-center
                  overflow-hidden
                  rounded-xl
                  bg-white
                  p-1
                  transition-all
                  duration-500
                  hover:scale-105
                "
              >
                <Image
                  src={logo}
                  alt={`Client ${index + 1}`}
                  width={500}
                  height={240}
                  className="
                    h-full
                    w-full
                    object-contain
                    transition-all
                    duration-500
                    hover:grayscale-0
                    hover:opacity-100
                  "
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
