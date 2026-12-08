export function searchRooms(rooms, query) {
  const normalizedQuery = String(query).trim().toLocaleLowerCase();
  return rooms.filter((room) =>
    String(room.id).toLocaleLowerCase().includes(normalizedQuery) ||
    room.name.toLocaleLowerCase().includes(normalizedQuery)
  );
}

export function filterByCapacity(rooms, minCapacity) {
  return rooms.filter((room) => room.capacity >= minCapacity);
}
