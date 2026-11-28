
FROM eclipse-temurin:21-jdk

WORKDIR /app

COPY src/ ./src/
COPY lib/ ./lib/

RUN mkdir -p out && \
    find src -name "*.java" -print0 | \
    xargs -0 javac --add-modules jdk.httpserver -cp "lib/*" -d out

EXPOSE 8080

CMD ["java", "--add-modules", "jdk.httpserver", "-cp", "out:lib/*", "com.mealmind.Main"]
