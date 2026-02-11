package com.PressEase.service;


import org.springframework.stereotype.Service;

@Service
public class ReportService {

    public String generateMonthlyReport() {
        return "Monthly Report Generated";
    }
}
