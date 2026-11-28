
package com.mealmind.repository;

import com.mealmind.database.MongoDBConnection;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.model.Filters;
import org.bson.Document;
import org.bson.types.ObjectId;

import java.util.ArrayList;
import java.util.List;

public class MealPlanRepository {

    private final MongoCollection<Document> collection;

    public MealPlanRepository() {
        collection = MongoDBConnection.getDatabase()
                .getCollection("meal_plans");
    }

    public String save(Document plan) {
        collection.insertOne(plan);
        return plan.getObjectId("_id").toHexString();
    }

    public List<Document> findByUser(String userId) {
        if (!ObjectId.isValid(userId)) {
            return new ArrayList<>();
        }

        return collection.find(
                Filters.eq("userId", new ObjectId(userId))
        ).into(new ArrayList<>());
    }

    public Document findById(String id, String userId) {
        if (!ObjectId.isValid(id) || !ObjectId.isValid(userId)) {
            return null;
        }

        return collection.find(
                Filters.and(
                        Filters.eq("_id", new ObjectId(id)),
                        Filters.eq("userId", new ObjectId(userId))
                )
        ).first();
    }

    public boolean delete(String id, String userId) {
        if (!ObjectId.isValid(id) || !ObjectId.isValid(userId)) {
            return false;
        }

        return collection.deleteOne(
                Filters.and(
                        Filters.eq("_id", new ObjectId(id)),
                        Filters.eq("userId", new ObjectId(userId))
                )
        ).getDeletedCount() > 0;
    }
}

