package com.creditbenefits.benefits;

import com.creditbenefits.card.Card;
import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "benefits", schema = "benefits_service")
public class Benefit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "card_id")
    private Card card;

    @Column(name = "benefit_name")
    private String benefitName;

    private String description;

    @OneToMany(mappedBy = "benefit", fetch = FetchType.LAZY)
    private List<BenefitRule> rules;

    public Benefit() {}

    public Long getId() { return id; }
    public Card getCard() { return card; }
    public String getBenefitName() { return benefitName; }
    public String getDescription() { return description; }
    public List<BenefitRule> getRules() { return rules; }
}