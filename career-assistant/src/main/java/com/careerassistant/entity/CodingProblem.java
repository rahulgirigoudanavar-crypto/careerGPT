package com.careerassistant.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "coding_problems")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CodingProblem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String source; // LEETCODE, HACKERRANK, CODECHEF
    private String difficulty;

    @Lob
    private String statement;

    @Lob
    private String hint;

    @Lob
    private String solution;

    private String complexity;
}
