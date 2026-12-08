export function isRoomAvailable(bookings, candidate) {
  return !bookings.some((booking) => {
    if (booking.roomId !== candidate.roomId || booking.date !== candidate.date) {
      return false;
    }

    // Интервал считается полуоткрытым: конец одной брони может совпадать с началом другой.
    return candidate.startTime < booking.endTime && candidate.endTime > booking.startTime;
  });
}

export function createBooking(rooms, bookings, candidate) {
  const roomExists = rooms.some((room) => room.id === candidate.roomId);
  if (!roomExists) {
    return { success: false, bookings, error: "аудитория табылмады" };
  }

  if (candidate.startTime >= candidate.endTime) {
    return { success: false, bookings, error: "уақыт аралығы дұрыс емес" };
  }

  if (bookings.some((booking) => booking.id === candidate.id)) {
    return { success: false, bookings, error: "брондау ID қайталанады" };
  }

  if (!isRoomAvailable(bookings, candidate)) {
    return { success: false, bookings, error: "уақыт аралықтары қабаттасады" };
  }

  return {
    success: true,
    bookings: [...bookings, candidate],
    error: null
  };
}

