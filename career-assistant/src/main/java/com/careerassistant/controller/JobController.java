package com.careerassistant.controller;

// Module 2: AI Job Recommendation
import com.careerassistant.dto.ApiResponse;
import com.careerassistant.entity.AppliedJob;
import com.careerassistant.entity.JobRecommendation;
import com.careerassistant.entity.SavedJob;
import com.careerassistant.repository.AppliedJobRepository;
import com.careerassistant.repository.JobRecommendationRepository;
import com.careerassistant.repository.SavedJobRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
public class JobController {

    private final JobRecommendationRepository jobRecommendationRepository;
    private final SavedJobRepository savedJobRepository;
    private final AppliedJobRepository appliedJobRepository;

    @GetMapping("/recommendations")
    public ApiResponse<List<JobRecommendation>> recommendations() {
        // TODO: replace with AI-driven matching against resume/skills
        return ApiResponse.ok(jobRecommendationRepository.findAll());
    }

    @PostMapping("/{jobId}/save")
    public ApiResponse<SavedJob> save(@PathVariable Long jobId) {
        // TODO: resolve current user + job, persist SavedJob
        return ApiResponse.ok("Job saved (stub)", null);
    }

    @PostMapping("/{jobId}/apply")
    public ApiResponse<AppliedJob> apply(@PathVariable Long jobId) {
        // TODO: resolve current user + job, persist AppliedJob
        return ApiResponse.ok("Application recorded (stub)", null);
    }

    @GetMapping("/applied")
    public ApiResponse<List<AppliedJob>> applied() {
        return ApiResponse.ok(appliedJobRepository.findAll());
    }
}
