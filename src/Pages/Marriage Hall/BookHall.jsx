import React, { useEffect, useState } from 'react'
import { FaEye, FaPlus } from 'react-icons/fa'
import Modal from "../../Components/Expense/ExpenseFormModal";
import { FailedMessage, SuccessMessage } from "../../Components/ToastMessage";
import { URL } from "../../App";
import axios from "axios";
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { CiEdit } from 'react-icons/ci';
import CustomCalendar from './CustomCalendar';


export const BookHall = () => {


    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isViewModalOpen, setViewIsModalOpen] = useState(false);
    const [Response, setResponse] = useState({ status: null, message: "" });
    const [search, setSearch] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const token = window.localStorage.getItem("token");
    const [halls, setHalls] = useState([]);
    const [selectedHallId, setSelectedHallId] = useState(""); // track selected hall

    const [categories, setCategories] = useState([]);
    const [selectedCategoryId, setSelectedCategoryId] = useState("");
    const [amount, setAmount] = useState("");

    const [selected, setSelected] = useState({ morning: false, evening: false });
    const [calendarDate, setCalendarDate] = useState(new Date());
    const [bookings, setBookings] = useState([]); // existing bookings fetched from server
    const [bookingStatus, setBookingStatus] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [customerPhone, setCustomerPhone] = useState("");
    const [advanceAmount, setAdvanceAmount] = useState("");
    const [selectedBooking, setSelectedBooking] = useState(null);


    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 10;

    const [isEditing, setIsEditing] = useState(false);
    const [editingBookingId, setEditingBookingId] = useState(null);
    const [hallBookings, setHallBookings] = useState([]); // for availability check



    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const params = new URLSearchParams();

                if (search) params.append("search", search);
                if (startDate && endDate) {
                    params.append("startDate", startDate);
                    params.append("endDate", endDate);
                }
                params.append("page", currentPage);
                params.append("limit", limit);

                const res = await axios.get(`${URL}/bookings?${params.toString()}`, {
                    headers: { Authorization: token },
                });

                setBookings(res.data.data);
                setTotalPages(Math.ceil(res.data.total / limit));
            } catch (err) {
                console.error("Error fetching bookings:", err);
            }
        };

        fetchBookings();
    }, [search, startDate, endDate, currentPage]);





    const toggle = (time) => {
        setSelected((prev) => ({ ...prev, [time]: !prev[time] }));
    };

    useEffect(() => {
        const fetchHalls = async () => {
            try {
                const res = await axios.get(`${URL}/marriage-halls`, {
                    headers: { Authorization: token },
                });
                // Set the array of halls from res.data.data
                setHalls(res.data.data || []);
                console.log(res.data.data); // should log the array of halls
            } catch (error) {
                console.log(error);
            }
        };
        fetchHalls();
    }, []);


    // useEffect(() => {
    //     const hall = halls.find((h) => h._id === selectedHallId);
    //     if (hall) {
    //         setCategories(hall.categoryPrices || []);
    //         setSelectedCategoryId(""); // reset category selection
    //         setAmount(""); // reset amount
    //     } else {
    //         setCategories([]);
    //         setSelectedCategoryId("");
    //         setAmount("");
    //     }
    // }, [selectedHallId, halls]);

    // // When category changes, set amount
    // useEffect(() => {
    //     const category = categories.find((c) => c.category._id === selectedCategoryId);
    //     if (category) {
    //         setAmount(category.price);
    //     } else {
    //         setAmount("");
    //     }
    // }, [selectedCategoryId, categories]);

//     useEffect(() => {
//   if (isEditing && selectedBooking && categories.length) {
//     // Set category
//     setSelectedCategoryId(selectedBooking.category._id);

//     // Set amount based on selected category
//     const categoryObj = categories.find(
//       (c) => c.category._id === selectedBooking.category._id
//     );
//     if (categoryObj) setAmount(categoryObj.price);
//   }
// }, [categories, isEditing, selectedBooking]);

    
// useEffect(() => {
//   const hall = halls.find((h) => h._id === selectedHallId);
//   if (hall) {
//     setCategories(hall.categoryPrices || []);
//     setSelectedCategoryId(""); // will be overwritten by the new useEffect above if editing
//     setAmount("");
//   } else {
//     setCategories([]);
//     setSelectedCategoryId("");
//     setAmount("");
//   }
// }, [selectedHallId, halls]);

