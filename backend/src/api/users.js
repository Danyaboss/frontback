const express = require('express');
const router = express.Router();

let users = [];

router.get('/', (req, res) => {
  const allUsers = users.map(u => ({ id: u.id, username: u.username }));
  res.json(allUsers);
});

module.exports = router;