package com.example.Wellnessapp.repository;

import com.example.Wellnessapp.model.WellnessLog;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WellnessLogRepository extends JpaRepository<WellnessLog, Integer> {
    java.util.List<WellnessLog> findByEmployeeId(Integer employeeId);
}
