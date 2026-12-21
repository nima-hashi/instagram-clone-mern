
// Import Supertest to send HTTP requests
const request = require("supertest");

// Import the Express application
const app = require("../app");

// Group tests for the Express application
describe("Express application", () => {

    // Test the health-check endpoint
    test("GET / should return a successful response", async () => {
        const response = await request(app).get("/");

        expect(response.status).toBe(200);
        expect(response.text).toBe("Instagram Clone API is running!");
    });

});
