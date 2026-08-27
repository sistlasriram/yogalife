package com.yogalife.service;

import com.yogalife.dto.PaymentRequest;
import com.yogalife.dto.PaymentResponse;
import com.yogalife.model.ClassBooking;
import com.yogalife.repository.ClassBookingRepository;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class PaymentService {

    private final ClassBookingRepository bookingRepository;

    public PaymentService(ClassBookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    public PaymentResponse processPayment(PaymentRequest req) {
        String txId = "tx_yl_" + UUID.randomUUID().toString().substring(0, 8);
        
        if (req.getClassBookingId() != null) {
            bookingRepository.findById(req.getClassBookingId()).ifPresent(booking -> {
                booking.setStatus("PAID & CONFIRMED");
                bookingRepository.save(booking);
            });
        }

        return new PaymentResponse(
            txId,
            "SUCCESS",
            req.getAmount() != null ? req.getAmount() : 24.99,
            req.getCurrency() != null ? req.getCurrency() : "USD",
            "https://pay.yogalife.com/receipts/" + txId,
            "Payment processed successfully for premium trainer class pass."
        );
    }
}
