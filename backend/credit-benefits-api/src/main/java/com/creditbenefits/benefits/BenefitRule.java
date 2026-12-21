package com.creditbenefits.benefits;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "benefit_rules", schema = "benefits_service")
public class BenefitRule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "benefit_id")
    private Benefit benefit;

    @Column(name = "spend_threshold")
    private BigDecimal spendThreshold;

    private String period;

    @Column(name = "rule_source")
    private String ruleSource;

    public BenefitRule() {}

    public Long getId() { return id; }
    public Benefit getBenefit() { return benefit; }
    public BigDecimal getSpendThreshold() { return spendThreshold; }
    public String getPeriod() { return period; }
    public String getRuleSource() { return ruleSource; }
}