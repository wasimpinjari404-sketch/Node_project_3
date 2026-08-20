import { checkValue } from "../utilities/validation.js";

function getCategory(req, res) {
  res.send({ message: "fetch data from category tablet" });
}

function insertCategory(req, res) {
  if (checkValue(req.body.name)) {
    res.send({ message: "Invalid Category" });
  } else {
    res.send({ message: "Valid  Category" });
  }
}

export { getCategory, insertCategory }
