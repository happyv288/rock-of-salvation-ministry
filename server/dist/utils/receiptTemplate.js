"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.donationReceiptTemplate = void 0;
const donationReceiptTemplate = (donation, message) => {
    return `
  <div style="font-family:Arial;padding:40px">

      <h2 style="color:#0f766e">
        Rock of Salvation Worldwide Ministry
      </h2>

      <hr>

      <h3>Donation Receipt</h3>

      <p>${message.replace(/\n/g, "<br/>")}</p>

      <table cellpadding="8">

        <tr>
          <td><strong>Donor</strong></td>
          <td>${donation.donor}</td>
        </tr>

        <tr>
          <td><strong>Amount</strong></td>
          <td>₦${donation.amount.toLocaleString()}</td>
        </tr>

        <tr>
          <td><strong>Category</strong></td>
          <td>${donation.category}</td>
        </tr>

        <tr>
          <td><strong>Payment Method</strong></td>
          <td>${donation.method}</td>
        </tr>

        <tr>
          <td><strong>Reference</strong></td>
          <td>${donation.reference}</td>
        </tr>

      </table>

      <br>

      <p>
        "God loves a cheerful giver."
        <br>
        <strong>2 Corinthians 9:7</strong>
      </p>

      <hr>

      <small>
        Thank you for supporting God's work.
      </small>

  </div>
  `;
};
exports.donationReceiptTemplate = donationReceiptTemplate;
