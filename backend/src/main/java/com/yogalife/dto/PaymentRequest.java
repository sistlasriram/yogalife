package com.yogalife.dto;

public class PaymentRequest {
    private Long classBookingId;
    private Double amount;
    private String currency; // USD, EUR, INR
    private String paymentMethodToken; // tok_visa, tok_mastercard
    private String cardholderName;

    public PaymentRequest() {}

    public Long getClassBookingId() { return classBookingId; }
    public void setClassBookingId(Long classBookingId) { this.classBookingId = classBookingId; }

    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }

    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }

    public String getPaymentMethodToken() { return paymentMethodToken; }
    public void setPaymentMethodToken(String paymentMethodToken) { this.paymentMethodToken = paymentMethodToken; }

    public String getCardholderName() { return cardholderName; }
    public void setCardholderName(String cardholderName) { this.cardholderName = cardholderName; }
}
