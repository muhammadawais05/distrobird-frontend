import css from "styled-jsx/css";

export default css`
  .flatpickr-calendar {
    font-size: 12px;
    -webkit-box-shadow: unset;
    box-shadow: unset;
    width: 235px;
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
    padding: 14px 0 4px 8px;
    background: #ffffff;
    border-radius: 0.6rem;
  }

  .flatpickr-months .flatpickr-month {
    grid-area: month;
    left: 0;
    height: auto;
    background: #ffffff;
    color: #1b2027;
    border-radius: 0;
  }

  .flatpickr-months .flatpickr-prev-month {
    grid-area: arrow-left;
  }

  .flatpickr-months .flatpickr-next-month {
    grid-area: arrow-right;
  }

  .flatpickr-months .flatpickr-prev-month,
  .flatpickr-months .flatpickr-next-month {
    z-index: 0;
    position: unset;
    height: auto;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .flatpickr-months .flatpickr-prev-month:hover svg,
  .flatpickr-months .flatpickr-next-month:hover svg {
    fill: #0f55eb;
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
    padding: 4px 12px;
    font-family: var(--font-bold);
    height: 32px;
    border: 1px solid #d9e0e7;
    background: #ffffff;
    transition: background 140ms ease-in-out 0s;
  }

  .flatpickr-current-month .flatpickr-monthDropdown-months:hover {
    background: #f0f6fb;
  }

  .flatpickr-current-month
    .flatpickr-monthDropdown-months
    .flatpickr-monthDropdown-month {
    background: #ffffff;
  }

  .flatpickr-current-month .numInputWrapper {
    padding: 8px 8px 4px 10px;
    font-weight: bold;
    border: 1px solid #d9e0e7;
    height: 32px;
    width: auto;
    margin-left: -1px;
    transition: background 140ms ease-in-out 0s;
  }

  .flatpickr-current-month .numInputWrapper:hover {
    background: #f0f6fb;
  }

  .numInputWrapper span.arrowUp {
    display: none;
  }

  .numInputWrapper span.arrowDown {
    display: none;
  }

  .flatpickr-innerContainer {
    justify-content: center;
  }

  .flatpickr-weekdays {
    background: #ffffff;
  }

  span.flatpickr-weekday {
    color: #afb3b7;
    font-size: 100%;
    font-weight: 300;
    background: #ffffff;
    max-width: 32px;
  }

  .flatpickr-days {
    width: 224px;
  }

  .flatpickr-days .dayContainer {
    width: 224px;
    min-width: 224px;
    max-width: 224px;
  }

  .flatpickr-day {
    max-width: 29px;
    height: 29px;
    line-height: 26px;
    color: #1b2027;
    background: none;
    border: 2px solid transparent;
    border-radius: 4px;
  }

  .flatpickr-months .flatpickr-prev-month svg,
  .flatpickr-months .flatpickr-next-month svg {
    fill: #1b2027;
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
    color: #0f55eb;
    border-color: #0f55eb;
    font-weight: bold;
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
    color: #0f55eb;
    background: transparent;
    border-color: transparent;
  }

  .flatpickr-calendar.showTimeInput.hasTime .flatpickr-time {
    height: 48px;
    max-height: 48px;
    line-height: 48px;
    margin: 4px 0 0;
  }

  .flatpickr-time input {
    height: auto;
  }

  .flatpickr-time input.flatpickr-hour {
    font-family: var(--font-bold);
  }

  .flatpickr-time input:hover,
  .flatpickr-time .flatpickr-am-pm:hover,
  .flatpickr-time input:focus,
  .flatpickr-time .flatpickr-am-pm:focus {
    background: #f0f6fb;
  }
`;
