package com.PressEase.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.PressEase.entity.Customer;

public interface CustomerRepository extends JpaRepository<Customer, Long> {}
