
// Import the User model to interact with MongoDB
const User = require("../models/User");

// Import bcrypt to hash and compare passwords
const bcrypt = require("bcryptjs");

// Import jsonwebtoken to create authentication tokens
const jwt = require("jsonwebtoken");

// Controller function to register a new user
const registerUser = async (req, res) => {
    try {
        // Get registration information sent by the frontend
        const { username, email, password } = req.body;

        // Check that all required information was provided
        if (
            typeof username !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !username.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Username, email, and password are required"
            });
        }

        // Remove extra spaces and normalize the email
        const normalizedUsername = username.trim();
        const normalizedEmail = email.trim().toLowerCase();

        // Validate username length
        if (
            normalizedUsername.length < 3 ||
            normalizedUsername.length > 30
        ) {
            return res.status(400).json({
                message: "Username must be between 3 and 30 characters"
            });
        }

        // Validate email format and length
        if (
            normalizedEmail.length > 254 ||
            !/^\S+@\S+\.\S+$/.test(normalizedEmail)
        ) {
            return res.status(400).json({
                message: "Please enter a valid email address"
            });
        }

        // Validate password length
        if (password.length < 8 || password.length > 72) {
            return res.status(400).json({
                message: "Password must be between 8 and 72 characters"
            });
        }

        // Check whether the username or email already exists
        const existingUser = await User.findOne({
            $or: [
                { username: normalizedUsername },
                { email: normalizedEmail }
            ]
        });

        // Prevent duplicate accounts
        if (existingUser) {
            return res.status(409).json({
                message: "Username or email already exists"
            });
        }

        // Hash the password before storing it
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create a new user in MongoDB
        const newUser = await User.create({
            username: normalizedUsername,
            email: normalizedEmail,
            password: hashedPassword
        });

        // Return the account without exposing its password hash
        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email
            }
        });

    } catch (error) {
        // Handle duplicate username/email index errors
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Username or email already exists"
            });
        }

        // Handle unexpected registration errors
        console.error("Registration error:", error);

        res.status(500).json({
            message: "Failed to register user"
        });
    }
};

// Controller function to log in an existing user
const loginUser = async (req, res) => {
    try {
        // Get login information sent by the frontend
        const { email, password } = req.body;

        // Check that email and password were provided
        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // Find the user using their normalized email address
        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        // Check whether the account exists
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Compare the submitted password with the stored hash
        const isMatch = await bcrypt.compare(password, user.password);

        // Reject the login if the password is incorrect
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Make sure the JWT secret is configured
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not configured");
        }

        // Create a JWT containing the user's ID
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        // Return the token and basic user information
        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        // Handle unexpected login errors
        console.error("Login error:", error);

        res.status(500).json({
            message: "Failed to log in"
        });
    }
};

// Export both controller functions so routes can use them
module.exports = {
    registerUser,
    loginUser
};
