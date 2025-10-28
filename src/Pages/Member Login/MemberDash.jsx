import React, { useEffect, useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { URL } from "../../App";
import moment from "moment";
import Modal from "../../Components/Expense/SubscriptionModal";

export const MemberDash = () => {
  const [offerings, setOfferings] = useState([]);
  const [memberInfo, setMemberInfo] = useState({ member_id: "", name: "" });
  const token = window.localStorage.getItem("token");
  const [memberName, setMemberName] = useState("");
  const hours = new Date().getHours();
  const greeting = hours < 12 ? "Good Morning" : hours < 17 ? "Good Afternoon" : "Good Evening";
  const [family, setFamily] = useState(null);
  const [isHead, setIsHead] = useState(false);
  const [subscriptions, setSubscriptions] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [subscriptionYears, setSubscriptionYears] = useState([]);

  const handleOpenModal = () => {
    if (memberInfo.member_id) {
      fetchFullYearSubscriptions(memberInfo.member_id);
      setIsModalOpen(true);
    } else {
      console.error("Member ID missing");
    }
  };


  const handleCloseModal = () => setIsModalOpen(false);


  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
        const decoded = jwtDecode(token);
        console.log("Decoded token:", decoded);

        const memberId = decoded.member_id;
        setMemberInfo({
          member_id: memberId,
          name: decoded.member_name || "Member",
        });

        // Fetch offerings for this member
        fetchMemberName(memberId);
        fetchMemberOfferings(memberId);
        fetchFamilyIfHead(memberId);
        fetchMemberSubscriptions(memberId);
      } catch (err) {
        console.error("Invalid token", err);
      }
    }
  }, []);

  const fetchMemberOfferings = async (memberId) => {
    try {
      const res = await axios.get(`${URL}/dashboard/offerings/${memberId}`, { headers: { Authorization: token } });
      setOfferings(res.data);
    } catch (error) {
      console.error("Error fetching member offerings:", error);
    }
  };

  const fetchMemberName = async (memberId) => {
    try {
      const res = await axios.get(`${URL}/dashboard/member-name/${memberId}`, {
        headers: { Authorization: token },
      });
      setMemberName(res.data.name);
    } catch (error) {
      console.error("Error fetching member name:", error);
    }
  };

  const fetchFamilyIfHead = async (memberId) => {
    try {
      const res = await axios.get(`${URL}/dashboard/family-head/${memberId}`, {
        headers: { Authorization: token },
      });

      if (res.data.isHead) {
        setIsHead(true);
        setFamily(res.data.family);
      } else {
        setIsHead(false);
        fetchFamilyIdIfNotHead(memberId);
      }
    } catch (error) {
      console.error("Error fetching family info:", error);
    }
  };

  const fetchFamilyIdIfNotHead = async (memberId) => {
    try {
      const res = await axios.get(`${URL}/dashboard/family-member/${memberId}`, {
        headers: { Authorization: token },
      });

      if (res.data.family_id) {
        setFamily({ family_id: res.data.family_id });
      }
    } catch (error) {
      console.error("Error fetching family ID for non-head:", error);
    }
  };

  const fetchMemberSubscriptions = async (memberId) => {
    try {
      const res = await axios.get(`${URL}/dashboard/subscriptions/${memberId}`, {
        headers: { Authorization: token },
      });

      const data = res.data;
      if (!data || data.length === 0) return;

      const monthsData = data[0].months;

      const months = [
        "april", "may", "june", "july", "august", "september",
        "october", "november", "december", "january", "february", "march",
      ];

      const formatted = months.map((month) => {
        const details = monthsData[month];
        const total = details?.total || 0;

        return {
          month: month.charAt(0).toUpperCase() + month.slice(1),
          total,
          status: total > 0 ? "Paid" : "Unpaid",
          date: details?.date ? new Date(details.date).toLocaleDateString() : "-",
        };
      });

      // ✅ Financial year order mapping (Apr → Mar)
      const financialOrder = [3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 1, 2];
      const currentMonth = new Date().getMonth();
      const currentIdx = financialOrder.indexOf(currentMonth);

      // ✅ Get current + previous 2 months
      const startIdx = Math.max(currentIdx - 2, 0);
      const endIdx = currentIdx;

      // ✅ Get only the latest 3 months (chronological order)
      const recentMonths = formatted.slice(startIdx, endIdx + 1);

      // ✅ Add serial numbers 1, 2, 3...
      const withSerials = recentMonths.map((item, i) => ({
        sl: i + 1,
        ...item,
      }));

      setSubscriptions(withSerials);
    } catch (err) {
      console.error("Error fetching subscriptions:", err);
    }
  };



  const fetchFullYearSubscriptions = async (memberId) => {
    try {
      const res = await axios.get(`${URL}/dashboard/subscriptions/${memberId}`, {
        headers: { Authorization: token },
      });

      const data = res.data;
      if (!data || data.length === 0) return;

      // ✅ Determine current and previous financial year
      const currentYear =
        new Date().getMonth() >= 3
          ? new Date().getFullYear()
          : new Date().getFullYear() - 1;

      const filtered = data.filter(
        (d) => d.year === currentYear || d.year === currentYear - 1
      );

      // ✅ Financial year months (Apr → Mar)
      const monthsOrder = [
        "april", "may", "june", "july", "august", "september",
        "october", "november", "december", "january", "february", "march",
      ];

      // ✅ Format each year's data
      const formatted = filtered.map((yearObj) => {

        const monthsArr = monthsOrder.map((m, idx) => {
          const details = yearObj.months[m] || {};
          const monthData = {
            sl: idx + 1,
            month: m.charAt(0).toUpperCase() + m.slice(1),
            date: details?.date ? new Date(details.date).toLocaleDateString() : "-",
            total: details?.total || 0,
            status: (details?.total || 0) > 0 ? "Paid" : "Unpaid",
          };

          // ✅ Copy all category amounts (so the table can show them)
          categories.forEach((cat) => {
            monthData[cat] = Number(details[cat] || 0);
          });

          return monthData;
        });

        return { year: yearObj.year, months: monthsArr };
      });

      setSubscriptionYears(formatted);
    } catch (err) {
      console.error("Error fetching full-year subscriptions:", err);
    }
  };


  const months = [
    "april", "may", "june", "july", "august", "september",
    "october", "november", "december", "january", "february", "march",
  ];

  const categories = [
    "monthlySubscriptionOffering", "buildingFund", "missionarySponsorship", "decimalPart",
    "ims", "fmpb", "nms", "iem", "vishwavani", "bym", "dbm", "cgmm",
    "cmm", "ymm", "bibleSociety", "womensMinistry", "educationalAssistance",
    "helpThePoor", "medicalAssistance", "harvestAuction", "total",
  ];

  const labels = {
    monthlySubscriptionOffering: "Monthly Subscription Offering",
    buildingFund: "Building Fund",
    missionarySponsorship: "Missionary Sponsorship",
    decimalPart: "Decimal Part 1/10th",
    ims: "IMS",
    fmpb: "FMPB",
    nms: "NMS",
    iem: "IEM",
    vishwavani: "VISHWAVANI",
    bym: "BYM",
    dbm: "DBM",
    cgmm: "CGMM",
    cmm: "CMM",
    ymm: "YMM",
    bibleSociety: "Bible Society",
    womensMinistry: "Women's Ministry",
    educationalAssistance: "Educational Assistance",
    helpThePoor: "Help the Poor",
    medicalAssistance: "Medical Assistance",
    harvestAuction: "Harvest Auction",
    total: "Total",
  };




  return (
    <>
      <div className="bg-gray-50 p-6 text-gray-800">
        {/* Greeting */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-6 lg:col-span-2"><h1 className="text-2xl font-semibold mb-6">{greeting}, {memberName || "Member"}</h1></div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            {isHead ? (
              <>
                <p>Member ID: <span className="font-bold text-lavender--600 tracking-wider">{family?.head}</span></p>
                <p>Family ID: <span className="font-bold text-lavender--600 tracking-wider">{family?.family_id}</span></p>
              </>
            ) : (
              <>
              </>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          {isHead ? (
            <>
              <h5 className="mt-3 font-semibold mb-2 text-lavender--600">Family Members:</h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {family?.members?.length > 0 ? (
                  family.members.map((member, index) => (
                    <button
                      key={index}
                      className="bg-lavender--600 text-white px-3 py-2 rounded-lg text-left w-full hover:bg-lavender--700 transition text-center"
                    >
                      {member.member_name} ({member.relationship_with_family_head})
                    </button>
                  ))
                ) : (
                  <p className="text-gray-400 col-span-full">No members listed</p>
                )}
              </div>
            </>
          ) : (
            <>
              <p><strong>Member ID:</strong> {memberInfo.member_id}</p>
              <p><strong>Family ID:</strong> {family?.family_id || "Not Assigned"}</p>
            </>
          )}
        </div>




        {/* Top Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h5 className=" font-semibold text-lavender--600">Notifications</h5>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h5 className=" font-semibold text-lavender--600">Sunday Service Notes</h5>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            {/* {isHead ? (
              <>
                <p className="mt-3 font-semibold mb-2">Family Members:</p>
                <div className="flex flex-wrap gap-2">
                  {family?.members?.length > 0 ? (
                    family.members.map((member, index) => (
                      <button
                        key={index}
                        className="bg-lavender--600 text-white px-3 py-1 rounded-lg w-full text-left"
                      >
                        {member.ref_id} {member.member_name} ({member.relationship_with_family_head})
                      </button>
                    ))
                  ) : (
                    <p className="text-gray-400">No members listed</p>
                  )}

                </div>
              </>
            ) : (
              <>
                <p><strong>Member ID:</strong> {memberInfo.member_id}</p>
                <p><strong>Family ID:</strong> {family?.family_id || "Not Assigned"}</p>
              </>
            )} */}
          </div>

        </div>


        {/* Middle Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-6 lg:col-span-2">
            <h5 className=" font-semibold text-lavender--600">Offerings Paid</h5>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm text-gray-500">
                <thead className="text-base text-gray-700">
                  <tr>
                    <th className="p-2 text-center">Sl No.</th>
                    <th className="p-2 text-center">Offering Category</th>
                    <th className="p-2 text-center">Date</th>
                    <th className="p-2 text-center">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {offerings.length > 0 ? (
                    offerings.map((item, index) => (
                      <tr
                        key={index}
                        className="border-b"
                      >
                        <td className="p-2 text-center">{index + 1}</td>
                        <td className="p-2 text-center">{item.category}</td>
                        <td className="p-2 text-center">
                          {moment(item.date).format("DD-MM-YYYY")}
                        </td>
                        <td className="p-2 text-center">₹{item.amount}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center py-4 text-gray-400">
                        No offerings found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h5 className="font-semibold text-lavender--600">Subscriptions</h5>
              <button
                onClick={handleOpenModal}
                className="block mb-1 font-semibold text-sm text-lavender--600"
              >
                View
              </button>
            </div>

            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm text-gray-500">
                <thead className="text-base text-gray-700">
                  <tr>
                    <th className="p-2 text-center">Sl No.</th>
                    <th className="p-2 text-center">Month</th>
                    <th className="p-2 text-center">Amount</th>
                    <th className="p-2 text-center">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {subscriptions.length > 0 ? (
                    subscriptions.map((item) => (
                      <tr
                        key={item.sl}
                        className="border-b"
                        onClick={() => {
                          if (item.status === "Paid") setSelectedMonth(item);
                        }}
                      >
                        <td className="p-2 text-center">{item.sl}</td>
                        <td className="p-2 text-center">{item.month}</td>
                        <td className="p-2 text-center">₹{item.total.toFixed(2)}</td>
                        <td
                          className={`p-2 text-center font-semibold ${item.status === "Paid" ? "text-green-600" : "text-red-500"
                            }`}
                        >
                          {item.status}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center p-4 text-gray-400">
                        No subscriptions found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-6"></div>
          <div className="bg-white rounded-lg shadow-sm p-6"></div>
          <div className="bg-white rounded-lg shadow-sm p-6"></div>
        </div>


        {/* Lower Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-6 lg:col-span-2">Upcoming Events</div>
          <div className="bg-white rounded-lg shadow-sm p-6">Exams</div>
        </div>




      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="View Subscription Details"
      >
        <div className="space-y-4 max-h-[600px] overflow-y-auto p-2">
          {subscriptionYears.length > 0 ? (
            subscriptionYears.map((yearData, i) => (
              <div key={i} className="border rounded-md p-3 bg-gray-50">
                <h4 className="text-lg font-semibold text-lavender--600 mb-3">
                  Financial Year: {yearData.year} - {yearData.year + 1}
                </h4>

                {/* Table layout (same as earlier structure) */}
                <div className="overflow-x-auto">
                  <table className="min-w-[1000px] border text-sm">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="p-2 text-center border">Month</th>
                        {categories.map((cat) => (
                          <th key={cat} className="p-2 text-center border">
                            {labels[cat]}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      {months
                        .filter((monthKey) => {
                          const details = yearData.months.find(
                            (m) => m.month.toLowerCase() === monthKey
                          );
                          if (!details) return false;
                          // Show only months with at least one non-zero category
                          return categories.some((cat) => Number(details[cat]) > 0);
                        })
                        .map((monthKey, idx) => {
                          const details = yearData.months.find(
                            (m) => m.month.toLowerCase() === monthKey
                          );
                          if (!details) return null;

                          return (
                            <tr
                              key={idx}
                              className="border hover:bg-gray-50 transition-colors"
                            >
                              <td className="p-2 border text-center capitalize">
                                {/* {monthKey} */}
                                {details.date !== "-" && (
                                  <span className="block text-xs text-gray-500">
                                    {(() => {
                                      const day = moment(details.date).format("DD");
                                      const month = moment(details.date).format("MMM");
                                      const year = moment(details.date).format("YYYY");
                                      return (
                                        <>
                                          ({day}-<span className="text-gray-800 text-[14px] font-bold">{month}</span>-{year})
                                        </>
                                      );
                                    })()}
                                  </span>
                                )}
                              </td>


                              {categories.map((cat) => (
                                <td key={cat} className="p-2 border text-center">
                                  {details[cat] ? details[cat].toFixed(2) : "0.00"}
                                </td>
                              ))}
                            </tr>
                          );
                        })}
                    </tbody>

                    {/* Totals Row */}
                    <tfoot>
                      <tr className="bg-gray-100 font-bold">
                        <td className="p-2 text-center border">Total</td>
                        {categories.map((cat, index) => {
                          const colTotal = months.reduce((sum, monthKey) => {
                            const details = yearData.months.find(
                              (m) => m.month.toLowerCase() === monthKey
                            );
                            if (!details) return sum;
                            return sum + (Number(details[cat]) || 0);
                          }, 0);

                          // Hide last column total (if you want same behavior)
                          if (index === categories.length - 1) {
                            return (
                              <td
                                key={cat}
                                className="p-2 text-center border bg-gray-100"
                                style={{ visibility: "hidden" }}
                              ></td>
                            );
                          }

                          return (
                            <td key={cat} className="p-2 text-center border">
                              {colTotal.toFixed(2)}
                            </td>
                          );
                        })}
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-4">
              No subscription data found
            </p>
          )}
        </div>
      </Modal>





    </>
  )
}
