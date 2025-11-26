import db from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const registerUser = async (req, res) => {
  const { full_name, email, password, phone, street, city, state, zipcode } = req.body;

  if (!full_name || !email || !password || !phone || !street || !city || !state || !zipcode)
    return res.status(400).json({ message: "All fields are required" });

  try {
    db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
      if (result.length > 0)
        return res.status(400).json({ message: "Email already registered" });

      const hashedPassword = await bcrypt.hash(password, 10);

      db.query(
        `INSERT INTO users 
        (full_name, email, password, phone, street, city, state, zipcode)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [full_name, email, hashedPassword, phone, street, city, state, zipcode],
        (err, result) => {
          if (err) return res.status(500).json({ message: "Database error", error: err });

          res.json({ message: "User registered successfully" });
        }
      );
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};




export const loginUser = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "All fields are required" });

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
    if (result.length === 0)
      return res.status(400).json({ message: "User not found" });

    const user = result[0];

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        phone: user.phone,
        street: user.street,
        city: user.city,
        state: user.state,
        zipcode: user.zipcode,
      }
    });
  });
};
