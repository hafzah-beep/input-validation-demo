const express = require("express");
const validateRegister = require("./middleware/validateRegister");

const app = express();
const PORT = 3000;

app.use(express.json());

app.post("/register", validateRegister, (req, res) => {
  const { name, email } = req.body;

  res.status(201).json({
    success: true,
    message: "Registrasi berhasil",
    data: {
      name,
      email
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});