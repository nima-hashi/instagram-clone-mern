
// Set a test-only JWT secret before loading the application
process.env.JWT_SECRET = "test-only-jwt-secret-for-automated-tests";

// Import Supertest
const request = require("supertest");

// Import the Express application
const app = require("../app");

// Import temporary database helpers
const {
    startDatabase,
    clearDatabase,
    stopDatabase
} = require("./testDatabase");

// Allow extra time for MongoDB startup and database operations
jest.setTimeout(30000);

// Start the test database
beforeAll(async () => {
    await startDatabase();
});

// Clear the database before each test
beforeEach(async () => {
    await clearDatabase();
});

// Stop the test database after all tests
afterAll(async () => {
    await stopDatabase();
});

// Helper function to register and log in a user
const createUser = async (username, email) => {
    await request(app)
        .post("/api/auth/register")
        .send({
            username,
            email,
            password: "testPassword123"
        });

    const response = await request(app)
        .post("/api/auth/login")
        .send({
            email,
            password: "testPassword123"
        });

    return {
        token: response.body.token,
        user: response.body.user
    };
};

// Helper function to create a post
const createPost = async (token) => {
    const response = await request(app)
        .post("/api/posts")
        .set("Authorization", `Bearer ${token}`)
        .send({
            caption: "My test post",
            imageUrl: "https://example.com/test-image.jpg"
        });

    return response;
};

// Group post API tests
describe("Posts API", () => {

    // Public users can retrieve posts
    test("should retrieve all posts", async () => {
        const response = await request(app).get("/api/posts");

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    // Reject post creation without a token
    test("should reject post creation without authentication", async () => {
        const response = await request(app)
            .post("/api/posts")
            .send({
                caption: "My post",
                imageUrl: "https://example.com/image.jpg"
            });

        expect(response.status).toBe(401);
    });

    // Reject invalid JWT tokens
    test("should reject an invalid token", async () => {
        const response = await request(app)
            .post("/api/posts")
            .set("Authorization", "Bearer invalid-token")
            .send({
                caption: "My post",
                imageUrl: "https://example.com/image.jpg"
            });

        expect(response.status).toBe(401);
    });

    // Successfully create a post
    test("should create a post for an authenticated user", async () => {
        const user = await createUser(
            "testuser",
            "test@example.com"
        );

        const response = await createPost(user.token);

        expect(response.status).toBe(201);
        expect(response.body.caption).toBe("My test post");
        expect(response.body.username).toBe("testuser");
        expect(response.body.userId).toBe(user.user.id);
    });

    // Successfully like and unlike a post
    test("should like and unlike a post", async () => {
        const user = await createUser(
            "testuser",
            "test@example.com"
        );

        const postResponse = await createPost(user.token);
        const postId = postResponse.body._id;

        // Like the post
        const likeResponse = await request(app)
            .put(`/api/posts/${postId}/like`)
            .set("Authorization", `Bearer ${user.token}`);

        expect(likeResponse.status).toBe(200);
        expect(likeResponse.body.likes).toBe(1);
        expect(likeResponse.body.likedBy).toContain(user.user.id);

        // Unlike the post
        const unlikeResponse = await request(app)
            .put(`/api/posts/${postId}/like`)
            .set("Authorization", `Bearer ${user.token}`);

        expect(unlikeResponse.status).toBe(200);
        expect(unlikeResponse.body.likes).toBe(0);
        expect(unlikeResponse.body.likedBy).not.toContain(user.user.id);
    });

    // Reject liking a post without authentication
    test("should reject liking a post without authentication", async () => {
        const user = await createUser(
            "testuser",
            "test@example.com"
        );

        const postResponse = await createPost(user.token);

        const response = await request(app)
            .put(`/api/posts/${postResponse.body._id}/like`);

        expect(response.status).toBe(401);
    });

    // Successfully add a comment
    test("should add a comment to a post", async () => {
        const user = await createUser(
            "testuser",
            "test@example.com"
        );

        const postResponse = await createPost(user.token);

        const response = await request(app)
            .post(`/api/posts/${postResponse.body._id}/comments`)
            .set("Authorization", `Bearer ${user.token}`)
            .send({
                text: "This is a test comment"
            });

        expect(response.status).toBe(201);
        expect(response.body.comments).toHaveLength(1);
        expect(response.body.comments[0].text).toBe(
            "This is a test comment"
        );
        expect(response.body.comments[0].username).toBe("testuser");
    });

    // Reject empty comments
    test("should reject empty comments", async () => {
        const user = await createUser(
            "testuser",
            "test@example.com"
        );

        const postResponse = await createPost(user.token);

        const response = await request(app)
            .post(`/api/posts/${postResponse.body._id}/comments`)
            .set("Authorization", `Bearer ${user.token}`)
            .send({
                text: "   "
            });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe("Comment cannot be empty");
    });

    // Successfully update a user's own post
    test("should allow an owner to update their post", async () => {
        const user = await createUser(
            "testuser",
            "test@example.com"
        );

        const postResponse = await createPost(user.token);

        const response = await request(app)
            .put(`/api/posts/${postResponse.body._id}`)
            .set("Authorization", `Bearer ${user.token}`)
            .send({
                caption: "Updated caption",
                imageUrl: "https://example.com/updated-image.jpg"
            });

        expect(response.status).toBe(200);
        expect(response.body.caption).toBe("Updated caption");
    });

    // Prevent another user from updating someone else's post
    test("should prevent users from updating another user's post", async () => {
        const owner = await createUser(
            "owner",
            "owner@example.com"
        );

        const anotherUser = await createUser(
            "anotheruser",
            "another@example.com"
        );

        const postResponse = await createPost(owner.token);

        const response = await request(app)
            .put(`/api/posts/${postResponse.body._id}`)
            .set("Authorization", `Bearer ${anotherUser.token}`)
            .send({
                caption: "Unauthorized update",
                imageUrl: "https://example.com/image.jpg"
            });

        expect(response.status).toBe(404);
    });

    // Successfully delete a user's own post
    test("should allow an owner to delete their post", async () => {
        const user = await createUser(
            "testuser",
            "test@example.com"
        );

        const postResponse = await createPost(user.token);

        const response = await request(app)
            .delete(`/api/posts/${postResponse.body._id}`)
            .set("Authorization", `Bearer ${user.token}`);

        expect(response.status).toBe(200);
        expect(response.body.message).toBe("Post deleted successfully");

        // Confirm the post was deleted
        const postsResponse = await request(app).get("/api/posts");

        expect(postsResponse.body).toHaveLength(0);
    });

    // Prevent another user from deleting someone else's post
    test("should prevent users from deleting another user's post", async () => {
        const owner = await createUser(
            "owner",
            "owner@example.com"
        );

        const anotherUser = await createUser(
            "anotheruser",
            "another@example.com"
        );

        const postResponse = await createPost(owner.token);

        const response = await request(app)
            .delete(`/api/posts/${postResponse.body._id}`)
            .set("Authorization", `Bearer ${anotherUser.token}`);

        expect(response.status).toBe(404);

        // Confirm the original post still exists
        const postsResponse = await request(app).get("/api/posts");

        expect(postsResponse.body).toHaveLength(1);
    });

});
