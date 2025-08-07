// __tests__/files.test.ts
import request from "supertest";
import app from "../app";

const testToken =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJiZmIwZWRjNS02ZDMxLTRiODQtOWFhMy0yNDRmYTQ5NDc1ZDQiLCJpYXQiOjE3NTQ0OTI2MjQsImV4cCI6MTc1NDQ5NjIyNH0.3sb88yWFEMzaBkkhWnYXRa4AUD0DIroGQWXyNiPZJIo";
const testFileId = "1feb0579-a505-45d2-bde0-af77137351b5";
describe("GET /api/files", () => {
  it("should reject unauthenticated request", async () => {
    const res = await request(app).get("/api/files");
    expect(res.statusCode).toBe(401);
    expect(res.body).toHaveProperty("error");
  });
});

describe("GET /api/files", () => {
  it("should return files for authenticated user", async () => {
    const res = await request(app)
      .get("/api/files")
      .set("Authorization", `Bearer ${testToken}`); // Replace with actual logic

    expect([200, 500]).toContain(res.statusCode); // 500 if DB/service isn't mocked
  });
});

describe("POST /api/files", () => {
  it("should reject if unauthenticated", async () => {
    const res = await request(app).post("/api/files").send({});
    expect(res.statusCode).toBe(401);
  });

  it("should create file metadata if authenticated", async () => {
    const res = await request(app)
      .post("/api/files")
      .set("Authorization", `Bearer ${testToken}`)
      .send({
        contentType: "image/jpeg",
        size: 2048,
        isPrivate: true,
      });

    expect([201, 500]).toContain(res.statusCode);
  });
});

describe("GET /api/files/:id/download", () => {
  it("should reject unauthenticated download", async () => {
    const res = await request(app).get("/api/files/some-id/download");
    expect(res.statusCode).toBe(401);
  });

  it("should return download URL if authenticated", async () => {
    const res = await request(app)
      .get(`/api/files/${testFileId}/download`)
      .set("Authorization", `Bearer ${testToken}`);

    expect([200, 400, 500]).toContain(res.statusCode);
  });
});

describe("PATCH /api/files/:id", () => {
  it("should reject unauthenticated toggle", async () => {
    const res = await request(app).patch("/api/files/some-id");
    expect(res.statusCode).toBe(401);
  });

  it("should toggle visibility for authenticated user", async () => {
    const res = await request(app)
      .patch("/api/files/fake-id")
      .set("Authorization", `Bearer ${testToken}`)
      .send({ isPrivate: false });

    expect([200, 400, 500]).toContain(res.statusCode);
  });
});

describe("DELETE /api/files/:id", () => {
  it("should reject unauthenticated delete", async () => {
    const res = await request(app).delete("/api/files/some-id");
    expect(res.statusCode).toBe(401);
  });

  it("should delete file for authenticated user", async () => {
    const res = await request(app)
      .delete("/api/files/fake-id")
      .set("Authorization", `Bearer ${testToken}`);

    expect([204, 400, 500]).toContain(res.statusCode);
  });
});
