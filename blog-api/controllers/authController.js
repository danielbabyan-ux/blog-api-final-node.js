const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

let users = [];

exports.register = async (req, res) => {
  const { username, email, password } = req.body;

  const existingUser = users.find(
    (user) => user.email === email
  );

  if (existingUser) {
    return res.status(400).json({
      message: "User already exists",
    });
  }

  const hashedPassword = await bcrypt.hash(
    password,
    10
  );

  const user = {
    id: users.length + 1,
    username,
    email,
    password: hashedPassword,
  };

  users.push(user);

  res.status(201).json({
    message: "User registered",
    user,
  });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    (user) => user.email === email
  );

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  const isMatch = await bcrypt.compare(
    password,
    user.password
  );

  if (!isMatch) {
    return res.status(400).json({
      message: "Wrong password",
    });
  }

  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    "mysecretkey"
  );

  res.json({
    token,
  });
};