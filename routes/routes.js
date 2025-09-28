const express = require("express");
const router = express.Router();
const { books, users } = require("../db/db");

router.get("/", (req, res) => {
  res.send("Hello! The server is running ✅");
});

router.get("/books", (req, res) => {
  res.json(books);
});

router.get("/users", (req,res)=>{
    res.json(users);
})

module.exports = router;
