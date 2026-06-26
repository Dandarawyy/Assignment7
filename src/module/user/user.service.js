import { userModel } from "../../databse/model/users.model.js";

// Q1: Create a new user (using build and save)
// Make sure that the email does not exist before
export const signUp = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if email already exists
    const existingUser = await userModel.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: "Email already exists." });
    }

    // Using build and save
    const user = userModel.build({ name, email, password, role });
    await user.save();

    res.status(201).json({ message: "User added successfully." });
  } catch (error) {
    res.status(500).json({ message: "Error creating user", error: error.message });
  }
};

// Q2: Create or update based on PK and use skip validation option
export const createOrUpdate = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, age, role } = req.body;

    // upsert creates or updates based on PK, with validate: false to skip validation
    await userModel.upsert(
      { id, name, email, age, role },
      { validate: false }
    );

    res.status(200).json({ message: "User created or updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error upserting user", error: error.message });
  }
};

// Q3: Find a user by their email address
export const getUserByEmail = async (req, res) => {
  try {
    const { email } = req.query;

    const user = await userModel.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json({ message: "no user found" });
    }

    res.status(200).json({ user });
  } catch (error) {
    res.status(500).json({ message: "Error finding user", error: error.message });
  }
};

// Q4: Retrieve a user by their PK, excluding the "role" field
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await userModel.findByPk(id, {
      attributes: { exclude: ["role"] },
    });

    if (!user) {
      return res.status(404).json({ message: "no user found" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Error finding user", error: error.message });
  }
};
