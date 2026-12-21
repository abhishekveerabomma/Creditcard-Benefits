package com.creditbenefits.dashboard;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/customers")
public class CustomerDashboardController {

    private final CustomerDashboardService dashboardService;

    public CustomerDashboardController(
            CustomerDashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/{customerId}/dashboard")
    public CustomerDashboardResponse getDashboard(
            @PathVariable String customerId,
            @RequestParam(defaultValue = "2026") Integer year,
            @RequestParam(defaultValue = "Q3") String quarter) {

        return dashboardService.getDashboard(customerId, year, quarter);
    }
}