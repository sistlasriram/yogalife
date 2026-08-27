package com.yogalife.dto;

import java.time.LocalDateTime;

public class PaymentResponse {
    private String transactionId;
    private String status; // SUCCESS, FAILED, PENDING
    private Double amount;
    private String currency;
    private String receiptUrl;
    private String message;
    private LocalDateTime timestamp;

    public PaymentResponse() {}

    public PaymentResponse(String transactionId, String status, Double amount, String currency, String receiptUrl, String message) {
        this.transactionId = transactionId;
        this.status = status;
        this.amount = amount;
        this.currency = currency;
        this.receiptUrl = receiptUrl;
        this.message = message;
        this.timestamp = LocalDateTime.now();
    }

    public String getTransactionId() { return transactionId; }
    public void setTransactionId(String transactionId) { this.transactionId = transactionId; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }

    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }

    public String getReceiptUrl() { return receiptUrl; }
    public void setReceiptUrl(String receiptUrl) { this.receiptUrl = receiptUrl; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}
