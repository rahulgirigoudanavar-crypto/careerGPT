package com.careerassistant.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "job_recommendations")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class JobRecommendation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne
    @JoinColumn(name = "company_id")
    private Company company;

    private String jobTitle;
    private String location;
    private String salaryRange;
    private Double matchScore;

    private LocalDateTime recommendedAt = LocalDateTime.now();
}
