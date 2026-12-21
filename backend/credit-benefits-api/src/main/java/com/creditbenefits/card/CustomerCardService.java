package com.creditbenefits.card;

import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.List;

@Service
public class CustomerCardService {

    private final CustomerCardRepository customerCardRepository;

    public CustomerCardService(
            CustomerCardRepository customerCardRepository) {
        this.customerCardRepository = customerCardRepository;
    }

    public List<CustomerCardResponse> getCustomerCards(String customerId) {

        List<CustomerCard> customerCards =
                customerCardRepository
                        .findByCustomer_CustomerId(customerId);

        return customerCards.stream()
                .map(account -> {

                    BigDecimal availableLimit =
                            account.getCreditLimit()
                                    .subtract(account.getOutstandingAmount());

                    return new CustomerCardResponse(
                            account.getCard().getCardName(),
                            account.getCard().getCardType(),
                            account.getCard().getCardNetwork(),
                            account.getMaskedNumber(),
                            account.getCreditLimit(),
                            account.getOutstandingAmount(),
                            availableLimit
                    );
                })
                .toList();
    }
}