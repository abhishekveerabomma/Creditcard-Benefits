package com.creditbenefits.spending;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class QuarterlySpendingService {

    private final QuarterlySpendingRepository repository;

    public QuarterlySpendingService(
            QuarterlySpendingRepository repository) {
        this.repository = repository;
    }

    public List<QuarterlySpendingResponse> getSpending(
            String customerId, Integer year, String quarter) {

        return repository
                .findByCustomerCard_Customer_CustomerIdAndYearAndQuarter(
                        customerId, year, quarter)
                .stream()
                .map(s -> new QuarterlySpendingResponse(
                        s.getCustomerCard().getCard().getCardName(),
                        s.getCustomerCard().getMaskedNumber(),
                        s.getQuarter(),
                        s.getYear(),
                        s.getTotalSpend()
                ))
                .toList();
    }
}