package com.PressEase.controller;

import com.PressEase.entity.Order;
import com.PressEase.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000") // React Frontend URL
public class OrderController {

    @Autowired
    private OrderService orderService;

    // ✅ Place Order API
    @PostMapping
    public Order placeOrder(@RequestBody Order order) {
        // Calculate totalAmount (₹10 per clothes)
        order.setTotalAmount(order.getTotalClothes() * 10);
        return orderService.placeOrder(order);
    }

    // ✅ Get Order By ID API
    @GetMapping("/{id}")
    public Order getOrder(@PathVariable Long id) {
        return orderService.getOrderById(id);
    }

    // ✅ Get All Orders API
    @GetMapping
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }
}
