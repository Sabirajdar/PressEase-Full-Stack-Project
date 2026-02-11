package com.PressEase.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.PressEase.entity.Customer;
import com.PressEase.service.CustomerService;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "http://localhost:5173")
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    // Create a new customer
    @PostMapping
    public Customer create(@RequestBody Customer c) {
        return customerService.save(c); // Saves to DB, auto-generates ID
    }

    // Get a customer by ID
    @GetMapping("/{id}")
    public Customer get(@PathVariable Long id) {
        return customerService.getById(id);
    }

    // Get all customers
    @GetMapping
    public List<Customer> getAll() {
        return customerService.getAll();
    }

    // Optional: Delete a customer
    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        customerService.delete(id);
        return "Customer deleted with ID: " + id;
    }
}
