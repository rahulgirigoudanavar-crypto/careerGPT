package com.careerassistant.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "mock_results")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class MockResult {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "mock_test_id")
    private MockTest mockTest;

    private Double confidenceScore;

    @Lob
    private String feedback;

    @Lob
    private String improvementSuggestions;

    private LocalDateTime completedAt = LocalDateTime.now();
}
