export const dynamic = "force-dynamic";

import Link from "next/link";
import { cookies } from "next/headers";
import { Booking } from "@/types/index";

interface PageProps {
    searchParams: Promise<{ bookingId?: string }>;
}

async function getBooking(id: string): Promise<Booking | null> {
    try {
        const res = await fetch(
            `${process.env.API_URL}/bookings/public/${id}`,
            { cache: "no-store" }
        );

        if (!res.ok) return null;

        const data: Booking = await res.json();
        return data;
    } catch {
        return null;
    }
}

async function getCachedBooking(id: string): Promise<Booking | null> {
    try {
        const cookieStore = await cookies();
        const cached = cookieStore.get("bookit_last_booking")?.value;

        if (!cached) return null;

        const booking = JSON.parse(decodeURIComponent(cached)) as Booking;
        if (booking._id !== id) return null;

        return booking;
    } catch {
        return null;
    }
}

export default async function ConfirmationPage({ searchParams }: PageProps) {
    const { bookingId } = await searchParams;

    if (!bookingId) {
        return (
            <main className="min-h-screen flex items-center justify-center px-6">
                <div className="text-center flex flex-col gap-4">
                    <p className="text-[#763a76] text-sm">
                        No booking found.
                    </p>
                    <Link
                        href="/"
                        className="text-sm text-[#208ec4] hover:text-[#176b95]"
                    >
                        Back to home
                    </Link>
                </div>
            </main>
        );
    }

    const booking = (await getCachedBooking(bookingId)) ?? (await getBooking(bookingId));

    if (!booking) {
        return (
            <main className="min-h-screen flex items-center justify-center px-6">
                <div className="text-center flex flex-col gap-4">
                    <p className="text-[#763a76] text-sm">
                        Booking not found.
                    </p>
                    <Link
                        href="/"
                        className="text-sm text-[#208ec4] hover:text-[#176b95]"
                    >
                        Back to home
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[linear-gradient(160deg,#fff1f1_0%,#ffffff_70%,#f3ecfb_100%)] flex items-center justify-center px-6">
            <div className="w-full max-w-md flex flex-col gap-6">

                <div className="bg-white/95 border border-[#f3a829]/25 rounded-2xl p-8 flex flex-col gap-6 shadow-[0_24px_55px_-32px_rgba(32,142,196,0.55)]">

                    <div className="flex flex-col items-center gap-3 text-center">
                        <div className="w-14 h-14 bg-[#fff1f1] rounded-full flex items-center justify-center">
                            <svg
                                width="28"
                                height="28"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#208ec4"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-[#24122a]">
                                Booking confirmed
                            </h1>
                            <p className="text-[#763a76] text-sm mt-1">
                                Check your email for confirmation details
                            </p>
                        </div>
                    </div>

                    <div className="bg-[#fff1f1] rounded-xl p-4 flex flex-col gap-3 border border-[#f3a829]/25">
                        <div className="flex justify-between text-sm">
                            <span className="text-[#763a76]">Service</span>
                            <span className="text-[#24122a] font-medium">
                                {booking.serviceName}
                            </span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-[#763a76]">Date</span>
                            <span className="text-[#24122a] font-medium">
                                {booking.date}
                            </span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-[#763a76]">Time</span>
                            <span className="text-[#24122a] font-medium">
                                {booking.startTime} — {booking.endTime}
                            </span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-[#763a76]">Name</span>
                            <span className="text-[#24122a] font-medium">
                                {booking.customerName}
                            </span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-[#763a76]">Email</span>
                            <span className="text-[#24122a] font-medium">
                                {booking.customerEmail}
                            </span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-[#763a76]">Status</span>
                            <span className="text-xs bg-[#f3a829] text-[#24122a] px-2 py-0.5 rounded-full font-semibold">
                                {booking.status}
                            </span>
                        </div>
                    </div>

                    <p className="text-xs text-[#763a76] text-center leading-relaxed">
                        Need to reschedule? Contact your trainer directly.
                        We will send updates to your email.
                    </p>

                </div>

                <Link
                    href="/"
                    className="text-center text-sm text-[#763a76] hover:text-[#df2936] transition-colors"
                >
                    Back to home
                </Link>

            </div>
        </main>
    );
}