import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  Video, 
  User, 
  CheckCircle2, 
  Sparkles, 
  Search,
  Filter,
  DollarSign,
  Ticket,
  CreditCard,
  Lock,
  Mail,
  Smartphone,
  ShieldCheck
} from 'lucide-react';
import { api } from '../services/api';

export default function ClassMarketplaceView() {
  const [filterType, setFilterType] = useState('All');
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('browse'); // 'browse' or 'my-passes'
  const [selectedClassForBooking, setSelectedClassForBooking] = useState(null);
  
  // Payment & Notification State
  const [cardName, setCardName] = useState('Aria Montgomery');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [expiry, setExpiry] = useState('12/28');
  const [cvv, setCvv] = useState('123');
  
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentResult, setPaymentResult] = useState(null);
  const [notificationStatus, setNotificationStatus] = useState(null);

  useEffect(() => {
    async function loadBookings() {
      try {
        const data = await api.getUserBookings(1);
        setBookings(data);
      } catch (err) {
        console.error(err);
      }
    }
    loadBookings();
  }, []);

  const classes = [
    {
      id: 1,
      className: "Sunset Yin & Sound Bath Sanctuary",
      instructorName: "Elena Rostova",
      instructorRole: "Senior Yin & Sound Therapist",
      classType: "Yin Yoga",
      scheduleTime: "Tomorrow, 6:30 PM EST",
      durationMinutes: 60,
      price: 24.99,
      rating: 4.95,
      participants: 18,
      maxCapacity: 25,
      joinUrl: "https://meet.yogalife.com/yin-soundbath-772",
      description: "Deep fascia release combined with crystal bowl acoustics to unwind stress and restore deep sleep rhythms.",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500"
    },
    {
      id: 2,
      className: "Pranayama & Kundalini Awakening Masterclass",
      instructorName: "Swami Dhyan",
      instructorRole: "Kundalini Master",
      classType: "Breathwork",
      scheduleTime: "Friday, 8:00 AM EST",
      durationMinutes: 45,
      price: 19.99,
      rating: 4.98,
      participants: 14,
      maxCapacity: 20,
      joinUrl: "https://meet.yogalife.com/pranayama-live-109",
      description: "Activate dormant vital energy through dynamic breathing techniques, bandha locks, and mantra meditation.",
      image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=500"
    },
    {
      id: 3,
      className: "Vinyasa Core Ignition & Inversions",
      instructorName: "Marcus Vance",
      instructorRole: "Power Vinyasa Coach",
      classType: "Vinyasa",
      scheduleTime: "Saturday, 10:00 AM EST",
      durationMinutes: 60,
      price: 22.00,
      rating: 4.92,
      participants: 22,
      maxCapacity: 30,
      joinUrl: "https://meet.yogalife.com/vinyasa-ignition-303",
      description: "High-intensity athletic flow building shoulder stability, headstand preparation, and core stamina.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500"
    },
    {
      id: 4,
      className: "Morning Hatha Alignment & Pranayama",
      instructorName: "Ananya Devi",
      instructorRole: "Traditional Hatha Acharya",
      classType: "Hatha",
      scheduleTime: "Sunday, 7:30 AM EST",
      durationMinutes: 50,
      price: 18.50,
      rating: 4.97,
      participants: 12,
      maxCapacity: 20,
      joinUrl: "https://meet.yogalife.com/hatha-morning-505",
      description: "Classical posture holds, detailed anatomical cues, and peaceful meditation for pristine body awareness.",
      image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=500"
    }
  ];

  const filteredClasses = filterType === 'All'
    ? classes
    : classes.filter(c => c.classType.toLowerCase().includes(filterType.toLowerCase()));

  const handleProcessCheckout = async () => {
    if (!selectedClassForBooking) return;
    setIsProcessingPayment(true);
    setPaymentResult(null);

    try {
      // 1. Process Payment via Spring Boot REST API
      const paymentRes = await api.processPayment({
        classBookingId: selectedClassForBooking.id,
        amount: selectedClassForBooking.price,
        currency: 'USD',
        paymentMethodToken: 'tok_visa',
        cardholderName: cardName
      });

      setPaymentResult(paymentRes);

      // 2. Create Booking Reservation
      const newBooking = await api.createBooking({
        className: selectedClassForBooking.className,
        instructorName: selectedClassForBooking.instructorName,
        classType: selectedClassForBooking.classType,
        scheduleTime: selectedClassForBooking.scheduleTime,
        durationMinutes: selectedClassForBooking.durationMinutes,
        price: selectedClassForBooking.price,
        joinUrl: selectedClassForBooking.joinUrl
      });
      setBookings(prev => [newBooking, ...prev]);

      // 3. Dispatch Email / SMS Confirmation Notification
      const notifRes = await api.sendNotification({
        userId: 1,
        recipientEmail: 'aria.yogi@yogalife.com',
        channel: 'BOTH',
        type: 'CLASS_BOOKING_CONFIRMATION',
        title: `Pass Confirmed: ${selectedClassForBooking.className}`,
        message: `Your live access pass is active. Schedule: ${selectedClassForBooking.scheduleTime}. Join URL: ${selectedClassForBooking.joinUrl}`
      });
      setNotificationStatus(notifRes);

      setTimeout(() => {
        setIsProcessingPayment(false);
      }, 1000);

    } catch (err) {
      console.error(err);
      setIsProcessingPayment(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-card p-8 rounded-3xl space-y-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            <Calendar className="w-3.5 h-3.5" />
            <span>Virtual & Hybrid Studio Sanctuary</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-2">
            Live Instructor Classes & Workshops
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Book live interactive sessions with certified global yoga masters and sound bath therapists.
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex items-center gap-2 bg-sand-100 p-1.5 rounded-2xl border border-sand-200">
          <button
            onClick={() => setActiveTab('browse')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'browse' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Browse Schedule
          </button>
          <button
            onClick={() => setActiveTab('my-passes')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'my-passes' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600'
            }`}
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>My Booked Passes ({bookings.length})</span>
          </button>
        </div>
      </div>

      {activeTab === 'browse' ? (
        <div className="space-y-6">
          
          {/* Category Filter Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {['All', 'Yin Yoga', 'Breathwork', 'Vinyasa', 'Hatha'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterType(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                  filterType === cat
                    ? 'bg-sage-700 text-white border-sage-700 shadow-xs'
                    : 'bg-white text-slate-700 border-sand-300 hover:bg-sand-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Class Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredClasses.map((cls) => (
              <div key={cls.id} className="glass-card rounded-3xl overflow-hidden border border-sand-200 shadow-lg flex flex-col justify-between hover:translate-y-[-2px] transition-transform">
                
                <div>
                  <div className="relative h-48 overflow-hidden bg-slate-800">
                    <img
                      src={cls.image}
                      alt={cls.className}
                      className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-sage-800 text-xs font-bold">
                      {cls.classType}
                    </div>
                    <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold flex items-center gap-1">
                      ⭐ {cls.rating}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-serif font-bold text-slate-900">{cls.className}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{cls.description}</p>

                    <div className="pt-2 flex items-center gap-3 text-xs text-slate-700 font-medium">
                      <div className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-sage-600" />
                        <span>{cls.instructorName}</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-600" />
                        <span>{cls.scheduleTime}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-sand-200 flex items-center justify-between mt-4">
                  <div>
                    <span className="text-xs text-slate-400 block font-semibold">Pass Fee</span>
                    <span className="text-xl font-bold text-slate-900">${cls.price.toFixed(2)}</span>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedClassForBooking(cls);
                      setPaymentResult(null);
                      setNotificationStatus(null);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-2 shadow-md transition-all"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Reserve & Checkout</span>
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>
      ) : (
        /* My Booked Passes View */
        <div className="glass-card p-8 rounded-3xl space-y-6">
          <h2 className="text-xl font-serif font-bold text-slate-900">Your Reserved Class Passes</h2>

          {bookings.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Ticket className="w-12 h-12 text-slate-400 mx-auto" />
              <p className="text-xs text-slate-500">No active passes reserved yet.</p>
              <button 
                onClick={() => setActiveTab('browse')}
                className="px-4 py-2 rounded-xl bg-sage-700 text-white text-xs font-bold"
              >
                Browse Upcoming Classes
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((b) => (
                <div key={b.id} className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="inline-block px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        {b.status || 'PAID & CONFIRMED'}
                      </span>
                      <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                        <Mail className="w-3 h-3" /> Email & SMS Alert Sent
                      </span>
                    </div>
                    <h3 className="text-base font-serif font-bold text-slate-900">{b.className}</h3>
                    <p className="text-xs text-slate-600">
                      Instructor: {b.instructorName} • {b.scheduleTime} ({b.durationMinutes} mins)
                    </p>
                  </div>

                  <a
                    href={b.joinUrl || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-2"
                  >
                    <Video className="w-4 h-4" />
                    <span>Join Live Sanctuary</span>
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Stripe Payment & Checkout Modal */}
      {selectedClassForBooking && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card p-8 rounded-3xl max-w-md w-full space-y-6 shadow-2xl bg-white border border-sand-300 animate-fade-in">
            
            {paymentResult ? (
              /* Payment & Notification Success Receipt Screen */
              <div className="text-center py-4 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500 text-white mx-auto flex items-center justify-center shadow-xl">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-slate-900">Payment & Pass Confirmed!</h3>
                  <p className="text-xs text-slate-500 mt-1">Transaction ID: <span className="font-mono text-slate-800 font-bold">{paymentResult.transactionId}</span></p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-left space-y-2 text-xs text-emerald-950">
                  <div className="flex justify-between">
                    <span>Class:</span>
                    <span className="font-bold">{selectedClassForBooking.className}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Paid Amount:</span>
                    <span className="font-bold">${selectedClassForBooking.price.toFixed(2)} USD</span>
                  </div>
                  <div className="flex items-center gap-1.5 pt-2 border-t border-emerald-200 text-[11px] font-semibold text-emerald-800">
                    <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Confirmation Email & SMS sent to aria.yogi@yogalife.com</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedClassForBooking(null);
                    setPaymentResult(null);
                    setActiveTab('my-passes');
                  }}
                  className="w-full py-3 rounded-xl bg-sage-700 hover:bg-sage-800 text-white font-bold text-xs"
                >
                  View My Reserved Passes
                </button>
              </div>
            ) : (
              /* Payment Checkout Form */
              <>
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    <Lock className="w-3 h-3 text-emerald-600" />
                    <span>256-Bit SSL Encrypted Stripe Gateway</span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-slate-900 pt-1">Checkout & Payment</h3>
                  <p className="text-xs text-slate-500">{selectedClassForBooking.className} • ${selectedClassForBooking.price.toFixed(2)}</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">Cardholder Full Name</label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-sand-50 border border-sand-300 text-xs font-semibold text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">Card Number</label>
                    <div className="relative">
                      <CreditCard className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-sand-50 border border-sand-300 text-xs font-mono font-semibold text-slate-800"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">Expires</label>
                      <input
                        type="text"
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-sand-50 border border-sand-300 text-xs font-mono font-semibold text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">CVC / CVV</label>
                      <input
                        type="password"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-sand-50 border border-sand-300 text-xs font-mono font-semibold text-slate-800"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => setSelectedClassForBooking(null)}
                    disabled={isProcessingPayment}
                    className="flex-1 py-3 rounded-xl bg-sand-100 hover:bg-sand-200 text-slate-700 font-bold text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleProcessCheckout}
                    disabled={isProcessingPayment}
                    className="flex-1 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2"
                  >
                    {isProcessingPayment ? (
                      <span>Processing Payment...</span>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>Pay ${selectedClassForBooking.price.toFixed(2)}</span>
                      </>
                    )}
                  </button>
                </div>
              </>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
