
package com.creditbenefits.benefits;

import com.creditbenefits.card.*;
import com.creditbenefits.spending.*;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class BenefitService {

    private final CustomerCardRepository customerCardRepository;
    private final BenefitRepository benefitRepository;
    private final QuarterlySpendingRepository spendingRepository;

    public BenefitService(
            CustomerCardRepository customerCardRepository,
            BenefitRepository benefitRepository,
            QuarterlySpendingRepository spendingRepository) {

        this.customerCardRepository = customerCardRepository;
        this.benefitRepository = benefitRepository;
        this.spendingRepository = spendingRepository;
    }

    @Transactional(readOnly = true)
    public List<BenefitResponse> getCustomerBenefits(
            String customerId, Integer year, String quarter) {

        List<CustomerCard> accounts =
            customerCardRepository.findByCustomer_CustomerId(customerId);

        if (accounts.isEmpty()) {
            return List.of();
        }

        List<Long> cardIds = accounts.stream()
            .map(account -> account.getCard().getId())
            .distinct()
            .toList();

        List<Long> accountIds = accounts.stream()
            .map(CustomerCard::getId)
            .toList();

        Map<Long, BigDecimal> spendingMap =
            spendingRepository
                .findByCustomerCard_IdInAndYearAndQuarter(
                    accountIds, year, quarter)
                .stream()
                .collect(Collectors.toMap(
                    s -> s.getCustomerCard().getId(),
                    QuarterlySpending::getTotalSpend
                ));

        List<Benefit> benefits =
            benefitRepository.findBenefitsForCards(cardIds);

        List<BenefitResponse> responses = new ArrayList<>();

        for (Benefit benefit : benefits) {

            for (CustomerCard account : accounts) {

                if (!account.getCard().getId()
                        .equals(benefit.getCard().getId())) {
                    continue;
                }

                BigDecimal totalSpend = spendingMap.getOrDefault(
                    account.getId(),
                    BigDecimal.ZERO
                );

                List<BenefitRule> rules = benefit.getRules();

                // Benefits without spend-based rules
                if (rules == null || rules.isEmpty()) {

                    responses.add(new BenefitResponse(
                        benefit.getCard().getCardName(),
                        account.getMaskedNumber(),
                        benefit.getBenefitName(),
                        benefit.getDescription(),
                        null,
                        totalSpend,
                        null,
                        null,
                        null
                    ));

                    continue;
                }

                boolean ruleProcessed = false;

                for (BenefitRule rule : rules) {

                    String period = rule.getPeriod();
                    String source = rule.getRuleSource();

                    boolean supportedPeriod =
                        "QUARTERLY".equalsIgnoreCase(period);

                    boolean supportedSource =
                        "OFFICIAL".equalsIgnoreCase(source)
                        || "DEMO".equalsIgnoreCase(source);

                    BigDecimal threshold = rule.getSpendThreshold();

                    if (!supportedPeriod
                            || !supportedSource
                            || threshold == null) {
                        continue;
                    }

                    boolean eligible =
                        totalSpend.compareTo(threshold) >= 0;

                    BigDecimal remaining = threshold
                        .subtract(totalSpend)
                        .max(BigDecimal.ZERO);

                    responses.add(new BenefitResponse(
                        benefit.getCard().getCardName(),
                        account.getMaskedNumber(),
                        benefit.getBenefitName(),
                        benefit.getDescription(),
                        threshold,
                        totalSpend,
                        remaining,
                        eligible,
                        period
                    ));

                    ruleProcessed = true;
                }

                // If no supported spend rule exists, still return the benefit
                if (!ruleProcessed) {

                    responses.add(new BenefitResponse(
                        benefit.getCard().getCardName(),
                        account.getMaskedNumber(),
                        benefit.getBenefitName(),
                        benefit.getDescription(),
                        null,
                        totalSpend,
                        null,
                        null,
                        null
                    ));
                }
            }
        }

        return responses;
    }
}
