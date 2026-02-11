package com.PressEase.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.PressEase.entity.Bill;

public interface BillRepository extends JpaRepository<Bill, Long> {
    Bill findByOrderId(Long orderId);
}
