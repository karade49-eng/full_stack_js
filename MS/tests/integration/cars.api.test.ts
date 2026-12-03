import request from "supertest";
import app from "../../src/app";

describe("GET /api/v1/cars", () => {
  it("should return status 200", async () => {
    const response = await request(app)
      .get("/api/v1/cars");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  it("should return 404 for invalid route", async () => {
    const response = await request(app)
      .get("/api/v1/invalid");

    expect(response.status).toBe(404);
  });
});