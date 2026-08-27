package com.yogalife.service;

import com.yogalife.model.ClassBooking;
import com.yogalife.repository.ClassBookingRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingService {

    private final ClassBookingRepository bookingRepository;

    public BookingService(ClassBookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    public ClassBooking createBooking(ClassBooking booking) {
        return bookingRepository.save(booking);
    }

    public List<ClassBooking> getUserBookings(Long userId) {
        return bookingRepository.findByUserIdOrderByBookedAtDesc(userId);
    }

    public void cancelBooking(Long bookingId) {
        bookingRepository.findById(bookingId).ifPresent(b -> {
            b.setStatus("CANCELLED");
            bookingRepository.save(b);
        });
    }
}
