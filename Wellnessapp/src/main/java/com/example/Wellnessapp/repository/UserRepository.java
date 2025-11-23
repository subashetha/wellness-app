package com.example.Wellnessapp.repository;

import com.example.Wellnessapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Integer> {}
