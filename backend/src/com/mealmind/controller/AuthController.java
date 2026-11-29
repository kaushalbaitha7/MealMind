
package com.mealmind.controller;

import com.mealmind.service.AuthService;
import com.sun.net.httpserver.HttpExchange;

import org.bson.Document;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

public class AuthController {

    private static final AuthService authService = new AuthService();

    private static final String PRODUCTION_ORIGIN =
            "https://mealmind.kaurahub.com";

    private static final String LOCAL_ORIGIN =
            "http://localhost:5173";

    // REGISTER
    public static void register(HttpExchange exchange) throws IOException {
        handleRequest(exchange, true);
    }

    // LOGIN
    public static void login(HttpExchange exchange) throws IOException {
        handleRequest(exchange, false);
    }

    // HANDLE LOGIN AND REGISTER REQUESTS
    private static void handleRequest(
            HttpExchange exchange,
            boolean isRegister
    ) throws IOException {

        addCors(exchange);

        // Handle browser preflight request
        if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
            exchange.sendResponseHeaders(204, -1);
            exchange.close();
            return;
        }

        if (!"POST".equalsIgnoreCase(exchange.getRequestMethod())) {
            sendResponse(exchange, 405,
                    new Document("error", "Method not allowed"));
            return;
        }

        try {
            byte[] body = exchange.getRequestBody().readNBytes(10001);

            if (body.length > 10000) {
                sendResponse(exchange, 413,
                        new Document("error", "Request body too large"));
                return;
            }

            Document request = Document.parse(
                    new String(body, StandardCharsets.UTF_8)
            );

            Document result;

            if (isRegister) {

                result = authService.register(
                        request.getString("name"),
                        request.getString("email"),
                        request.getString("password")
                );

            } else {

                result = authService.login(
                        request.getString("email"),
                        request.getString("password")
                );
            }

            sendResponse(
                    exchange,
                    isRegister ? 201 : 200,
                    result
            );

        } catch (IllegalArgumentException e) {

            sendResponse(exchange, 400,
                    new Document("error", e.getMessage()));

        } catch (Exception e) {

            e.printStackTrace();

            sendResponse(exchange, 500,
                    new Document("error", "Internal server error"));
        }
    }

    // CORS CONFIGURATION
    private static void addCors(HttpExchange exchange) {

        String origin = exchange.getRequestHeaders()
                .getFirst("Origin");

        if (PRODUCTION_ORIGIN.equals(origin)
                || LOCAL_ORIGIN.equals(origin)) {

            exchange.getResponseHeaders().set(
                    "Access-Control-Allow-Origin",
                    origin
            );
        }

        exchange.getResponseHeaders().set(
                "Vary", "Origin"
        );

        exchange.getResponseHeaders().set(
                "Access-Control-Allow-Methods",
                "POST, OPTIONS"
        );

        exchange.getResponseHeaders().set(
                "Access-Control-Allow-Headers",
                "Content-Type, Authorization"
        );

        exchange.getResponseHeaders().set(
                "Access-Control-Max-Age",
                "3600"
        );
    }

    // SEND JSON RESPONSE
    private static void sendResponse(
            HttpExchange exchange,
            int status,
            Document data
    ) throws IOException {

        addCors(exchange);

        byte[] response = data.toJson()
                .getBytes(StandardCharsets.UTF_8);

        exchange.getResponseHeaders().set(
                "Content-Type",
                "application/json; charset=UTF-8"
        );

        exchange.sendResponseHeaders(
                status,
                response.length
        );

        try (var output = exchange.getResponseBody()) {
            output.write(response);
        }
    }
}
