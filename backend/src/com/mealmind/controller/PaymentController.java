
package com.mealmind.controller;

import com.mealmind.database.MongoDBConnection;
import com.mealmind.service.AuthService;

import com.mongodb.client.MongoCollection;
import com.mongodb.client.model.Filters;
import com.mongodb.client.model.Sorts;
import com.mongodb.client.model.Updates;

import com.sun.net.httpserver.HttpExchange;

import org.bson.Document;
import org.bson.types.ObjectId;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;

public class PaymentController {

    private static final AuthService authService = new AuthService();

    private static final MongoCollection<Document> payments =
        MongoDBConnection.getDatabase().getCollection("payments");

    private static final String PRODUCTION_ORIGIN =
        "https://mealmind.kaurahub.com";

    private static final String LOCAL_ORIGIN =
        "http://localhost:5173";

    // =====================================
    // CUSTOMER: SUBMIT PAYMENT
    // =====================================

    public static void submit(HttpExchange exchange) throws IOException {

        if (handleOptions(exchange)) return;

        if (!"POST".equalsIgnoreCase(exchange.getRequestMethod())) {
            send(exchange, 405,
                new Document("error", "Method not allowed"));
            return;
        }

        try {
            Document session =
                authService.authenticate(getToken(exchange));

            if (!"customer".equalsIgnoreCase(session.getString("role"))) {
                send(exchange, 403,
                    new Document("error", "Customer access required"));
                return;
            }

            byte[] body = exchange.getRequestBody().readNBytes(3_000_001);

            if (body.length > 3_000_000) {
                send(exchange, 413,
                    new Document("error", "Request too large"));
                return;
            }

            Document request = Document.parse(
                new String(body, StandardCharsets.UTF_8)
            );

            String transactionId = request.getString("transactionId");
            Number amountValue = request.get("amount", Number.class);

            if (transactionId == null || transactionId.isBlank()
                    || transactionId.length() > 100
                    || amountValue == null
                    || !Double.isFinite(amountValue.doubleValue())
                    || amountValue.doubleValue() <= 0) {

                send(exchange, 400,
                    new Document("error",
                        "Valid amount and transaction ID are required"));
                return;
            }

            String screenshotData = request.getString("screenshotData");
            String screenshotType = request.getString("screenshotType");

            // Validate payment screenshot
            if (screenshotData != null && !screenshotData.isBlank()) {

                if (!"image/png".equals(screenshotType)
                        && !"image/jpeg".equals(screenshotType)
                        && !"image/webp".equals(screenshotType)) {

                    send(exchange, 400,
                        new Document("error",
                            "Screenshot must be PNG, JPEG or WEBP"));
                    return;
                }

                try {
                    byte[] imageBytes =
                        Base64.getDecoder().decode(screenshotData);

                    if (imageBytes.length > 2 * 1024 * 1024) {
                        send(exchange, 413,
                            new Document("error",
                                "Screenshot must be 2 MB or smaller"));
                        return;
                    }

                } catch (IllegalArgumentException e) {
                    send(exchange, 400,
                        new Document("error", "Invalid screenshot data"));
                    return;
                }
            }

            Object items = request.get("items");

            String orderId = "MM-" + new ObjectId().toHexString();

            Document payment = new Document("orderId", orderId)
                .append("userId", session.getObjectId("userId"))
                .append("amount", amountValue.doubleValue())
                .append("transactionId", transactionId.trim())
                .append("items", items == null ? new ArrayList<>() : items)
                .append("screenshotData", screenshotData)
                .append("screenshotType", screenshotType)
                .append("status", "PENDING_VERIFICATION")
                .append("submittedAt", Instant.now().toString());

            payments.insertOne(payment);

            send(exchange, 201,
                new Document("message",
                    "Payment submitted for verification")
                    .append("orderId", orderId)
                    .append("status", "PENDING_VERIFICATION"));

        } catch (SecurityException e) {

            send(exchange, 403,
                new Document("error", e.getMessage()));

        } catch (IllegalArgumentException e) {

            send(exchange, 401,
                new Document("error", e.getMessage()));

        } catch (Exception e) {

            e.printStackTrace();

            send(exchange, 500,
                new Document("error", "Payment submission failed"));
        }
    }

    // =====================================
    // CUSTOMER: GET MY ORDERS
    // =====================================

