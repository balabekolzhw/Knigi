
export function searchRooms(rooms, query) {
  const needle = String(query ?? "").trim().toLowerCase();
  if (needle === "") {
    return [...rooms];
  }
  return rooms.filter((room) => room.name.toLowerCase().includes(needle));
}

export function filterByCapacity(rooms, minCapacity) {
  return rooms.filter((room) => room.capacity >= minCapacity);
}
