
package com.mealmind.service;

import com.mealmind.model.User;
import com.mealmind.repository.UserRepository;
import com.mealmind.security.PasswordUtil;
import com.mealmind.database.MongoDBConnection;

import com.mongodb.client.MongoCollection;
import com.mongodb.client.model.Filters;

import org.bson.Document;
import org.bson.types.ObjectId;

import java.security.SecureRandom;
import java.time.Instant;
import java.util.Base64;
import java.util.regex.Pattern;

public class AuthService {

    private final UserRepository userRepository;
    private final MongoCollection<Document> sessions;
    private final SecureRandom random = new SecureRandom();

    public AuthService() {
        userRepository = new UserRepository();

        sessions = MongoDBConnection.getDatabase()
            .getCollection("sessions");
    }

    public Document register(
        String name,
        String email,
        String password
    ) {
        name = name == null ? "" : name.trim();
        email = email == null ? "" : email.trim().toLowerCase();

        if (name.isBlank() || email.isBlank() ||
            password == null || password.isBlank()) {
            throw new IllegalArgumentException(
                "All fields are required"
            );
        }

        if (name.length() > 80 || password.length() < 8 ||
            password.length() > 128) {
            throw new IllegalArgumentException(
                "Name or password does not meet requirements"
            );
        }

        if (!Pattern.matches(
            "^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$",
            email
        )) {
            throw new IllegalArgumentException(
                "Invalid email address"
            );
        }

        if (userRepository.emailExists(email)) {
            throw new IllegalArgumentException(
                "Email already registered"
            );
        }

        String passwordHash =
            PasswordUtil.hashPassword(password);

        User user = new User(name, email, passwordHash);
        userRepository.save(user);

        return new Document("message", "Registration successful")
            .append("name", name)
            .append("email", email);
    }

    public Document login(String email, String password) {

        email = email == null ? "" :
            email.trim().toLowerCase();

        if (email.isBlank() || password == null ||
            password.isEmpty()) {
            throw new IllegalArgumentException(
                "Email and password are required"
            );
        }

        Document user = userRepository.findByEmail(email);

        if (user == null || !PasswordUtil.verifyPassword(
            password,
            user.getString("passwordHash")
        )) {
            throw new IllegalArgumentException(
                "Invalid email or password"
            );
        }

        byte[] tokenBytes = new byte[32];
        random.nextBytes(tokenBytes);

        String token = Base64.getUrlEncoder()
            .withoutPadding()
            .encodeToString(tokenBytes);

        ObjectId userId = user.getObjectId("_id");

        String tokenHash = PasswordUtil.hashPassword(token);

        String role = normalizeRole(user.getString("role"));

        sessions.insertOne(
            new Document("userId", userId)
                .append("tokenHash", tokenHash)
                .append("role", role)
                .append("expiresAt",
                    Instant.now().plusSeconds(86400).toString())
        );

        return new Document("message", "Login successful")
            .append("token", token)
            .append("user",
                new Document("id", userId.toHexString())
                    .append("name", user.getString("name"))
                    .append("email", user.getString("email"))
                    .append("role", role)
            );
    }

    // Validate a session token and return its session.
    public Document authenticate(String token) {

        if (token == null || token.isBlank()) {
            throw new IllegalArgumentException(
                "Authentication token is required"
            );
        }

        for (Document session : sessions.find()) {

            String storedHash = session.getString("tokenHash");

            if (storedHash == null ||
                !PasswordUtil.verifyPassword(token, storedHash)) {
                continue;
            }

            String expiresAt = session.getString("expiresAt");

            if (expiresAt == null ||
                !Instant.now().isBefore(Instant.parse(expiresAt))) {

                sessions.deleteOne(
                    Filters.eq("_id", session.getObjectId("_id"))
                );

                throw new IllegalArgumentException(
                    "Session expired. Please log in again."
                );
            }

            return session;
        }

        throw new IllegalArgumentException(
            "Invalid authentication token"
        );
    }

    // Admin-only authorization.
    public Document requireAdmin(String token) {

        Document session = authenticate(token);

        String role = session.getString("role");

        if (!"admin".equalsIgnoreCase(role)) {
            throw new SecurityException(
                "Admin access denied"
            );
        }

        return session;
    }

    private String normalizeRole(String role) {

        if (role == null || role.isBlank()) {
            return "customer";
        }

        if (role.equalsIgnoreCase("admin")) {
            return "admin";
        }

        if (role.equalsIgnoreCase("kitchen")) {
            return "kitchen";
        }

        if (role.equalsIgnoreCase("user") ||
            role.equalsIgnoreCase("customer")) {
            return "customer";
        }

        return "customer";
    }
}
