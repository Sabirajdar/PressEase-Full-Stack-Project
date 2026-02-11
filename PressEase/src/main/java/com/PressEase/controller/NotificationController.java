package com.PressEase.controller;

import com.PressEase.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "http://localhost:5173")
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    // Endpoint to send email using JSON input
    @PostMapping
    public String sendEmail(@RequestBody NotificationRequest request) {
        notificationService.sendEmail(
            request.getEmail(),
            request.getSubject(),
            request.getMessage()
        );
        return "Notification Sent";
    }

    // Test endpoint to quickly send an email
    @PostMapping("/test-email")
    public String testEmail() {
        notificationService.sendEmail(
            "sabirajdar09@gmail.com",
            "Test Email",
            "This is a test email from Spring Boot"
        );
        return "Test email sent";
    }
}
