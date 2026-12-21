
package com.creditbenefits.offers;

import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface OfferRepository extends JpaRepository<Offer, Long> {

    @EntityGraph(attributePaths = {
        "offerCards",
        "offerCards.card"
    })
    @Query("""
        SELECT DISTINCT o
        FROM Offer o
        JOIN o.offerCards oc
        WHERE oc.card.id IN :cardIds
        AND o.isActive = true
    """)
    List<Offer> findOffersForCards(
        @Param("cardIds") List<Long> cardIds
    );
}
