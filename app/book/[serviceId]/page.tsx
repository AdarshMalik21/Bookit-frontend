export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import { Service, Schedule } from "@/types/index";
import BookingClient from "@/components/public/BookingClient";

interface PageProps {
    params: Promise<{ serviceId: string }>;
}

async function getService(id: string): Promise<Service | null> {
    try {
        const res = await fetch(
            `${process.env.API_URL}/services/${id}`,
            { cache: "no-store" }
        );

        if (!res.ok) return null;

        const data: Service = await res.json();
        return data;
    } catch {
        return null;
    }
}

async function getSchedule(): Promise<Schedule | null> {
    try {
        const res = await fetch(
            `${process.env.API_URL}/schedule`,
            { cache: "no-store" }
        );

        if (!res.ok) return null;

        const data: Schedule = await res.json();
        return data;
    } catch {
        return null;
    }
}

export default async function BookPage({ params }: PageProps) {
    const { serviceId } = await params;

    const [service, schedule] = await Promise.all([
        getService(serviceId),
        getSchedule(),
    ]);

    if (!service) {
        notFound();
    }

    if (!schedule) {
        return (
            <main className="min-h-screen flex items-center justify-center">
                <p className="text-stone-400 text-sm">
                    Schedule not available. Please try again later.
                </p>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[linear-gradient(160deg,#fff1f1_0%,#ffffff_60%,#f4ebfb_100%)]">
            <div className="max-w-4xl mx-auto px-6 py-16">

                <div className="mb-10">
                    <a
                        href="/"
                        className="text-sm text-[#763a76] hover:text-[#df2936] transition-colors"
                    >
                        Back to services
                    </a>
                </div>

                <div className="grid md:grid-cols-2 gap-10 items-start">

                    <div className="flex flex-col gap-6">
                        <img
                            src={service.image}
                            alt={service.name}
                            className="w-full h-64 object-cover rounded-2xl shadow-[0_24px_50px_-32px_rgba(32,142,196,0.55)]"
                        />
                        <div>
                            <h1 className="text-2xl font-bold text-[#24122a]">
                                {service.name}
                            </h1>
                            <p className="text-[#6c4f74] text-sm mt-2 leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                        <div className="flex flex-col gap-2 text-sm rounded-xl bg-white/85 border border-[#f3a829]/20 p-4">
                            <div className="flex justify-between py-2 border-b border-[#fff1f1]">
                                <span className="text-[#763a76]">Duration</span>
                                <span className="text-[#24122a] font-medium">
                                    {service.duration} minutes
                                </span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-[#fff1f1]">
                                <span className="text-[#763a76]">Price</span>
                                <span className="text-[#24122a] font-medium">
                                    ₹{service.price.toLocaleString("en-IN")}
                                </span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-[#fff1f1]">
                                <span className="text-[#763a76]">Category</span>
                                <span className="text-[#24122a] font-medium">
                                    {service.category}
                                </span>
                            </div>
                        </div>
                    </div>

                    <BookingClient service={service} schedule={schedule} />

                </div>

            </div>
        </main>
    );
}