package com.yogalife.controller;

import com.yogalife.dto.PaymentRequest;
import com.yogalife.dto.PaymentResponse;
import com.yogalife.service.PaymentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping("/process")
    public ResponseEntity<PaymentResponse> processPayment(@RequestBody PaymentRequest req) {
        return ResponseEntity.ok(paymentService.processPayment(req));
    }
}
