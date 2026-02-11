package com.PressEase.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.PressEase.entity.Feedback;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {}
