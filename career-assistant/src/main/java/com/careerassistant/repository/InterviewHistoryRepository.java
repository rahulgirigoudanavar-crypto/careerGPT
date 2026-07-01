package com.careerassistant.repository;

import com.careerassistant.entity.InterviewHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface InterviewHistoryRepository extends JpaRepository<InterviewHistory, Long> {
}
