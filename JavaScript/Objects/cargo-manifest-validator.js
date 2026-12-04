function normalizeUnits(manifest) {
  return {
    ...manifest,
    weight: manifest.unit === "lb"
      ? manifest.weight * 0.45
      : manifest.weight,
    unit: "kg"
  };
}

function validateManifest(manifest) {
  const errors = {};

  const validators = {
    containerId: value => Number.isInteger(value) && value > 0,
    destination: value => typeof value === "string" && value.trim().length > 0,
    weight: value => typeof value === "number" && Number.isFinite(value) && value > 0,
    unit: value => value === "kg" || value === "lb",
    hazmat: value => typeof value === "boolean"
  };

  for (const property in validators) {
    if (!Object.hasOwn(manifest, property)) {
      errors[property] = "Missing";
    } else if (!validators[property](manifest[property])) {
      errors[property] = "Invalid";
    }
  }

  return errors;
}

function processManifest(manifest) {
  const errors = validateManifest(manifest);

  if (Object.keys(errors).length === 0) {
    const normalized = normalizeUnits(manifest);

    console.log(`Validation success: ${manifest.containerId}`);
    console.log(`Total weight: ${normalized.weight} kg`);
  } else {
    console.log(`Validation error: ${manifest.containerId}`);
    console.log(errors);
  }
}
