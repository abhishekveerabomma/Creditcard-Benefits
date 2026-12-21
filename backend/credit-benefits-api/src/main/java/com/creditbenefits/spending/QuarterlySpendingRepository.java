package com.creditbenefits.spending;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuarterlySpendingRepository
        extends JpaRepository<QuarterlySpending, Long> {

    List<QuarterlySpending>
    findByCustomerCard_Customer_CustomerIdAndYearAndQuarter(
        String customerId, Integer year, String quarter
    );

    List<QuarterlySpending>
    findByCustomerCard_IdInAndYearAndQuarter(
        List<Long> customerCardIds,
        Integer year,
        String quarter
    );
}