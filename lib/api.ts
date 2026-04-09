import { Booking } from "@/types/index";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("bookit_token");
}

function authHeaders(): HeadersInit {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export async function loginAdmin(
  username: string,
  password: string,
): Promise<void> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message ?? "Login failed");
  }

  const data = await res.json();
  localStorage.setItem("bookit_token", data.token);
}

export function logoutAdmin(): void {
  localStorage.removeItem("bookit_token");
}

export function isAuthenticated(): boolean {
  return getToken() !== null;
}

// ─── Services ─────────────────────────────────────────────────────────────────

export async function getServices(): Promise<void> {
  const res = await fetch(`${API_URL}/services`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch services");
  }

  return res.json();
}

export async function getAllServices(): Promise<void> {
  const res = await fetch(`${API_URL}/services/all`, {
    headers: authHeaders(),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch services");
  }

  return res.json();
}

export async function getServiceById(id: string): Promise<void> {
  const res = await fetch(`${API_URL}/services/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch service");
  }

  return res.json();
}

export async function createService(formData: FormData): Promise<void> {
  const token = getToken();

  const res = await fetch(`${API_URL}/services`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message ?? "Failed to create service");
  }

  return res.json();
}

export async function updateService(
  id: string,
  formData: FormData,
): Promise<void> {
  const token = getToken();

  const res = await fetch(`${API_URL}/services/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message ?? "Failed to update service");
  }

  return res.json();
}

export async function deleteService(id: string): Promise<void> {
  const res = await fetch(`${API_URL}/services/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message ?? "Failed to delete service");
  }

  return res.json();
}

// ─── Schedule ─────────────────────────────────────────────────────────────────

export async function getSchedule(): Promise<void> {
  const res = await fetch(`${API_URL}/schedule`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch schedule");
  }

  return res.json();
}

export async function updateSchedule(body: object): Promise<void> {
  const res = await fetch(`${API_URL}/schedule`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message ?? "Failed to update schedule");
  }

  return res.json();
}

export async function addDayOff(date: string): Promise<void> {
  const res = await fetch(`${API_URL}/schedule/days-off`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ date }),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message ?? "Failed to add day off");
  }

  return res.json();
}

export async function removeDayOff(date: string): Promise<void> {
  const res = await fetch(`${API_URL}/schedule/days-off/${date}`, {
    method: "DELETE",
    headers: authHeaders(),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message ?? "Failed to remove day off");
  }

  return res.json();
}

// ─── Bookings ─────────────────────────────────────────────────────────────────

export async function getAvailableSlots(
  date: string,
  serviceId: string,
): Promise<void> {
  const res = await fetch(
    `${API_URL}/bookings/slots?date=${date}&serviceId=${serviceId}`,
    { cache: "no-store" },
  );

  if (!res.ok) {
    throw new Error("Failed to fetch available slots");
  }

  return res.json();
}

export async function createBooking(body: object): Promise<Booking> {
  const res = await fetch(`${API_URL}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message ?? "Failed to create booking");
  }

  return res.json();
}

export async function getBookings(
  status?: string,
  date?: string,
): Promise<void> {
  const params = new URLSearchParams();
  if (status && status !== "all") params.append("status", status);
  if (date) params.append("date", date);

  const url = `${API_URL}/bookings${
    params.toString() ? `?${params.toString()}` : ""
  }`;

  const res = await fetch(url, {
    headers: authHeaders(),
    cache: "no-store",
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message ?? "Failed to fetch bookings");
  }

  return res.json();
}

export async function updateBookingStatus(
  id: string,
  status: string,
): Promise<void> {
  const res = await fetch(`${API_URL}/bookings/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify({ status }),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message ?? "Failed to update booking");
  }

  return res.json();
}
