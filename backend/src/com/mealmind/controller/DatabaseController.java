
package com.mealmind.controller;

import com.mealmind.database.MongoDBConnection;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;
import com.mongodb.client.model.Filters;
import com.mongodb.client.result.InsertOneResult;
import org.bson.Document;
import org.bson.types.ObjectId;

import com.sun.net.httpserver.HttpExchange;
import java.io.IOException;
import java.nio.charset.StandardCharsets;

public class DatabaseController {

    public static void test(HttpExchange exchange) throws IOException {

        try {
            MongoDatabase database =
                MongoDBConnection.getDatabase();

            MongoCollection<Document> collection =
                database.getCollection("connection_tests");

            Document sample = new Document("project", "MealMind")
                .append("message", "MongoDB CRUD test successful")
                .append("status", "connected");

            InsertOneResult result = collection.insertOne(sample);

            ObjectId id = sample.getObjectId("_id");

            Document savedDocument = collection.find(
                Filters.eq("_id", id)
            ).first();

            String response = savedDocument != null
                ? savedDocument.toJson()
                : "{\"status\":\"error\",\"message\":\"Document not found\"}";

            exchange.getResponseHeaders().set(
                "Content-Type", "application/json"
            );

            exchange.getResponseHeaders().set(
                "Access-Control-Allow-Origin", "http://localhost:5173"
            );

            byte[] bytes = response.getBytes(StandardCharsets.UTF_8);

            exchange.sendResponseHeaders(200, bytes.length);

            try (var os = exchange.getResponseBody()) {
                os.write(bytes);
            }

            System.out.println("Document inserted: " + result.getInsertedId());

        } catch (Exception e) {

            String response = "{\"status\":\"error\",\"message\":\"Database operation failed\"}";

            byte[] bytes = response.getBytes(StandardCharsets.UTF_8);

            exchange.sendResponseHeaders(500, bytes.length);

            try (var os = exchange.getResponseBody()) {
                os.write(bytes);
            }

            e.printStackTrace();
        }
    }
}
