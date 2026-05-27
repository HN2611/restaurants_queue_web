const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server Running");
});


module.exports = app;

app.post("/api/staff/login", (req, res) => {

  const { username, password } = req.body;

  /*
    DEMO ACCOUNT
    Owner cấp account cho staff
  */

  const staffAccount = {
    username: "staff01",
    password: "123456"
  };

  if (
    username === staffAccount.username &&
    password === staffAccount.password
  ) {

    return res.status(200).json({

      message: "Login Success",

      staff: {
        username
      }

    });

  }

  return res.status(401).json({

    message: "Invalid credentials"

  });

});