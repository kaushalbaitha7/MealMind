
package com.mealmind;

import com.sun.net.httpserver.HttpServer;

import com.mealmind.database.EnvLoader;
import com.mealmind.database.MongoDBConnection;

import com.mealmind.controller.DatabaseController;
import com.mealmind.controller.AuthController;
import com.mealmind.controller.RecipeController;
import com.mealmind.controller.MealPlanController;
import com.mealmind.controller.PaymentController;

import java.net.InetSocketAddress;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

public class Main {

    public static void main(String[] args) throws IOException {

        // LOAD ENVIRONMENT VARIABLES
        EnvLoader.load();

        // CONNECT TO MONGODB
        MongoDBConnection.connect();

        // RAILWAY PORT CONFIGURATION
        String portValue = System.getenv("PORT");

        int port = (portValue == null || portValue.isBlank())
                ? 8081
                : Integer.parseInt(portValue);

        // FRONTEND URL
        final String allowedOrigin =
                "https://mealmind.kaurahub.com";

        // CREATE SERVER
        HttpServer server = HttpServer.create(
                new InetSocketAddress("0.0.0.0", port), 0
        );

        // HEALTH API
        server.createContext("/api/health", exchange -> {

            String requestOrigin =
                    exchange.getRequestHeaders().getFirst("Origin");

            if (allowedOrigin.equals(requestOrigin)) {
                exchange.getResponseHeaders().set(
                        "Access-Control-Allow-Origin",
                        allowedOrigin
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
                    "Access-Control-Max-Age",
                    "3600"
            );

            if ("OPTIONS".equalsIgnoreCase(
                    exchange.getRequestMethod())) {

                exchange.sendResponseHeaders(204, -1);
                exchange.close();
                return;
            }

            String response =
                    "{\"status\":\"success\","
                    + "\"message\":\"MealMind Java Backend and MongoDB are running!\"}";

            byte[] responseBytes =
                    response.getBytes(StandardCharsets.UTF_8);

            exchange.getResponseHeaders().set(
                    "Content-Type",
                    "application/json; charset=UTF-8"
            );

            exchange.sendResponseHeaders(
                    200,
                    responseBytes.length
            );

            try (OutputStream output =
                    exchange.getResponseBody()) {
                output.write(responseBytes);
            }
        });

        // DATABASE API
        server.createContext(
                "/api/database-test",
                DatabaseController::test
        );

        // AUTHENTICATION APIs
        server.createContext(
                "/api/auth/register",
                AuthController::register
        );

        server.createContext(
                "/api/auth/login",
                AuthController::login
        );

        // RECIPE APIs
        RecipeController recipeController =
                new RecipeController();

        server.createContext(
                "/api/recipes",
                recipeController::handle
        );

        // MEAL PLANNER APIs
        MealPlanController mealPlanController =
                new MealPlanController();

        server.createContext(
                "/api/meal-plans",
                mealPlanController::handle
        );

        // PAYMENT APIs
        server.createContext(
                "/api/payments/submit",
                PaymentController::submit
        );

        server.createContext(
                "/api/admin/payments",
                PaymentController::admin
        );

        server.createContext(
                "/api/orders/my",
                PaymentController::myOrders
        );

        // START SERVER
        server.start();

        System.out.println();
        System.out.println("====================================");
        System.out.println("       MEALMIND BACKEND SERVER");
        System.out.println("====================================");
        System.out.println("Status:       RUNNING");
        System.out.println("MongoDB:      CONNECTED");
        System.out.println("Port:         " + port);
        System.out.println("Frontend:     " + allowedOrigin);
        System.out.println("------------------------------------");
        System.out.println("Health:       /api/health");
        System.out.println("Database:     /api/database-test");
        System.out.println("Register:     /api/auth/register");
        System.out.println("Login:        /api/auth/login");
        System.out.println("Recipes:      /api/recipes");
        System.out.println("Meal Plans:   /api/meal-plans");
        System.out.println("Payment:      /api/payments/submit");
        System.out.println("Admin:        /api/admin/payments");
        System.out.println("Orders:       /api/orders/my");
        System.out.println("====================================");
    }
}
