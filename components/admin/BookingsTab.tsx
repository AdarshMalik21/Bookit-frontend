"use client";

import { useState } from "react";
import { Booking, BookingStatus } from "@/types/index";
import { updateBookingStatus } from "@/lib/api";

interface BookingsTabProps {
  bookings: Booking[];
  onBookingsUpdate: (updated: Booking[]) => void;
}

type FilterStatus = "all" | BookingStatus;

const STATUS_FILTERS: { value: FilterStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "cancelled", label: "Cancelled" },
  { value: "completed", label: "Completed" },
];

const STATUS_STYLES: Record<BookingStatus, string> = {
  pending: "bg-amber-50 text-amber-700",
  confirmed: "bg-emerald-50 text-emerald-700",
  cancelled: "bg-red-50 text-red-700",
  completed: "bg-stone-100 text-stone-600",
};

const NEXT_ACTIONS: Partial<Record<BookingStatus, { label: string; next: BookingStatus }[]>> = {
  pending: [
    { label: "Confirm", next: "confirmed" },
    { label: "Cancel", next: "cancelled" },
  ],
  confirmed: [
    { label: "Complete", next: "completed" },
    { label: "Cancel", next: "cancelled" },
  ],
};

interface BookingCardProps {
  booking: Booking;
  onStatusChange: (id: string, status: BookingStatus) => Promise<void>;
  updatingId: string | null;
}

function BookingCard({ booking, onStatusChange, updatingId }: BookingCardProps) {
  const actions = NEXT_ACTIONS[booking.status] ?? [];
  const isUpdating = updatingId === booking._id;

  return (
    <div className="bg-white border border-stone-100 rounded-xl p-5 flex flex-col gap-4">

      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-stone-900">
            {booking.customerName}
          </p>
          <p className="text-xs text-stone-400">
            {booking.customerEmail}
          </p>
          <p className="text-xs text-stone-400">
            {booking.customerPhone}
          </p>
        </div>
        <span className={`text-xs px-2.5 py-1 rounded-full font-medium shrink-0 ${STATUS_STYLES[booking.status]}`}>
          {booking.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="bg-stone-50 rounded-lg p-3">
          <p className="text-stone-400 mb-0.5">Service</p>
          <p className="text-stone-900 font-medium">{booking.serviceName}</p>
        </div>
        <div className="bg-stone-50 rounded-lg p-3">
          <p className="text-stone-400 mb-0.5">Date</p>
          <p className="text-stone-900 font-medium">{booking.date}</p>
        </div>
        <div className="bg-stone-50 rounded-lg p-3">
          <p className="text-stone-400 mb-0.5">Time</p>
          <p className="text-stone-900 font-medium">
            {booking.startTime} — {booking.endTime}
          </p>
        </div>
        <div className="bg-stone-50 rounded-lg p-3">
          <p className="text-stone-400 mb-0.5">Booked on</p>
          <p className="text-stone-900 font-medium">
            {new Date(booking.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      {actions.length > 0 && (
        <div className="flex gap-2 pt-1">
          {actions.map((action) => (
            <button
              key={action.next}
              onClick={() => onStatusChange(booking._id, action.next)}
              disabled={isUpdating}
              className={`flex-1 py-2 rounded-lg text-xs font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                action.next === "cancelled"
                  ? "border border-red-200 text-red-500 hover:bg-red-50"
                  : action.next === "completed"
                  ? "border border-stone-200 text-stone-600 hover:bg-stone-50"
                  : "bg-emerald-600 text-white hover:bg-emerald-700"
              }`}
            >
              {isUpdating ? "Updating..." : action.label}
            </button>
          ))}
        </div>
      )}

    </div>
  );
}

export default function BookingsTab({
  bookings,
  onBookingsUpdate,
}: BookingsTabProps) {
  const [activeFilter, setActiveFilter] = useState<FilterStatus>("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const filtered: Booking[] =
    activeFilter === "all"
      ? bookings
      : bookings.filter((b) => b.status === activeFilter);

  const sorted: Booking[] = [...filtered].sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    return a.startTime.localeCompare(b.startTime);
  });

  async function handleStatusChange(
    id: string,
    status: BookingStatus
  ): Promise<void> {
    setUpdatingId(id);
    setErrorMessage("");
    try {
      const updated = await updateBookingStatus(id, status);
      const updatedBooking = updated as unknown as Booking;
      const updatedBookings = bookings.map((b) =>
        b._id === id ? updatedBooking : b
      );
      onBookingsUpdate(updatedBookings);
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Failed to update booking status");
      }
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="flex flex-col gap-6">

      <div className="flex items-center justify-between flex-wrap gap-4">
        <p className="text-sm text-stone-500">
          {filtered.length} booking{filtered.length !== 1 ? "s" : ""}
          {activeFilter !== "all" ? ` — ${activeFilter}` : ""}
        </p>
        <div className="flex gap-2 flex-wrap">
          {STATUS_FILTERS.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                activeFilter === filter.value
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "border-stone-200 text-stone-600 hover:border-stone-400"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {errorMessage && (
        <p className="text-sm text-red-500">{errorMessage}</p>
      )}

      {sorted.length === 0 ? (
        <p className="text-stone-400 text-sm">
          No bookings found.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sorted.map((booking) => (
            <BookingCard
              key={booking._id}
              booking={booking}
              onStatusChange={handleStatusChange}
              updatingId={updatingId}
            />
          ))}
        </div>
      )}

    </div>
  );
}