const user = require("../models/userModel");

async function createUser(req, res) {
    try {
        const newUser = await User.createUser(req.body);
        res.status(201).json(newUser);
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({ error: "Error creating user" });
    }
}

async function getAllUsers(req, res) {
    try {
        const users = await User.getAllUsers();
        res.status(200).json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ error: "Error fetching users" });
    }
}

async function getUsersById(req, res) {
    try {
        const id = await User.getUserById(parseInt(req.parms.id));
        if (!id) {
            return res.status(404).json({ error: "User not found" });
        }
        res.json(id);
    } catch (error) {
        console.error("Error fetching user by ID:", error);
        res.status(500).json({ error: "Error fetching user by ID" });
    }
}

async function updateUser(req, res) {
    try {
        const updatedUser = await User.updateUser(parseInt(req.params.id), req.body);
        if (!updatedUser) {
            return res.status(404).json({ error: "User not found" });
        }
        res.json(updatedUser);
    } catch (error) {
        console.error("Error updating user:", error);
        res.status(500).json({ error: "Error updating user" });
    }   
}

async function deleteUser(req, res) {
    try {
        const deletedUser = await User.deleteUser(parseInt(req.params.id));
        if (!deletedUser) {
            return res.status(404).json({ error: "User not found" });
        }
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        console.error("Error deleting user:", error);
        res.status(500).json({ error: "Error deleting user" });
    }
}

async function searchUsers(req, res) {
  const searchTerm = req.query.searchTerm; // Extract search term from query params

  if (!searchTerm) {
    return res.status(400).json({ message: "Search term is required" });
  }

  try {
    const users = await User.searchUsers(searchTerm);
    res.json(users);
  } catch (error) {
    console.error("Controller error in searchUsers:", error);
    res.status(500).json({ message: "Error searching users" });
  }
}

async function getUsersWithBooks(req, res) {
    try {
        const usersWithBooks = await User.getUsersWithBooks();
        res.json(users);
  } catch (error) {
    console.error("Controller error in getUsersWithBooks:", error);
    res.status(500).json({ message: "Error fetching users with books" });
  }
}

module.exports = {
    createUser,
    getAllUsers,
    getUsersById,
    updateUser,
    deleteUser,
    searchUsers,
    getUsersWithBooks
};