
package com.creditbenefits.benefits;

import java.math.BigDecimal;

public record BenefitResponse(
    String cardName,
    String maskedNumber,
    String benefitName,
    String description,
    BigDecimal spendThreshold,
    BigDecimal totalSpend,
    BigDecimal remainingSpend,
    Boolean eligible,
    String period
) {}
