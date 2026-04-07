"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { Schedule, DayOfWeek, SubmitStatus } from "@/types/index";
import { updateSchedule, addDayOff, removeDayOff } from "@/lib/api";
import { format, addDays, startOfDay } from "date-fns";

interface ScheduleTabProps {
  schedule: Schedule;
  onScheduleUpdate: (updated: Schedule) => void;
}

const ALL_DAYS: DayOfWeek[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const SLOT_DURATIONS = [15, 30, 45, 60, 90, 120];

export default function ScheduleTab({
  schedule,
  onScheduleUpdate,
}: ScheduleTabProps) {
  const [workingDays, setWorkingDays] = useState<DayOfWeek[]>(
    schedule.workingDays
  );
  const [startTime, setStartTime] = useState<string>(schedule.startTime);
  const [endTime, setEndTime] = useState<string>(schedule.endTime);
  const [slotDuration, setSlotDuration] = useState<number>(
    schedule.slotDuration
  );
  const [scheduleStatus, setScheduleStatus] = useState<SubmitStatus>("idle");
  const [scheduleError, setScheduleError] = useState<string>("");

  const [selectedDayOff, setSelectedDayOff] = useState<string>("");
  const [dayOffStatus, setDayOffStatus] = useState<SubmitStatus>("idle");
  const [dayOffError, setDayOffError] = useState<string>("");

  function toggleDay(day: DayOfWeek): void {
    setWorkingDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  }

  async function handleScheduleSubmit(
    e: FormEvent<HTMLFormElement>
  ): Promise<void> {
    e.preventDefault();
    setScheduleStatus("loading");
    setScheduleError("");

    if (workingDays.length === 0) {
      setScheduleError("Please select at least one working day");
      setScheduleStatus("error");
      return;
    }

    if (startTime >= endTime) {
      setScheduleError("Start time must be before end time");
      setScheduleStatus("error");
      return;
    }

    try {
      const updated = await updateSchedule({
        workingDays,
        startTime,
        endTime,
        slotDuration,
      });
      onScheduleUpdate(updated as unknown as Schedule);
      setScheduleStatus("success");
      setTimeout(() => setScheduleStatus("idle"), 3000);
    } catch (error) {
      if (error instanceof Error) {
        setScheduleError(error.message);
      } else {
        setScheduleError("Failed to update schedule");
      }
      setScheduleStatus("error");
    }
  }

  async function handleAddDayOff(): Promise<void> {
    if (!selectedDayOff) return;

    setDayOffStatus("loading");
    setDayOffError("");

    try {
      const updated = await addDayOff(selectedDayOff);
      onScheduleUpdate(updated as unknown as Schedule);
      setSelectedDayOff("");
      setDayOffStatus("success");
      setTimeout(() => setDayOffStatus("idle"), 3000);
    } catch (error) {
      if (error instanceof Error) {
        setDayOffError(error.message);
      } else {
        setDayOffError("Failed to add day off");
      }
      setDayOffStatus("error");
    }
  }

  async function handleRemoveDayOff(date: string): Promise<void> {
    setDayOffError("");
    try {
      const updated = await removeDayOff(date);
      onScheduleUpdate(updated as unknown as Schedule);
    } catch (error) {
      if (error instanceof Error) {
        setDayOffError(error.message);
      } else {
        setDayOffError("Failed to remove day off");
      }
    }
  }

  const today = format(startOfDay(new Date()), "yyyy-MM-dd");

  const isScheduleLoading = scheduleStatus === "loading";
  const isDayOffLoading = dayOffStatus === "loading";

  const sortedDaysOff = [...schedule.daysOff].sort();

  return (
    <div className="flex flex-col gap-8 max-w-2xl">

      <form onSubmit={handleScheduleSubmit} className="flex flex-col gap-6">

        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-stone-700">
            Working days
          </p>
          <div className="flex gap-2 flex-wrap">
            {ALL_DAYS.map((day) => {
              const isSelected = workingDays.includes(day);
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  disabled={isScheduleLoading}
                  className={`px-4 py-2 rounded-lg border text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                    isSelected
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "border-stone-200 text-stone-600 hover:border-emerald-400"
                  }`}
                >
                  {day.slice(0, 3)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-stone-700">
              Start time
            </label>
            <input
              type="time"
              value={startTime}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setStartTime(e.target.value)
              }
              disabled={isScheduleLoading}
              className="border border-stone-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-emerald-400 disabled:opacity-50"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-stone-700">
              End time
            </label>
            <input
              type="time"
              value={endTime}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setEndTime(e.target.value)
              }
              disabled={isScheduleLoading}
              className="border border-stone-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-emerald-400 disabled:opacity-50"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-stone-700">
            Slot duration
          </label>
          <div className="flex gap-2 flex-wrap">
            {SLOT_DURATIONS.map((duration) => (
              <button
                key={duration}
                type="button"
                onClick={() => setSlotDuration(duration)}
                disabled={isScheduleLoading}
                className={`px-4 py-2 rounded-lg border text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                  slotDuration === duration
                    ? "bg-emerald-600 text-white border-emerald-600"
                    : "border-stone-200 text-stone-600 hover:border-emerald-400"
                }`}
              >
                {duration} min
              </button>
            ))}
          </div>
        </div>

        {scheduleError && (
          <p className="text-sm text-red-500">{scheduleError}</p>
        )}

        {scheduleStatus === "success" && (
          <p className="text-sm text-emerald-600">
            Schedule updated successfully
          </p>
        )}

        <button
          type="submit"
          disabled={isScheduleLoading}
          className="w-fit bg-emerald-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isScheduleLoading ? "Saving..." : "Save schedule"}
        </button>

      </form>

      <div className="border-t border-stone-100 pt-8 flex flex-col gap-4">

        <div>
          <p className="text-sm font-medium text-stone-700">
            Days off
          </p>
          <p className="text-xs text-stone-400 mt-1">
            Customers cannot book on these dates
          </p>
        </div>

        <div className="flex gap-3 items-center flex-wrap">
          <input
            type="date"
            value={selectedDayOff}
            min={today}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setSelectedDayOff(e.target.value)
            }
            disabled={isDayOffLoading}
            className="border border-stone-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-400 disabled:opacity-50"
          />
          <button
            type="button"
            onClick={handleAddDayOff}
            disabled={!selectedDayOff || isDayOffLoading}
            className="bg-emerald-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isDayOffLoading ? "Adding..." : "Add day off"}
          </button>
        </div>

        {dayOffError && (
          <p className="text-sm text-red-500">{dayOffError}</p>
        )}

        {dayOffStatus === "success" && (
          <p className="text-sm text-emerald-600">
            Day off added successfully
          </p>
        )}

        {sortedDaysOff.length === 0 ? (
          <p className="text-stone-400 text-sm">
            No days off scheduled.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {sortedDaysOff.map((date) => (
              <div
                key={date}
                className="flex items-center justify-between border border-stone-100 rounded-lg px-4 py-3 bg-white"
              >
                <p className="text-sm text-stone-700">
                  {new Date(date).toLocaleDateString("en-IN", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </p>
                <button
                  onClick={() => handleRemoveDayOff(date)}
                  className="text-xs text-red-500 hover:text-red-700 transition-colors"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
}