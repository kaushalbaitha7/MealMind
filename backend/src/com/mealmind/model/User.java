
package com.mealmind.model;

import org.bson.Document;
import org.bson.types.ObjectId;

import java.time.Instant;

public class User {

    private ObjectId id;
    private String name;
    private String email;
    private String passwordHash;
    private String role;
    private Instant createdAt;

    public User(String name, String email, String passwordHash) {
        this.name = name;
        this.email = email;
        this.passwordHash = passwordHash;
        this.role = "USER";
        this.createdAt = Instant.now();
    }

    public ObjectId getId() {
        return id;
    }

    public void setId(ObjectId id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public String getRole() {
        return role;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Document toDocument() {
        return new Document("name", name)
            .append("email", email)
            .append("passwordHash", passwordHash)
            .append("role", role)
            .append("createdAt", createdAt.toString());
    }
}
