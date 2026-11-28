
package com.mealmind.controller;

import com.mealmind.service.MealPlanService;
import com.sun.net.httpserver.HttpExchange;

import org.bson.Document;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;

public class MealPlanController {

    private final MealPlanService service;

    public MealPlanController() {
        service = new MealPlanService();
    }

    public void handle(HttpExchange exchange) throws IOException {

        addCorsHeaders(exchange);

        if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
            exchange.sendResponseHeaders(204, -1);
            return;
        }

        try {
            String method = exchange.getRequestMethod();
            String path = exchange.getRequestURI().getPath();

            if ("POST".equalsIgnoreCase(method)
                    && "/api/meal-plans".equals(path)) {

                String body = readBody(exchange);
                Document data = Document.parse(body);

                Document result = service.createPlan(data);
                sendResponse(exchange, 201, result.toJson());
                return;
            }

            if ("GET".equalsIgnoreCase(method)
                    && "/api/meal-plans".equals(path)) {

                String userId = getQueryParameter(
                        exchange, "userId"
                );

                if (userId == null) {
                    throw new IllegalArgumentException(
                            "userId is required"
                    );
                }

                Document result = new Document()
                        .append("plans", service.getAllPlans(userId));

                sendResponse(exchange, 200, result.toJson());
                return;
            }

            if ("GET".equalsIgnoreCase(method)
                    && path.startsWith("/api/meal-plans/")) {

                String id = path.substring(
                        "/api/meal-plans/".length()
                );

                String userId = getQueryParameter(
                        exchange, "userId"
                );

                if (userId == null) {
                    throw new IllegalArgumentException(
                            "userId is required"
                    );
                }

                Document result = service.getPlanById(id, userId);
                sendResponse(exchange, 200, result.toJson());
                return;
            }

            if ("DELETE".equalsIgnoreCase(method)
                    && path.startsWith("/api/meal-plans/")) {

                String id = path.substring(
                        "/api/meal-plans/".length()
                );

                String userId = getQueryParameter(
                        exchange, "userId"
                );

                if (userId == null) {
                    throw new IllegalArgumentException(
                            "userId is required"
                    );
                }

                boolean deleted = service.deletePlan(id, userId);

                if (!deleted) {
                    sendResponse(exchange, 404,
                            "{\"message\":\"Meal plan not found\"}");
                    return;
                }

                sendResponse(exchange, 200,
                        "{\"message\":\"Meal plan deleted successfully\"}");
                return;
            }

            sendResponse(exchange, 404,
                    "{\"message\":\"Route not found\"}");

        } catch (IllegalArgumentException e) {
            sendResponse(exchange, 400,
                    new Document("message", e.getMessage()).toJson());

        } catch (Exception e) {
            e.printStackTrace();

            sendResponse(exchange, 500,
                    "{\"message\":\"Internal server error\"}");
        }
    }

    private String readBody(HttpExchange exchange) throws IOException {
        try (InputStream input = exchange.getRequestBody()) {
            byte[] bytes = input.readNBytes(50001);

            if (bytes.length > 50000) {
                throw new IllegalArgumentException(
                        "Request body is too large"
                );
            }

            return new String(bytes, StandardCharsets.UTF_8);
        }
    }

    private String getQueryParameter(
            HttpExchange exchange,
            String key
    ) throws IOException {

        String query = exchange.getRequestURI().getRawQuery();

        if (query == null) {
            return null;
        }

        for (String parameter : query.split("&")) {
            String[] parts = parameter.split("=", 2);

            if (parts.length == 2
                    && URLDecoder.decode(
                            parts[0], StandardCharsets.UTF_8
                    ).equals(key)) {

                return URLDecoder.decode(
                        parts[1], StandardCharsets.UTF_8
                );
            }
        }

        return null;
    }

    private void addCorsHeaders(HttpExchange exchange) {
        exchange.getResponseHeaders().set(
                "Access-Control-Allow-Origin",
                "http://localhost:5173"
        );

        exchange.getResponseHeaders().set(
                "Access-Control-Allow-Methods",
                "GET, POST, DELETE, OPTIONS"
        );

        exchange.getResponseHeaders().set(
                "Access-Control-Allow-Headers",
                "Content-Type, Authorization"
        );
    }

    private void sendResponse(
            HttpExchange exchange,
            int status,
            String response
    ) throws IOException {

        byte[] bytes = response.getBytes(StandardCharsets.UTF_8);

        exchange.getResponseHeaders().set(
                "Content-Type", "application/json"
        );

        exchange.sendResponseHeaders(status, bytes.length);

        try (OutputStream output = exchange.getResponseBody()) {
            output.write(bytes);
        }
    }
}

