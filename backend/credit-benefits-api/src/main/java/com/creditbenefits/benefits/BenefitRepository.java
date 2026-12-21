package com.creditbenefits.benefits;

import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface BenefitRepository extends JpaRepository<Benefit, Long> {

    @EntityGraph(attributePaths = {"card", "rules"})
    @Query("SELECT DISTINCT b FROM Benefit b WHERE b.card.id IN :cardIds")
    List<Benefit> findBenefitsForCards(@Param("cardIds") List<Long> cardIds);
}