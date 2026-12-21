package com.creditbenefits.offers;

public record OfferConditionResponse(
    String conditionType,
    String conditionOperator,
    String conditionValue,
    String description
) {}