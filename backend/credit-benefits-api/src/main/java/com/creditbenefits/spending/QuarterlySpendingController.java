package com.creditbenefits.spending;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/customers")
public class QuarterlySpendingController {

    private final QuarterlySpendingService service;

    public QuarterlySpendingController(
            QuarterlySpendingService service) {
        this.service = service;
    }

    @GetMapping("/{customerId}/spending")
    public List<QuarterlySpendingResponse> getSpending(
            @PathVariable String customerId,
            @RequestParam(defaultValue = "2026") Integer year,
            @RequestParam(defaultValue = "Q3") String quarter) {

        return service.getSpending(customerId, year, quarter);
    }
}