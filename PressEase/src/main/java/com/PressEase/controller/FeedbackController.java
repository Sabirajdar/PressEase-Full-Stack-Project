package com.PressEase.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.PressEase.dto.FeedbackRequest;
import com.PressEase.entity.Feedback;
import com.PressEase.entity.Order;
import com.PressEase.repository.FeedbackRepository;
import com.PressEase.repository.OrderRepository;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "http://localhost:5173")
public class FeedbackController {

    @Autowired
    private FeedbackRepository feedbackRepo;

    @Autowired
    private OrderRepository orderRepo;

    @PostMapping
    public Feedback save(@RequestBody FeedbackRequest req) {
        Order order = orderRepo.findById(req.getOrderId())
                .orElseThrow(() -> new RuntimeException("Order not found"));

        Feedback f = new Feedback();
        f.setRating(req.getRating());
        f.setComment(req.getComment());
        f.setOrder(order);

        return feedbackRepo.save(f);
    }


    @GetMapping
    public List<Feedback> getAll() {
        return feedbackRepo.findAll();
    }
}
