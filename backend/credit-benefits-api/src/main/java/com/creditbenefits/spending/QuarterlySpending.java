package com.creditbenefits.spending;

import com.creditbenefits.card.CustomerCard;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "quarterly_spending", schema = "spending_service")
public class QuarterlySpending {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_card_id")
    private CustomerCard customerCard;

    private String quarter;

    private Integer year;

    @Column(name = "total_spend")
    private BigDecimal totalSpend;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    public QuarterlySpending() {}

    public Long getId() {
        return id;
    }

    public CustomerCard getCustomerCard() {
        return customerCard;
    }

    public String getQuarter() {
        return quarter;
    }

    public Integer getYear() {
        return year;
    }

    public BigDecimal getTotalSpend() {
        return totalSpend;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}