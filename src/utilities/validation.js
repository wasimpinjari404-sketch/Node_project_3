import validator from "validator";

function checkValue(data) {
  if (validator.isEmpty(data) || !validator.isLength(data, { min: 2 })) {
    return true;
  } else {
    return false;
  }
}

export { checkValue }
