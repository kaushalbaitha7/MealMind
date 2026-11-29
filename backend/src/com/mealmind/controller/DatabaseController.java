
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

    private static final String PRODUCTION_ORIGIN =
        "https://mealmind.kaurahub.com";

    private static final String LOCAL_ORIGIN =
        "http://localhost:5173";

    public static void test(HttpExchange exchange) throws IOException {

        if (handleOptions(exchange)) return;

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

            sendResponse(exchange, 200, response);

            System.out.println(
                "Document inserted: " + result.getInsertedId()
            );

        } catch (Exception e) {

            String response =
                "{\"status\":\"error\",\"message\":\"Database operation failed\"}";

            sendResponse(exchange, 500, response);

            e.printStackTrace();
        }
    }

    // =====================================
    // CORS OPTIONS HANDLING
    // =====================================

    private static boolean handleOptions(HttpExchange exchange)
            throws IOException {

        addCorsHeaders(exchange);

        if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {

            exchange.sendResponseHeaders(204, -1);
            exchange.close();

            return true;
        }

        return false;
    }

    private static void addCorsHeaders(HttpExchange exchange) {

        String origin =
            exchange.getRequestHeaders().getFirst("Origin");

        if (PRODUCTION_ORIGIN.equals(origin)
                || LOCAL_ORIGIN.equals(origin)) {

            exchange.getResponseHeaders().set(
                "Access-Control-Allow-Origin", origin
            );
        }

        exchange.getResponseHeaders().set(
            "Vary", "Origin"
        );

        exchange.getResponseHeaders().set(
            "Access-Control-Allow-Methods",
            "GET, POST, OPTIONS"
        );

        exchange.getResponseHeaders().set(
            "Access-Control-Allow-Headers",
            "Content-Type, Authorization"
        );

        exchange.getResponseHeaders().set(
            "Access-Control-Max-Age", "3600"
        );
    }

    // =====================================
    // SEND JSON RESPONSE
    // =====================================

    private static void sendResponse(
            HttpExchange exchange,
            int status,
            String response
    ) throws IOException {

        addCorsHeaders(exchange);

        exchange.getResponseHeaders().set(
            "Content-Type",
            "application/json; charset=UTF-8"
        );

        byte[] bytes =
            response.getBytes(StandardCharsets.UTF_8);

        exchange.sendResponseHeaders(status, bytes.length);

        try (var os = exchange.getResponseBody()) {
            os.write(bytes);
        }
    }
}