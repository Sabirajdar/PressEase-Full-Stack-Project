package com.PressEase.service;


import org.springframework.stereotype.Service;

@Service
public class BillingService {

    public double calculateBill(double amount, double tax) {
        return amount + (amount * tax);
    }
}
