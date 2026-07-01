package com.careerassistant.controller;

// Module 16: Learning Dashboard
import com.careerassistant.dto.ApiResponse;
import com.careerassistant.entity.LearningProgress;
import com.careerassistant.repository.LearningProgressRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final LearningProgressRepository learningProgressRepository;

    @GetMapping("/progress")
    public ApiResponse<List<LearningProgress>> progress() {
        return ApiResponse.ok(learningProgressRepository.findAll());
    }
}
