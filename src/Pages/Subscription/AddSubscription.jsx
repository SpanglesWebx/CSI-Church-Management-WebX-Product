import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { SuccessMessage, FailedMessage } from "../../Components/ToastMessage";
import { URL } from "../../App";

export const AddSubscription = () => {
  const fields = [
    "Monthly subscription offering",
    "Building Fund",
    "Missionary Sponsorship",
    "Decimal part 1/10th",
    "IMS",
    "FMPB",
    "NMS",
    "IEM",
    "VISHWAVANI",
    "BYM",
    "DBM",
    "CGMM",
    "CMM",
    "YMM",
    "Bible Society",
    "Women's ministry",
    "Educational assistance",
    "Help the poor",
    "Medical assistance",
    "Harvest Auction",
    "Total",
  ];
  
  const fieldMap = {
  "Monthly subscription offering": "monthlySubscriptionOffering",
  "Building Fund": "buildingFund",
  "Missionary Sponsorship": "missionarySponsorship",
  "Decimal part 1/10th": "decimalPart",
  IMS: "ims",
  FMPB: "fmpb",
  NMS: "nms",
  IEM: "iem",
  VISHWAVANI: "vishwavani",
  BYM: "bym",
  DBM: "dbm",
  CGMM: "cgmm",
  CMM: "cmm",
  YMM: "ymm",
  "Bible Society": "bibleSociety",
  "Women's ministry": "womensMinistry",
  "Educational assistance": "educationalAssistance",
  "Help the poor": "helpThePoor",
  "Medical assistance": "medicalAssistance",
  "Harvest Auction": "harvestAuction",
  Total: "total",
};


  const token = window.localStorage.getItem("token");

  // Form states
  const [memberId, setMemberId] = useState("");
  const [memberName, setMemberName] = useState("");
  const [selectedMember, setSelectedMember] = useState(false);
  const [subsDate, setSubsDate] = useState(new Date().toISOString().split("T")[0]);
  const [amounts, setAmounts] = useState(() => fields.reduce((acc, f) => ({ ...acc, [f]: "" }), {}));
  const [total, setTotal] = useState(0);

  // Live search dropdowns
  const [idDropdown, setIdDropdown] = useState([]);
  const [nameDropdown, setNameDropdown] = useState([]);
  const debounceTimeout = useRef(null);
  const [harvestAllowed, setHarvestAllowed] = useState(false);
  const [harvestUnpaid, setHarvestUnpaid] = useState(0);
  const [checkMessage, setCheckMessage] = useState("");
  const [isDuplicate, setIsDuplicate] = useState(false);


  // Toast
  const [response, setResponse] = useState({ status: null, message: "" });
  const inputRefs = useRef([]);
    const handleKeyDown = (e, index) => {
    if (e.key === "Enter") {
      e.preventDefault(); // prevent form submission
      const nextIndex = index + 1;
      if (nextIndex < fields.length) {
        inputRefs.current[nextIndex].focus();
      }
    }
  };

  // ===== Handle member name live search =====
  useEffect(() => {
    if (!memberName) return setNameDropdown([]);
    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);

    debounceTimeout.current = setTimeout(async () => {
      try {
        const res = await axios.get(`${URL}/member-search?name=${memberName}`, {
          headers: { Authorization: token },
        });
        setNameDropdown(res.data || []);
      } catch (err) {
        console.error(err);
      }
    }, 300);
  }, [memberName, token]);

  // ===== Handle member ID live search =====
  useEffect(() => {
    if (!memberId) return setIdDropdown([]);
    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);

    debounceTimeout.current = setTimeout(async () => {
      try {
        const res = await axios.get(`${URL}/member-search/by-id`, {
          params: { id: memberId },
          headers: { Authorization: token },
        });
        setIdDropdown(res.data || []);
      } catch (err) {
        console.error(err);
      }
    }, 300);
  }, [memberId, token]);

const handleAmountChange = (label, value) => {
  let val = Number(value);

  // 🔒 Special case for Harvest Auction
  if (label === "Harvest Auction") {
    if (val > harvestUnpaid) {
      val = harvestUnpaid; // clamp to unpaid
    }
  }

  const updated = { ...amounts, [label]: val };
  setAmounts(updated);

  const sum = Object.keys(updated)
    .filter((f) => f !== "Total")
    .reduce((acc, f) => acc + (Number(updated[f]) || 0), 0);

  setTotal(sum);
  updated["Total"] = sum;
  setAmounts(updated);
};

