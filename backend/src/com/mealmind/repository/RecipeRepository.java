
package com.mealmind.repository;

import com.mealmind.database.MongoDBConnection;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.model.Filters;

import org.bson.Document;
import org.bson.types.ObjectId;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;

public class RecipeRepository {

    private final MongoCollection<Document> collection;

    public RecipeRepository() {
        collection = MongoDBConnection.getDatabase()
                .getCollection("recipes");
    }

    // Insert recipe
    public String save(Document recipe) {
        collection.insertOne(recipe);
        return recipe.getObjectId("_id").toHexString();
    }

    // Get all recipes
    public List<Document> findAll() {
        return collection.find().into(new ArrayList<>());
    }

    // Search recipes by ingredient
    public List<Document> searchByIngredient(String ingredient) {
        return collection.find(
                Filters.regex(
                        "ingredients",
                        Pattern.quote(ingredient),
                        "i"
                )
        ).into(new ArrayList<>());
    }

    // Find recipe by ID
    public Document findById(String id) {

        if (!ObjectId.isValid(id)) {
            return null;
        }

        return collection.find(
                Filters.eq("_id", new ObjectId(id))
        ).first();
    }
}
