package com.creditbenefits.offers;

import java.time.LocalDate;
import java.util.List;

public record OfferResponse(
    String cardName,
    String maskedNumber,
    String merchantName,
    String offerTitle,
    String offerDescription,
    String offerCategory,
    LocalDate validFrom,
    LocalDate validUntil,
    String sourceUrl,
    LocalDate verifiedAt,
    String dataSource,
    String verificationStatus,
    List<OfferConditionResponse> conditions
) {}