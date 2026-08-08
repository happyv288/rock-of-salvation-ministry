import GivingStats from "../components/GivingStats";
import PaymentMethods from "../components/PaymentMethods";
import BankAccounts from "../components/BankAccounts";
import DonationsTable from "../components/DonationsTable";

const Giving = () => {
  return (
    <div className="space-y-10">
      <div className="rounded-3xl bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-800 p-8 text-white shadow-xl">
        <div>
          <h1 className="text-4xl font-bold">Giving Management</h1>

          <p className="mt-3 max-w-3xl text-lg text-emerald-100">
            Manage donations, bank accounts, payment methods, QR codes and
            ministry giving settings from one place.
          </p>
        </div>
      </div>

      <GivingStats />
      <PaymentMethods />
      <BankAccounts />
      <DonationsTable />
    </div>
  );
};

export default Giving;