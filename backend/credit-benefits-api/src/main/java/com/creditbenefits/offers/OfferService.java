package com.creditbenefits.offers;

import com.creditbenefits.card.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
public class OfferService {

    private final CustomerCardRepository customerCardRepository;
    private final OfferRepository offerRepository;

    public OfferService(
            CustomerCardRepository customerCardRepository,
            OfferRepository offerRepository) {
        this.customerCardRepository = customerCardRepository;
        this.offerRepository = offerRepository;
    }

    @Transactional(readOnly = true)
    public List<OfferResponse> getCustomerOffers(String customerId) {

        List<CustomerCard> accounts =
            customerCardRepository.findByCustomer_CustomerId(customerId);

        if (accounts.isEmpty()) {
            return List.of();
        }

        List<Long> cardIds = accounts.stream()
            .map(account -> account.getCard().getId())
            .distinct()
            .toList();

        List<Offer> offers =
            offerRepository.findOffersForCards(cardIds);

        List<OfferResponse> responses = new ArrayList<>();

        for (Offer offer : offers) {

            List<OfferConditionResponse> conditions =
                offer.getConditions().stream()
                    .map(condition -> new OfferConditionResponse(
                        condition.getConditionType(),
                        condition.getConditionOperator(),
                        condition.getConditionValue(),
                        condition.getDescription()
                    ))
                    .toList();

            for (CustomerCard account : accounts) {

                boolean cardIsEligible = offer.getOfferCards().stream()
                    .anyMatch(offerCard ->
                        offerCard.getCard().getId()
                            .equals(account.getCard().getId())
                    );

                if (!cardIsEligible) {
                    continue;
                }

                responses.add(new OfferResponse(
                    account.getCard().getCardName(),
                    account.getMaskedNumber(),
                    offer.getMerchantName(),
                    offer.getOfferTitle(),
                    offer.getOfferDescription(),
                    offer.getOfferCategory(),
                    offer.getValidFrom(),
                    offer.getValidUntil(),
                    offer.getSourceUrl(),
                    offer.getVerifiedAt(),
                    offer.getDataSource(),
                    offer.getVerificationStatus(),
                    conditions
                ));
            }
        }

        return responses;
    }
}