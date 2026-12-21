package com.creditbenefits.spending;

import java.math.BigDecimal;

public record QuarterlySpendingResponse(
        String cardName,
        String maskedNumber,
        String quarter,
        Integer year,
        BigDecimal totalSpend
) {}