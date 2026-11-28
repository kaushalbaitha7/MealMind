
package com.mealmind.repository;

import com.mealmind.database.MongoDBConnection;
import com.mealmind.model.User;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.model.Filters;
import org.bson.Document;

public class UserRepository {

    private final MongoCollection<Document> collection;

    public UserRepository() {
        collection = MongoDBConnection.getDatabase()
            .getCollection("users");

        // Ensure email addresses are unique
        collection.createIndex(
            new Document("email", 1),
            new com.mongodb.client.model.IndexOptions().unique(true)
        );
    }

    public boolean emailExists(String email) {
        return collection.find(
            Filters.eq("email", email)
        ).first() != null;
    }

    public void save(User user) {
        collection.insertOne(user.toDocument());
    }

    public Document findByEmail(String email) {
        return collection.find(
            Filters.eq("email", email)
        ).first();
    }
}
