import { intervalsOverlap, toMinutes } from "../utils/timeUtils.js";
import { validateBooking } from "../utils/validation.js";
import { filterByCapacity } from "../utils/roomUtils.js";


export function isRoomAvailable(bookings, candidate) {
  return !bookings.some(
    (booking) =>
      booking.roomId === candidate.roomId &&
      booking.date === candidate.date &&
      intervalsOverlap(
        booking.startTime,
        booking.endTime,
        candidate.startTime,
        candidate.endTime
      )
  );
}


export function createBooking(rooms, bookings, candidate) {
  const fail = (error) => ({ success: false, bookings, error });

  const validation = validateBooking(candidate);
  if (!validation.valid) {
    return fail(validation.error);
  }
  if (!rooms.some((room) => room.id === candidate.roomId)) {
    return fail("Аудитория табылмады");
  }
  if (toMinutes(candidate.startTime) >= toMinutes(candidate.endTime)) {
    return fail("Уақыт аралығы дұрыс емес: басталуы аяқталуынан ерте болуы керек");
  }
  if (bookings.some((booking) => booking.id === candidate.id)) {
    return fail("Мұндай id бар брондау бұрыннан бар");
  }
  if (!isRoomAvailable(bookings, candidate)) {
    return fail("Уақыт аралықтары қабаттасады");
  }

  return { success: true, bookings: [...bookings, { ...candidate }], error: null };
}


export function cancelBooking(bookings, id) {
  if (!bookings.some((booking) => booking.id === id)) {
    return { success: false, bookings, error: "Брондау табылмады" };
  }
  return {
    success: true,
    bookings: bookings.filter((booking) => booking.id !== id),
    error: null
  };
}


export function findAvailableRooms(rooms, bookings, { minCapacity, date, startTime, endTime }) {
  if (toMinutes(startTime) >= toMinutes(endTime)) {
    return [];
  }
  return filterByCapacity(rooms, minCapacity).filter((room) =>
    isRoomAvailable(bookings, { roomId: room.id, date, startTime, endTime })
  );
}
