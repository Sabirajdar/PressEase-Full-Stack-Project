package com.PressEase.controller;

import com.PressEase.dto.PaymentRequest;
import com.PressEase.security.RazorpayConfig;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payment")
@CrossOrigin(origins = "http://localhost:5173") // frontend URL
public class PaymentController {

    @Autowired
    private RazorpayConfig razorpayConfig;

    @PostMapping("/create-order")
    public ResponseEntity<String> createRazorpayOrder(@RequestBody PaymentRequest request) {

        try {
            System.out.println("Razorpay Key ID = " + razorpayConfig.getKeyId());
            System.out.println("Razorpay Key Secret = " + razorpayConfig.getKeySecret());

            RazorpayClient client = new RazorpayClient(
                    razorpayConfig.getKeyId(),
                    razorpayConfig.getKeySecret()
            );

            JSONObject options = new JSONObject();
            options.put("amount", request.getAmount() * 100);
            options.put("currency", "INR");
            options.put("receipt", "txn_" + System.currentTimeMillis());

            Order order = client.orders.create(options);

            return ResponseEntity.ok(order.toJson().toString());

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body(e.getMessage());
        }
    }

}
