package com.careerassistant.controller;

// Module 5: Coding Mock
import com.careerassistant.dto.ApiResponse;
import com.careerassistant.entity.CodingProblem;
import com.careerassistant.repository.CodingProblemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/coding")
@RequiredArgsConstructor
public class CodingMockController {

    private final CodingProblemRepository codingProblemRepository;

    @GetMapping("/problems")
    public ApiResponse<List<CodingProblem>> list(@RequestParam(required = false) String source) {
        // TODO: filter by source (LEETCODE/HACKERRANK/CODECHEF)
        return ApiResponse.ok(codingProblemRepository.findAll());
    }

    @GetMapping("/problems/{id}/hint")
    public ApiResponse<String> hint(@PathVariable Long id) {
        return ApiResponse.ok("[STUB] Hint for problem " + id);
    }

    @GetMapping("/problems/{id}/solution")
    public ApiResponse<String> solution(@PathVariable Long id) {
        return ApiResponse.ok("[STUB] Solution + complexity analysis for problem " + id);
    }
}
