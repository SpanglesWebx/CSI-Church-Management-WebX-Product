import React, { useEffect, useState } from "react";
import axios from "axios";
import { URL } from "../../App";
import { useLocation } from "react-router-dom";
import { GrPowerReset } from "react-icons/gr";

export const SubscriberDetails = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [filteredSubscriptions, setFilteredSubscriptions] = useState([]);
  const [filter, setFilter] = useState("current");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const token = window.localStorage.getItem("token");
  const location = useLocation();

  // Extract query params
  const params = new URLSearchParams(location.search);
  const member_id = params.get("member_id");


  useEffect(() => {
    if (!member_id) return;

    axios
      .get(`${URL}/subscriptions/member`, {
        params: { member_id },
        headers: { Authorization: token },
      })
      .then((res) => {
        setSubscriptions(res.data || []);
        setFilteredSubscriptions(res.data || []);
      })
      .catch((err) => console.error(err));
  }, [member_id, token]);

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
    ims: "IMS", fmpb: "FMPB", nms: "NMS", iem: "IEM", vishwavani: "VISHWAVANI",
    bym: "BYM", dbm: "DBM", cgmm: "CGMM", cmm: "CMM", ymm: "YMM",
    bibleSociety: "Bible Society", womensMinistry: "Women's Ministry",
    educationalAssistance: "Educational Assistance", helpThePoor: "Help the Poor",
    medicalAssistance: "Medical Assistance", harvestAuction: "Harvest Auction", total: "Total",
  };

  // ====== Apply Filters ======
  useEffect(() => {
    if (!subscriptions.length) return;

    let filtered = [...subscriptions];
    const currentYear = new Date().getFullYear();

    if (filter === "current") {
      filtered = subscriptions.filter(s => s.year === currentYear);
    } else if (filter === "previous") {
      filtered = subscriptions.filter(s => s.year === currentYear - 1);
    } else if (filter === "past3") {
      filtered = subscriptions.filter(s =>
        s.year === currentYear || s.year === currentYear - 1 || s.year === currentYear - 2
      );
    }

    // Date filter (applies after year filters)
    if (fromDate && toDate) {
      filtered = filtered.map(yearData => {
        const newMonths = {};
        months.forEach(month => {
          const data = yearData.months[month];
          if (data?.date) {
            const d = new Date(data.date);
            if (d >= new Date(fromDate) && d <= new Date(toDate)) {
              newMonths[month] = data;
            }
          }
        });
        return { ...yearData, months: newMonths };
      });
    }

    setFilteredSubscriptions(filtered);
  }, [filter, fromDate, toDate, subscriptions]);

  if (!filteredSubscriptions.length) {
    return (
      <div className="p-3 mx-1 mt-3 bg-white shadow-md rounded-[10px]">
        <h2 className="text-lg font-semibold text-gray-700 p-4">
          No subscriptions found for this member.
        </h2>
      </div>
    );
  }

  const { member_name, member_type } = filteredSubscriptions[0];

  return (
    <div className="p-3 mx-1 mt-3 bg-white w-[1100px] shadow-md rounded-[10px]">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <h2 className="text-xl font-bold text-lavender--600 p-4">
          Subscription Details – {member_id} ({member_name}) [{member_type}]
        </h2>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 p-4 bg-gray-50 border rounded-md mb-6">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="all">All Years</option>
          <option value="current">Current Financial Year</option>
          <option value="previous">Previous Financial Year</option>
          <option value="past3">Past Three Financial Years</option>
        </select>

        <div className="flex items-center gap-2">
          <label>From:</label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="border p-2 rounded"
          />
        </div>

        <div className="flex items-center gap-2">
          <label>To:</label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="border p-2 rounded"
          />
        </div>
        <div className="flex items-center">
          <GrPowerReset
            onClick={() => {
              setFilter("all");
              setFromDate("");
              setToDate("");
            }}
            title="Reset Filter"
            className="text-red-600 cursor-pointer text-[24px]"
          />
        </div>

      </div>


      {/* Render each year */}
      {filteredSubscriptions
        .filter((yearData) => {
          // check if year has at least one month with non-zero contributions
          return months.some((month) => {
            const data = yearData.months[month] || {};
            return categories.some((cat) => Number(data[cat]) > 0);
          });
        }).map((yearData) => (
          <div key={yearData.year} className="mt-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Financial Year: {yearData.year} - {Number(yearData.year) + 1}
            </h3>

            <div className="overflow-x-auto">
              <table className="min-w-[1000px] border">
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
                    .filter((month) => {
                      const data = yearData.months[month] || {};
                      return categories.some((cat) => Number(data[cat]) > 0);
                    })
                    .map((month) => {
                      const data = yearData.months[month] || {};
                      return (
                        <tr key={month} className="border hover:bg-gray-50 transition-colors">
                          <td className="p-2 border text-center capitalize">{month}</td>
                          {categories.map((cat) => (
                            <td key={cat} className="p-2 border text-center">
                              {data[cat] || 0}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                </tbody>

                {/* Vertical Totals */}
                {/* <tfoot>
                <tr className="bg-gray-100 font-bold">
                  <td className="p-2 text-center border">Total</td>
                  {categories.map((cat) => {
                    const colTotal = months.reduce((sum, month) => {
                      const data = yearData.months[month] || {};
                      return sum + (Number(data[cat]) || 0);
                    }, 0);
                    return (
                      <td key={cat} className="p-2 text-center border">
                        {colTotal}
                      </td>
                    );
                  })}
                </tr>
              </tfoot> */}
                <tfoot>
                  <tr className="bg-gray-100 font-bold">
                    <td className="p-2 text-center border">Total</td>
                    {categories.map((cat, index) => {
                      const colTotal = months.reduce((sum, month) => {
                        const data = yearData.months[month] || {};
                        return sum + (Number(data[cat]) || 0);
                      }, 0);

                      // 🧠 Hide the last column (bottom-right cell)
                      if (index === categories.length - 1) {
                        return (
                          <td
                            key={cat}
                            className="p-2 text-center border bg-gray-100"
                            style={{ visibility: "hidden" }}
                          >
                            {/* intentionally hidden */}
                          </td>
                        );
                      }

                      return (
                        <td key={cat} className="p-2 text-center border">
                          {colTotal}
                        </td>
                      );
                    })}
                  </tr>
                </tfoot>

              </table>
            </div>
          </div>
        ))}
    </div>
  );
};
