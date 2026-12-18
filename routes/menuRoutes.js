const express = require("express");
const router = express.Router();
const MenuItem = require("./..//models/MenuItem.js"); // Import the MenuItem model

// POST Route to add a new menu item
router.post("/", async (req, res) => {
  try {
    const data = req.body;

    // Create a new instance of the MenuItem model with the data from the request body
    const newMenuItem = new MenuItem(data);

    // Save the new menu item to the database
    const response = await newMenuItem.save();
    console.log("data saved successfully");
    res
      .status(200)
      .json({ message: "Menu item saved successfully", menuItem: response });
  } catch (error) {
    console.log("Error saving menu item:", error);
    res.status(500).json({ error: "Error saving menu item" });
  }
});

// GET method to get the menu items
router.get("/", async (req, res) => {
  try {
    const data = await MenuItem.find();
    console.log("data fetched");
    res.status(200).json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/:taste", async (req, res) => {
  try {
    const taste = req.params.taste; // Extract the taste from the URL parameter
    const response = await MenuItem.find({ taste: taste });
    console.log("response fetched");
    if (response.length > 0) {
      res.status(200).json(response);
    } else {
      res.status(404).json({ error: "Invalid taste" });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


// PUT method to update a menu item
router.put("/:id", async (req, res) => {
  try {
    const menuItemId = req.params.id; // Extract the id from the URL parameter
    const updatedMenuItemData = req.body; // Updated data for the menu item

    const response = await MenuItem.findByIdAndUpdate(
      menuItemId,
      updatedMenuItemData,
      {
        new: true, // Return the updated document
        runValidators: true, // Run Mongoose validation
      },
    );

    if (!response) {
      return res.status(404).json({ error: "Menu item not found" });
    }

    console.log("data updated");
    res.status(200).json(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


// DELETE method to delete a menu item
router.delete("/:id", async (req, res) => {
  try {
    const menuItemId = req.params.id; // Extract the id from the URL parameter

    const response = await MenuItem.findByIdAndDelete(menuItemId);

    if (!response) {
      return res.status(404).json({ error: "Menu item not found" });
    }

    console.log("data deleted");
    res.status(200).json({ message: "Menu item deleted successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});
module.exports = router;
