const { model } = require("mongoose");

const loginValidation = (req) => {
  firstError(req);
  const { email, password } = req.body;
  if (!email || !password) {
    throw new Error("please complete all details");
  }
};

const registerValidation = (req) => {
  firstError(req);
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    throw new Error("please complete all details");
  }
};

const firstError = (req) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    throw new Error("please fill all the fields ");
  }
};

module.exports = Validation = {
  registerValidation,
  loginValidation,
  firstError,
};
