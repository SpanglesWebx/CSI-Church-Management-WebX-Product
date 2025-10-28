import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react'
import { FaPlus } from 'react-icons/fa';
import { URL } from "../../App";
import Modal from '../../Components/Expense/ExpenseFormModal';
import { useForm } from 'react-hook-form';
import { FailedMessage, SuccessMessage } from "../../Components/ToastMessage";


export const BookSlots = () => {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [CurrentPage, setCurrentPage] = useState(1);
  const [TotalPages, setTotalPages] = useState(1);
  const token = window.localStorage.getItem("token");
  const [slots, setSlots] = useState([]);
  const [cemeteries, setCemeteries] = useState([]);
  const [search, setSearch] = useState("");
  const [expandedRow, setExpandedRow] = useState(null);
  const [showSlotsRow, setShowSlotsRow] = useState(null);
  const [selectedCemetery, setSelectedCemetery] = useState(null);
  const [selectedSlots, setSelectedSlots] = useState([]);
  const [memberIdSearch, setMemberIdSearch] = useState("");
  const [dropdownById, setDropdownById] = useState([]);
  const [memberNameSearch, setMemberNameSearch] = useState("");
  const [dropdownByName, setDropdownByName] = useState([]);
  const [isMember, setIsMember] = useState(true);
  const { register, handleSubmit, watch, setValue, reset } = useForm();
  const [bookedSlots, setBookedSlots] = useState([]);
  const [Response, setResponse] = useState({ status: "", message: "" });

  const debounce = (func, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func(...args), delay);
    };
  };




  const debouncedSearchById = useRef(
    debounce(async (val) => {
      if (!val) return setDropdownById([]);
      try {
        const res = await axios.get(`${URL}/member-search/by-id?id=${val}`, {
          headers: { Authorization: token },
        });
        setDropdownById(res.data || []);
      } catch (err) {
        if (err.response?.status === 404) {
          setDropdownById([
            { member_id: "none", member_name: "No members found", mobile_number: "" }
          ]);
        } else {
          setDropdownById([]);
        }
      }
    }, 300)
  ).current;

  const debouncedSearchByName = useRef(
    debounce(async (val) => {
      if (!val) return setDropdownByName([]);
      try {
        const res = await axios.get(`${URL}/member-search?name=${val}`, {
          headers: { Authorization: token },
        });
        setDropdownByName(res.data || []);
      } catch (err) {
        if (err.response?.status === 404) {
          setDropdownByName([
            { member_id: "none", member_name: "No members found", mobile_number: "" }
          ]);
        } else {
          setDropdownByName([]);
        }
      }
    }, 300)
  ).current;


  const fetchCemeteries = async () => {
    try {
      const res = await axios.get(
        `${URL}/cemeteries?page=${CurrentPage}&limit=10&search=${search}`,
        { headers: { Authorization: token } }
      );
      setCemeteries(res.data.cemeteries);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.error("Error fetching cemeteries", err);
    }
  };

  useEffect(() => {
    fetchCemeteries();
  }, [CurrentPage, search]);

  const handleBooking = async (data) => {
    if (!selectedCemetery || selectedSlots.length === 0) return;

    try {
      for (const slot of selectedSlots) {
        const payload = {
          cemetery_id: selectedCemetery._id,
          cemetery_name: selectedCemetery.cemetery_name,
          slot_id: slot,
          isMember,
          member: isMember
            ? {
              member_id: data.memberId,
              member_name: data.memberName,
              member_tamil_name: data.memberTamilName,
              gender: data.gender,
              mobile_number: data.phone,
              aadhar_number: data.aadhar_number,
              permanent_address: data.permanent_address,
              present_address: data.present_address,
            }
            : null,
          non_member: !isMember
            ? {
              name: data.nonMemberName,
              tamil_name: data.nonMemberTamilName,
              gender: data.nonMemberGender,
              phone: data.nonMemberPhone,
              aadhar: data.nonMemberAadhar,
              permanent_address: data.nonMemberPermanentAddress,
              present_address: data.nonMemberPresentAddress,
            }
            : null,
        };

        await axios.post(`${URL}/cemetery-bookings/book`, payload, {
          headers: { Authorization: token },
        });
      }

      setResponse({
      status: "Success",
      message: "Booking successful!",
    });
    reset();
      setIsModalOpen(false);
      fetchCemeteries(); // refresh slot counts

      setSelectedSlots([]);

      // ✅ Refresh both cemeteries and booked slots immediately
      await fetchCemeteries();
      await fetchBookedSlots(selectedCemetery._id);
    } catch (err) {
      console.error("Booking failed", err);
      setResponse({
      status: "Failed",
      message: err.response?.data?.message || "Booking failed",
    });
    }
  };
  const fetchBookedSlots = async (cemeteryId) => {
    try {
      const res = await axios.get(`${URL}/cemetery-bookings/reserved`, {
        headers: { Authorization: token },
      });
      const allBooked = res.data.bookings || [];
      const cemeteryBooked = allBooked.filter(
        (b) => b.cemetery_id === cemeteryId
      );
      setBookedSlots(cemeteryBooked);
    } catch (err) {
      console.error("Error fetching booked slots:", err);
      setBookedSlots([]);
    }
  };

  useEffect(() => {
  if (!isModalOpen) {
    reset();
    setMemberIdSearch("");
    setMemberNameSearch("");
    setDropdownById([]);
    setDropdownByName([]);
    setIsMember(true);
  }
}, [isModalOpen]);



  return (
    <>
      <div className="p-3 mx-1 mt-3 bg-white shadow-md rounded-[10px]">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-lg font-semibold">Cemetery</h1>

          {/* Search */}
          <div className="">
            <label
              htmlFor="default-search"
              className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
            >
              Search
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
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="block py-1 text-sm text-gray-900 rounded w-54 ps-8 bg-gray-50 focus:ring-lavender--600 focus:border-lavender--600"
                placeholder="Search"
              />
            </div>
          </div>
        </div>
        {/* Table */}
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-sm text-gray-500 ">
            <thead className="text-base text-gray-700">
              <tr>
                <th className="p-2 text-center">Sl No.</th>
                <th className="p-2 text-center">Cemetery Name</th>
                <th className="p-2 text-center">Location</th>
                <th className="p-2 text-center">Manager</th>
                <th className="p-2 text-center">Available Slots</th>
              </tr>
            </thead>
            <tbody>
              {cemeteries.length > 0 ? (
                cemeteries.map((cem, idx) => (
                  <React.Fragment key={cem._id}>
                    {/* Normal row */}
                    <tr
                      className="border-t text-center hover:bg-gray-50 cursor-pointer"
                      onClick={() =>
                        setExpandedRow(expandedRow === cem._id ? null : cem._id)
                      }
                    >
                      <td className="p-2">{(CurrentPage - 1) * 10 + idx + 1}</td>
                      <td className="p-2">{cem.cemetery_name}</td>
                      <td className="p-2">{cem.location}</td>
                      <td className="p-2">{cem.manager?.member_name}</td>
                      <td className="p-2">{cem.number_of_available_slots || 0}</td>
                    </tr>

                    {/* Expanded row for View Slots button */}
                    {expandedRow === cem._id && (
                      <tr className="">
                        <td colSpan={5} className="p-3 text-center">
                          <button
                            // onClick={(e) => {
                            //   e.stopPropagation();
                            //   setShowSlotsRow(
                            //     showSlotsRow === cem._id ? null : cem._id
                            //   );
                            //   setSelectedCemetery(cem);
                            //   setSelectedSlots([]);
                            // }}
                            onClick={async (e) => {
                              e.stopPropagation();
                              const togglingToOpen = showSlotsRow !== cem._id;
                              setShowSlotsRow(togglingToOpen ? cem._id : null);
                              setSelectedCemetery(cem);
                              setSelectedSlots([]);
                              if (togglingToOpen) await fetchBookedSlots(cem._id);
                            }}

                            className="px-4 py-2 text-white bg-lavender--600 rounded"
                          >
                            {showSlotsRow === cem._id ? "Hide Slots" : "View Slots"}
                          </button>
                        </td>
                      </tr>
                    )}

                    {/* Row with slots */}
                    {showSlotsRow === cem._id && (
                      <tr>
                        <td colSpan={5} className="p-4 bg-white relative">

                          <div className="space-y-3">
                            {cem.slots.map((row, rowIdx) => (
                              <div key={rowIdx} className="flex justify-center gap-2">
                                {row.map((slot, i) => {
                                  const isSelected = selectedSlots.includes(slot);
                                  const bookedSlot = bookedSlots.find(
                                    (b) => b.slot_id === slot && b.cemetery_id === cem._id
                                  );
                                  const status = bookedSlot?.status;

                                  let colorClass = "";
                                  if (status === "Buried") colorClass = "bg-red-500 text-white cursor-not-allowed";
                                  else if (status === "Reserved") colorClass = "bg-yellow-300 text-black cursor-not-allowed";
                                  else if (isSelected) colorClass = "bg-blue-600 text-white";
                                  else colorClass = "bg-green-200 hover:bg-green-300";

                                  return (
                                    <button
                                      key={i}
                                      disabled={status === "Reserved" || status === "Buried"}
                                      onClick={() =>
                                        setSelectedSlots((prev) =>
                                          prev.includes(slot)
                                            ? prev.filter((s) => s !== slot)
                                            : [...prev, slot]
                                        )
                                      }
                                      className={`px-3 py-2 rounded text-sm ${colorClass}`}
                                    >
                                      {slot}
                                    </button>
                                  );
                                })}
                              </div>
                            ))}
                          </div>

                          <div className="mt-4 text-center">
                            <button
                              onClick={() => setIsModalOpen(true)}
                              disabled={selectedSlots.length === 0}
                              className="px-5 py-2 bg-lavender--600 text-white rounded disabled:opacity-50"
                            >
                              Book {selectedSlots.length} Slot(s)
                            </button>
                          </div>
                          {/* ✅ Legend Box (bottom right corner, grid aligned) */}
                          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-gray-50 border rounded-lg p-3 shadow-sm w-fit ml-auto">
                            <div className="flex items-center gap-2">
                              <span className="w-4 h-4 bg-green-200 border rounded-sm"></span>
                              <span>Available</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="w-4 h-4 bg-blue-600 rounded-sm"></span>
                              <span className="text-gray-700">Selected</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="w-4 h-4 bg-yellow-300 rounded-sm border"></span>
                              <span className="text-gray-700">Reserved</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="w-4 h-4 bg-red-500 rounded-sm"></span>
                              <span className="text-gray-700">Buried</span>
                            </div>
                          </div>

                        </td>
                      </tr>
                    )}

                  </React.Fragment>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-3 text-center text-gray-400">
                    No cemeteries found
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* Pagination */}
        <div className="relative flex flex-wrap items-center justify-center mt-4 space-x-3 select-none ">
          <button
            onClick={() => setCurrentPage(CurrentPage - 1)}
            disabled={CurrentPage === 1}
            className="px-4 py-2 text-gray-700 bg-gray-200 rounded disabled:opacity-50"
          >
            Previous
          </button>
          <button
            className={`px-4 py-2 rounded ${CurrentPage ? "bg-lavender--600 text-white" : "bg-gray-200"
              }`}
          >
            {CurrentPage}
          </button>
          <button
            onClick={() => setCurrentPage(CurrentPage + 1)}
            disabled={CurrentPage === TotalPages || TotalPages === 0}
            className="px-4 py-2 w-[100px] text-gray-700 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
          <div className="absolute flex px-5 space-x-2 rounded right-1 ">
            <span className="px-4 py-2 text-center text-gray-700 bg-gray-100 rounded">
              Total Page: <span>{TotalPages}</span>
            </span>
            <span
              onClick={() => setCurrentPage(TotalPages)}
              className={`${TotalPages === CurrentPage
                ? "disabled opacity-50 bg-gray-100 px-4 py-2 cursor-not-allowed"
                : "px-4 py-2 text-blue-400 bg-gray-100 rounded active:text-blue-800 hover:cursor-pointer"
                } `}
            >
              Last Page
            </span>
          </div>
        </div>
      </div>
      {/* <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Book Slot"
      > */}
      <Modal
  isOpen={isModalOpen}
  onClose={() => {
    setIsModalOpen(false);
    reset();             // ✅ reset fields when closing
    setIsMember(true);   // optional — default to “Member” tab
    setMemberIdSearch("");
    setMemberNameSearch("");
    setDropdownById([]);
    setDropdownByName([]);
  }}
  title="Book Slot"
>

        <form onSubmit={handleSubmit(handleBooking)}>
          <div className="space-y-3 max-h-[600px] overflow-y-auto">
            <div className="p-4 border rounded-lg bg-gray-50">

              {/* Toggle */}
              <div className="mb-4 flex justify-end">
                <div className="relative flex bg-gray-200 rounded-full p-1 text-sm font-medium w-56">
                  {/* Highlight background */}
                  <div
                    className="absolute top-1 bottom-1 left-1 bg-lavender--600 rounded-full transition-transform duration-300"
                    style={{
                      width: "calc(50% - 0.25rem)",
                      transform: isMember ? "translateX(0)" : "translateX(100%)",
                    }}
                  />
                  {/* Member button */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsMember(true);
                      // reset({
                      //   memberId: "",
                      //   memberName: "",
                      //   phone: "",
                      // });
                      reset();
                      setMemberIdSearch("");
                      setMemberNameSearch("");
                      setDropdownById([]);
                      setDropdownByName([]);
                    }}

                    className={`relative flex-1 py-1 text-center rounded-full transition-colors duration-300 
                ${isMember ? "text-white" : "text-gray-700"}`}
                  >
                    Member
                  </button>
                  {/* Non-Member button */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsMember(false);
                      // reset({
                      //   nonMemberName: "",
                      //   nonMemberPhone: "",
                      //   nonMemberAadhar: "",
                      // });
                      reset();   
                      setMemberIdSearch("");
                      setMemberNameSearch("");
                      setDropdownById([]);
                      setDropdownByName([]);
                    }}
                    className={`relative flex-1 py-1 text-center rounded-full transition-colors duration-300 
            ${!isMember ? "text-white" : "text-gray-700"}`}
                  >
                    Non-Member
                  </button>
                </div>
              </div>

              {/* Conditional form fields */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative">
                {isMember ? (
                  <>
                    {/* Member ID */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Member ID</label>
                      <input
                        type="text"
                        placeholder="Search by ID"
                        value={memberIdSearch}
                        onChange={(e) => {
                          const val = e.target.value;
                          setMemberIdSearch(val);
                          debouncedSearchById(val);
                        }}
                        className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
                      />
                    </div>

                    {/* Member Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Member Name</label>
                      <input
                        type="text"
                        placeholder="Search by Name"
                        value={memberNameSearch}
                        onChange={(e) => {
                          const val = e.target.value;
                          setMemberNameSearch(val);
                          debouncedSearchByName(val);
                        }}
                        className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
                      />
                    </div>

                    {/* Tamil Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Tamil Name</label>
                      <input
                        type="text"
                        {...register("memberTamilName")}
                        readOnly
                        value={watch("memberTamilName") || ""}
                        className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm bg-gray-100"
                      />
                    </div>

                    {/* Gender */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Gender</label>
                      <input
                        type="text"
                        {...register("gender")}
                        readOnly
                        value={watch("gender") || ""}
                        className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm bg-gray-100"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Phone</label>
                      <input
                        type="text"
                        readOnly
                        {...register("phone")}
                        value={watch("phone") || ""}
                        className="w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm bg-gray-100"
                      />
                    </div>

                    {/* Aadhar */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Aadhar</label>
                      <input
                        type="text"
                        {...register("aadhar_number")}
                        readOnly
                        value={watch("aadhar_number") || ""}
                        className="w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm bg-gray-100"
                      />
                    </div>

                    {/* Permanent Address */}
                    <div className="sm:col-span-3">
                      <label className="block text-sm font-medium text-gray-700">Permanent Address</label>
                      <input
                        type="text"
                        {...register("permanent_address")}
                        readOnly
                        value={
                          watch("permanent_address") ||
                          ""
                        }
                        className="w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm bg-gray-100"
                      />
                    </div>

                    {/* Present Address */}
                    <div className="sm:col-span-3">
                      <label className="block text-sm font-medium text-gray-700">Present Address</label>
                      <input
                        type="text"
                        {...register("present_address")}
                        readOnly
                        value={
                          watch("present_address") ||
                          ""
                        }
                        className="w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm bg-gray-100"
                      />
                    </div>

                    {/* Status */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Status</label>
                      <input
                        type="text"
                        {...register("status")}
                        readOnly
                        value={watch("status") || ""}
                        className="w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm bg-gray-100"
                      />
                    </div>

                    {/* Sources */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Sources</label>
                      <input
                        type="text"
                        {...register("sources")}
                        readOnly
                        value={(watch("sources") || []).join(", ")}
                        className="w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm bg-gray-100"
                      />
                    </div>

                    {/* Dropdown results */}
                    {(dropdownById.length > 0 || dropdownByName.length > 0) && (
                      <ul className="absolute left-1/2 -translate-x-1/2 mt-[65px] w-full bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-40 overflow-y-auto">
                        {(dropdownById.length > 0 ? dropdownById : dropdownByName).map((m) => (
                          <li
                            key={m.member_id}
                            className={`flex px-3 py-2 text-sm text-gray-700 ${m.member_id === "none"
                              ? "text-gray-500 cursor-default"
                              : "hover:bg-indigo-50 cursor-pointer transition"
                              }`}
                            onClick={() => {
                              if (m.member_id === "none") return;

                              // ✅ Auto fill
                              setMemberIdSearch(m.member_id);
                              setMemberNameSearch(m.member_name);

                              setValue("memberId", m.member_id);
                              setValue("memberName", m.member_name);
                              setValue("memberTamilName", m.member_tamil_name || "");
                              setValue("gender", m.gender || "");
                              setValue("phone", m.mobile_number || "");
                              setValue("aadhar_number", m.aadhar_number || "");
                              setValue("status", m.status || "");
                              setValue("sources", m.sources || []);

                              // Flatten addresses into single line
                              const formatAddress = (a) =>
                                a
                                  ? `${a.address}, ${a.city}, ${a.district}, ${a.state}, ${a.zip_code}, ${a.country}`
                                  : "";

                              setValue("permanent_address", formatAddress(m.permanent_address));
                              setValue("present_address", formatAddress(m.present_address));

                              setDropdownById([]);
                              setDropdownByName([]);
                            }}
                          >
                            <span className="w-[250px] font-medium">
                              {m.member_id === "none" ? m.member_name : m.member_id}
                            </span>
                            {m.member_id !== "none" && (
                              <>
                                <span className="flex-1">{m.member_name}</span>
                                <span className="w-[200px] text-gray-500">{m.mobile_number}</span>
                              </>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <>
                    {/* Non-Member Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Name</label>
                      <input
                        type="text"
                        {...register("nonMemberName", { required: "Name is required" })}
                        placeholder="Enter full name"
                        className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
                      />
                    </div>

                    {/* Tamil Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Tamil Name</label>
                      <input
                        type="text"
                        {...register("nonMemberTamilName")}
                        placeholder="தமிழ் பெயர்"
                        className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
                      />
                    </div>

                    {/* Gender */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Gender</label>
                      <select
                        {...register("nonMemberGender")}
                        className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
                      >
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Phone</label>
                      <input
                        type="text"
                        {...register("nonMemberPhone", {
                          required: "Phone number is required",
                          pattern: {
                            value: /^[0-9]{10}$/,
                            message: "Phone number must be exactly 10 digits",
                          },
                        })}
                        placeholder="Enter 10-digit phone number"
                        maxLength={10}
                        onInput={(e) => (e.target.value = e.target.value.replace(/\D/g, ""))}
                        className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
                      />
                    </div>

                    {/* Aadhar */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Aadhar</label>
                      <input
                        type="text"
                        {...register("nonMemberAadhar")}
                        placeholder="XXXX XXXX XXXX"
                        maxLength={14}
                        onInput={(e) => {
                          let value = e.target.value.replace(/\D/g, "").substring(0, 12);
                          e.target.value = value.replace(/(\d{4})(?=\d)/g, "$1 ");
                        }}
                        className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
                      />
                    </div>

                    {/* Permanent Address */}
                    <div className="sm:col-span-3">
                      <label className="block text-sm font-medium text-gray-700">Permanent Address</label>
                      <textarea
                        {...register("nonMemberPermanentAddress")}
                        placeholder="Enter permanent address"
                        className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
                        rows={2}
                      />
                    </div>

                    {/* Present Address */}
                    <div className="sm:col-span-3">
                      <label className="block text-sm font-medium text-gray-700">Present Address</label>
                      <textarea
                        {...register("nonMemberPresentAddress")}
                        placeholder="Enter present address"
                        className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
                        rows={2}
                      />
                    </div>
                  </>

                )}
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button type="submit" className="mt-4 px-4 py-2 bg-lavender--600 text-white  rounded">
                Confirm Booking
              </button>
            </div>

          </div>
        </form>


      </Modal>
      {Response.status && (
        Response.status === "Success" ? (
          <SuccessMessage Message={Response.message} />
        ) : (
          <FailedMessage Message={Response.message} />
        )
      )}
    </>
  )
}
