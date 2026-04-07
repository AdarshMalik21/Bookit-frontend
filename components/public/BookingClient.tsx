"use client";

import { useState } from "react";
import { Service, Schedule, TimeSlot } from "@/types/index";
import TimeSlotPicker from "@/components/public/TimeSlotPicker";
import BookingForm from "@/components/public/BookingForm";

interface BookingClientProps {
    service: Service;
    schedule: Schedule;
}

type BookingStep = "select_slot" | "fill_form";

export default function BookingClient({
    service,
    schedule,
}: BookingClientProps) {
    const [step, setStep] = useState<BookingStep>("select_slot");
    const [selectedDate, setSelectedDate] = useState<string>("");
    const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

    function handleSlotSelect(date: string, slot: TimeSlot): void {
        setSelectedDate(date);
        setSelectedSlot(slot);
    }

    function handleProceed(): void {
        if (!selectedDate || !selectedSlot) return;
        setStep("fill_form");
    }

    function handleBack(): void {
        setStep("select_slot");
    }

    return (
        <div className="bg-white/90 border border-[#f3a829]/25 rounded-2xl p-6 flex flex-col gap-6 shadow-[0_20px_45px_-35px_rgba(118,58,118,0.6)]">

            <div className="flex items-center gap-3">
                <div className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-medium transition-colors ${step === "select_slot"
                        ? "bg-[#df2936] text-white"
                        : "bg-[#fff1f1] text-[#763a76]"
                    }`}>
                    1
                </div>
                <div className="h-px flex-1 bg-[#f3a829]/30" />
                <div className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-medium transition-colors ${step === "fill_form"
                        ? "bg-[#208ec4] text-white"
                        : "bg-[#fff1f1] text-[#763a76]/70"
                    }`}>
                    2
                </div>
            </div>

            <p className="text-xs text-[#763a76]">
                {step === "select_slot"
                    ? "Step 1 — Pick a date and time"
                    : "Step 2 — Enter your details"}
            </p>

            {step === "select_slot" && (
                <>
                    <TimeSlotPicker
                        serviceId={service._id}
                        schedule={schedule}
                        onSlotSelect={handleSlotSelect}
                        selectedDate={selectedDate}
                        selectedSlot={selectedSlot}
                    />

                    <button
                        onClick={handleProceed}
                        disabled={!selectedDate || !selectedSlot}
                        className="w-full bg-[#df2936] text-white py-3 rounded-lg text-sm font-semibold hover:bg-[#b9202a] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        {selectedSlot
                            ? `Continue with ${selectedSlot.startTime} — ${selectedSlot.endTime}`
                            : "Select a date and time to continue"}
                    </button>
                </>
            )}

            {step === "fill_form" && selectedSlot && (
                <BookingForm
                    service={service}
                    selectedDate={selectedDate}
                    selectedSlot={selectedSlot}
                    onBack={handleBack}
                />
            )}

        </div>
    );
}