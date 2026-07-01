package com.careerassistant.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "learning_progress")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class LearningProgress {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    private String topic;
    private String status; // COMPLETED, PENDING, IN_PROGRESS
    private Double codingScore;
    private Double resumeScore;
    private Integer dailyStreak;
}
