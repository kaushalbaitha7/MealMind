
package com.mealmind.model;

import org.bson.Document;
import org.bson.types.ObjectId;

import java.time.Instant;
import java.util.List;

public class MealPlan {

    private String userId;
    private String title;
    private String weekStart;
    private List<Document> meals;

    public MealPlan(
            String userId,
            String title,
            String weekStart,
            List<Document> meals
    ) {
        this.userId = userId;
        this.title = title;
        this.weekStart = weekStart;
        this.meals = meals;
    }

    public Document toDocument() {
        return new Document()
                .append("userId", new ObjectId(userId))
                .append("title", title)
                .append("weekStart", weekStart)
                .append("meals", meals)
                .append("createdAt", Instant.now().toString());
    }
}

