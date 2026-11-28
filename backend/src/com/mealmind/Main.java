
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

        // =====================================
        // LOAD ENVIRONMENT VARIABLES
        // =====================================

        EnvLoader.load();

        // =====================================
        // CONNECT TO MONGODB
        // =====================================

        MongoDBConnection.connect();

        // =====================================
        // CONFIGURE SERVER
        // =====================================

        int port = Integer.parseInt(
            System.getenv().getOrDefault("PORT", "8081")
        );

        HttpServer server = HttpServer.create(
            new InetSocketAddress(port), 0
        );

        // =====================================
        // HEALTH API
        // =====================================

        server.createContext("/api/health", exchange -> {

            exchange.getResponseHeaders().set(
                "Access-Control-Allow-Origin",
                "http://localhost:5173"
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

            try (OutputStream output = exchange.getResponseBody()) {
                output.write(responseBytes);
            }
        });

        // =====================================
        // DATABASE API
        // =====================================

        server.createContext(
            "/api/database-test",
            DatabaseController::test
        );

        // =====================================
        // AUTHENTICATION APIs
        // =====================================

        server.createContext(
            "/api/auth/register",
            AuthController::register
        );

        server.createContext(
            "/api/auth/login",
            AuthController::login
        );

        // =====================================
        // RECIPE APIs
        // =====================================

        RecipeController recipeController =
            new RecipeController();

        server.createContext(
            "/api/recipes",
            recipeController::handle
        );

        // =====================================
        // MEAL PLANNER APIs
        // =====================================

        MealPlanController mealPlanController =
            new MealPlanController();

        server.createContext(
            "/api/meal-plans",
            mealPlanController::handle
        );

        // =====================================
        // PAYMENT APIs
        // =====================================

        // Customer submits payment.
        server.createContext(
            "/api/payments/submit",
            PaymentController::submit
        );

        // Admin lists, approves and rejects payments.
        server.createContext(
            "/api/admin/payments",
            PaymentController::admin
        );

        // Customer checks payment and order status.
        server.createContext(
            "/api/orders/my",
            PaymentController::myOrders
        );

        // =====================================
        // START SERVER
        // =====================================

        server.start();

        System.out.println();
        System.out.println("====================================");
        System.out.println("       MEALMIND BACKEND SERVER");
        System.out.println("====================================");
        System.out.println("Status:       RUNNING");
        System.out.println("MongoDB:      CONNECTED");
        System.out.println("------------------------------------");
        System.out.println("Server:       http://localhost:" + port);
        System.out.println("Health:       /api/health");
        System.out.println("Database:     /api/database-test");
        System.out.println("Register:     /api/auth/register");
        System.out.println("Login:        /api/auth/login");
        System.out.println("Recipes:      /api/recipes");
        System.out.println("Meal Plans:   /api/meal-plans");
        System.out.println("------------------------------------");
        System.out.println("Payment Submit:  /api/payments/submit");
        System.out.println("Admin Payments: /api/admin/payments");
        System.out.println("Customer Orders: /api/orders/my");
        System.out.println("====================================");
        System.out.println();
    }
}