import request from "supertest";
import app from "../app.js";

describe("POST /api/auth/login", () => {
  it("POST /api/auth/login -> retourne 200 + message + user", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "alice@gmail.com", password: "alice123" });

    expect(res.statusCode).toBe(200);

    // Vérifie le JSON réel
    expect(res.body).toHaveProperty("message");
    expect(res.body.message).toMatch(/Connexion réussie/i);

    expect(res.body).toHaveProperty("user");
    expect(res.body.user).toHaveProperty("id");
    expect(res.body.user).toHaveProperty("email");
  });
});
