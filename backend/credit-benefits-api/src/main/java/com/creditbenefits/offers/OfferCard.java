package com.creditbenefits.offers;

import com.creditbenefits.card.Card;
import jakarta.persistence.*;

@Entity
@Table(name = "offer_cards", schema = "benefits_service")
public class OfferCard {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "offer_id")
    private Offer offer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "card_id")
    private Card card;

    public OfferCard() {}

    public Long getId() { return id; }
    public Offer getOffer() { return offer; }
    public Card getCard() { return card; }
}