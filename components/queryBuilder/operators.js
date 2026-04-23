import TextField from "./inputs/textField";
import DatePicker from "./inputs/datePicker";
import AsyncSelectInput from "./inputs/asyncSelectInput";

const components = {
  TextField,
  DatePicker,
  AsyncSelectInput
};

const defaultOperators = {
  is: {
    data: {
      filterOperatorKey: "is",
      label: "is",
      dataType: "text"
    }
  },
  isNot: {
    data: {
      filterOperatorKey: "is_not",
      label: "is not",
      dataType: "text"
    }
  },
  hasAnyValue: {
    data: {
      filterOperatorKey: "has_any_value",
      label: "has any value"
    }
  },
  isUnknown: {
    data: {
      filterOperatorKey: "is_unknown",
      label: "is unknown"
    }
  },
  contains: {
    data: {
      filterOperatorKey: "contains",
      label: "contains",
      dataType: "text"
    }
  },
  doesNotContain: {
    data: {
      filterOperatorKey: "does_not_contain",
      label: "does not contain",
      dataType: "text"
    }
  },
  startsWith: {
    data: {
      filterOperatorKey: "starts_with",
      label: "starts with",
      dataType: "text"
    }
  },
  endsWith: {
    data: {
      filterOperatorKey: "ends_with",
      label: "ends with",
      dataType: "text"
    }
  },
  greaterThanNumber: {
    data: {
      filterOperatorKey: "greater_than_number",
      label: "greater than",
      dataType: "number"
    }
  },
  lessThanNumber: {
    data: {
      filterOperatorKey: "less_than_number",
      label: "less than",
      dataType: "number"
    }
  },
  isTrue: {
    data: {
      filterOperatorKey: "true",
      label: "is true"
    }
  },
  isFalse: {
    data: {
      filterOperatorKey: "false",
      label: "is false"
    }
  },
  // isExactly: {
  //   data: {
  //     filterOperatorKey: "exactly",
  //     label: "is exactly",
  //     dataType: "date"
  //   }
  // },
  after: {
    data: {
      filterOperatorKey: "after",
      label: "is after",
      dataType: "date"
    }
  },
  on: {
    data: {
      filterOperatorKey: "is_on",
      label: "is on",
      dataType: "date"
    }
  },
  before: {
    data: {
      filterOperatorKey: "before",
      label: "is before",
      dataType: "date"
    }
  },
  betweenDate: {
    data: {
      filterOperatorKey: "between_date",
      label: "is between",
      dataType: "date"
    }
  }
};

const defaultOperatorComponents = {
  is: TextField,
  on: DatePicker,
  isNot: TextField,
  after: DatePicker,
  before: DatePicker,
  endsWith: TextField,
  contains: TextField,
  // isExactly: DatePicker,
  startsWith: TextField,
  betweenDate: DatePicker,
  doesNotContain: TextField,
  lessThanNumber: TextField,
  greaterThanNumber: TextField
};

const defaultDataTypeOperators = {
  String: ["is", "isNot", "startsWith", "endsWith", "contains", "doesNotContain", "hasAnyValue", "isUnknown"],
  Number: ["is", "isNot", "greaterThanNumber", "lessThanNumber", "isUnknown", "hasAnyValue"],
  Boolean: ["isTrue", "isFalse", "isUnknown", "hasAnyValue"],
  Date: [
    "on",
    "before",
    "after",
    // "isExactly",
    "betweenDate",
    "isUnknown",
    "hasAnyValue"
  ]
};

export const getQueryBuilderOperators = ({ dataType, operators }) => {
  if (operators) {
    return operators.map((obj) => {
      const operator = {};
      operator.data = {
        ...defaultOperators[obj.operator].data,
        maxRange: obj.max_range_in_days,
        resourceType: obj.resource_type
      };
      operator.component = obj.component ? components[obj.component] : defaultOperatorComponents[obj.operator];
      return operator;
    });
  }

  return defaultDataTypeOperators[dataType].map((op) => {
    const operator = {};
    operator.data = defaultOperators[op].data;
    operator.component = defaultOperatorComponents[op];
    return operator;
  });
};

export const getRuleBuilderOperators = ({ dataType, operators }) => {
  if (operators) {
    return operators.map((obj) => {
      const operator = {};
      operator.data = {
        ...defaultOperators[obj.operator].data,
        maxRange: obj.max_range_in_days,
        resourceType: obj.resource_type
      };
      operator.component = obj.component ? components[obj.component] : defaultOperatorComponents[obj.operator];
      return operator;
    });
  }

  return defaultDataTypeOperators[dataType].map((op) => {
    const operator = {};
    operator.data = defaultOperators[op].data;
    operator.component = defaultOperatorComponents[op];
    return operator;
  });
};
