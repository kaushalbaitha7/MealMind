
package com.mealmind.service;

import com.mealmind.model.Recipe;
import com.mealmind.repository.RecipeRepository;

import org.bson.Document;

import java.util.List;

public class RecipeService {

    private final RecipeRepository repository;

    public RecipeService() {
        repository = new RecipeRepository();
    }

    // Add recipe
    public Document addRecipe(Document data) {

        String name = data.getString("name");
        String description = data.getString("description");
        String cuisine = data.getString("cuisine");
        String category = data.getString("category");

        List<String> ingredients =
                data.getList("ingredients", String.class);

        List<String> instructions =
                data.getList("instructions", String.class);

        Integer prepTime = data.getInteger("prepTime");
        Integer servings = data.getInteger("servings");
        String imageUrl = data.getString("imageUrl");

        if (name == null || name.isBlank()
                || ingredients == null || ingredients.isEmpty()
                || instructions == null || instructions.isEmpty()) {
            throw new IllegalArgumentException(
                    "Name, ingredients and instructions are required"
            );
        }

        if (name.length() > 120
                || ingredients.size() > 50
                || instructions.size() > 50) {
            throw new IllegalArgumentException(
                    "Recipe data exceeds allowed limits"
            );
        }

        if (prepTime == null || prepTime < 1 || prepTime > 1440
                || servings == null || servings < 1 || servings > 100) {
            throw new IllegalArgumentException(
                    "Invalid preparation time or servings"
            );
        }

        for (String ingredient : ingredients) {
            if (ingredient == null || ingredient.isBlank()
                    || ingredient.length() > 100) {
                throw new IllegalArgumentException(
                        "Invalid ingredient"
                );
            }
        }

        for (String instruction : instructions) {
            if (instruction == null || instruction.isBlank()
                    || instruction.length() > 1000) {
                throw new IllegalArgumentException(
                        "Invalid recipe instruction"
                );
            }
        }

        Recipe recipe = new Recipe(
                name.trim(),
                description == null ? "" : description,
                cuisine == null ? "Other" : cuisine,
                category == null ? "Other" : category,
                ingredients,
                instructions,
                prepTime,
                servings,
                imageUrl == null ? "" : imageUrl
        );

        Document saved = recipe.toDocument();

        String id = repository.save(saved);

        return new Document("message", "Recipe added successfully")
                .append("recipeId", id)
                .append("recipe", saved);
    }

    // Get all recipes
    public List<Document> getAllRecipes() {
        return repository.findAll();
    }

    // Search recipes
    public List<Document> searchRecipes(String ingredient) {

        if (ingredient == null || ingredient.isBlank()) {
            throw new IllegalArgumentException(
                    "Please provide an ingredient to search"
            );
        }

        if (ingredient.length() > 100) {
            throw new IllegalArgumentException(
                    "Search term is too long"
            );
        }

        return repository.searchByIngredient(ingredient.trim());
    }

    // Get recipe by ID
    public Document getRecipeById(String id) {

        Document recipe = repository.findById(id);

        if (recipe == null) {
            throw new IllegalArgumentException("Recipe not found");
        }

        return recipe;
    }
}
