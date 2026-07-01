package com.careerassistant.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/**
 * Default no-key implementation. Returns deterministic placeholder
 * content so the API contract can be exercised end-to-end before an
 * LLM provider is wired in. Replace by implementing AiService against
 * OpenAI/Llama and setting app.ai.provider=openai in application.yml.
 */
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;

@Service
@ConditionalOnProperty(name = "app.ai.provider", havingValue = "stub", matchIfMissing = true)
public class StubAiService implements AiService {

    @Value("${app.ai.provider:stub}")
    private String provider;

    @Override
    public String chat(String prompt, String context) {
        return "[STUB RESPONSE] You asked: \"" + prompt + "\" (context=" + context + "). " +
                "Wire a real provider in AiService to get a live answer.";
    }



    @Override
    public String analyzeResume(String resumeText) {
        return "{\n" +
                "  \"atsScore\": 78,\n" +
                "  \"mistakes\": [\n" +
                "    \"No quantifiable achievements in project descriptions\",\n" +
                "    \"Missing containerization skills like Docker or Kubernetes\",\n" +
                "    \"Professional experience summary is too generic\"\n" +
                "  ],\n" +
                "  \"solutions\": [\n" +
                "    \"Rewrite bullet points to include percentages and metrics (e.g. 'Improved efficiency by 15%')\",\n" +
                "    \"Add Docker and Kubernetes to your Technical Skills section\",\n" +
                "    \"Tailor the resume summary specifically for Java and Spring Boot roles\"\n" +
                "  ]\n" +
                "}";
    }

    @Override
    public String generateCoverLetter(String company, String role, String resumeSummary) {
        return "[STUB COVER LETTER] Dear Hiring Manager at " + company + ", I am excited to apply for the " +
                role + " position...";
    }



    @Override
    public String generateInterviewQuestion(String type, String topic) {
        return "[STUB QUESTION] (" + type + "/" + topic + ") Explain a core concept and give an example.";
    }

    @Override
    public String evaluateAnswer(String question, String answer) {
        return "[STUB EVALUATION] Confidence Score: 68%. Correct Answer: (placeholder). " +
                "Improvement Suggestions: be more specific with examples.";
    }
}
