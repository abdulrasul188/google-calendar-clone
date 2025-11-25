export default function Calendar({ events, onDateClick }) {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="grid grid-cols-7 gap-2">
      {days.map((day) => (
        <div
          key={day}
          onClick={() => onDateClick(day)}
          className="border hover:bg-blue-100 cursor-pointer p-2 rounded"
        >
          <span className="text-sm font-semibold">{day}</span>
          {events
            .filter((e) => parseInt(e.date, 10) === day)
            .map((e) => (
              <div
                key={e.id}
                className="bg-blue-500 text-white text-xs mt-1 px-1 rounded"
              >
                {e.title}
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}
