package com.careerassistant.repository;

import com.careerassistant.entity.MockResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MockResultRepository extends JpaRepository<MockResult, Long> {
}
