package com.careerassistant.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "mock_tests")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class MockTest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    private String type; // HR, JAVA, REACT, SQL, AWS, SYSTEM_DESIGN
    private String topic;

    private LocalDateTime createdAt = LocalDateTime.now();
}
