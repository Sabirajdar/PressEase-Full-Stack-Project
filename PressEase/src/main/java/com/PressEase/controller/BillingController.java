package com.PressEase.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.PressEase.entity.Bill;
import com.PressEase.entity.Order;
import com.PressEase.repository.BillRepository;
import com.PressEase.repository.OrderRepository;

@RestController
@RequestMapping("/api/billing")
@CrossOrigin(origins = "http://localhost:5173")
public class BillingController {

    @Autowired
    private BillRepository billRepo;

    @Autowired
    private OrderRepository orderRepo;

    // Generate a new bill
    @PostMapping
    public Bill generate(@RequestBody Bill bill) {
        // Fetch full order from DB
        Long orderId = bill.getOrder().getId();
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order with ID " + orderId + " not found"));

        bill.setOrder(order);

        // Save bill
        return billRepo.save(bill);
    }

    // Get bill by order ID
    @GetMapping("/{orderId}")
    public Bill getBillByOrderId(@PathVariable Long orderId) {
        Bill bill = billRepo.findByOrderId(orderId);
        if (bill == null) {
            throw new RuntimeException("Bill for Order ID " + orderId + " not found");
        }
        return bill;
    }
}
