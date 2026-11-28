
package com.mealmind.database;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import com.mongodb.client.MongoDatabase;

public class MongoDBConnection {

    private static MongoClient mongoClient;
    private static MongoDatabase database;

    private MongoDBConnection() {
    }

    public static void connect() {

        try {
            // Read Railway environment variable first
            String uri = System.getenv("MONGODB_URI");

            // Fallback for local .env configuration
            if (uri == null || uri.isBlank()) {
                uri = System.getProperty("MONGODB_URI");
            }

            if (uri == null || uri.isBlank()) {
                throw new IllegalStateException(
                    "MONGODB_URI is not configured!"
                );
            }

            mongoClient = MongoClients.create(uri);
            database = mongoClient.getDatabase("mealmind");

            database.runCommand(
                new org.bson.Document("ping", 1)
            );

            System.out.println("MongoDB Connected Successfully!");

        } catch (Exception e) {
            System.err.println(
                "MongoDB Connection Failed: " + e.getMessage()
            );
            throw new RuntimeException(e);
        }
    }

    public static MongoDatabase getDatabase() {
        if (database == null) {
            throw new IllegalStateException(
                "Database is not connected"
            );
        }

        return database;
    }

    public static void close() {
        if (mongoClient != null) {
            mongoClient.close();
            mongoClient = null;
            database = null;
        }
    }
}
