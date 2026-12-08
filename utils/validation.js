import { toMinutes } from "./timeUtils.js";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

export function isValidId(id) {
  return Number.isInteger(id) && id > 0;
}

export function isValidStudentName(name) {
  return typeof name === "string" && name.trim().length > 0;
}

export function isValidDate(date) {
  if (typeof date !== "string" || !DATE_RE.test(date)) return false;
  const [y, m, d] = date.split("-").map(Number);
  const parsed = new Date(Date.UTC(y, m - 1, d));

  return (
    parsed.getUTCFullYear() === y &&
    parsed.getUTCMonth() === m - 1 &&
    parsed.getUTCDate() === d
  );
}

export function isValidTime(time) {
  return typeof time === "string" && TIME_RE.test(time);
}


export function validateBooking(candidate) {
  if (candidate === null || typeof candidate !== "object") {
    return { valid: false, error: "Брондау деректері берілмеген" };
  }
  if (!isValidId(candidate.id)) {
    return { valid: false, error: "id оң бүтін сан болуы керек" };
  }
  if (!isValidStudentName(candidate.studentName)) {
    return { valid: false, error: "Студенттің аты бос болмауы керек" };
  }
  if (!isValidDate(candidate.date)) {
    return { valid: false, error: "Күн форматы дұрыс емес (YYYY-MM-DD)" };
  }
  if (!isValidTime(candidate.startTime) || !isValidTime(candidate.endTime)) {
    return { valid: false, error: "Уақыт форматы дұрыс емес (HH:mm)" };
  }
  return { valid: true, error: null };
}

export { toMinutes };
