import User from "../models/UserModel";

const createUser = async (req: any, res: any) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ error: "Name and email are required" });
    }
    const user = await User.create({ name });
    res.status(201).json(user);
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export default { createUser };
