package com.creditbenefits.card;

import jakarta.persistence.*;

@Entity
@Table(name = "cards", schema = "card_service")
public class Card {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "card_name")
    private String cardName;

    @Column(name = "card_type")
    private String cardType;

    @Column(name = "card_network")
    private String cardNetwork;

    private String issuer;

    @Column(name = "is_active")
    private Boolean isActive;

    public Card() {
    }

    public Long getId() {
        return id;
    }

    public String getCardName() {
        return cardName;
    }

    public String getCardType() {
        return cardType;
    }

    public String getCardNetwork() {
        return cardNetwork;
    }

    public String getIssuer() {
        return issuer;
    }

    public Boolean getIsActive() {
        return isActive;
    }
}