import React, { useState, useEffect } from "react";
import "./Calendar.css";

const Calendar = () => {
  const today = new Date();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [notes, setNotes] = useState("");

  const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;
  const totalDays = new Date(year, month + 1, 0).getDate();

  const totalCells = 42;

  let dates = [
    ...Array(startOffset).fill(""),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];

  while (dates.length < totalCells) {
    dates.push("");
  }

  useEffect(() => {
    const saved = localStorage.getItem("notes");
    if (saved) setNotes(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", notes);
  }, [notes]);

  const handleClick = (date) => {
    if (!date) return;

    if (!startDate || (startDate && endDate)) {
      setStartDate(date);
      setEndDate(null);
    } else {
      if (date >= startDate) setEndDate(date);
      else setStartDate(date);
    }
  };

  const isInRange = (date) =>
    startDate && endDate && date >= startDate && date <= endDate;

  const isToday = (date) =>
    date === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setStartDate(null);
    setEndDate(null);
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setStartDate(null);
    setEndDate(null);
  };

  const monthNames = [
    "JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE",
    "JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"
  ];

  return (
    <div className="calendar-container">

      {/* IMAGE */}
      <div className="image-section">
        <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" alt="" />
        <div className="overlay">
          <h2>{year}</h2>
          <h1>{monthNames[month]}</h1>

          <div className="nav-buttons">
            <button onClick={prevMonth}>◀</button>
            <button onClick={nextMonth}>▶</button>
          </div>
        </div>
      </div>

      <div className="bottom-section">

        {/* NOTES */}
        <div className="notes">
          <h4>
            Notes {startDate && endDate && `(${startDate}-${endDate})`}
          </h4>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Write notes..."
          />
        </div>

        {/* CALENDAR */}
        <div className="calendar-grid">

          {/* DAYS */}
          {days.map((day, i) => (
            <div
              key={i}
              className={`day ${i === 5 || i === 6 ? "weekend-red" : ""}`}
            >
              {day}
            </div>
          ))}

          {/* DATES */}
          {dates.map((date, i) => {
            const column = i % 7;
            const isWeekend = column === 5 || column === 6;

            return (
              <div
                key={i}
                className={`date
                  ${isWeekend ? "weekend-red" : ""}
                  ${date === startDate ? "start" : ""}
                  ${date === endDate ? "end" : ""}
                  ${isInRange(date) ? "range" : ""}
                  ${isToday(date) ? "today" : ""}
                `}
                onClick={() => handleClick(date)}
              >
                {date}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default Calendar;