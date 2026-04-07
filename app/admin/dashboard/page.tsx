"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Booking, Service, Schedule } from "@/types/index";
import { getBookings, getAllServices, getSchedule, logoutAdmin } from "@/lib/api";
import { connectAdminSocket, disconnectSocket } from "@/lib/socket";
import BookingsTab from "@/components/admin/BookingsTab";
import ServicesTab from "@/components/admin/ServicesTab";
import ScheduleTab from "@/components/admin/ScheduleTab";

type TabName = "bookings" | "services" | "schedule";

interface DashboardData {
  bookings: Booking[];
  services: Service[];
  schedule: Schedule | null;
}

const TABS: { name: TabName; label: string }[] = [
  { name: "bookings", label: "Bookings" },
  { name: "services", label: "Services" },
  { name: "schedule", label: "Schedule" },
];

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabName>("bookings");
  const [data, setData] = useState<DashboardData>({
    bookings: [],
    services: [],
    schedule: null,
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [newBookingAlert, setNewBookingAlert] = useState<string>("");

  const fetchData = useCallback(async (): Promise<void> => {
    try {
      const [bookings, services, schedule] = await Promise.all([
        getBookings(),
        getAllServices(),
        getSchedule(),
      ]);
      setData({
        bookings: bookings as unknown as Booking[],
        services: services as unknown as Service[],
        schedule: schedule as unknown as Schedule,
      });
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Failed to load dashboard data");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();

    const socket = connectAdminSocket();

    socket.on("new_booking", (booking: Booking) => {
      setData((prev) => ({
        ...prev,
        bookings: [booking, ...prev.bookings],
      }));
      setNewBookingAlert(
        `New booking from ${booking.customerName} for ${booking.serviceName}`
      );
      setTimeout(() => setNewBookingAlert(""), 5000);
    });

    return () => {
      socket.off("new_booking");
      disconnectSocket();
    };
  }, [fetchData]);

  function handleLogout(): void {
    logoutAdmin();
    disconnectSocket();
    router.replace("/admin/login");
  }

  function handleBookingsUpdate(updated: Booking[]): void {
    setData((prev) => ({ ...prev, bookings: updated }));
  }

  function handleServicesUpdate(updated: Service[]): void {
    setData((prev) => ({ ...prev, services: updated }));
  }

  function handleScheduleUpdate(updated: Schedule): void {
    setData((prev) => ({ ...prev, schedule: updated }));
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-stone-200 border-t-emerald-600 rounded-full animate-spin" />
          <p className="text-stone-400 text-sm">Loading dashboard...</p>
        </div>
      </main>
    );
  }

  if (errorMessage) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-red-500 text-sm">{errorMessage}</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-stone-50">

      <div className="bg-white border-b border-stone-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-lg font-bold text-stone-900">
            FitBook Admin
          </h1>
          <button
            onClick={handleLogout}
            className="text-sm text-stone-500 hover:text-stone-900 transition-colors"
          >
            Sign out
          </button>
        </div>
      </div>

      {newBookingAlert && (
        <div className="bg-emerald-600 text-white text-sm px-6 py-3 text-center">
          {newBookingAlert}
        </div>
      )}

      <div className="max-w-6xl mx-auto px-6 py-10">

        <div className="flex gap-1 mb-8 border-b border-stone-100">
          {TABS.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`px-5 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
                activeTab === tab.name
                  ? "border-emerald-600 text-emerald-600"
                  : "border-transparent text-stone-500 hover:text-stone-900"
              }`}
            >
              {tab.label}
              {tab.name === "bookings" && data.bookings.filter(
                (b) => b.status === "pending"
              ).length > 0 && (
                <span className="ml-2 text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full">
                  {data.bookings.filter((b) => b.status === "pending").length}
                </span>
              )}
            </button>
          ))}
        </div>

        {activeTab === "bookings" && (
          <BookingsTab
            bookings={data.bookings}
            onBookingsUpdate={handleBookingsUpdate}
          />
        )}

        {activeTab === "services" && (
          <ServicesTab
            services={data.services}
            onServicesUpdate={handleServicesUpdate}
          />
        )}

        {activeTab === "schedule" && data.schedule && (
          <ScheduleTab
            schedule={data.schedule}
            onScheduleUpdate={handleScheduleUpdate}
          />
        )}

      </div>

    </main>
  );
}