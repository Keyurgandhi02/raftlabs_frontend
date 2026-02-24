export const validate = (values, rules) => {
  const errors = {};

  Object.keys(rules).forEach((field) => {
    const value = values[field];
    const fieldRules = rules[field];

    fieldRules.forEach((rule) => {
      if (rule.type === "required" && !value?.trim()) {
        errors[field] = rule.message;
      }

      if (rule.type === "pattern" && value && !rule.pattern.test(value)) {
        errors[field] = rule.message;
      }

      if (rule.type === "minLength" && value && value.length < rule.value) {
        errors[field] = rule.message;
      }
    });
  });

  return errors;
};
