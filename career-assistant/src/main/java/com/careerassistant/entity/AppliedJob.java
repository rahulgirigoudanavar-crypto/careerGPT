package com.careerassistant.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "applied_jobs")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AppliedJob {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne
    @JoinColumn(name = "job_recommendation_id")
    private JobRecommendation job;

    private String status; // APPLIED, INTERVIEWING, OFFERED, REJECTED

    private LocalDateTime appliedAt = LocalDateTime.now();
}
