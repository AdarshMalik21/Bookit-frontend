export const dynamic = "force-dynamic";

import { Service } from "@/types/index";
import Hero from "@/components/public/Hero";
import ServiceCard from "@/components/public/ServiceCard";

async function getServices(): Promise<Service[]> {
  try {
    const res = await fetch(
      `${process.env.API_URL}/services`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch services: ${res.status}`);
    }

    const data: Service[] = await res.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      console.error("getServices error:", error.message);
    }
    return [];
  }
}

export default async function Home() {
  const services: Service[] = await getServices();

  return (
    <main className="pb-20">
      <Hero />

      <section id="services" className="py-20">
        <div className="max-w-6xl mx-auto px-6">

          <div className="mb-10 bg-white/80 border border-[#f3a829]/20 backdrop-blur-sm rounded-2xl p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[#208ec4] font-semibold mb-2">
              Designed For Momentum
            </p>
            <h2 className="text-3xl font-bold text-[#24122a]">
              Our services
            </h2>
            <p className="text-[#6c4f74] text-sm mt-2">
              Choose a session that fits your goals
            </p>
          </div>

          {services.length === 0 ? (
            <p className="text-[#763a76] text-sm">
              No services available right now.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service) => (
                <ServiceCard key={service._id} service={service} />
              ))}
            </div>
          )}

        </div>
      </section>

    </main>
  );
}