/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { FaEye, FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { URL } from "../../App";

export const Subscribers = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [CurrentPage, setCurrentPage] = useState(1);
  const [TotalPages, setTotalPages] = useState(1);
  const [PageSize] = useState(10);
  const token = window.localStorage.getItem("token");

  const navigate = useNavigate();

  // Fetch subscriptions
  const fetchSubscriptions = async () => {
    try {
      const res = await axios.get(`${URL}/subscriptions`, {
        
        params: {
          memberId: searchQuery || undefined,
        },headers: { Authorization: token },
      });
      setSubscriptions(res.data);

      // Pagination calculation
      setTotalPages(Math.ceil(res.data.length / PageSize));
    } catch (err) {
      console.error("Failed to fetch subscriptions:", err);
    }
  };

  useEffect(() => {
    fetchSubscriptions();
  }, [searchQuery]);

  const handleaddsub = () => {
    navigate("/admin/subscribers/addsubscription");
  };

  const handledetailopen = (member_id, year) => {
  navigate(`/admin/subscribers/subscribersdetails?member_id=${member_id}&year=${year}`);
};


  // Pagination logic
  const startIndex = (CurrentPage - 1) * PageSize;
  const paginatedData = subscriptions.slice(startIndex, startIndex + PageSize);

  return (
    <>
      <div className="p-3 mx-1 mt-3 bg-white shadow-md rounded-[10px]">
        {/* Header with search + add button */}
        <div className="flex flex-col items-center justify-between lg:flex-row">
          <div className="flex flex-wrap items-center p-4 space-x-3 space-y-3 lg:space-y-0 lg:space-x-3">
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
                className="block py-1 text-sm text-gray-900 rounded w-54 ps-8 bg-gray-50 focus:ring-lavender--600 focus:border-lavender--600"
                placeholder="Search by Member ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex w-full gap-x-4 lg:w-auto">
            <button
              onClick={handleaddsub}
              className="flex items-center w-full gap-2 px-5 py-2 text-white bg-lavender--600 rounded-lg lg:w-auto"
            >
              <FaPlus /> Add Subscriber
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto mt-8">
          <table className="min-w-full">
            <thead className="">
              <tr>
                <th className="p-2 text-center ">Sl No</th>
                <th className="p-2 text-center ">Member ID</th>
                <th className="p-2 text-center ">Member Name</th>
                <th className="p-2 text-center ">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((s, index) => (
                    <tr key={s._id} className="border-b">
                        <td className="p-2 text-center">
                            {startIndex + index + 1}
                        </td>
                        <td className="p-2 text-center">{s.member_id}</td>
                        <td className="p-2 text-center">{s.member_name}</td>
                        
                        
                        <td className="p-2 text-center">
                            <FaEye
  size={18}
  className="cursor-pointer text-blue-600 hover:text-blue-800 inline-block" 
  onClick={() => handledetailopen(s.member_id, s.year)}
/>

                        </td>
                    </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="p-4 text-center text-gray-500"
                  >
                    No Subscriptions Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center mt-4 space-x-2">
          <button
            onClick={() => setCurrentPage(CurrentPage - 1)}
            disabled={CurrentPage === 1}
            className="px-4 py-2 text-gray-700 bg-gray-200 rounded disabled:opacity-50"
          >
            Previous
          </button>
          <button
            className={`px-4 py-2 rounded ${
              CurrentPage ? "bg-lavender--600 text-white" : "bg-gray-200 text-gray-700"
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
          <div className="absolute flex px-3 space-x-2 rounded right-10 ">
            <span className="px-4 py-2 text-center text-gray-700 bg-gray-100 rounded">
              Total Page: <span>{TotalPages}</span>
            </span>
            <span
              onClick={() => setCurrentPage(TotalPages)}
              className={`${
                TotalPages === CurrentPage
                  ? "disabled opacity-50  bg-gray-100 px-4 py-2 cursor-not-allowed"
                  : "px-4 py-2 text-blue-400 bg-gray-100 rounded active:text-blue-800 hover:cursor-pointer"
              }`}
            >
              Last Page
            </span>
          </div>
        </div>
      </div>
    </>
  );
};
