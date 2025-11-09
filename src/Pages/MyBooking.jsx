import React, { useState, useEffect } from 'react';
import Header from '../Component/Header';
import Footer from '../Component/Footer ';

const MyBooking = () => {
    // 🔹 localStorage থেকে ডেটা লোড
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        const bookingData = JSON.parse(localStorage.getItem("bookingData"));
        const bookingsArray = bookingData ? (Array.isArray(bookingData) ? bookingData : [bookingData]) : [];
        setBookings(bookingsArray);
    }, []);

    // 🔹 Cancel Booking function
    const handleCancel = (index) => {
        const updatedBookings = bookings.filter((_, i) => i !== index);
        setBookings(updatedBookings);
        localStorage.setItem("bookingData", JSON.stringify(updatedBookings));
        alert("Booking Cancelled!");
    };

    return (
        <div className='w-11/12 mx-auto'>
            <Header />
            <div className="p-8">
                <h1 className="text-2xl font-bold mb-4">My Booking</h1>

                {bookings.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="table-auto w-full border border-gray-300">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="border px-4 py-2">Service</th>
                                    <th className="border px-4 py-2">Provider</th>
                                    <th className="border px-4 py-2">Price</th>
                                    <th className="border px-4 py-2">Provider Email</th>
                                    <th className="border px-4 py-2">Your Email</th>
                                    <th className="border px-4 py-2">Action</th> {/* Cancel button column */}
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.map((booking, index) => (
                                    <tr key={index}>
                                        <td className="border px-4 py-2">{booking.service_name || '-'}</td>
                                        <td className="border px-4 py-2">{booking.provider_name || '-'}</td>
                                        <td className="border px-4 py-2">{booking.price ? `${booking.price} Taka` : '-'}</td>
                                        <td className="border px-4 py-2">{booking.email || '-'}</td>
                                        <td className="border px-4 py-2">{booking.userEmail || '-'}</td>
                                        <td className="border px-4 py-2">
                                            <button
                                                onClick={() => handleCancel(index)}
                                                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                                            >
                                                Cancel
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p>No booking data found.</p>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default MyBooking;
