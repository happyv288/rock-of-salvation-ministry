import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, Download, Eye, Mail, Printer, Filter } from "lucide-react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

import DonationDetailsModal from "./DonationDetailsModal";
import SendReceiptModal from "./SendReceiptModal";
import PrintReceiptModal from "./PrintReceiptModal";

import {
  getDonations,
  deleteDonation,
  updateDonationStatus,
  sendDonationReceipt,
  type Donation,
} from "../../services/donation.service";
import { toast } from "react-hot-toast";

const DonationsTable = () => {
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const [statusFilter, setStatusFilter] = useState("All");

  const [methodFilter, setMethodFilter] = useState("All");

  const [categoryFilter, setCategoryFilter] = useState("All");
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);

  const [openDetails, setOpenDetails] = useState(false);
  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(
    null,
  );

  const [openReceipt, setOpenReceipt] = useState(false);
  const [receiptDonation, setReceiptDonation] = useState<Donation | null>(null);

  const [openPrint, setOpenPrint] = useState(false);
  const [printDonation, setPrintDonation] = useState<Donation | null>(null);

  useEffect(() => {
    loadDonations();
  }, []);

  const loadDonations = async () => {
    try {
      const data = await getDonations();

      console.log("Donations:", data);

      setDonations(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const handleStatusChange = async (id: string, status: string) => {
    try {
      const res = await updateDonationStatus(id, status);

      if (!res.success) {
        toast.error(res.message);
        return;
      }

      // Reload immediately after updating the status
      await loadDonations();

      toast.success(`Donation marked as ${status}.`);

      // Send receipt ONLY after Completed
      if (status === "Completed") {
        try {
          await sendDonationReceipt(id, {
            subject: "Donation Received",
            message:
              "Thank you for your generosity. Your donation has been verified.",
            sendCopy: false,
          });

          toast.success("Receipt sent successfully.");
        } catch (err) {
          console.error(err);
          toast.error("Status updated but receipt could not be sent.");
        }
      }
    } catch (err) {
      console.error(err);
      toast.error("Unable to update donation.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this donation?")) return;

    try {
      await deleteDonation(id);
      loadDonations();
    } catch (error) {
      console.error(error);
    }
  };

  const exportDonations = () => {
    if (filteredDonations.length === 0) {
      alert("No donations available to export.");
      return;
    }

    const exportData = filteredDonations.map((donation) => ({
      Donor: donation.anonymous ? "Anonymous" : donation.donor,
      Email: donation.email,
      Phone: donation.phone,
      Category: donation.category,
      Amount: donation.amount,
      Method: donation.method,
      Status: donation.status,
      Date: donation.createdAt
        ? new Date(donation.createdAt).toLocaleString()
        : "",
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Donations");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const file = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(file, `Donations-${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  const filteredDonations = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    return donations.filter((donation) => {
      const matchesSearch =
        donation.donor.toLowerCase().includes(keyword) ||
        donation.email.toLowerCase().includes(keyword) ||
        donation.category.toLowerCase().includes(keyword) ||
        donation.method.toLowerCase().includes(keyword) ||
        donation.status.toLowerCase().includes(keyword) ||
        donation.amount.toString().includes(keyword);

      const matchesStatus =
        statusFilter === "All" || donation.status === statusFilter;

      const matchesMethod =
        methodFilter === "All" || donation.method === methodFilter;

      const matchesCategory =
        categoryFilter === "All" || donation.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesMethod && matchesCategory;
    });
  }, [donations, search, statusFilter, methodFilter, categoryFilter]);

  if (loading) {
    console.log("Donations:", donations);
    console.log("Filtered Donations:", filteredDonations);
    return (
      <div className="flex h-80 items-center justify-center">
        <p className="text-slate-500">Loading donations...</p>
      </div>
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl bg-white shadow-sm"
      >
        {/* Header */}
        <div className="flex flex-col gap-5 border-b p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Recent Donations
            </h2>

            <p className="mt-2 text-slate-500">
              Monitor all donations received by the ministry.
            </p>
          </div>

          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search donor..."
                className="w-full rounded-xl border py-3 pl-11 pr-4 outline-none focus:border-emerald-500 md:w-72"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 rounded-xl border px-5 py-3 hover:bg-slate-50"
            >
              <Filter size={18} />
              Filter
            </button>

            <button
              onClick={exportDonations}
              className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
            >
              <Download size={18} />
              Export
            </button>
          </div>
        </div>
        {showFilters && (
          <div className="grid gap-4 border-b bg-slate-50 p-6 md:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-semibold">Status</label>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-xl border p-3"
              >
                <option>All</option>
                <option>Completed</option>
                <option>Pending</option>
                <option>Failed</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">Method</label>

              <select
                value={methodFilter}
                onChange={(e) => setMethodFilter(e.target.value)}
                className="w-full rounded-xl border p-3"
              >
                <option>All</option>
                <option>Paystack</option>
                <option>Flutterwave</option>
                <option>Bank Transfer</option>
                <option>USSD</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Category
              </label>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full rounded-xl border p-3"
              >
                <option>All</option>

                <option>Tithe</option>

                <option>Offering</option>

                <option>Thanksgiving</option>

                <option>Building Project</option>

                <option>Mission</option>

                <option>Seed</option>

                <option>Other</option>
              </select>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left">Donor</th>
                <th className="px-6 py-4 text-left">Category</th>
                <th className="px-6 py-4 text-left">Amount</th>
                <th className="px-6 py-4 text-left">Method</th>
                <th className="px-6 py-4 text-left">Date</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredDonations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-slate-500">
                    No donations found.
                  </td>
                </tr>
              ) : (
                filteredDonations.map((donation) => (
                  <tr key={donation._id} className="border-b hover:bg-slate-50">
                    <td className="px-6 py-5">
                      <h4 className="font-semibold">
                        {donation.anonymous ? "Anonymous" : donation.donor}
                      </h4>

                      <p className="text-sm text-slate-500">{donation.email}</p>
                    </td>

                    <td className="px-6 py-5">{donation.category}</td>

                    <td className="px-6 py-5 font-bold text-emerald-600">
                      ₦{donation.amount.toLocaleString()}
                    </td>

                    <td className="px-6 py-5">{donation.method}</td>

                    <td className="px-6 py-5">
                      {donation.createdAt
                        ? new Date(donation.createdAt).toLocaleDateString()
                        : "-"}
                    </td>
                    <td>
                      <select
                        value={donation.status}
                        onChange={(e) =>
                          handleStatusChange(donation._id, e.target.value)
                        }
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                        <option value="Failed">Failed</option>
                      </select>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedDonation(donation);
                            setOpenDetails(true);
                          }}
                          className="rounded-lg bg-blue-50 p-2 text-blue-600"
                        >
                          <Eye size={18} />
                        </button>

                        <button
                          onClick={() => {
                            setReceiptDonation(donation);
                            setOpenReceipt(true);
                          }}
                          className="rounded-lg bg-emerald-50 p-2 text-emerald-600"
                        >
                          <Mail size={18} />
                        </button>

                        <button
                          onClick={() => {
                            setPrintDonation(donation);
                            setOpenPrint(true);
                          }}
                          className="rounded-lg bg-purple-50 p-2 text-purple-600"
                        >
                          <Printer size={18} />
                        </button>

                        <button
                          onClick={() =>
                            donation._id && handleDelete(donation._id)
                          }
                          className="rounded-lg bg-red-600 px-3 py-2 text-white"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="border-t p-6 text-sm text-slate-500">
          Showing {filteredDonations.length} donation(s)
        </div>
      </motion.div>

      <DonationDetailsModal
        open={openDetails}
        donation={selectedDonation}
        onClose={() => {
          setOpenDetails(false);
          setSelectedDonation(null);
        }}
      />

      <SendReceiptModal
        open={openReceipt}
        donation={receiptDonation}
        onClose={() => {
          setOpenReceipt(false);
          setReceiptDonation(null);
        }}
      />

      <PrintReceiptModal
        open={openPrint}
        donation={printDonation}
        onClose={() => {
          setOpenPrint(false);
          setPrintDonation(null);
        }}
      />
    </>
  );
};

export default DonationsTable;
