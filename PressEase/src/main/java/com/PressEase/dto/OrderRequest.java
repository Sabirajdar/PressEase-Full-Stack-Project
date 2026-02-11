package com.PressEase.dto;

import com.PressEase.entity.Order.PaymentMethod;

import lombok.Data;

@Data
public class OrderRequest {

    private String customerName;
    private String phone;

    private String addressLine;
    private String landmark;
    private String pincode;
    private int totalClothes;

    private String pickupDate;
    private String timeSlot;

    private PaymentMethod paymentMethod;
}