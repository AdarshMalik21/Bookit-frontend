export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

export type ServiceCategory =
  | "Personal Training"
  | "Yoga"
  | "HIIT"
  | "Nutrition Consult";

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export interface Service {
  _id: string;
  name: string;
  description: string;
  duration: number;
  price: number;
  image: string;
  category: ServiceCategory;
  isActive: boolean;
}

export interface Schedule {
  _id: string;
  workingDays: DayOfWeek[];
  startTime: string;
  endTime: string;
  slotDuration: number;
  daysOff: string[];
}

export interface Booking {
  _id: string;
  serviceId: string;
  serviceName: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  date: string;
  startTime: string;
  endTime: string;
  status: BookingStatus;
  createdAt: string;
}

export interface BookingFormData {
  serviceId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  date: string;
  startTime: string;
  endTime: string;
}

export interface TimeSlot {
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

export type SubmitStatus = "idle" | "loading" | "success" | "error";