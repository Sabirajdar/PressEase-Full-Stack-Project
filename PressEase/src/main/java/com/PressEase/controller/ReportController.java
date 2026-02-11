package com.PressEase.controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:5173")
public class ReportController {

    @GetMapping("/daily")
    public String daily() { return "Daily Report"; }

    @GetMapping("/monthly")
    public String monthly() { return "Monthly Report"; }

    @GetMapping("/subscriptions")
    public String subs() { return "Subscription Report"; }
}
