import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closeBookingModal, submitBookingSuccess } from '../../store/slices/bookingSlice';
import useBookingModal from '../../hooks/useBookingModal';

const BookingModal = () => {
  const dispatch = useDispatch();
  const { modalOpen, selectedPackage, bookingSuccess } = useSelector((state) => state.booking);

  useBookingModal();

  const [form, setForm] = useState({
    name: '', email: '', phone: '', people: '', date: '', message: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(submitBookingSuccess());
    setTimeout(() => dispatch(closeBookingModal()), 3000);
  };

  if (!modalOpen) return null;

  return (
    <div className="booking-modal open" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <div className="modal-backdrop" onClick={() => dispatch(closeBookingModal())} />
      <div className="modal-box">
        <button
          className="modal-close-btn"
          aria-label="Close booking modal"
          onClick={() => dispatch(closeBookingModal())}
        >
          <ion-icon name="close-outline"></ion-icon>
        </button>

        <div className="modal-header">
          <h3 className="modal-title" id="modalTitle">Book Your Package</h3>
          <p className="modal-package">{selectedPackage}</p>
        </div>

        {!bookingSuccess ? (
          <form className="modal-form" onSubmit={handleSubmit}>
            <div className="modal-form-group">
              <label htmlFor="bookName">Full Name *</label>
              <input type="text" id="bookName" name="name" placeholder="Your full name" required value={form.name} onChange={handleChange} />
            </div>
            <div className="modal-form-group">
              <label htmlFor="bookEmail">Email Address *</label>
              <input type="email" id="bookEmail" name="email" placeholder="your@email.com" required value={form.email} onChange={handleChange} />
            </div>
            <div className="modal-form-group">
              <label htmlFor="bookPhone">Phone Number *</label>
              <input type="tel" id="bookPhone" name="phone" placeholder="+1 234 567 890" required value={form.phone} onChange={handleChange} />
            </div>
            <div className="modal-form-row">
              <div className="modal-form-group">
                <label htmlFor="bookPeople">No. of People *</label>
                <input type="number" id="bookPeople" name="people" min="1" max="20" placeholder="2" required value={form.people} onChange={handleChange} />
              </div>
              <div className="modal-form-group">
                <label htmlFor="bookDate">Travel Date *</label>
                <input type="date" id="bookDate" name="date" required value={form.date} onChange={handleChange} />
              </div>
            </div>
            <div className="modal-form-group">
              <label htmlFor="bookMessage">Special Requests</label>
              <textarea id="bookMessage" name="message" placeholder="Any special requirements..." rows="3" value={form.message} onChange={handleChange}></textarea>
            </div>
            <button type="submit" className="btn btn-primary modal-submit">Confirm Booking</button>
          </form>
        ) : (
          <div className="modal-success show">
            <ion-icon name="checkmark-circle-outline"></ion-icon>
            <h4>Booking Request Sent!</h4>
            <p>We'll contact you within 24 hours to confirm your trip.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
