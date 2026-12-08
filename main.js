// Іске қосу нүктесі: функцияларды шақырады, күтілетін және нақты нәтижелерді шығарады.

import { rooms, bookings } from "./data/data.js";
import { searchRooms, filterByCapacity } from "./utils/roomUtils.js";
import {
  createBooking,
  cancelBooking,
  findAvailableRooms
} from "./services/bookingService.js";

let passed = 0;
let failed = 0;

const names = (list) => list.map((r) => r.name);

function report(title, expected, actual) {
  const ok = JSON.stringify(expected) === JSON.stringify(actual);
  ok ? passed++ : failed++;
  console.log(`\n[${ok ? "OK" : "FAIL"}] ${title}`);
  console.log("  Күтілетін:", JSON.stringify(expected));
  console.log("  Нақты:    ", JSON.stringify(actual));
}

const snapshot = JSON.stringify(bookings);
const base = { studentName: "Test", date: "2026-12-10" };
const summarize = (r) => ({ success: r.success, count: r.bookings.length, error: r.error });

console.log("=== Іздеу және сүзгілеу ===");
report('Іздеу: "301"', ["301"], names(searchRooms(rooms, "301")));
report("Сыйымдылық >= 30", ["301", "502"], names(filterByCapacity(rooms, 30)));

console.log("\n=== Брондау ===");
report(
  "№301, 09:30–10:30 (қабаттасады)",
  { success: false, count: 1, error: "Уақыт аралықтары қабаттасады" },
  summarize(createBooking(rooms, bookings, { ...base, id: 2, roomId: 1, startTime: "09:30", endTime: "10:30" }))
);
report(
  "№301, 11:30–12:00 (шеті сәйкес келеді)",
  { success: true, count: 2, error: null },
  summarize(createBooking(rooms, bookings, { ...base, id: 3, roomId: 1, startTime: "11:30", endTime: "12:00" }))
);
report(
  "№405, 10:00–11:30 (басқа аудитория)",
  { success: true, count: 2, error: null },
  summarize(createBooking(rooms, bookings, { ...base, id: 4, roomId: 2, startTime: "10:00", endTime: "11:30" }))
);
report(
  "№301, 11:00–10:00 (дұрыс емес аралық)",
  { success: false, count: 1, error: "Уақыт аралығы дұрыс емес: басталуы аяқталуынан ерте болуы керек" },
  summarize(createBooking(rooms, bookings, { ...base, id: 5, roomId: 1, startTime: "11:00", endTime: "10:00" }))
);
report(
  "roomId: 999 (аудитория жоқ)",
  { success: false, count: 1, error: "Аудитория табылмады" },
  summarize(createBooking(rooms, bookings, { ...base, id: 6, roomId: 999, startTime: "10:00", endTime: "11:00" }))
);

console.log("\n=== Қосымша тексерулер ===");
report(
  "Қайталанған id",
  { success: false, count: 1, error: "Мұндай id бар брондау бұрыннан бар" },
  summarize(createBooking(rooms, bookings, { ...base, id: 1, roomId: 2, startTime: "08:00", endTime: "09:00" }))
);
report(
  "Валидация: бос аты",
  { success: false, count: 1, error: "Студенттің аты бос болмауы керек" },
  summarize(createBooking(rooms, bookings, { id: 7, roomId: 2, studentName: " ", date: "2026-12-10", startTime: "08:00", endTime: "09:00" }))
);
report(
  "Басқа күні сол уақыт (қабаттаспайды)",
  { success: true, count: 2, error: null },
  summarize(createBooking(rooms, bookings, { ...base, date: "2026-12-11", id: 8, roomId: 1, startTime: "10:00", endTime: "11:30" }))
);
report(
  "cancelBooking(id: 1)",
  { success: true, count: 0, error: null },
  summarize(cancelBooking(bookings, 1))
);
report(
  "cancelBooking(id: 99)",
  { success: false, count: 1, error: "Брондау табылмады" },
  summarize(cancelBooking(bookings, 99))
);
report(
  "Бос аудиториялар: >=30, 2026-12-10, 10:00–11:00",
  ["502"],
  names(findAvailableRooms(rooms, bookings, { minCapacity: 30, date: "2026-12-10", startTime: "10:00", endTime: "11:00" }))
);
report("Бастапқы bookings өзгермеді", snapshot, JSON.stringify(bookings));

console.log(`\nНәтиже: ${passed} өтті, ${failed} құлады`);
