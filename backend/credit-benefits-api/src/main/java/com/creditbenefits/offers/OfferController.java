package com.creditbenefits.offers;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/customers")
public class OfferController {

    private final OfferService offerService;

    public OfferController(OfferService offerService) {
        this.offerService = offerService;
    }

    @GetMapping("/{customerId}/offers")
    public List<OfferResponse> getOffers(
            @PathVariable String customerId) {

        return offerService.getCustomerOffers(customerId);
    }
}