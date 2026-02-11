package com.PressEase.service;

import com.PressEase.entity.Order;
import com.PressEase.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    // ✅ Place New Order
    public Order placeOrder(Order order) {

        // ✅ Auto Calculate Total Amount
        double amount = order.getTotalClothes() * 10;
        order.setTotalAmount(amount);

        // ✅ Default Status if not provided
        if (order.getStatus() == null || order.getStatus().isEmpty()) {
            order.setStatus("Pending");
        }

        // ✅ Save Order in Database
        return orderRepository.save(order);
    }

    // ✅ Get Order By ID
    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order Not Found with ID: " + id));
    }

    // ✅ Get All Orders
    public java.util.List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
}
