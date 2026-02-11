package com.PressEase.service;

import com.PressEase.entity.Subscription;
import com.PressEase.repository.SubscriptionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class SubscriptionService {

    @Autowired
    private SubscriptionRepository subscriptionRepository;

    public Subscription create(Subscription subscription) {
        return subscriptionRepository.save(subscription);
    }

    public Subscription getByCustomerId(Long customerId) {
        return subscriptionRepository.findByCustomerId(customerId);
    }
}
