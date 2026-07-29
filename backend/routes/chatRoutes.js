const express = require("express");
const router = express.Router();

const { chatWithJarvis } = require("../controllers/chatController");

router.post("/", chatWithJarvis);

module.exports = router;