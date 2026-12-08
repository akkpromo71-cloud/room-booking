import { rooms, bookings } from "./data/data.js";
import { searchRooms, filterByCapacity } from "./utils/roomUtils.js";
import { createBooking } from "./services/bookingService.js";

const date = "2026-12-10";
const makeCandidate = (id, roomId, startTime, endTime) => ({
  id,
  roomId,
  studentName: "Dana",
  date,
  startTime,
  endTime
});

function showBookingScenario(title, expected, candidate) {
  const result = createBooking(rooms, bookings, candidate);
  const successText = candidate.roomId === 2 ? "Сәтті: басқа аудитория" : "Сәтті: жаңа брондау жасалды";
  const actual = result.success ? successText : `Бас тарту: ${result.error}`;
  console.log(`\n${title}\nКүтілетін нәтиже: ${expected}\nНақты нәтиже: ${actual}`);
}

const found = searchRooms(rooms, "301");
console.log("Іздеу: 301");
console.log("Күтілетін нәтиже: №301 аудиториясы");
console.log("Нақты нәтиже:", found.map((room) => `№${room.name}`).join(", "));

const largeRooms = filterByCapacity(rooms, 30);
console.log("\nСыйымдылығы кемінде 30");
console.log("Күтілетін нәтиже: №301 және №502 аудиториялары");
console.log("Нақты нәтиже:", largeRooms.map((room) => `№${room.name}`).join(", "));

showBookingScenario(
  "Қабаттасқан уақыт: №301, 09:30–10:30",
  "Бас тарту: уақыт аралықтары қабаттасады",
  makeCandidate(2, 1, "09:30", "10:30")
);
showBookingScenario(
  "Шекаралық уақыт: №301, 11:30–12:00",
  "Сәтті: жаңа брондау жасалды",
  makeCandidate(3, 1, "11:30", "12:00")
);
showBookingScenario(
  "Басқа аудитория: №405, 10:00–11:30",
  "Сәтті: басқа аудитория",
  makeCandidate(4, 2, "10:00", "11:30")
);
showBookingScenario(
  "Қате уақыт: №301, 11:00–10:00",
  "Бас тарту: уақыт аралығы дұрыс емес",
  makeCandidate(5, 1, "11:00", "10:00")
);
showBookingScenario(
  "Жоқ аудитория: №999, 10:00–11:00",
  "Бас тарту: аудитория табылмады",
  makeCandidate(6, 999, "10:00", "11:00")
);


