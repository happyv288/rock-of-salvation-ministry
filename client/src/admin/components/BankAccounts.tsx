import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import GivingModal from "./GivingModal";
import DeleteConfirmationModal from "./DeleteConfirmationModal";

import { Building2, Landmark, Pencil, Trash2, Star } from "lucide-react";

import {
  getGivingMethods,
  deleteGivingMethod,
  type Giving,
} from "../../services/giving.service";

const BankAccounts = () => {
  const [accounts, setAccounts] = useState<Giving[]>([]);
  const [loading, setLoading] = useState(true);

  const [openModal, setOpenModal] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<Giving | null>(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const [selectedDeleteAccount, setSelectedDeleteAccount] =
    useState<Giving | null>(null);

  const loadAccounts = async () => {
    try {
      const data = await getGivingMethods();

      const bankAccounts = data.filter(
        (item) => item.bankName && item.accountName && item.accountNumber,
      );

      setAccounts(bankAccounts);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAccounts();
  }, []);

  const handleAdd = () => {
    setSelectedAccount(null);
    setOpenModal(true);
  };

  const handleEdit = (account: Giving) => {
    setSelectedAccount(account);
    setOpenModal(true);
  };

  const handleDeleteClick = (account: Giving) => {
    setSelectedDeleteAccount(account);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedDeleteAccount) return;

    try {
      await deleteGivingMethod(selectedDeleteAccount._id);

      await loadAccounts();

      setDeleteModalOpen(false);
      setSelectedDeleteAccount(null);
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        Loading bank accounts...
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Bank Accounts</h2>

          <p className="mt-2 text-slate-500">
            Manage church bank accounts used for donations.
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
        >
          + Add Account
        </button>
      </div>

      {accounts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center">
          <p className="text-slate-500">No bank accounts found.</p>

          <button
            onClick={handleAdd}
            className="mt-5 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
          >
            Add First Account
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {accounts.map((account, index) => (
            <motion.div
              key={account._id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-slate-200 p-6 transition hover:border-emerald-300 hover:shadow-lg"
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-5">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    <Building2 size={30} />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl font-bold text-slate-900">
                        {account.bankName}
                      </h3>

                      {account.active && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
                          <Star size={14} />
                          Active
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-slate-600">{account.accountName}</p>

                    <div className="mt-4 flex items-center gap-2 text-lg font-bold tracking-widest text-slate-900">
                      <Landmark size={18} />
                      {account.accountNumber}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleEdit(account)}
                    className="rounded-xl bg-blue-50 p-3 text-blue-600 transition hover:bg-blue-100"
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    onClick={() => handleDeleteClick(account)}
                    className="rounded-xl bg-red-50 p-3 text-red-600 transition hover:bg-red-100"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <GivingModal
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setSelectedAccount(null);
        }}
        refresh={loadAccounts}
        giving={selectedAccount}
      />

      <DeleteConfirmationModal
        open={deleteModalOpen}
        title="Delete Bank Account"
        message="Are you sure you want to delete this bank account? This action cannot be undone."
        onCancel={() => {
          setDeleteModalOpen(false);
          setSelectedDeleteAccount(null);
        }}
        onConfirm={confirmDelete}
      />
    </div>
  );
};

export default BankAccounts;
