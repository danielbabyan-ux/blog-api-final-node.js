let users = [];

exports.getUsers = (req, res) => {
  res.json(users);
};

exports.getUser = (req, res) => {
  const user = users.find(
    (u) => u.id == req.params.id
  );

  res.json(user);
};

exports.deleteUser = (req, res) => {
  users = users.filter(
    (u) => u.id != req.params.id
  );

  res.json({
    message: "User deleted",
  });
};