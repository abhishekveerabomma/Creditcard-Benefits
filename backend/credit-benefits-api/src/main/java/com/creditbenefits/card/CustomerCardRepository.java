package com.creditbenefits.card;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CustomerCardRepository
        extends JpaRepository<CustomerCard, Long> {

    List<CustomerCard> findByCustomer_CustomerId(String customerId);
}