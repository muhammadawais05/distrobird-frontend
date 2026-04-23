export const defaultRunOption = "continuously";

export const runOptions = [
  { label: "Once", value: "once" },
  { label: "Continuously", value: "continuously" }
];

export const validateRuleForm = (values) => {
  const errors = {};

  if (!values.name) errors.name = "Enter workflow name";

  return errors;
};
