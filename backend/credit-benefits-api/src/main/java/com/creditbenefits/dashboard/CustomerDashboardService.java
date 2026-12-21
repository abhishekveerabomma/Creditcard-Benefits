package com.creditbenefits.dashboard;

import com.creditbenefits.customer.*;
import com.creditbenefits.card.*;
import com.creditbenefits.spending.*;
import com.creditbenefits.benefits.*;
import com.creditbenefits.offers.*;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@Service
public class CustomerDashboardService {

    private final CustomerRepository customerRepository;
    private final CustomerCardService cardService;
    private final QuarterlySpendingService spendingService;
    private final BenefitService benefitService;
    private final OfferService offerService;

    public CustomerDashboardService(
            CustomerRepository customerRepository,
            CustomerCardService cardService,
            QuarterlySpendingService spendingService,
            BenefitService benefitService,
            OfferService offerService) {

        this.customerRepository = customerRepository;
        this.cardService = cardService;
        this.spendingService = spendingService;
        this.benefitService = benefitService;
        this.offerService = offerService;
    }

    @Transactional(readOnly = true)
    public CustomerDashboardResponse getDashboard(
            String customerId, Integer year, String quarter) {

        var customer = customerRepository
            .findByCustomerId(customerId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Customer not found: " + customerId
            ));

        return new CustomerDashboardResponse(
            customer,
            cardService.getCustomerCards(customerId),
            spendingService.getSpending(customerId, year, quarter),
            benefitService.getCustomerBenefits(customerId, year, quarter),
            offerService.getCustomerOffers(customerId)
        );
    }
}