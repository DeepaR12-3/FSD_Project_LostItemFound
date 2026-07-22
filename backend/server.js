const express = require("express");
const { createClient } = require("@supabase/supabase-js");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY,
);

// Routes
app.get("/api/items", async (req, res) => {
  const { data, error } = await supabase
    .from("items")
    .select("*")
    .order("date", { ascending: false });
  if (error) return res.status(500).json({ message: error.message });
  res.json(data);
});

app.post("/api/items", async (req, res) => {
  const { name, description, location, status } = req.body;
  const { data, error } = await supabase
    .from("items")
    .insert([{ name, description, location, status }])
    .select()
    .single();
  if (error) return res.status(400).json({ message: error.message });
  res.status(201).json(data);
});

app.put("/api/items/:id", async (req, res) => {
  const { name, description, location, status } = req.body;
  const { data, error } = await supabase
    .from("items")
    .update({ name, description, location, status })
    .eq("id", req.params.id)
    .select()
    .single();
  if (error) return res.status(400).json({ message: error.message });
  res.json(data);
});

app.delete("/api/items/:id", async (req, res) => {
  const { error } = await supabase
    .from("items")
    .delete()
    .eq("id", req.params.id);
  if (error) return res.status(500).json({ message: error.message });
  res.json({ message: "Item deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
