package com.careerassistant.service;

/**
 * Abstraction over the underlying LLM provider (OpenAI, Llama, etc).
 * Currently wired to a stub implementation so the rest of the app
 * can be developed/tested without an API key. Swap the "app.ai.provider"
 * property and implementation once a real key is available.
 */
public interface AiService {
    String chat(String prompt, String context);
    String analyzeResume(String resumeText);
    String generateCoverLetter(String company, String role, String resumeSummary);
    String generateInterviewQuestion(String type, String topic);
    String evaluateAnswer(String question, String answer);
}