useEffect(() => {
  const checkHarvestBalance = async () => {
    if (!memberId) return;

    try {
      const res = await axios.get(`${URL}/harvest-auctions/report/${memberId}`, {
        headers: { Authorization: token },
      });

      if (res.data && res.data.overallUnpaid > 0) {
        setHarvestAllowed(true);   // allow entering harvest auction amount
        setHarvestUnpaid(res.data.overallUnpaid);
      } else {
        setHarvestAllowed(false);  // no unpaid → force 0
        setHarvestUnpaid(0);
        setAmounts((prev) => ({ ...prev, "Harvest Auction": 0 }));
      }
    } catch (err) {
      console.error("Error checking harvest auction:", err);
      setHarvestAllowed(false);
    }
  };

  checkHarvestBalance();
}, [memberId, token]);
useEffect(() => {
  const checkDuplicateSubscription = async () => {
    if (!memberId || !subsDate) return; // Only check if both are selected

    try {
      const res = await axios.post(`${URL}/subscriptions/check`, {
        member_id: memberId,
        date: subsDate,
      }, {
        headers: { Authorization: token },
      });

      if (res.data.exists) {
        setIsDuplicate(true);
        setCheckMessage(`Subscription for ${res.data.month} ${res.data.year} is already added for this member.`);
      } else {
        setIsDuplicate(false);
        setCheckMessage("");
      }
    } catch (err) {
      console.error("Check error:", err);
      setIsDuplicate(false);
      setCheckMessage("");
    }
  };

  checkDuplicateSubscription();
}, [memberId, subsDate]);

