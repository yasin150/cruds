// const express = require("express");
// const bodyParser = require("body-parser");
// const cors = require("cors");
// const { Client } = require("pg");

// const app = express();
// const port = 3000;

// // Middleware
// app.use(bodyParser.json());
// app.use(cors());  


// // Middleware
// app.use(bodyParser.json());

// // PostgreSQL client
// const client = new Client({
//   host: "localhost",
//   port: 5000,
//   user: "postgres",
//   password: "Suzuki150@",
//   database: "mydb" 
// });

// client.connect()
//   .then(() => console.log(" Connected to PostgreSQL"))
//   .catch(err => console.error(" Connection error", err.stack));



// // CREATE 
// app.post("/users", async (req, res) => {
//   const { name, email } = req.body;
//   try {
//     const result = await client.query(
//       "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
//       [name, email]
//     );
//     res.json(result.rows[0]);
//   } catch (err) {
//     res.status(500).send(err.message);
//   }
// });

// // READ 
// app.get("/users", async (req, res) => {
//   try {
//     const result = await client.query("SELECT * FROM users");
//     res.json(result.rows);
//   } catch (err) {
//     res.status(500).send(err.message);
//   }
// });

// // READ 
// app.get("/users/:id", async (req, res) => {
//   try {
//     const result = await client.query("SELECT * FROM users WHERE id=$1", [
//       req.params.id,
//     ]);
//     res.json(result.rows[0]);
//   } catch (err) {
//     res.status(500).send(err.message);
//   }
// });

// // UPDATE 
// app.put("/users/:id", async (req, res) => {
//   const { name, email } = req.body;
//   try {
//     const result = await client.query(
//       "UPDATE users SET name=$1, email=$2 WHERE id=$3 RETURNING *",
//       [name, email, req.params.id]
//     );
//     res.json(result.rows[0]);
//   } catch (err) {
//     res.status(500).send(err.message);
//   }
// });

// // DELETE 
// app.delete("/users/:id", async (req, res) => {
//   try {
//     await client.query("DELETE FROM users WHERE id=$1", [req.params.id]);
//     res.json({ message: "User deleted successfully" });
//   } catch (err) {
//     res.status(500).send(err.message);
//   }
// });



// app.listen(port, () => {
//   console.log(`🚀 Server running at http://localhost:${port}`);
// });


const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { Client } = require("pg");

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(cors());

// PostgreSQL (cloud DB connection string from Supabase/Neon/Render)
const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

client.connect()
  .then(() => console.log("✅ Connected to PostgreSQL"))
  .catch(err => console.error("❌ DB Connection Error:", err.stack));

// Routes (CRUD)
app.get("/users", async (req, res) => {
  try {
    const result = await client.query("SELECT * FROM users");
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.post("/users", async (req, res) => {
  const { name, email } = req.body;
  try {
    const result = await client.query(
      "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
      [name, email]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.put("/users/:id", async (req, res) => {
  const { name, email } = req.body;
  try {
    const result = await client.query(
      "UPDATE users SET name=$1, email=$2 WHERE id=$3 RETURNING *",
      [name, email, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.delete("/users/:id", async (req, res) => {
  try {
    await client.query("DELETE FROM users WHERE id=$1", [req.params.id]);
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
