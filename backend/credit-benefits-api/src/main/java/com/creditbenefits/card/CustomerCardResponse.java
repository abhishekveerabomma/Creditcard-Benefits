package com.creditbenefits.card;

import java.math.BigDecimal;

public record CustomerCardResponse(
        String cardName,
        String cardType,
        String cardNetwork,
        String maskedNumber,
        BigDecimal creditLimit,
        BigDecimal outstandingAmount,
        BigDecimal availableLimit
) {
}