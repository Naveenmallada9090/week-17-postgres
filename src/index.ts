import express from "express";
import { Pool } from "pg";

const app = express();
app.use(express.json());

const pool = new Pool({
  connectionString: "postgresql://neondb_owner:npg_6BjcxnWOCeA4@ep-bitter-fog-avmuywz9-pooler.c-11.us-east-1.aws.neon.tech/neondb?sslmode=verify-full&channel_binding=require"
});

app.post("/signup", async (req, res) => {
  const { username, password, email } = req.body;

  // Basic validation
  if (!username || !password || !email) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  let client;
  try {
    client = await pool.connect();
    const insertQuery = "INSERT INTO users (username, email, password) VALUES ($1, $2, $3)";
    const values = [username, email, password];
    await client.query(insertQuery, values);

    res.json({ message: "You have signed up" });
  } catch (err: any) {
    console.error("Signup error:", err);
    if (err.code === '23505') { // Unique violation
      if (err.constraint === 'users_username_key') {
        res.status(409).json({ error: "Username already exists" });
      } else if (err.constraint === 'users_email_key') {
        res.status(409).json({ error: "Email already exists" });
      } else {
        res.status(409).json({ error: "Duplicate key violation" });
      }
    } else {
      res.status(500).json({ error: "Internal server error" });
    }
  } finally {
    if (client) {
      client.release();
    }
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});