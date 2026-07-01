package com.careerassistant.controller;

// Module 14: Company-wise Interview Preparation
import com.careerassistant.dto.ApiResponse;
import com.careerassistant.entity.Company;
import com.careerassistant.repository.CompanyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/companies")
@RequiredArgsConstructor
public class CompanyPrepController {

    private final CompanyRepository companyRepository;

    @GetMapping
    public ApiResponse<List<Company>> list() {
        return ApiResponse.ok(companyRepository.findAll());
    }

    @GetMapping("/{name}/questions")
    public ApiResponse<String> questions(@PathVariable String name) {
        // TODO: AI/DB-backed OA questions, interview experiences, behavioral questions
        return ApiResponse.ok("[STUB] Previous questions & interview experiences for " + name);
    }
}
