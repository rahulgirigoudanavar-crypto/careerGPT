package com.careerassistant.dto;

import lombok.Data;

@Data
public class ChatRequest {
    private String message;
    private String context; // e.g. "interview_prep", "debug", "concept_explain"
}
