package com.careerassistant.controller;

// Module 4: AI Mock Interviews
import com.careerassistant.dto.ApiResponse;
import com.careerassistant.entity.MockResult;
import com.careerassistant.entity.MockTest;
import com.careerassistant.repository.MockResultRepository;
import com.careerassistant.repository.MockTestRepository;
import com.careerassistant.service.AiService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/mock-interviews")
@RequiredArgsConstructor
public class MockInterviewController {

    private final AiService aiService;
    private final MockTestRepository mockTestRepository;
    private final MockResultRepository mockResultRepository;

    @PostMapping("/question")
    public ApiResponse<String> question(@RequestParam String type, @RequestParam String topic) {
        return ApiResponse.ok(aiService.generateInterviewQuestion(type, topic));
    }

    @PostMapping("/answer")
    public ApiResponse<String> answer(@RequestParam String question, @RequestParam String answer) {
        return ApiResponse.ok(aiService.evaluateAnswer(question, answer));
    }
}
