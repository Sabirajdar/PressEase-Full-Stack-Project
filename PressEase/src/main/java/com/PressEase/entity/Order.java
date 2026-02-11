package com.PressEase.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Entity
@Data
@Table(name = "orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 1. Customer Details
    private String customerName;
    private String phone;

    // 2. Pickup Address
    private String addressLine;
    private String landmark;
    private String pincode;

    // 3. Clothes Quantity
    private int totalClothes;

    // 4. Pickup Schedule
    private LocalDate pickupDate;
    private String timeSlot;

    // 5. Bill Summary
    private double totalAmount;

    // 6. Payment
    @Enumerated(EnumType.STRING)
    private PaymentMethod paymentMethod;

    // Order Status
    private String status = "Pending";
    
    public enum PaymentMethod {
        CASH_ON_DELIVERY,
        ONLINE_PHONEPE
    }
}
