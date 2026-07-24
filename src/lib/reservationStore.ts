// ============================================================
// In-memory reservation store — swap with API later
// ============================================================

import type { Reservation } from "./data";
import { generateReservationCode } from "./data";

// In-memory store (mocked)
const reservations: Reservation[] = [];

export interface ReservationInput {
  branchId: string;
  date: string;
  time: string;
  guests: number;
  note: string;
  name: string;
  phone: string;
  email: string;
}

export function createReservation(input: ReservationInput): Reservation {
  const reservation: Reservation = {
    id: `res-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    code: generateReservationCode(),
    ...input,
    createdAt: new Date().toISOString(),
  };
  reservations.push(reservation);
  return reservation;
}

export function getReservationByCode(code: string): Reservation | undefined {
  return reservations.find((r) => r.code === code);
}

export function getAllReservations(): Reservation[] {
  return [...reservations];
}

/**
 * Validate a date string (YYYY-MM-DD) is not in the past.
 */
export function validateDate(dateStr: string): string | null {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(dateStr + "T00:00:00");
  if (isNaN(date.getTime())) return "Tanggal tidak valid";
  if (date < today) return "Tanggal tidak boleh di masa lalu";
  return null;
}

/**
 * Validate that time is within operating hours.
 * Mon–Sat: 07:00–21:00, Sun: 07:00–18:00
 */
export function validateTime(time: string, dateStr: string): string | null {
  if (!time) return "Waktu harus diisi";

  const [h, m] = time.split(":").map(Number);
  if (isNaN(h) || isNaN(m)) return "Format waktu tidak valid";

  const totalMinutes = h * 60 + m;
  const date = new Date(dateStr + "T00:00:00");
  const day = date.getDay(); // 0=Sun

  if (day === 0) {
    if (totalMinutes < 7 * 60 || totalMinutes > 17 * 60)
      return "Minggu buka 07.00 – 18.00";
  } else {
    if (totalMinutes < 7 * 60 || totalMinutes > 20 * 60)
      return "Senin–Sabtu buka 07.00 – 21.00";
  }

  return null;
}