    public static void myOrders(HttpExchange exchange) throws IOException {

        if (handleOptions(exchange)) return;

        if (!"GET".equalsIgnoreCase(exchange.getRequestMethod())) {
            send(exchange, 405,
                new Document("error", "Method not allowed"));
            return;
        }

        try {
            Document session =
                authService.authenticate(getToken(exchange));

            if (!"customer".equalsIgnoreCase(session.getString("role"))) {
                send(exchange, 403,
                    new Document("error", "Customer access required"));
                return;
            }

            ObjectId userId = session.getObjectId("userId");

            List<Document> results = new ArrayList<>();

            for (Document payment : payments.find(
                    Filters.eq("userId", userId)
                ).sort(Sorts.descending("submittedAt"))) {

                // Hide screenshot data in customer order history.
                payment.remove("screenshotData");

                results.add(payment);
            }

            send(exchange, 200,
                new Document("orders", results));

        } catch (SecurityException e) {

            send(exchange, 403,
                new Document("error", e.getMessage()));

        } catch (IllegalArgumentException e) {

            send(exchange, 401,
                new Document("error", e.getMessage()));

        } catch (Exception e) {

            e.printStackTrace();

            send(exchange, 500,
                new Document("error", "Unable to load customer orders"));
        }
    }

    // =====================================
    // ADMIN: LIST / VERIFY / REJECT PAYMENTS
    // =====================================

    public static void admin(HttpExchange exchange) throws IOException {

        if (handleOptions(exchange)) return;

        try {
            Document session =
                authService.requireAdmin(getToken(exchange));

            String path = exchange.getRequestURI().getPath();
            String method = exchange.getRequestMethod();

            // ADMIN: GET ALL PAYMENTS
            if ("GET".equalsIgnoreCase(method)
                    && "/api/admin/payments".equals(path)) {

                List<Document> results = new ArrayList<>();

                for (Document payment : payments.find()
                        .sort(Sorts.descending("submittedAt"))) {

                    results.add(payment);
                }

                send(exchange, 200,
                    new Document("payments", results));

                return;
            }

            // ADMIN: APPROVE OR REJECT PAYMENT
            if ("POST".equalsIgnoreCase(method)
                    && (path.endsWith("/verify")
                    || path.endsWith("/reject"))) {

                byte[] body =
                    exchange.getRequestBody().readNBytes(10001);

                if (body.length > 10000) {
                    send(exchange, 413,
                        new Document("error", "Request too large"));
                    return;
                }

                Document request = Document.parse(
                    new String(body, StandardCharsets.UTF_8)
                );

                String id = request.getString("paymentId");

                if (id == null || !ObjectId.isValid(id)) {
                    send(exchange, 400,
                        new Document("error",
                            "Valid paymentId is required"));
                    return;
                }

                boolean approved = path.endsWith("/verify");

                String status = approved ? "APPROVED" : "REJECTED";

                // Use Updates to update MongoDB fields.
                var update = Updates.combine(
                    Updates.set("status", status),
                    Updates.set("verifiedAt", Instant.now().toString()),
                    Updates.set("verifiedBy",
                        session.getObjectId("userId")),
                    Updates.set("adminNote", request.getString("note"))
                );

                var result = payments.updateOne(
                    Filters.and(
                        Filters.eq("_id", new ObjectId(id)),
                        Filters.eq("status", "PENDING_VERIFICATION")
                    ),
                    update
                );

                if (result.getModifiedCount() == 0) {
                    send(exchange, 404,
                        new Document("error",
                            "Pending payment not found"));
                    return;
                }

                send(exchange, 200,
                    new Document("message",
                        "Payment " + status.toLowerCase())
                        .append("status", status));

                return;
            }

            send(exchange, 404,
                new Document("error",
                    "Admin payment endpoint not found"));

        } catch (SecurityException e) {

            send(exchange, 403,
                new Document("error", e.getMessage()));

        } catch (IllegalArgumentException e) {

            send(exchange, 401,
                new Document("error", e.getMessage()));

        } catch (Exception e) {

            e.printStackTrace();

            send(exchange, 500,
                new Document("error", "Admin payment request failed"));
        }
    }

    // =====================================
    // GET AUTHORIZATION TOKEN
    // =====================================

    private static String getToken(HttpExchange exchange) {

        String header =
            exchange.getRequestHeaders().getFirst("Authorization");

        if (header == null || !header.startsWith("Bearer ")) {
            throw new IllegalArgumentException(
                "Authorization token required");
        }

        return header.substring(7).trim();
    }

    // =====================================
    // CORS OPTIONS HANDLING
    // =====================================

    private static boolean handleOptions(HttpExchange exchange)
            throws IOException {

        addCors(exchange);

        if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {

            exchange.sendResponseHeaders(204, -1);
            exchange.close();

            return true;
        }

        return false;
    }

    private static void addCors(HttpExchange exchange) {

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

    private static void send(
            HttpExchange exchange,
            int status,
            Document data
    ) throws IOException {

        addCors(exchange);

        byte[] response =
            data.toJson().getBytes(StandardCharsets.UTF_8);

        exchange.getResponseHeaders().set(
            "Content-Type",
            "application/json; charset=UTF-8"
        );

        exchange.sendResponseHeaders(status, response.length);

        try (var output = exchange.getResponseBody()) {
            output.write(response);
        }
    }
}
