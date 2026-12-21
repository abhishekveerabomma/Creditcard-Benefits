package com.creditbenefits.offers;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "offers", schema = "benefits_service")
public class Offer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "merchant_name")
    private String merchantName;

    @Column(name = "offer_title")
    private String offerTitle;

    @Column(name = "offer_description")
    private String offerDescription;

    @Column(name = "offer_category")
    private String offerCategory;

    @Column(name = "valid_from")
    private LocalDate validFrom;

    @Column(name = "valid_until")
    private LocalDate validUntil;

    @Column(name = "source_url")
    private String sourceUrl;

    @Column(name = "verified_at")
    private LocalDate verifiedAt;

    @Column(name = "is_active")
    private Boolean isActive;

    @Column(name = "data_source")
    private String dataSource;

    @Column(name = "verification_status")
    private String verificationStatus;

    @OneToMany(mappedBy = "offer", fetch = FetchType.LAZY)
    private List<OfferCard> offerCards;

    @OneToMany(mappedBy = "offer", fetch = FetchType.LAZY)
    private List<OfferCondition> conditions;

    public Offer() {}

    public Long getId() { return id; }
    public String getMerchantName() { return merchantName; }
    public String getOfferTitle() { return offerTitle; }
    public String getOfferDescription() { return offerDescription; }
    public String getOfferCategory() { return offerCategory; }
    public LocalDate getValidFrom() { return validFrom; }
    public LocalDate getValidUntil() { return validUntil; }
    public String getSourceUrl() { return sourceUrl; }
    public LocalDate getVerifiedAt() { return verifiedAt; }
    public Boolean getIsActive() { return isActive; }
    public String getDataSource() { return dataSource; }
    public String getVerificationStatus() { return verificationStatus; }
    public List<OfferCard> getOfferCards() { return offerCards; }
    public List<OfferCondition> getConditions() { return conditions; }
}