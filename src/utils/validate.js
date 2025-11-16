export const validateHikeForm = (form) => {
  const errors = {};

  const requiredFields = {
    name: "Name",
    location: "Location",
    parkingAvailable: "Parking Available",
    length: "Length",
    unit: "Unit",
    difficulty: "Difficulty",
  };

  for (const [key, friendlyName] of Object.entries(requiredFields)) {
    if (
      !form[key] ||
      (typeof form[key] === "string" && form[key].trim() === "")
    ) {
      errors[key] = `${friendlyName} is required.`;
    }
  }

  if (!form.date) {
    errors.date = "Date of the hike is required.";
  }

  if (form.length && isNaN(parseFloat(form.length))) {
    errors.length = "Length must be a valid number.";
  }

  return errors;
};
