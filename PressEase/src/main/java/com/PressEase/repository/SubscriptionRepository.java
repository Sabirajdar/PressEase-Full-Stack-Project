package com.PressEase.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.PressEase.entity.Subscription;

public interface SubscriptionRepository extends JpaRepository<Subscription, Long> {

	Subscription findByCustomerId(Long customerId);}
