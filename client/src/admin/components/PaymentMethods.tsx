import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import PaymentMethodModal from "./PaymentMethodModal";
import DeleteConfirmationModal from "./DeleteConfirmationModal";

import {
  Building2,
  CreditCard,
  Smartphone,
  QrCode,
  CheckCircle2,
  Pencil,
  Trash2,
} from "lucide-react";

import {
  getGivingMethods,
  deleteGivingMethod,
  type Giving,
} from "../../services/giving.service";

const PaymentMethods = () => {
  const [methods, setMethods] = useState<Giving[]>([]);
  const [loading, setLoading] = useState(true);

  const [openModal, setOpenModal] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<Giving | null>(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedDeleteMethod, setSelectedDeleteMethod] =
    useState<Giving | null>(null);

  const loadMethods = async () => {
    try {
      const data = await getGivingMethods();
      setMethods(data);
    } catch (error) {
      console.error("Failed to load payment methods:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMethods();
  }, []);

  const handleAdd = () => {
    setSelectedMethod(null);
    setOpenModal(true);
  };

  const handleEdit = (method: Giving) => {
    setSelectedMethod(method);
    setOpenModal(true);
  };

  const handleDeleteClick = (method: Giving) => {
    setSelectedDeleteMethod(method);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedDeleteMethod) return;

    try {
      await deleteGivingMethod(selectedDeleteMethod._id);

      await loadMethods();

      setDeleteModalOpen(false);
      setSelectedDeleteMethod(null);
    } catch (error) {
      console.error(error);
    }
  };

  const getIcon = (title: string) => {
    const value = title.toLowerCase();

    if (value.includes("bank")) return Building2;
    if (value.includes("paystack")) return CreditCard;
    if (value.includes("flutter")) return Smartphone;
    if (value.includes("qr")) return QrCode;

    return Building2;
  };

  const getColor = (title: string) => {
    const value = title.toLowerCase();

    if (value.includes("bank"))
      return "bg-blue-100 text-blue-700";

    if (value.includes("paystack"))
      return "bg-emerald-100 text-emerald-700";

    if (value.includes("flutter"))
      return "bg-orange-100 text-orange-700";

    if (value.includes("qr"))
      return "bg-purple-100 text-purple-700";

    return "bg-slate-100 text-slate-700";
  };

  if (loading) {
    return (
      <div className="rounded-3xl bg-white p-10 shadow-sm">
        Loading payment methods...
      </div>
    );
  }
    return (
    <>
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Payment Methods
            </h2>

            <p className="mt-2 text-slate-500">
              Manage church giving methods.
            </p>
          </div>

          <button
            onClick={handleAdd}
            className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
          >
            + Add Method
          </button>
        </div>

        {/* Empty State */}
        {methods.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 py-20 text-center">
            <p className="text-lg text-slate-500">
              No payment methods found.
            </p>

            <button
              onClick={handleAdd}
              className="mt-6 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
            >
              Add First Method
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {methods.map((method, index) => {
              const Icon = getIcon(method.title);

              return (
                <motion.div
                  key={method._id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{
                    y: -5,
                    scale: 1.02,
                  }}
                  className="rounded-2xl border border-slate-200 p-6 transition hover:border-emerald-300 hover:shadow-lg"
                >
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl ${getColor(
                      method.title
                    )}`}
                  >
                    <Icon size={30} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {method.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {method.description || "No description provided"}
                  </p>

                  <div className="mt-5 space-y-2 text-sm">
                    <p>
                      <span className="font-semibold">
                        Bank:
                      </span>{" "}
                      {method.bankName}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Account:
                      </span>{" "}
                      {method.accountName}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Number:
                      </span>{" "}
                      {method.accountNumber}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        method.active
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {method.active ? "Enabled" : "Disabled"}
                    </span>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(method)}
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => handleDeleteClick(method)}
                        className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  {method.active && (
                    <div className="mt-5 flex items-center gap-2 text-sm font-medium text-emerald-600">
                      <CheckCircle2 size={18} />
                      Active
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
                
      </div>

      {/* Add / Edit Modal */}
      <PaymentMethodModal
        open={openModal}
        method={selectedMethod}
        onClose={() => {
          setOpenModal(false);
          setSelectedMethod(null);

          // Reload after creating/updating
          loadMethods();
        }}
      />

      {/* Delete Modal */}
      <DeleteConfirmationModal
        open={deleteModalOpen}
        title="Delete Payment Method"
        message={`Are you sure you want to delete "${
          selectedDeleteMethod?.title ?? ""
        }"? This action cannot be undone.`}
        onCancel={() => {
          setDeleteModalOpen(false);
          setSelectedDeleteMethod(null);
        }}
        onConfirm={confirmDelete}
      />
    </>
  );
};

export default PaymentMethods;