// 1️⃣ Update categories when hall changes, but do NOT reset amount or category if already selected
useEffect(() => {
  const hall = halls.find((h) => h._id === selectedHallId);
  if (hall) {
    setCategories(hall.categoryPrices || []);
  } else {
    setCategories([]);
  }
}, [selectedHallId, halls]);

// 2️⃣ Set amount whenever category changes
useEffect(() => {
  if (!selectedCategoryId) return;

  const categoryObj = categories.find((c) => c.category._id === selectedCategoryId);
  if (categoryObj) setAmount(categoryObj.price);
  else setAmount("");
}, [selectedCategoryId, categories]);

// 3️⃣ Preload fields for editing (run only once)
useEffect(() => {
  if (isEditing && selectedBooking && categories.length) {
    setSelectedCategoryId(selectedBooking.category._id);

    const categoryObj = categories.find(
      (c) => c.category._id === selectedBooking.category._id
    );
    if (categoryObj) setAmount(categoryObj.price);
  }
}, [isEditing, selectedBooking, categories.length]);




   


    const resetForm = () => {
        setSelectedHallId("");
        setSelectedCategoryId("");
        setCalendarDate(null);
        setCustomerName("");
        setCustomerPhone("");
        setAmount("");
        setAdvanceAmount("");
    };


    

    const handleBooking = async () => {
        if (
            !selectedHallId ||
            !selectedCategoryId ||
            !calendarDate ||
            (!selected.morning && !selected.evening) ||
            !customerName.trim() ||
            !customerPhone.trim() ||
            customerPhone.length !== 10 ||
            advanceAmount === "" ||
            !bookingStatus
        ) {
            return alert("All fields are required");
        }

        // Collect selected sessions into an array
        const sessions = ["morning", "evening"].filter((s) => selected[s]);

        try {
            if (isEditing && editingBookingId) {
                // Update existing booking (⚠️ still only supports one session in your code)
                await axios.put(
                    `${URL}/bookings/${editingBookingId}`,
                    {
                        hall: selectedHallId,
                        category: selectedCategoryId,
                        date: calendarDate,
                        sessions, // now supports multiple
                        customerName,
                        customerPhone,
                        advanceAmount,
                        booking_status: bookingStatus,
                        amount,
                        payment_status: "Unpaid",
                    },
                    { headers: { Authorization: token } }
                );

                setResponse({ status: "Success", message: "Booking updated successfully" });
            } else {
                // ✅ Create booking in one request
                await axios.post(
                    `${URL}/bookings`,
                    {
                        hall: selectedHallId,
                        category: selectedCategoryId,
                        date: calendarDate,
                        sessions, // send array instead of looping
                        customerName,
                        customerPhone,
                        advanceAmount,
                        payment_status: "Unpaid",
                        booking_status: bookingStatus,
                        amount,
                    },
                    { headers: { Authorization: token } }
                );

                setResponse({ status: "Success", message: "Booking created successfully" });
            }

            // Refresh bookings
            const res = await axios.get(`${URL}/bookings?page=${currentPage}&limit=${limit}`, {
                headers: { Authorization: token },
            });
            setBookings(res.data.data);

            // Reset modal state
            resetForm();
            setSelected({ morning: false, evening: false });
            setIsEditing(false);
            setIsModalOpen(false);
            setEditingBookingId(null);
        } catch (err) {
            console.error(err);
            setResponse({
                status: "Failed",
                message: err.response?.data?.message || "Error saving booking",
            });
        }
    };




    useEffect(() => {
        if (!selectedHallId) return;

        const fetchHallBookings = async () => {
            try {
                const res = await axios.get(`${URL}/bookings?hallId=${selectedHallId}`, {
                    headers: { Authorization: token },
                });
                setHallBookings(res.data.data); // only for availability check
            } catch (err) {
                console.error(err);
            }
        };

        fetchHallBookings();
    }, [selectedHallId]);


  

    const dayBookings = calendarDate
        ? hallBookings.filter(
            (b) => new Date(b.date).toDateString() === calendarDate.toDateString()
        )
        : [];

    // ✅ validate against sessions array
    const morningAvailable = !dayBookings.some(
        (b) =>
            b.sessions?.includes("morning") &&
            b.hall?._id === selectedHallId
    );

    const eveningAvailable = !dayBookings.some(
        (b) =>
            b.sessions?.includes("evening") &&
            b.hall?._id === selectedHallId
    );



