import css from "styled-jsx/css";

export default css.global`
  .flatpickr-calendar {
    font-size: 12px;
    font-family: var(--font-regular);
    border-radius: 6px;
  }

  .flatpickr-calendar.arrowTop:after {
    border-bottom-color: transparent;
  }

  .flatpickr-calendar.arrowTop:before {
    border-bottom-color: transparent;
  }

  .flatpickr-months {
    display: grid;
    grid-template-areas: "month arrow-left arrow-right";
    grid-template-columns: 4fr 1fr 1fr;
    padding: 16px;
    background: #ffffff;
    border-radius: 6px;
  }

  .flatpickr-months .flatpickr-month {
    grid-area: month;
    left: 0;
    height: auto;
    background: #ffffff;
    color: #1b2027;
    border-radius: 0.6rem;
    margin-right: 0.8rem;
  }

  .flatpickr-months .flatpickr-prev-month {
    grid-area: arrow-left;
    position: unset;
    height: auto;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 4px;
  }

  .flatpickr-months .flatpickr-next-month {
    grid-area: arrow-right;
    position: unset;
    height: auto;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: 4px;
  }

  .flatpickr-months .flatpickr-prev-month,
  .flatpickr-months .flatpickr-next-month {
    padding: 8px;
    border-radius: 6px;
  }

  .flatpickr-months .flatpickr-prev-month svg,
  .flatpickr-months .flatpickr-next-month svg,
  .flatpickr-months .flatpickr-prev-month:hover svg,
  .flatpickr-months .flatpickr-next-month:hover svg {
    fill: #1b2027;
  }

  .flatpickr-months .flatpickr-prev-month:hover,
  .flatpickr-months .flatpickr-next-month:hover {
    background: #f0f6fb;
  }

  .flatpickr-rContainer {
    padding: 0 16px;
  }

  .flatpickr-weekdays,
  .flatpickr-days,
  .flatpickr-days .dayContainer {
    width: auto;
    min-width: auto;
  }

  .flatpickr-months .flatpickr-current-month {
    width: 100%;
    left: 0;
    display: flex;
    align-items: center;
    height: auto;
    position: unset;
    font-size: 100%;
    padding-top: 0;
  }

  .flatpickr-current-month .flatpickr-monthDropdown-months {
    padding-left: 0;
    text-align: center;
    text-align-last: center;
    -webkit-appearance: none;
    -moz-appearance: none;
    padding: 8px 21px;
    font-family: var(--font-bold);
    height: 40px;
    border: 1px solid #c2ced9;
    border-top-left-radius: 0.6rem;
    border-bottom-left-radius: 0.6rem;
    background: #ffffff;
    transition: background 140ms ease-in-out 0s;
  }

  .flatpickr-current-month .flatpickr-monthDropdown-months:hover {
    background: #e8e9e9;
  }

  .flatpickr-current-month
    .flatpickr-monthDropdown-months
    .flatpickr-monthDropdown-month {
    background: #ffffff;
  }

  .flatpickr-current-month .numInputWrapper {
    font-weight: bold;
    border: 1px solid #c2ced9;
    border-top-right-radius: 0.6rem;
    border-bottom-right-radius: 0.6rem;
    height: 40px;
    width: auto;
    margin-left: -1px;
    transition: background 140ms ease-in-out 0s;
  }

  .flatpickr-current-month .numInputWrapper:hover {
    background: #e8e9e9;
  }

  .flatpickr-current-month input.cur-year {
    padding: 12px;
    text-align: center;
  }

  .numInputWrapper span.arrowUp {
    display: none;
  }

  .numInputWrapper span.arrowDown {
    display: none;
  }

  .flatpickr-weekdays {
    background: #ffffff;
  }

  span.flatpickr-weekday {
    color: #afb3b7;
    font-size: 100%;
    font-weight: 300;
    background: #ffffff;
  }

  .flatpickr-day {
    color: #1b2027;
    background: none;
    border: 1px solid transparent;
    border-radius: 4px;
  }

  .flatpickr-day.today {
    border-color: transparent;
    background: #e8e9e9;
  }

  .flatpickr-day.today:hover,
  .flatpickr-day.today:focus {
    color: #1b2027;
    border-color: #1b2027;
    background: #e8e9e9;
  }

  .flatpickr-day.selected,
  .flatpickr-day.startRange,
  .flatpickr-day.endRange,
  .flatpickr-day.selected.inRange,
  .flatpickr-day.startRange.inRange,
  .flatpickr-day.endRange.inRange,
  .flatpickr-day.selected:focus,
  .flatpickr-day.startRange:focus,
  .flatpickr-day.endRange:focus,
  .flatpickr-day.selected:hover,
  .flatpickr-day.startRange:hover,
  .flatpickr-day.endRange:hover,
  .flatpickr-day.selected.prevMonthDay,
  .flatpickr-day.startRange.prevMonthDay,
  .flatpickr-day.endRange.prevMonthDay,
  .flatpickr-day.selected.nextMonthDay,
  .flatpickr-day.startRange.nextMonthDay,
  .flatpickr-day.endRange.nextMonthDay {
    background: transparent;
    color: #1b2027;
    border-color: #1b2027;
    font-family: var(--font-bold);
  }

  .flatpickr-day.today.selected {
    background: #e8e9e9;
  }

  .flatpickr-day.flatpickr-disabled,
  .flatpickr-day.flatpickr-disabled:hover,
  .flatpickr-day.prevMonthDay,
  .flatpickr-day.nextMonthDay,
  .flatpickr-day.notAllowed,
  .flatpickr-day.notAllowed.prevMonthDay,
  .flatpickr-day.notAllowed.nextMonthDay {
    color: #afb3b7;
  }

  .flatpickr-day.inRange,
  .flatpickr-day.prevMonthDay.inRange,
  .flatpickr-day.nextMonthDay.inRange,
  .flatpickr-day.today.inRange,
  .flatpickr-day.prevMonthDay.today.inRange,
  .flatpickr-day.nextMonthDay.today.inRange,
  .flatpickr-day:hover,
  .flatpickr-day.prevMonthDay:hover,
  .flatpickr-day.nextMonthDay:hover,
  .flatpickr-day:focus,
  .flatpickr-day.prevMonthDay:focus,
  .flatpickr-day.nextMonthDay:focus {
    color: #888888;
    background: transparent;
    border-color: transparent;
  }

  .flatpickr-calendar.showTimeInput.hasTime .flatpickr-time {
    height: unset;
    max-height: unset;
    line-height: 40px;
    margin: 8px 0 0;
    border-top: 1px solid #d9e0e7;
    padding: 8px 16px;
    max-height: unset;
  }

  .flatpickr-time input,
  .flatpickr-am-pm {
    height: auto;
    border-radius: 6px;
  }

  .flatpickr-time input.flatpickr-hour {
    font-family: var(--font-bold);
  }

  .flatpickr-time-separator {
    margin: 0 8px;
  }

  .flatpickr-time input:hover,
  .flatpickr-time input:focus {
    background: #e8e9e9;
  }

  .flatpickr-time .flatpickr-am-pm {
    margin-left: 8px;
  }

  .flatpickr-time .flatpickr-am-pm:hover,
  .flatpickr-time .flatpickr-am-pm:focus {
    background: #f0f6fb;
  }

  .flatpickr-time .numInputWrapper:hover {
    background: unset;
  }
`;
