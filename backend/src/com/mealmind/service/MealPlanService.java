
package com.mealmind.service;

import com.mealmind.model.MealPlan;
import com.mealmind.repository.MealPlanRepository;

import org.bson.Document;

import java.util.List;

public class MealPlanService {

    private final MealPlanRepository repository;

    public MealPlanService() {
        repository = new MealPlanRepository();
    }

    public Document createPlan(Document data) {

        String userId = data.getString("userId");
        String title = data.getString("title");
        String weekStart = data.getString("weekStart");

        List<Document> meals = data.getList(
                "meals", Document.class
        );

        if (userId == null || !org.bson.types.ObjectId.isValid(userId)) {
            throw new IllegalArgumentException("Valid userId is required");
        }

        if (title == null || title.trim().isEmpty()) {
            throw new IllegalArgumentException("Plan title is required");
        }

        if (weekStart == null || weekStart.trim().isEmpty()) {
            throw new IllegalArgumentException("Week start date is required");
        }

        if (meals == null || meals.isEmpty()) {
            throw new IllegalArgumentException("At least one meal is required");
        }

        MealPlan plan = new MealPlan(
                userId,
                title.trim(),
                weekStart,
                meals
        );

        Document planDocument = plan.toDocument();
        String id = repository.save(planDocument);

        return new Document()
                .append("message", "Meal plan created successfully")
                .append("planId", id)
                .append("plan", repository.findById(id, userId));
    }

    public List<Document> getAllPlans(String userId) {
        return repository.findByUser(userId);
    }

    public Document getPlanById(String id, String userId) {
        Document plan = repository.findById(id, userId);

        if (plan == null) {
            throw new IllegalArgumentException("Meal plan not found");
        }

        return plan;
    }

    public boolean deletePlan(String id, String userId) {
        return repository.delete(id, userId);
    }
}

