
package com.mealmind.controller;

import com.mealmind.service.RecipeService;
import com.sun.net.httpserver.HttpExchange;

import org.bson.Document;

import java.io.IOException;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.List;

public class RecipeController {

    private final RecipeService recipeService = new RecipeService();

    private static final String PRODUCTION_ORIGIN =
            "https://mealmind.kaurahub.com";

    private static final String LOCAL_ORIGIN =
            "http://localhost:5173";

    public void handle(HttpExchange exchange) throws IOException {

        addCors(exchange);

        // Handle browser preflight requests
        if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
            exchange.sendResponseHeaders(204, -1);
            exchange.close();
            return;
        }

        try {
            String method = exchange.getRequestMethod();
            String path = exchange.getRequestURI().getPath();
            String base = "/api/recipes";

            // POST: Add recipe
            if ("POST".equalsIgnoreCase(method)
                    && path.equals(base)) {

                byte[] body =
                        exchange.getRequestBody().readNBytes(50001);

                if (body.length > 50000) {
                    send(exchange, 413,
                            new Document("error", "Request body too large"));
                    return;
                }

                Document data = Document.parse(
                        new String(body, StandardCharsets.UTF_8)
                );

                Document result = recipeService.addRecipe(data);

                send(exchange, 201, result);
                return;
            }

            // GET: All recipes
            if ("GET".equalsIgnoreCase(method)
                    && path.equals(base)) {

                List<Document> recipes =
                        recipeService.getAllRecipes();

                send(exchange, 200,
                        new Document("recipes", recipes));
                return;
            }

            // GET: Search recipes by ingredient
            if ("GET".equalsIgnoreCase(method)
                    && path.equals(base + "/search")) {

                String query =
                        exchange.getRequestURI().getRawQuery();

                String ingredient = null;

                if (query != null) {
                    for (String part : query.split("&")) {

                        String[] pair = part.split("=", 2);

                        if (pair.length == 2
                                && pair[0].equals("ingredient")) {

                            ingredient = URLDecoder.decode(
                                    pair[1],
                                    StandardCharsets.UTF_8
                            );
                            break;
                        }
                    }
                }

                List<Document> recipes =
                        recipeService.searchRecipes(ingredient);

                send(exchange, 200,
                        new Document("recipes", recipes));
                return;
            }

            // GET: Recipe by ID
            if ("GET".equalsIgnoreCase(method)
                    && path.startsWith(base + "/")) {

                String id = path.substring(
                        (base + "/").length()
                );

                Document recipe =
                        recipeService.getRecipeById(id);

                send(exchange, 200, recipe);
                return;
            }

            send(exchange, 404,
                    new Document("error", "Endpoint not found"));

        } catch (IllegalArgumentException e) {

            send(exchange, 400,
                    new Document("error", e.getMessage()));

        } catch (Exception e) {

            e.printStackTrace();

            send(exchange, 500,
                    new Document("error", "Internal server error"));
        }
    }

    // CORS CONFIGURATION
    private void addCors(HttpExchange exchange) {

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
    }

    // SEND JSON RESPONSE
    private void send(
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