const handleSubmit = async (e) => {
  e.preventDefault();

  const contributions = {};
  Object.keys(fieldMap).forEach((label) => {
    const key = fieldMap[label];
    if (label === "Harvest Auction") {
  contributions[key] = amounts[label] || 0; // ✅ save actual value
} else {
  contributions[key] = label === "Total" ? total : (amounts[label] || 0);
}

  });

  const payload = {
    member_id: memberId,
    member_name: memberName,
    date: subsDate,
    contributions,
  };

  try {
    // 1️⃣ Save subscription (Harvest Auction excluded)
    const res = await axios.post(`${URL}/subscriptions`, payload, {
      headers: { Authorization: token },
    });
    console.log("Subscription saved:", res.data);


    setResponse({ status: "Success", message: "Subscription added successfully" });
    // 3️⃣ Reset the form after success
setAmounts(fields.reduce((acc, f) => ({ ...acc, [f]: "" }), {}));
setTotal(0);
setMemberId("");
setMemberName("");
setSubsDate(new Date().toISOString().split("T")[0]); // keep today's date
setHarvestAllowed(false);
setHarvestUnpaid(0);

  } catch (err) {
    console.error("Save error:", err);
  }
};



  return (
    <div className="p-3 mx-1 mt-3 bg-white shadow-md rounded-[10px]">
      {response.status && (
        response.status === "Success" ? <SuccessMessage Message={response.message} /> : <FailedMessage Message={response.message} />
      )}
      <form onSubmit={handleSubmit}
      onKeyDown={(e) => {
    if (e.key === "Enter") {
      e.preventDefault(); // stop submit
      const form = e.target.form;
      const index = Array.prototype.indexOf.call(form, e.target);
      form.elements[index + 1]?.focus(); // move focus to next field
    }
  }}>
        {/* Header */}
        <div className="flex flex-col w-full p-4 bg-white rounded-md">
          <h1 className="text-xl font-semibold text-lavender--600">New Subscriber</h1>
        </div>

        <div className="grid w-full gap-4 sm:grid-cols-3 sm:gap-6">
          {/* Member ID */}
          <div className="w-full relative">
            <label htmlFor="member_id" className="block mb-3 font-semibold text-gray-800">
              Enter Member ID
            </label>
            <input
              type="text"
              name="member_id"
              id="member_id"
              value={memberId}
              onChange={(e) => {
                setMemberId(e.target.value);
                setSelectedMember(false); // reset selection
              }}
              className="bg-gray-50 border border-gray-300 text-gray-800 rounded-lg focus:ring-lavender--600 focus:border-lavender--600 block w-full p-2.5"
              placeholder="Enter Member ID"
              required
            />
            {memberId && !selectedMember && (
              <ul className="absolute z-10 w-full bg-white border max-h-40 overflow-auto">
                {idDropdown.filter(m => m.member_id.toLowerCase().includes(memberId.toLowerCase())).length > 0 ? (
                  idDropdown
                    .filter(m => m.member_id.toLowerCase().includes(memberId.toLowerCase()))
                    .map((m) => (
                      <li
                        key={m.member_id}
                        className="p-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => {
                          setMemberId(m.member_id);
                          setMemberName(m.member_name);
                          setIdDropdown([]);
                          setSelectedMember(true); // mark as selected
                        }}
                      >
                        {m.member_id} - {m.member_name}
                      </li>
                    ))
                ) : (
                  <li className="p-2 text-gray-500">No member found</li>
                )}
              </ul>
            )}
          </div>

          {/* Member Name */}
          <div className="w-full relative">
            <label htmlFor="member_name" className="block mb-3 font-semibold text-gray-800">
              Enter Member Name
            </label>
            <input
              type="text"
              name="member_name"
              id="member_name"
              value={memberName}
              onChange={(e) => {
                setMemberName(e.target.value);
                setSelectedMember(false); // reset selection
              }}
              className="bg-gray-50 border border-gray-300 text-gray-800 rounded-lg focus:ring-lavender--600 focus:border-lavender--600 block w-full p-2.5"
              placeholder="Enter Member Name"
              required
            />
            {memberName && !selectedMember && (
              <ul className="absolute z-10 w-full bg-white border max-h-40 overflow-auto">
                {nameDropdown.filter(m => m.member_name.toLowerCase().includes(memberName.toLowerCase())).length > 0 ? (
                  nameDropdown
                    .filter(m => m.member_name.toLowerCase().includes(memberName.toLowerCase()))
                    .map((m) => (
                      <li
                        key={m.member_id}
                        className="p-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => {
                          setMemberId(m.member_id);
                          setMemberName(m.member_name);
                          setNameDropdown([]);
                          setSelectedMember(true); // mark as selected
                        }}
                      >
                        {m.member_id} - {m.member_name}
                      </li>
                    ))
                ) : (
                  <li className="p-2 text-gray-500">No member found</li>
                )}
              </ul>
            )}
          </div>





          {/* Date */}
          <div className="w-full">
            <label htmlFor="subs_date" className="block mb-3 font-semibold text-gray-800">Enter Date</label>
            <input
              type="date"
              name="subs_date"
              id="subs_date"
              value={subsDate}
              onChange={(e) => setSubsDate(e.target.value)}
              className="bg-gray-50 border border-gray-300 text-gray-800 rounded-lg focus:ring-lavender--600 focus:border-lavender--600 block w-full p-2.5"
              required
            />
            {checkMessage && (
    <p className="text-red-600 text-sm mt-1">{checkMessage}</p>
  )}
          </div>
        </div>

        {/* Contributions */}
        <div className="flex flex-col w-full p-2 mt-5 bg-white rounded-md">
          <h1 className="text-xl font-semibold text-lavender--600">Enter Details</h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {fields.map((label, index) => (
            <div key={label}>
              <label className="block text-sm font-medium text-gray-700">
                {label}
                {label === "Harvest Auction" && harvestAllowed && (
                  <span className="ml-2 text-xs text-gray-500">
                    (Balance: ₹{harvestUnpaid})
                  </span>
                )}
              </label>
              <input
                type="number"
                placeholder={label === "Total" ? "Total" : "Enter Amount"}
                readOnly={label === "Total" || (label === "Harvest Auction" && !harvestAllowed)}
                value={label === "Total" ? total : amounts[label]}
                onChange={(e) => handleAmountChange(label, e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                ref={(el) => (inputRefs.current[index] = el)}
                min={0}
                max={label === "Harvest Auction" ? harvestUnpaid : undefined} // 🚫 cannot exceed unpaid
                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm 
            focus:border-lavender--600 focus:ring-lavender--600 sm:text-sm"
              />
            </div>
          ))}

        </div>

        {/* Submit */}
        <div className="flex items-center justify-end w-full space-x-8">
          <button
            type="submit"
            className="inline-flex items-center px-20 py-2.5 mt-4 sm:mt-6 text-base font-semibold text-white bg-lavender--600 rounded-lg hover:bg-lavender--600"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};
