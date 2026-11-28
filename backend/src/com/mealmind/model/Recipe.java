
package com.mealmind.model;

import org.bson.Document;

import java.time.Instant;
import java.util.List;

public class Recipe {

    private String name;
    private String description;
    private String cuisine;
    private String category;
    private List<String> ingredients;
    private List<String> instructions;
    private int prepTime;
    private int servings;
    private String imageUrl;

    public Recipe(
        String name,
        String description,
        String cuisine,
        String category,
        List<String> ingredients,
        List<String> instructions,
        int prepTime,
        int servings,
        String imageUrl
    ) {
        this.name = name;
        this.description = description;
        this.cuisine = cuisine;
        this.category = category;
        this.ingredients = ingredients;
        this.instructions = instructions;
        this.prepTime = prepTime;
        this.servings = servings;
        this.imageUrl = imageUrl;
    }

    public Document toDocument() {
        return new Document("name", name)
            .append("description", description)
            .append("cuisine", cuisine)
            .append("category", category)
            .append("ingredients", ingredients)
            .append("instructions", instructions)
            .append("prepTime", prepTime)
            .append("servings", servings)
            .append("imageUrl", imageUrl)
            .append("createdAt", Instant.now().toString());
    }
}

