import React, { useContext, useState } from "react";
import { IoMdDownload } from "react-icons/io";
import { useNavigate } from "react-router"; // 🔹 useNavigate
import { AuthContext } from "../Provider/AuthProvider";

const ServiceDetailsCard = ({ appdata }) => {
    const { user } = useContext(AuthContext);
    const [reviews, setReviews] = useState(appdata.service_rating.reviews || []);
    const [comment, setComment] = useState("");
    const reviewer = user?.displayName || "Guest";

    const navigate = useNavigate();

    // Review submit
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!comment.trim()) return alert("Please write a review!");

        const newReview = { reviewer, comment };
        setReviews([...reviews, newReview]);
        setComment("");
    };

    // Booking confirm, localStorage save, alert, and navigate
    // Booking confirm, localStorage save, alert, and navigate
    const handleConfirmBooking = () => {
        const bookingData = {
            service_name: appdata.service_name,
            provider_name: appdata.provider_name,
            price: appdata.price,
            email: appdata.email,
            userEmail: user?.email || "guest@example.com",
        };

        // 🔹 পূর্বের বুকিং লোড করা
        let existingBookings = JSON.parse(localStorage.getItem("bookingData")) || [];

        // যদি আগে সিঙ্গেল অবজেক্ট থাকে তাহলে অ্যারেতে রূপান্তর
        if (!Array.isArray(existingBookings)) {
            existingBookings = [existingBookings];
        }

        // 🔹 নতুন বুকিং অ্যাড করা
        const updatedBookings = [...existingBookings, bookingData];

        // 🔹 সবগুলো আবার localStorage-এ সেভ করা
        localStorage.setItem("bookingData", JSON.stringify(updatedBookings));

        // 🔹 Alert
        alert("Booking Confirmed!");

        // 🔹 Modal বন্ধ করা
        const modal = document.getElementById("my_modal_1");
        if (modal) modal.close();

        // 🔹 Navigate to MyBooking page
        navigate("/all-service");
    };



    return (
        <div className="flex justify-center my-8">
            <div className="max-w-[500px] space-y-5">
                {/* Service Details */}
                <div>
                    <img
                        className="w-full h-[400px] object-cover"
                        src="https://i.ibb.co.com/RTM46szK/Al-Hasan.jpg"
                        alt=""
                    />
                </div>

                <div className="flex justify-between">
                    <h2 className="text-2xl font-bold">{appdata.service_name}</h2>
                    <p className="text-xl font-bold">{appdata.price} Taka</p>
                </div>

                <div className="flex justify-between font-bold">
                    <p>{appdata.category}</p>
                    <p>{appdata.service_rating.rating} ⭐</p>
                </div>

                <div>
                    <p>
                        <span className="font-bold">Description:</span>{" "}
                        {appdata.description}
                    </p>
                </div>

                <div className="flex justify-between">
                    <p className="font-bold">{appdata.developer}</p>
                    <a href={appdata.downloadLink}>
                        <IoMdDownload className="text-2xl text-blue-600 hover:text-blue-800" />
                    </a>
                </div>

                {/* Reviews */}
                <div className="mt-6">
                    <h2 className="text-xl font-bold mb-3">
                        Rating: {appdata.service_rating.rating} ⭐
                    </h2>

                    <h3 className="text-lg font-semibold mb-2">Customer Reviews:</h3>
                    <ul className="space-y-3 mb-6">
                        {reviews.map((review, index) => (
                            <li
                                key={index}
                                className="p-3 border rounded-lg shadow-sm bg-gray-50"
                            >
                                <p className="font-semibold text-blue-600">
                                    {review.reviewer}
                                </p>
                                <p className="text-gray-700">{review.comment}</p>
                            </li>
                        ))}
                    </ul>

                    <div className="p-4 border rounded-lg bg-white shadow">
                        <h3 className="text-lg font-semibold mb-3 text-gray-800">
                            Write a Review
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-3">
                            <input
                                type="text"
                                value={reviewer}
                                readOnly
                                className="w-full p-2 border rounded bg-gray-100 text-gray-600"
                            />
                            <textarea
                                placeholder="Write your review..."
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                className="w-full p-2 border rounded"
                            ></textarea>
                            <button
                                type="submit"
                                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                            >
                                Submit Review
                            </button>
                        </form>
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex justify-center">
                    <button
                        onClick={() => document.getElementById("my_modal_1").showModal()}
                        className="btn btn-outline w-[80%]"
                    >
                        Book Now
                    </button>
                </div>

                <div className="flex justify-center">
                    <a className="btn btn-outline" href={`/`}>
                        Go to Home
                    </a>
                </div>
            </div>

            {/* Modal */}
            <dialog id="my_modal_1" className="modal">
                <div className="modal-box">
                    <h3 className="font-bold text-lg">
                        Your Order is Booked — Please Confirm
                    </h3>
                    <p className="py-4 text-xl font-bold">{appdata.service_name}</p>
                    <h2 className="font-bold">{appdata.provider_name}</h2>
                    <p className="font-bold">Price: {appdata.price} Taka</p>
                    <p className="font-bold">{appdata.email}</p>
                    <div className="modal-action">
                        <button onClick={handleConfirmBooking} className="btn">
                            Confirm
                        </button>
                    </div>
                </div>
            </dialog>
        </div>
    );
};

export default ServiceDetailsCard;
