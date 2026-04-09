"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Service, TimeSlot, Booking, BookingFormData, SubmitStatus } from "@/types/index";
import { createBooking } from "@/lib/api";

interface BookingFormProps {
    service: Service;
    selectedDate: string;
    selectedSlot: TimeSlot;
    onBack: () => void;
}

const EMPTY_FORM = {
    customerName: "",
    customerPhone: "",
    customerEmail: "",
};

export default function BookingForm({
    service,
    selectedDate,
    selectedSlot,
    onBack,
}: BookingFormProps) {
    const router = useRouter();
    const [form, setForm] = useState(EMPTY_FORM);
    const [status, setStatus] = useState<SubmitStatus>("idle");
    const [errorMessage, setErrorMessage] = useState<string>("");

    function handleChange(e: ChangeEvent<HTMLInputElement>): void {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
        e.preventDefault();
        setStatus("loading");
        setErrorMessage("");

        const bookingData: BookingFormData = {
            serviceId: service._id,
            customerName: form.customerName,
            customerPhone: form.customerPhone,
            customerEmail: form.customerEmail,
            date: selectedDate,
            startTime: selectedSlot.startTime,
            endTime: selectedSlot.endTime,
        };

        try {
            const saved = await createBooking(bookingData);
            const booking = saved;

            document.cookie = `bookit_last_booking=${encodeURIComponent(
                JSON.stringify(booking)
            )}; path=/; max-age=300; samesite=lax`;

            setStatus("success");
            router.push(`/confirmation?bookingId=${booking._id}`);
        } catch (error) {
            if (error instanceof Error) {
                setErrorMessage(error.message);
            } else {
                setErrorMessage("Something went wrong. Please try again.");
            }
            setStatus("error");
        }
    }

    const isLoading: boolean = status === "loading";

    return (
        <div className="flex flex-col gap-6">

            <div className="bg-[#fff1f1] border border-[#f3a829]/35 rounded-xl p-4">
                <p className="text-xs text-[#763a76] font-semibold mb-2">
                    Your selection
                </p>
                <div className="flex flex-col gap-1 text-sm">
                    <div className="flex justify-between">
                        <span className="text-[#763a76]">Service</span>
                        <span className="text-[#24122a] font-medium">
                            {service.name}
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-[#763a76]">Date</span>
                        <span className="text-[#24122a] font-medium">
                            {selectedDate}
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-[#763a76]">Time</span>
                        <span className="text-[#24122a] font-medium">
                            {selectedSlot.startTime} — {selectedSlot.endTime}
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-[#763a76]">Price</span>
                        <span className="text-[#24122a] font-medium">
                            ₹{service.price.toLocaleString("en-IN")}
                        </span>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-[#763a76]">
                        Full name
                    </label>
                    <input
                        type="text"
                        name="customerName"
                        required
                        placeholder="Your full name"
                        value={form.customerName}
                        onChange={handleChange}
                        disabled={isLoading}
                        className="border border-[#f3a829]/35 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#208ec4] disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-[#763a76]">
                        Phone number
                    </label>
                    <input
                        type="tel"
                        name="customerPhone"
                        required
                        placeholder="+91 98765 43210"
                        value={form.customerPhone}
                        onChange={handleChange}
                        disabled={isLoading}
                        className="border border-[#f3a829]/35 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#208ec4] disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-[#763a76]">
                        Email address
                    </label>
                    <input
                        type="email"
                        name="customerEmail"
                        required
                        placeholder="you@example.com"
                        value={form.customerEmail}
                        onChange={handleChange}
                        disabled={isLoading}
                        className="border border-[#f3a829]/35 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#208ec4] disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                    <p className="text-xs text-[#763a76]">
                        Confirmation will be sent to this email
                    </p>
                </div>

                {status === "error" && (
                    <p className="text-sm text-red-500">{errorMessage}</p>
                )}

                <div className="flex gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onBack}
                        disabled={isLoading}
                        className="flex-1 border border-[#763a76]/40 text-[#763a76] py-3 rounded-lg text-sm hover:border-[#763a76] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Back
                    </button>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="flex-1 bg-[#208ec4] text-white py-3 rounded-lg text-sm font-semibold hover:bg-[#176b95] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {isLoading ? "Confirming..." : "Confirm booking"}
                    </button>
                </div>

            </form>

        </div>
    );
}