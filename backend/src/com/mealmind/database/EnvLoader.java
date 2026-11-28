
package com.mealmind.database;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class EnvLoader {

    public static void load() {

        Path envFile = Path.of(".env");

        // Railway provides environment variables directly.
        // A local .env file is optional in production.
        if (!Files.exists(envFile)) {
            System.out.println(".env file not found. Using system environment variables.");
            return;
        }

        try {
            for (String line : Files.readAllLines(envFile)) {

                line = line.trim();

                if (line.isEmpty() || line.startsWith("#")) {
                    continue;
                }

                String[] parts = line.split("=", 2);

                if (parts.length == 2) {
                    String key = parts[0].trim();
                    String value = parts[1].trim();

                    // Do not overwrite variables already provided by Railway.
                    if (System.getenv(key) == null) {
                        System.setProperty(key, value);
                    }
                }
            }

            System.out.println(".env file loaded successfully!");

        } catch (IOException e) {
            throw new RuntimeException("Unable to load .env file", e);
        }
    }
}
