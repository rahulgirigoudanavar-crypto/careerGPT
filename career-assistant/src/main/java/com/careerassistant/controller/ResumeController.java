package com.careerassistant.controller;

import com.careerassistant.dto.ApiResponse;
import com.careerassistant.dto.ResumeAnalysisResponse;
import com.careerassistant.entity.Resume;
import com.careerassistant.repository.ResumeRepository;
import com.careerassistant.service.AiService;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import java.nio.charset.StandardCharsets;
import java.util.List;

@RestController
@RequestMapping("/api/resume")
@RequiredArgsConstructor
public class ResumeController {

    private final AiService aiService;
    private final ResumeRepository resumeRepository;

    @PostMapping("/build")
    public ApiResponse<String> build(@RequestBody(required = false) Object projectsSkillsEducation) {
        return ApiResponse.ok("[STUB] Resume generated (PDF/DOCX) - wire generator service");
    }

    @PostMapping("/upload")
    public ApiResponse<ResumeAnalysisResponse> upload(@RequestParam("file") MultipartFile file) {
        try {
            String content;
            String filename = file.getOriginalFilename();
            if (filename != null && filename.toLowerCase().endsWith(".pdf")) {
                try (PDDocument document = Loader.loadPDF(file.getBytes())) {
                    PDFTextStripper stripper = new PDFTextStripper();
                    content = stripper.getText(document);
                }
            } else {
                content = new String(file.getBytes(), StandardCharsets.UTF_8);
            }

            String aiJson = cleanJson(aiService.analyzeResume(content));
            ObjectMapper mapper = new ObjectMapper();
            ResumeAnalysisResponse response = mapper.readValue(aiJson, ResumeAnalysisResponse.class);
            return ApiResponse.ok(response);
        } catch (Exception e) {
            List<String> mistakes = List.of("Failed to parse uploaded file correctly. Make sure it is a readable text or PDF file.");
            List<String> solutions = List.of("Please upload a clean PDF or .txt file, or paste the text content directly.");
            return ApiResponse.ok(new ResumeAnalysisResponse(50, mistakes, solutions));
        }
    }

    @PostMapping("/analyze")
    public ApiResponse<ResumeAnalysisResponse> analyze(@RequestParam String resumeText) {
        try {
            String aiJson = cleanJson(aiService.analyzeResume(resumeText));
            ObjectMapper mapper = new ObjectMapper();
            ResumeAnalysisResponse response = mapper.readValue(aiJson, ResumeAnalysisResponse.class);
            return ApiResponse.ok(response);
        } catch (Exception e) {
            List<String> mistakes = List.of("Failed to parse analysis report.");
            List<String> solutions = List.of("Please check your input formatting or try again.");
            return ApiResponse.ok(new ResumeAnalysisResponse(50, mistakes, solutions));
        }
    }

    @GetMapping
    public ApiResponse<List<Resume>> list() {
        return ApiResponse.ok(resumeRepository.findAll());
    }

    private String cleanJson(String raw) {
        if (raw == null) return "";
        raw = raw.trim();
        if (raw.startsWith("```json")) {
            raw = raw.substring(7);
        } else if (raw.startsWith("```")) {
            raw = raw.substring(3);
        }
        if (raw.endsWith("```")) {
            raw = raw.substring(0, raw.length() - 3);
        }
        return raw.trim();
    }
}
