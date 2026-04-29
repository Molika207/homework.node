import { User } from "../models/User.js";

export class UserController {
  static async createUser(req, res) {
    try {
      const { name, email } = req.body;
      const user = await User.create({ name, email });

      res.status(201).json({
        message: "User created successfully",
        user
      });
    } catch (error) {
      res.status(500).json({ message: "Error creating user" });
    }
  }

  static async getUsers(req, res) {
    try {
      const users = await User.getAll();
      const [firstUser] = users;

      res.json({
        total: users.length,
        firstUser,
        users
      });
    } catch (error) {
      res.status(500).json({ message: "Error fetching users" });
    }
  }
}
