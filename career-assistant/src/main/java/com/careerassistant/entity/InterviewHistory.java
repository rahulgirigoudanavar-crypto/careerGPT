package com.careerassistant.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "interview_history")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class InterviewHistory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne
    @JoinColumn(name = "company_id")
    private Company company;

    @Lob
    private String questionsAsked;

    @Lob
    private String userAnswers;

    private Double score;

    private LocalDateTime interviewDate = LocalDateTime.now();
}
