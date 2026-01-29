const request = require("supertest");

describe("API Tests", () => {

    it("Consultar post", async () => {
        await request("https://jsonplaceholder.typicode.com").get("/users").expect(200);
    });
});