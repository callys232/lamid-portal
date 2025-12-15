import mongoose, { Schema, model, models } from "mongoose";

const LedgerSchema = new Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    projectId: {
      type: String,
      required: true,
    },
    currency: {
      type: String,
      default: "USD",
    },
    amount: {
      type: Number,
      required: true,
    },
    debitAccount: {
      type: String,
      required: true,
      enum: [
        "client_wallet",
        "escrow_wallet",
        "freelancer_wallet",
        "admin_wallet",
      ],
    },
    creditAccount: {
      type: String,
      required: true,
      enum: [
        "client_wallet",
        "escrow_wallet",
        "freelancer_wallet",
        "admin_wallet",
      ],
    },
    description: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt
  }
);

const Ledger = models.Ledger || model("Ledger", LedgerSchema);
export default Ledger;
