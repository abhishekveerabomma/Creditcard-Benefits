package com.creditbenefits.card;

import com.creditbenefits.customer.Customer;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "customer_cards", schema = "card_service")
public class CustomerCard {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "card_id")
    private Card card;

    @Column(name = "masked_number")
    private String maskedNumber;

    @Column(name = "credit_limit")
    private BigDecimal creditLimit;

    @Column(name = "outstanding_amount")
    private BigDecimal outstandingAmount;

    public CustomerCard() {
    }

    public Long getId() {
        return id;
    }

    public Customer getCustomer() {
        return customer;
    }

    public Card getCard() {
        return card;
    }

    public String getMaskedNumber() {
        return maskedNumber;
    }

    public BigDecimal getCreditLimit() {
        return creditLimit;
    }

    public BigDecimal getOutstandingAmount() {
        return outstandingAmount;
    }
}