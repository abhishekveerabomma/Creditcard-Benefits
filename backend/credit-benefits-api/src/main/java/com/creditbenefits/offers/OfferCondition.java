package com.creditbenefits.offers;

import jakarta.persistence.*;

@Entity
@Table(name = "offer_conditions", schema = "benefits_service")
public class OfferCondition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "offer_id")
    private Offer offer;

    @Column(name = "condition_type")
    private String conditionType;

    @Column(name = "condition_operator")
    private String conditionOperator;

    @Column(name = "condition_value")
    private String conditionValue;

    private String description;

    public OfferCondition() {}

    public Long getId() { return id; }
    public Offer getOffer() { return offer; }
    public String getConditionType() { return conditionType; }
    public String getConditionOperator() { return conditionOperator; }
    public String getConditionValue() { return conditionValue; }
    public String getDescription() { return description; }
}