package com.PressEase.controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    @GetMapping("/orders")
    public String orders() { return "Order Analytics"; }

    @GetMapping("/revenue")
    public String revenue() { return "Revenue Analytics"; }

    @GetMapping("/customers")
    public String customers() { return "Customer Analytics"; }
}
