package com.PressEase.controller;

import org.springframework.web.bind.annotation.*;
import com.PressEase.entity.Subscription;
import com.PressEase.entity.Customer;
import com.PressEase.repository.SubscriptionRepository;
import com.PressEase.repository.CustomerRepository;


@RestController
@RequestMapping("/api/subscriptions")
@CrossOrigin(origins = "http://localhost:5173")
public class SubscriptionController {

    private final SubscriptionRepository subscriptionRepo;
    private final CustomerRepository customerRepo;

    public SubscriptionController(SubscriptionRepository subscriptionRepo,
                                  CustomerRepository customerRepo) {
        this.subscriptionRepo = subscriptionRepo;
        this.customerRepo = customerRepo;
    }

    // ✅ CREATE subscription
    @PostMapping
    public Subscription create(@RequestBody Subscription s) {

        Long customerId = s.getCustomer().getId();

        Customer customer = customerRepo.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        s.setCustomer(customer);

        return subscriptionRepo.save(s);
    }

    // ✅ GET subscription by customerId
    @GetMapping("/{customerId}")
    public Subscription getByCustomer(@PathVariable Long customerId) {
        return subscriptionRepo.findByCustomerId(customerId);
    }

    // ✅ UPDATE subscription
    @PutMapping("/{id}")
    public Subscription update(@PathVariable Long id,
                               @RequestBody Subscription updated) {

        Subscription existing = subscriptionRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Subscription not found"));

        existing.setPlan(updated.getPlan());
        existing.setTotalClothes(updated.getTotalClothes());
        existing.setRemainingClothes(updated.getRemainingClothes());
        existing.setStatus(updated.getStatus());

        return subscriptionRepo.save(existing);
    }

    // ✅ DELETE subscription
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        subscriptionRepo.deleteById(id);
    }
}