useEffect(() => {
  if (!isModalOpen) {
    resetForm();
    setSelected({ morning: false, evening: false });
    setIsEditing(false);
    setEditingBookingId(null);
  }
}, [isModalOpen]);




    return (
        <>
            <div className="p-3 mx-1 mt-3 bg-white shadow-md rounded-[10px]">
                <div className="flex items-center justify-between p-4">
                    <h1 className="text-lg font-semibold">Book Halls</h1>
                    <div className="">
                        <label
                            htmlFor="default-search"
                            className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
                        >
                            Search Members
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 flex items-center pointer-events-none start-0 ps-3">
                                <svg
                                    className="w-3 h-3 text-gray-500 dark:text-gray-400"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                                    />
                                </svg>
                            </div>
                            <input
                                type="search"
                                id="default-search"
                                className="block py-1 text-sm text-gray-900 rounded w-54 ps-8 bg-gray-50 focus:ring-lavender--600 focus:border-lavender--600 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-lavender--600 dark:focus:border-lavender--600"
                                placeholder="Search"
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setCurrentPage(1); // reset page when searching
                                }}
                            />
                        </div>
                    </div>
                    <div className="flex flex-wrap items-center p-4 space-x-3 space-y-3 lg:space-y-0 lg:space-x-3">

                        <label className="text-l font-medium text-gray-600 mb-1">From</label>
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="block py-1 text-sm text-gray-900 rounded w-40 px-3 bg-gray-50 
                         border border-gray-300 focus:ring-lavender--600 focus:border-lavender--600"
                        />

                        <label className="text-l font-medium text-gray-600 mb-1">To</label>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="block py-1 text-sm text-gray-900 rounded w-40 px-3 bg-gray-50 
                         border border-gray-300 focus:ring-lavender--600 focus:border-lavender--600"
                        />


                    </div>

                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 px-5 py-2 text-white bg-lavender--600 rounded-lg"
                    >
                        <FaPlus /> New Bookings
                    </button>

                </div>

                <div className="overflow-x-auto mt-4">
                    <table className="w-full text-sm text-gray-500">
                        <thead className="text-base text-gray-700">
                            <tr>
                                <th className="p-2 text-center">Sl No.</th>
                                <th className="p-2 text-center">Booked Date</th>
                                <th className="p-2 text-center">Customer Name</th>
                                <th className="p-2 text-center">Customer Phone</th>
                                <th className="p-2 text-center">Booked Hall</th>
                                <th className="p-2 text-center">Booked Area</th>
                                <th className="p-2 text-center">Booked Session</th>
                                <th className="p-2 text-center">Payment Status</th> {/* payment status == "Paid", "Unpaid"*/}
                                <th className="p-2 text-center">Booking Status</th> {/* booking status == "Completed", "Reserved", "Cancelled"*/}
                                <th className="p-2 text-center">Action</th> {/* Edit and View button */}
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.length === 0 ? (
                                <tr>
                                    <td colSpan={10} className="text-center p-4">
                                        No bookings found
                                    </td>
                                </tr>
                            ) : (
                                bookings.map((booking, index) => (
                                    <tr key={booking._id} className="border-b">
                                        <td className="p-2 text-center ">{(currentPage - 1) * limit + (index + 1)}</td>
                                        <td className="p-2 text-center ">
                                            {new Date(booking.date).toLocaleDateString("en-GB")}
                                        </td>
                                        <td className="p-2 text-center ">{booking.customerName}</td>
                                        <td className="p-2 text-center ">{booking.customerPhone}</td>
                                        <td className="p-2 text-center ">
                                            {booking.hall?.hall_name || "-"}
                                        </td>
                                        <td className="p-2 text-center ">
                                            {booking.category?.name || "-"}
                                        </td>
                                        {/* <td className="p-2 text-center capitalize">{booking.session}</td> */}
                                        <td className="p-2 text-center capitalize">
                                            {Array.isArray(booking.sessions) ? booking.sessions.join(", ") : booking.session}
                                        </td>

                                        <td className={`p-2 text-center  font-medium ${booking.payment_status === "Paid" ? "text-green-600" : "text-red-600"}`}>
                                            {booking.payment_status}
                                        </td>
                                        <td className={`p-2 text-center  font-medium ${booking.booking_status === "Completed"
                                            ? "text-green-600"
                                            : booking.booking_status === "Reserved"
                                                ? "text-blue-600"
                                                : "text-red-600"
                                            }`}>
                                            {booking.booking_status}
                                        </td>
                                        <td className="p-2 text-center ">
                                            <div className="flex items-center justify-center gap-1 h-full">
                                                <FaEye size={18} className="text-lavender--600 cursor-pointer" onClick={() => {
                                                    setSelectedBooking(booking);
                                                    setViewIsModalOpen(true);
                                                }} />
                                                {/* <CiEdit size={20} className="text-lavender--600 cursor-pointer" onClick={() => {
                                                    setSelectedBooking(booking);
                                                    setEditingBookingId(booking._id);
                                                    setIsEditing(true);
                                                    setIsModalOpen(true);

                                                    // preload fields
                                                    setSelectedHallId(booking.hall?._id || "");
                                                    setSelectedCategoryId(booking.category?._id || "");
                                                    setAmount(booking.amount || "");
                                                    setCalendarDate(new Date(booking.date));
                                                    setSelected({
                                                        morning: booking.session === "morning",
                                                        evening: booking.session === "evening",
                                                    });
                                                    setCustomerName(booking.customerName || "");
                                                    setCustomerPhone(booking.customerPhone || "");
                                                    setAdvanceAmount(booking.advanceAmount || "");
                                                    setBookingStatus(booking.booking_status || "");
                                                }} /> */}
                                                <CiEdit
  size={20}
  className="text-lavender--600 cursor-pointer"
  onClick={() => {
    setSelectedBooking(booking);
    setEditingBookingId(booking._id);
    setIsEditing(true);
    setIsModalOpen(true);

    // Preload fields
    setSelectedHallId(booking.hall?._id || "");
    setCalendarDate(new Date(booking.date));
    setSelected({
      morning: booking.sessions?.includes("morning") || false,
      evening: booking.sessions?.includes("evening") || false,
    });
    setCustomerName(booking.customerName || "");
    setCustomerPhone(booking.customerPhone || "");
    setAdvanceAmount(booking.advanceAmount || "");
    setBookingStatus(booking.booking_status || "");

    // ⚠ Remove these lines:
    // setSelectedCategoryId(booking.category?._id || "");
    // setAmount(booking.amount || "");
  }}
/>

                                            </div>
                                        </td>

                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="relative flex flex-wrap items-center justify-center mt-4 space-x-3 select-none">
                    <button
                        onClick={() => setCurrentPage(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="px-4 py-2 text-gray-700 bg-gray-200 rounded disabled:opacity-50"
                    >
                        Previous
                    </button>

                    <span className="px-4 py-2 bg-lavender--600 text-white rounded">
                        {currentPage}
                    </span>

                    <button
                        onClick={() => setCurrentPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="px-4 py-2 text-gray-700 bg-gray-200 rounded disabled:opacity-50"
                    >
                        Next
                    </button>

                    <div className="absolute flex px-5 space-x-2 rounded right-1">
                        <span className="px-4 py-2 text-gray-700 bg-gray-100 rounded">
                            Total Pages: {totalPages}
                        </span>
                        <span
                            onClick={() => setCurrentPage(totalPages)}
                            className={`${totalPages === currentPage
                                ? "opacity-50 bg-gray-100 px-4 py-2 cursor-not-allowed"
                                : "px-4 py-2 text-blue-400 bg-gray-100 rounded cursor-pointer"
                                }`}
                        >
                            Last Page
                        </span>
                    </div>
                </div>

            </div>

            <Modal isOpen={isModalOpen} 
            // onClose={() => setIsModalOpen(false)} 
            onClose={() => {
    setIsModalOpen(false);
    resetForm();                        // ✅ reset fields
    setSelected({ morning: false, evening: false }); // ✅ clear session
    setIsEditing(false);
    setEditingBookingId(null);
  }}
            title="Add Booking">
                <div className='space-y-3 max-h-[650px] overflow-y-auto'>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {/* Hall Dropdown */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Select Hall</label>
                            <select
                                value={selectedHallId}
                                onChange={(e) => setSelectedHallId(e.target.value)}
                                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
                            >
                                <option value="">-- Select a Hall --</option>
                                {halls.map((hall) => (
                                    <option key={hall._id} value={hall._id}>
                                        {hall.hall_name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Category Dropdown */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Hall Category</label>
                            <select
                                value={selectedCategoryId}
                                onChange={(e) => setSelectedCategoryId(e.target.value)}
                                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
                                disabled={!categories.length}
                            >
                                <option value="">-- Select Category --</option>
                                {categories.map((c) => (
                                    <option key={c.category._id} value={c.category._id}>
                                        {c.category.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Amount Field */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Amount</label>
                            <input
                                type="text"
                                value={amount}
                                readOnly
                                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm bg-gray-100"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Booking Date</label>
                            <input
                                type="date"
                                value={calendarDate ? calendarDate.toISOString().split("T")[0] : ""}
                                onChange={(e) => {
                                    if (e.target.value) {
                                        setCalendarDate(new Date(e.target.value)); // convert string → Date
                                    }
                                }}
                                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Booking Session</label>
                            <div className="flex justify-center w-full">

                                <div className="flex border border-gray-300 rounded-full overflow-hidden">
                                    <button
                                        disabled={!morningAvailable}
                                        onClick={() => toggle("morning")}
                                        className={`px-5 h-[40px] text-white flex items-center justify-center transition-colors ${selected.morning ? "bg-lavender--600" : "bg-gray-300"
                                            } rounded-l-full`}
                                    >
                                        Morning
                                    </button>

                                    <div className="w-[1px] bg-gray-400"></div>

                                    <button
                                        disabled={!eveningAvailable}
                                        onClick={() => toggle("evening")}
                                        className={`px-5 h-[40px] text-white flex items-center justify-center transition-colors ${selected.evening ? "bg-lavender--600" : "bg-gray-300"
                                            } rounded-r-full`}
                                    >
                                        Evening
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* <div className="w-full mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Select Date
                        </label>
                        <div className="w-full">
                            <Calendar
                                onChange={setCalendarDate}   // sets Date directly
                                value={calendarDate}         // Date object
                                className="w-full"
                                tileContent={({ date, view }) => {
                                    if (view === "month") {
                                        const dayBookings = hallBookings.filter(
                                            (b) => new Date(b.date).toDateString() === date.toDateString()
                                        );
                                        const morningAvailable = !dayBookings.some((b) => b.sessions.includes("morning"));
                                        const eveningAvailable = !dayBookings.some((b) => b.sessions.includes("evening"));


                                        return (
                                            <div className="flex flex-col text-xs mt-1 items-center">
                                                <span className={morningAvailable ? "text-green-600 bg-green-100 w-full" : "text-red-600 bg-red-100 w-full"}>M</span>
                                                <span className={eveningAvailable ? "text-green-600 bg-green-100 w-full" : "text-red-600 bg-red-100 w-full"}>E</span>
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                        </div>
                    </div> */}
                    <div className="w-full mt-4">
  <label className="block text-sm font-medium text-gray-700 mb-1">
    Select Date
  </label>
  <CustomCalendar
    hallBookings={hallBookings}
    selectedHallId={selectedHallId}
    onSelect={(date, session) => {
      setCalendarDate(date);
      setSelected({
        morning: session === "morning",
        evening: session === "evening",
      });
    }}
  />
</div>


                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Customer Name</label>
                            <input
                                type="text"
                                value={customerName}
                                onChange={(e) => setCustomerName(e.target.value)}
                                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Customer Phone</label>
                            <input
                                type="text"
                                maxLength={10} // limits input to 10 characters
                                pattern="\d{10}" // ensures only 10 digits are valid
                                value={customerPhone}
                                onInput={(e) => {
                                    e.target.value = e.target.value.replace(/\D/g, "");
                                    setCustomerPhone(e.target.value);
                                }}
                                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
                                placeholder="Enter 10-digit phone number"
                            />
                        </div>
                        <input type="hidden" name="payment_status" value="Unpaid" />
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Advance Amount</label>
                            <input
                                type="number"
                                min={0}
                                value={advanceAmount}
                                onChange={(e) => setAdvanceAmount(e.target.value)}
                                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Booking Status</label>
                            <select
                                value={bookingStatus} // state variable for selected status
                                onChange={(e) => setBookingStatus(e.target.value)}
                                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
                            >
                                <option value="">-- Select Status --</option>
                                <option value="Completed">Completed</option>
                                <option value="Reserved">Reserved</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                        </div>



                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                        <button
                            onClick={handleBooking}
                            className="px-4 py-2 bg-lavender--600 text-white rounded-md"
                        >
                            Book
                        </button>
                    </div>


                </div>

            </Modal>
            <Modal isOpen={isViewModalOpen} onClose={() => setViewIsModalOpen(false)} title="View Booking">
                {selectedBooking && (
                    <div className="flex flex-col pt-5 ps-5 w-full max-w-4xl space-y-3 max-h-[650px] overflow-y-auto">
                        {[
                            { label: "Hall", value: selectedBooking.hall?.hall_name },
                            { label: "Category", value: selectedBooking.category?.name },
                            { label: "Date", value: new Date(selectedBooking.date).toLocaleDateString("en-GB") },
                            {
                                label: "Session",
                                value: Array.isArray(selectedBooking.sessions)
                                    ? selectedBooking.sessions.join(", ")
                                    : selectedBooking.session,
                            },
                            { label: "Customer Name", value: selectedBooking.customerName },
                            { label: "Customer Phone", value: selectedBooking.customerPhone },
                            { label: "Category Amount", value: `₹${selectedBooking.amount}` },
                            { label: "Advance Amount", value: `₹${selectedBooking.advanceAmount}` },
                            {
                                label: "Payment Status",
                                value: selectedBooking.payment_status,
                                className: selectedBooking.payment_status === "Paid"
                                    ? "text-green-600 font-semibold"
                                    : "text-red-600 font-semibold"
                            },
                            {
                                label: "Booking Status",
                                value: selectedBooking.booking_status,
                                className:
                                    selectedBooking.booking_status === "Completed"
                                        ? "text-green-600 font-semibold"
                                        : selectedBooking.booking_status === "Reserved"
                                            ? "text-blue-600 font-semibold"
                                            : "text-red-600 font-semibold"
                            },
                        ].map((item, index) => (
                            <div key={index} className="grid grid-cols-12 gap-2  last:border-none">
                                <div className="col-span-12 sm:col-span-4 text-lg font-semibold text-gray-700 dark:text-white">
                                    {item.label}
                                </div>
                                <div
                                    className={`col-span-12 sm:col-span-8 text-base ${item.className ? item.className : "text-gray-800 dark:text-gray-300"
                                        }`}
                                >
                                    {item.value}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </Modal>
            {Response.status && (
                Response.status === "Success"
                    ? <SuccessMessage Message={Response.message} />
                    : <FailedMessage Message={Response.message} />
            )}
        </>
    )
}