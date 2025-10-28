import React, { useState, useEffect } from "react";
import axios from "axios";
import Modal from "../../Components/Expense/ExpenseFormModal";
import { FaEye } from "react-icons/fa";

const URL = import.meta.env.VITE_BACKEND_API_URL;

const tableHeading = [
  "Sl. No.",
  "Buyer ID",
  "Buyer Name",
  "Buyer Phone",
  "Overall Unpaid",
  "Action",
];

export const HarvestAucReport = () => {
  const [auctions, setAuctions] = useState([]);
  const [paymentAmount, setPaymentAmount] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBuyer, setSelectedBuyer] = useState(null);

  const token = window.localStorage.getItem("token");

  // fetch buyer-centric report
  useEffect(() => {
    const fetchAuctions = async () => {
      try {
        const res = await axios.get(`${URL}/harvest-auctions/report/by-buyer`, {
          headers: { Authorization: token },
        });
        setAuctions(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Error fetching harvest auctions:", err);
        setAuctions([]);
      }
    };
    fetchAuctions();
  }, [token]);

  const handleView = (buyer) => {
    setSelectedBuyer(buyer);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedBuyer(null);
    setIsModalOpen(false);
    setPaymentAmount("");
  };

  const handlePayment = async (auctionId) => {
    if (!paymentAmount || isNaN(paymentAmount) || paymentAmount <= 0) {
      alert("Enter a valid payment amount");
      return;
    }

    try {
      await axios.post(
        `${URL}/harvest-auctions/payment`,
        { auctionId, amountPaid: Number(paymentAmount) },
        { headers: { Authorization: token } }
      );

      // Refresh report
      const res = await axios.get(`${URL}/harvest-auctions/report/by-buyer`, {
        headers: { Authorization: token },
      });

      const updatedBuyer = res.data.find((b) => b.key === selectedBuyer.key);
      setSelectedBuyer(updatedBuyer);
      setPaymentAmount("");
    } catch (err) {
      console.error("Payment error:", err.response?.data || err);
      alert("Payment failed");
    }
  };

  return (
    <div className="relative h-auto ml-5 w-full bg-gray-100">
      <div className="p-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold mb-4">Harvest Auction Reports</h2>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead>
              <tr>
                {tableHeading.map((h) => (
                  <th
                    key={h}
                    className="px-4 py-2 border-b text-gray-700 text-center"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {auctions.length === 0 ? (
                <tr>
                  <td
                    className="px-4 py-6 text-center text-gray-500"
                    colSpan={tableHeading.length}
                  >
                    No records found
                  </td>
                </tr>
              ) : (
                auctions.map((buyer, bi) => (
                  <tr key={bi}>
                    <td className="px-4 py-2 text-center">{bi + 1}</td>
                    <td className="px-4 py-2 text-center">
                      {buyer.isMember
                        ? buyer.buyerId
                        : buyer.buyerPhone
                        ? `Phone: ${buyer.buyerPhone}`
                        : "Non-Member"}
                    </td>
                    <td className="px-4 py-2">{buyer.buyerName}</td>
                    <td className="px-4 py-2 text-center">{buyer.buyerPhone}</td>
                    <td
                      className={`px-4 py-2 text-center font-semibold ${
                        buyer.overallUnpaid > 0 ? "text-red-600" : "text-green-600"
                      }`}
                    >
                      ₹{Number(buyer.overallUnpaid || 0).toLocaleString()}
                    </td>
                    <td className="px-4 py-2 text-center">
                      <FaEye
                        className="cursor-pointer mx-auto text-lavender--600 hover:text-lavender--600"
                        onClick={() => handleView(buyer)}
                        title="View"
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && selectedBuyer && (
        <Modal
          isOpen={isModalOpen}
          onClose={closeModal}
          title={`Payment History - ${selectedBuyer.buyerName} ${
            selectedBuyer.isMember && selectedBuyer.buyerId
              ? `(${selectedBuyer.buyerId})`
              : selectedBuyer.buyerPhone
              ? `(${selectedBuyer.buyerPhone})`
              : ""
          }`}
        >
          <div className="space-y-3 max-h-[600px] overflow-y-auto">
            {/* Buyer Info */}
            <div className="bg-gray-50 border rounded-lg text-[20px] p-4 mb-4 flex flex-wrap items-center space-x-6">
              <p>
                <span className="font-semibold">Buyer:</span> {selectedBuyer.buyerName}
              </p>
              <p>
                <span className="font-semibold">Phone:</span> {selectedBuyer.buyerPhone}
              </p>
              <p className="font-semibold">
                Due Amount:{" "}
                <span className="text-red-600 font-bold">
                  ₹ {selectedBuyer.overallUnpaid}
                </span>
              </p>
            </div>

            {/* Payment Input */}
            <div className="flex space-x-2 mb-4">
              <input
                type="number"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                placeholder="Enter amount"
                className="border rounded px-3 py-2 flex-1"
              />
              <button
                onClick={() => handlePayment(selectedBuyer.auctions[0]._id)}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                Pay
              </button>
            </div>

            {/* Auctions Table */}
            <table className="w-full border mb-6">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 border">Date</th>
                  <th className="p-2 border">Item</th>
                  <th className="p-2 border">Seller</th>
                  <th className="p-2 border text-right">Auction Amount</th>
                </tr>
              </thead>
              <tbody>
                {selectedBuyer.auctions.map((auction) => (
                  <tr key={auction._id} className="hover:bg-gray-50">
                    <td className="p-2 border">
                      {new Date(auction.date).toLocaleDateString()}
                    </td>
                    <td className="p-2 border">{auction.item}</td>
                    <td className="p-2 border">{auction.sellerName}</td>
                    <td className="p-2 border text-right">₹{auction.amount}</td>
                  </tr>
                ))}
                <tr className="font-bold bg-gray-50">
                  <td colSpan="3" className="p-2 border text-right">
                    Totals
                  </td>
                  <td className="p-2 border text-right">
                    ₹
                    {selectedBuyer.auctions.reduce((sum, a) => sum + a.amount, 0)}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Payments Made */}
            {selectedBuyer.payments && selectedBuyer.payments.length > 0 && (
              <>
                <h3 className="text-md font-bold mb-2">Payments Made</h3>
                <table className="w-full border">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-2 border">Date</th>
                      <th className="p-2 border text-right">Amount Paid</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedBuyer.payments.map((p, idx) => (
                      <tr key={idx} className="hover:bg-gray-50">
                        <td className="p-2 border">
                          {new Date(p.date).toLocaleDateString()}
                        </td>
                        <td className="p-2 border text-right text-green-600 font-semibold">
                          ₹{p.amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};
