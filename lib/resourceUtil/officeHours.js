export const daysOfWeek = {
  monday: "Mon",
  tuesday: "Tue",
  wednesday: "Wed",
  thursday: "Thur",
  friday: "Fri",
  saturday: "Sat",
  sunday: "Sun"
};

export const parseOfficeHours = (officeHours, forForm = true) => {
  const data = {};
  Object.keys(daysOfWeek).forEach((day) => {
    data[day] = [];
  });
  (officeHours || []).forEach(({ attributes }) => {
    const fromSplit = [
      `${attributes.from_in_timezone}`.slice(0, -2),
      `${attributes.from_in_timezone}`.slice(-2)
    ];
    const toSplit = [
      `${attributes.to_in_timezone}`.slice(0, -2),
      `${attributes.to_in_timezone}`.slice(-2)
    ];
    if (forForm) {
      const from = new Date();
      const to = new Date();
      from.setHours(parseInt(fromSplit[0], 10));
      from.setMinutes(parseInt(fromSplit[1], 10));
      from.setSeconds(0);
      to.setHours(parseInt(toSplit[0], 10));
      to.setMinutes(parseInt(toSplit[1], 10));
      to.setSeconds(0);
      data[attributes.day].push({ from, to, id: attributes.id });
    } else {
      data[attributes.day].push({
        from: fromSplit.join(":"),
        to: toSplit.join(":")
      });
    }
  });
  return data;
};

export const officeHoursInitialValues = (workable, officeHours) => {
  return {
    availability: workable?.attributes?.availability,
    ...parseOfficeHours(officeHours)
  };
};

const formatUnit = (mins) => {
  if (mins >= 10) return `${mins}`;
  return `0${mins}`;
};

export const extractOfficeHourAttributes = (values) => {
  const officeHourAttributes = [];
  let from;
  let to;
  Object.keys(daysOfWeek).forEach((day) => {
    values[day].forEach((block) => {
      if (block.from && block.to) {
        if (Array.isArray(block.from)) {
          from = parseInt(
            `${block.from[0].getHours()}${formatUnit(
              block.from[0].getMinutes()
            )}`,
            10
          );
        } else {
          from = parseInt(
            `${block.from.getHours()}${formatUnit(block.from.getMinutes())}`,
            10
          );
        }
        if (Array.isArray(block.to)) {
          to = parseInt(
            `${block.to[0].getHours()}${formatUnit(block.to[0].getMinutes())}`,
            10
          );
        } else {
          to = parseInt(
            `${block.to.getHours()}${formatUnit(block.to.getMinutes())}`,
            10
          );
        }
      }
      if (from && to) {
        const timeBlock = { day, from, to };
        if (block.id) timeBlock.id = block.id;
        officeHourAttributes.push(timeBlock);
      }
    });
  });
  return officeHourAttributes;
};

export const officeHoursFinalValues = (values) => {
  const finalValues = {
    availability: values.availability
  };
  if (finalValues.availability === "specific_hours") {
    finalValues.office_hours_attributes = extractOfficeHourAttributes(values);
  }
  return finalValues;
};
