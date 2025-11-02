import express from "express";
//
import supabase from "../supabase.js";

const router = express.Router();

// GET ALL
router.get("/all", async (req, res) => {
  try {
    const { data, error } = await supabase.from("bookmark").select("*");
    if (error) {
      console.error("Supbase error:", error);
      return;
    }
    console.log("Fetched data:", data);
    res.json(data);
  } catch (error) {
    console.error("Unexpected Error:", error);
  }
});

// GET BY ID
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase
      .from("bookmark")
      .select("*")
      .eq("id", `${id}`) // convert integer to string
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return res.status(500).json({ error: "Database error" });
    }

    res.json(data);
  } catch (err) {
    console.error("Unexpected Error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// DELETE BY ID

router.get("/delete/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const { data, error } = await supabase
      .from("bookmark")
      .delete()
      .eq("id", id);
    res.json(`Successfully deleted entry: ${id}`, data);
  } catch (error) {}
});

// CREATE A ENTRY

router.get("/add/:url/:post_id/:notes", async (req, res) => {
  const { url, post_id, notes } = req.params;

  try {
    const { data, error } = await supabase
      .from("bookmark")
      .insert([{ url: url, post_id: post_id, notes: notes }])
      .select();
    res.json(data);
  } catch (error) {}
});

// UPDATE A ENTRY

router.put("/update/:id", async (req, res) => {
  const { id } = req.params;
  const { url } = req.body;

  try {
    const { data, error } = await supabase
      .from("bookmark")
      .update({ url })
      .eq("id", id)
      .select();
    res.json(data);
  } catch (error) {}
});

export default router;
