package com.careerassistant.controller;

// Module 1: AI Chat Assistant
import com.careerassistant.dto.ApiResponse;
import com.careerassistant.dto.ChatRequest;
import com.careerassistant.service.AiService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatController {

    private final AiService aiService;

    @PostMapping
    public ApiResponse<String> chat(@RequestBody ChatRequest request) {
        return ApiResponse.ok(aiService.chat(request.getMessage(), request.getContext()));
    }
}
