"use client";

import { useState, useEffect } from "react";
import { format, addDays, startOfDay } from "date-fns";
import { Schedule, TimeSlot } from "@/types/index";
import { getAvailableSlots } from "@/lib/api";

interface TimeSlotPickerProps {
    serviceId: string;
    schedule: Schedule;
    onSlotSelect: (date: string, slot: TimeSlot) => void;
    selectedDate: string;
    selectedSlot: TimeSlot | null;
}

const DAYS_TO_SHOW = 14;

const DAY_LABELS: Record<string, string> = {
    Monday: "Mon",
    Tuesday: "Tue",
    Wednesday: "Wed",
    Thursday: "Thu",
    Friday: "Fri",
    Saturday: "Sat",
    Sunday: "Sun",
};

export default function TimeSlotPicker({
    serviceId,
    schedule,
    onSlotSelect,
    selectedDate,
    selectedSlot,
}: TimeSlotPickerProps) {
    const [slots, setSlots] = useState<TimeSlot[]>([]);
    const [loadingSlots, setLoadingSlots] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string>("");

    const today = startOfDay(new Date());

    const availableDates: Date[] = Array.from(
        { length: DAYS_TO_SHOW },
        (_, i) => addDays(today, i)
    ).filter((date) => {
        const dayName = format(date, "EEEE");
        const dateStr = format(date, "yyyy-MM-dd");
        const isWorkingDay = schedule.workingDays.includes(dayName as never);
        const isDayOff = schedule.daysOff.includes(dateStr);
        return isWorkingDay && !isDayOff;
    });

    useEffect(() => {
        if (!selectedDate) return;

        async function fetchSlots(): Promise<void> {
            setLoadingSlots(true);
            setErrorMessage("");
            setSlots([]);
            try {
                const data = await getAvailableSlots(selectedDate, serviceId);
                setSlots(data as unknown as TimeSlot[]);
            } catch (error) {
                if (error instanceof Error) {
                    setErrorMessage(error.message);
                } else {
                    setErrorMessage("Failed to load slots");
                }
            } finally {
                setLoadingSlots(false);
            }
        }

        fetchSlots();
    }, [selectedDate, serviceId]);

    function handleDateSelect(date: Date): void {
        const dateStr = format(date, "yyyy-MM-dd");
        onSlotSelect(dateStr, null as unknown as TimeSlot);
        setSlots([]);
    }

    function handleSlotSelect(slot: TimeSlot): void {
        if (!slot.isAvailable) return;
        onSlotSelect(selectedDate, slot);
    }

    const availableSlots = slots.filter((s) => s.isAvailable);
    const unavailableSlots = slots.filter((s) => !s.isAvailable);

    return (
        <div className="flex flex-col gap-6">

            <div>
                <p className="text-sm font-medium text-[#24122a] mb-3">
                    Select a date
                </p>
                <div className="flex gap-2 flex-wrap">
                    {availableDates.length === 0 ? (
                        <p className="text-[#763a76] text-sm">
                            No available dates in the next {DAYS_TO_SHOW} days.
                        </p>
                    ) : (
                        availableDates.map((date) => {
                            const dateStr = format(date, "yyyy-MM-dd");
                            const isSelected = selectedDate === dateStr;
                            const isToday = format(today, "yyyy-MM-dd") === dateStr;

                            return (
                                <button
                                    key={dateStr}
                                    onClick={() => handleDateSelect(date)}
                                    className={`flex flex-col items-center px-3 py-2 rounded-xl border text-xs transition-colors min-w-13 ${isSelected
                                            ? "bg-[#763a76] border-[#763a76] text-white"
                                            : "border-[#f3a829]/40 bg-white text-[#24122a] hover:border-[#208ec4]"
                                        }`}
                                >
                                    <span className="font-medium">
                                        {DAY_LABELS[format(date, "EEEE")]}
                                    </span>
                                    <span className="text-lg font-bold leading-tight">
                                        {format(date, "d")}
                                    </span>
                                    <span className="opacity-70">
                                        {format(date, "MMM")}
                                    </span>
                                    {isToday && (
                                        <span className={`text-xs mt-0.5 ${isSelected ? "text-[#fff1f1]" : "text-[#df2936]"}`}>
                                            Today
                                        </span>
                                    )}
                                </button>
                            );
                        })
                    )}
                </div>
            </div>

            {selectedDate && (
                <div>
                    <p className="text-sm font-medium text-[#24122a] mb-3">
                        Select a time
                    </p>

                    {loadingSlots && (
                        <p className="text-[#763a76] text-sm">Loading slots...</p>
                    )}

                    {errorMessage && (
                        <p className="text-red-500 text-sm">{errorMessage}</p>
                    )}

                    {!loadingSlots && !errorMessage && slots.length === 0 && (
                        <p className="text-[#763a76] text-sm">
                            No slots available for this date.
                        </p>
                    )}

                    {!loadingSlots && slots.length > 0 && (
                        <div className="flex flex-col gap-4">

                            {availableSlots.length > 0 && (
                                <div className="flex gap-2 flex-wrap">
                                    {availableSlots.map((slot) => {
                                        const isSelected =
                                            selectedSlot?.startTime === slot.startTime;
                                        return (
                                            <button
                                                key={slot.startTime}
                                                onClick={() => handleSlotSelect(slot)}
                                                className={`px-4 py-2 rounded-lg border text-sm transition-colors ${isSelected
                                                        ? "bg-[#208ec4] border-[#208ec4] text-white"
                                                        : "border-[#f3a829]/40 bg-white text-[#24122a] hover:border-[#763a76]"
                                                    }`}
                                            >
                                                {slot.startTime}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}

                            {unavailableSlots.length > 0 && (
                                <div className="flex gap-2 flex-wrap">
                                    {unavailableSlots.map((slot) => (
                                        <button
                                            key={slot.startTime}
                                            disabled
                                            className="px-4 py-2 rounded-lg border border-[#fff1f1] text-sm text-[#763a76]/45 cursor-not-allowed line-through"
                                        >
                                            {slot.startTime}
                                        </button>
                                    ))}
                                </div>
                            )}

                            {availableSlots.length === 0 && (
                                <p className="text-[#763a76] text-sm">
                                    All slots are booked for this date.
                                </p>
                            )}

                        </div>
                    )}
                </div>
            )}

        </div>
    );
}