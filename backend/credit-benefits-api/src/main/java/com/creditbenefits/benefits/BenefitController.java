package com.creditbenefits.benefits;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/customers")
public class BenefitController {

    private final BenefitService benefitService;

    public BenefitController(BenefitService benefitService) {
        this.benefitService = benefitService;
    }

    @GetMapping("/{customerId}/benefits")
    public List<BenefitResponse> getBenefits(
            @PathVariable String customerId,
            @RequestParam(defaultValue = "2026") Integer year,
            @RequestParam(defaultValue = "Q3") String quarter) {

        return benefitService.getCustomerBenefits(
            customerId, year, quarter);
    }
}