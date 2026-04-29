import { db } from "../config/db.js";

export class User {
  constructor(id, name, email) {
    this.id = id;
    this.name = name;
    this.email = email;
  }

  static async create({ name, email }) {
    const query = "INSERT INTO users (name, email) VALUES (?, ?)";
    const [result] = await db.execute(query, [name, email]);
    return new User(result.insertId, name, email);
  }

  static async getAll() {
    const [rows] = await db.execute("SELECT * FROM users");
    return rows;
  }
}
