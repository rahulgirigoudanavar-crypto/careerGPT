package com.careerassistant.controller;

// Module 8: Cover Letter Generator
import com.careerassistant.dto.ApiResponse;
import com.careerassistant.service.AiService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cover-letter")
@RequiredArgsConstructor
public class CoverLetterController {

    private final AiService aiService;

    @PostMapping("/generate")
    public ApiResponse<String> generate(@RequestParam String company, @RequestParam String role,
                                         @RequestParam(required = false) String resumeSummary) {
        return ApiResponse.ok(aiService.generateCoverLetter(company, role, resumeSummary));
    }
}
