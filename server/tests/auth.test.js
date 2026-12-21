
// Set a test-only JWT secret before loading the application
process.env.JWT_SECRET = "test-only-jwt-secret-for-automated-tests";

// Import Supertest
const request = require("supertest");

// Import bcrypt to verify password hashing
const bcrypt = require("bcryptjs");

// Import the Express application
const app = require("../app");

// Import the User model
const User = require("../models/User");

// Import temporary database helpers
const {
    startDatabase,
    clearDatabase,
    stopDatabase
} = require("./testDatabase");

// Allow extra time for MongoDB startup and database operations
jest.setTimeout(30000);

// Start the test database before running tests
beforeAll(async () => {
    await startDatabase();
});

// Clear the database before each test
beforeEach(async () => {
    await clearDatabase();
});

// Stop the database after all tests
afterAll(async () => {
    await stopDatabase();
});

// Group authentication tests
describe("Authentication API", () => {

    // Successful registration
    test("should register a new user", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "testuser",
                email: "test@example.com",
                password: "testPassword123"
            });

        expect(response.status).toBe(201);
        expect(response.body.message).toBe("User registered successfully");
        expect(response.body.user.username).toBe("testuser");

        // Confirm the password is not returned
        expect(response.body.user.password).toBeUndefined();

        // Confirm the password was hashed in the database
        const user = await User.findOne({
            email: "test@example.com"
        });

        expect(user.password).not.toBe("testPassword123");
        expect(
            await bcrypt.compare("testPassword123", user.password)
        ).toBe(true);
    });

    // Reject missing registration fields
    test("should reject registration with missing fields", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "testuser"
            });

        expect(response.status).toBe(400);
    });

    // Reject usernames that are too short
    test("should reject usernames shorter than 3 characters", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "ab",
                email: "test@example.com",
                password: "testPassword123"
            });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe(
            "Username must be between 3 and 30 characters"
        );
    });

    // Reject usernames that are too long
    test("should reject usernames longer than 30 characters", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "a".repeat(31),
                email: "test@example.com",
                password: "testPassword123"
            });

        expect(response.status).toBe(400);
    });

    // Reject invalid email addresses
    test("should reject invalid email addresses", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "testuser",
                email: "not-an-email",
                password: "testPassword123"
            });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe(
            "Please enter a valid email address"
        );
    });

    // Reject passwords shorter than 8 characters
    test("should reject passwords that are too short", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "testuser",
                email: "test@example.com",
                password: "short"
            });

        expect(response.status).toBe(400);
    });

    // Reject passwords longer than 72 characters
    test("should reject passwords longer than 72 characters", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "testuser",
                email: "test@example.com",
                password: "a".repeat(73)
            });

        expect(response.status).toBe(400);
    });

    // Reject duplicate usernames or emails
    test("should reject duplicate accounts", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                username: "testuser",
                email: "test@example.com",
                password: "testPassword123"
            });

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                username: "testuser",
                email: "another@example.com",
                password: "anotherPassword123"
            });

        expect(response.status).toBe(409);
    });

    // Successful login
    test("should log in an existing user", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                username: "testuser",
                email: "test@example.com",
                password: "testPassword123"
            });

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "test@example.com",
                password: "testPassword123"
            });

        expect(response.status).toBe(200);
        expect(response.body.token).toBeDefined();
        expect(response.body.user.username).toBe("testuser");
    });

    // Reject incorrect passwords
    test("should reject incorrect login credentials", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                username: "testuser",
                email: "test@example.com",
                password: "testPassword123"
            });

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "test@example.com",
                password: "wrongPassword123"
            });

        expect(response.status).toBe(401);
        expect(response.body.message).toBe(
            "Invalid email or password"
        );
    });

    // Reject login for an account that does not exist
    test("should reject login for an unknown email", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "unknown@example.com",
                password: "testPassword123"
            });

        expect(response.status).toBe(401);
    });

});
