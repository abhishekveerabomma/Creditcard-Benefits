package com.creditbenefits.card;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/customers")
public class CustomerCardController {

    private final CustomerCardService customerCardService;

    public CustomerCardController(
            CustomerCardService customerCardService) {
        this.customerCardService = customerCardService;
    }

    @GetMapping("/{customerId}/cards")
    public List<CustomerCardResponse> getCustomerCards(
            @PathVariable String customerId) {

        return customerCardService.getCustomerCards(customerId);
    }
}