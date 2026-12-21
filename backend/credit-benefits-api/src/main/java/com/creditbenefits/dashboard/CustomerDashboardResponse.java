package com.creditbenefits.dashboard;

import com.creditbenefits.customer.Customer;
import com.creditbenefits.card.CustomerCardResponse;
import com.creditbenefits.spending.QuarterlySpendingResponse;
import com.creditbenefits.benefits.BenefitResponse;
import com.creditbenefits.offers.OfferResponse;

import java.util.List;

public record CustomerDashboardResponse(
    Customer customer,
    List<CustomerCardResponse> cards,
    List<QuarterlySpendingResponse> spending,
    List<BenefitResponse> benefits,
    List<OfferResponse> offers
) {}