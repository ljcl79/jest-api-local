const request = require("supertest");
const { app, server } = require("../app.js");

describe("Validando CRUD de personas", () => {

    it("Consultando las personas", async () => {
        const response = await request(app).get("/personas").expect(200);

        expect(response.body).toBeInstanceOf(Array);
        expect(response.body.length).toBe(2);
    });
});