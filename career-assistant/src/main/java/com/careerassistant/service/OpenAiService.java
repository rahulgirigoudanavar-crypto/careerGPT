package com.careerassistant.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import java.util.List;
import java.util.Map;

@Service
@ConditionalOnProperty(name = "app.ai.provider", havingValue = "openai")
public class OpenAiService implements AiService {

    private final WebClient webClient;
    private final String apiKey;
    private final String model;
    private final String baseUrl;

    public OpenAiService(
            @Value("${app.ai.openai.api-key:}") String apiKey,
            @Value("${app.ai.openai.model:gpt-4o-mini}") String model,
            @Value("${app.ai.openai.base-url:https://api.openai.com/v1}") String baseUrl) {
        this.apiKey = apiKey;
        this.model = model;
        this.baseUrl = baseUrl;
        this.webClient = WebClient.builder().baseUrl(baseUrl).build();
    }

    @SuppressWarnings("unchecked")
    private String callOpenAi(String systemPrompt, String userPrompt) {
        if (apiKey == null || apiKey.trim().isEmpty()) {
            return "[ERROR] OpenAI API Key is missing. Please set the OPENAI_API_KEY environment variable or configure it in application.yml.";
        }

        try {
            Map<String, Object> requestBody = Map.of(
                "model", model,
                "messages", List.of(
                    Map.of("role", "system", "content", systemPrompt),
                    Map.of("role", "user", "content", userPrompt)
                )
            );

            Map<String, Object> response = webClient.post()
                    .uri("/chat/completions")
                    .header("Authorization", "Bearer " + apiKey)
                    .header("Content-Type", "application/json")
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(Map.class)
                    .block();

            if (response != null && response.containsKey("choices")) {
                List<Map<String, Object>> choices = (List<Map<String, Object>>) response.get("choices");
                if (!choices.isEmpty()) {
                    Map<String, Object> message = (Map<String, Object>) choices.get(0).get("message");
                    return (String) message.get("content");
                }
            }
            return "[ERROR] Unexpected response structure from OpenAI.";
        } catch (Exception e) {
            return "[ERROR] Failed to query OpenAI: " + e.getMessage();
        }
    }

    @Override
    public String chat(String prompt, String context) {
        String systemPrompt = "You are a helpful AI Career Assistant. Context: " + context;
        return callOpenAi(systemPrompt, prompt);
    }



    @Override
    public String analyzeResume(String resumeText) {
        String systemPrompt = "You are an ATS parser and resume reviewer. Provide feedback on how to optimize this resume, list missing skills, formatting issues, and calculate a matching score out of 100. " +
                "You MUST return your response as a valid JSON object matching this schema: " +
                "{ \"atsScore\": number, \"mistakes\": [string], \"solutions\": [string] }. Do not include any markdown fences or explanations outside the JSON.";
        return callOpenAi(systemPrompt, resumeText);
    }

    @Override
    public String generateCoverLetter(String company, String role, String resumeSummary) {
        String systemPrompt = "You are a professional cover letter writer.";
        String userPrompt = "Write a cover letter applying for the role of " + role + " at " + company + " using the following resume highlights: " + resumeSummary;
        return callOpenAi(systemPrompt, userPrompt);
    }



    @Override
    public String generateInterviewQuestion(String type, String topic) {
        String systemPrompt = "You are an interviewer. Ask a single interview question.";
        String userPrompt = "Ask me one " + type + " question on the topic of " + topic;
        return callOpenAi(systemPrompt, userPrompt);
    }

    @Override
    public String evaluateAnswer(String question, String answer) {
        String systemPrompt = "You are an interviewer. Evaluate the user's answer to the given question. Provide constructive feedback, areas of improvement, and a rating.";
        String userPrompt = "Question: " + question + "\nUser Answer: " + answer;
        return callOpenAi(systemPrompt, userPrompt);
    }
}
