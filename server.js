const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("."));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.post("/calculate", (req, res) => {
  const { num1, num2, operator } = req.body;

  let result;

  if (operator === "+") {
    result = num1 + num2;
  } else if (operator === "-") {
    result = num1 - num2;
  } else if (operator === "*") {
    result = num1 * num2;
  } else if (operator === "/") {
    if (num2 === 0) {
      return res.status(400).json({
        error: "Cannot divide by zero"
      });
    }

    result = num1 / num2;
  } else {
    return res.status(400).json({
      error: "Invalid operator"
    });
  }

  res.json({
    num1,
    num2,
    operator,
    result
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});