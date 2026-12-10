
export function validateAppeal(values) {
  const errors = {};

  if (!values.reason.trim()) {
    errors.reason = "Appeal reason is required.";
  } else if (values.reason.trim().length < 20) {
    errors.reason = "Please provide at least 20 characters.";
  }

  if (!values.evidence.trim()) {
    errors.evidence = "Supporting evidence is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  return errors;
}
