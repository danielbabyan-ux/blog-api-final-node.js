const express = require("express");

const router = express.Router();

const {
  getUsers,
  getUser,
  deleteUser,
} = require("../controllers/userController");

router.get("/", getUsers);
router.get("/:id", getUser);
router.delete("/:id", deleteUser);

module.exports = router;