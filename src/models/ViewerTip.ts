import mongoose, { Schema, type Document, type Model } from "mongoose";

export type ViewerTipType = "tip-off" | "sponsorship";
export type ViewerTipStatus = "new" | "reviewed" | "archived";

export interface IViewerTip extends Document {
  type: ViewerTipType;
  name: string;
  contact: string;
  location?: string;
  subject: string;
  message: string;
  status: ViewerTipStatus;
  createdAt: Date;
  updatedAt: Date;
}

const ViewerTipSchema = new Schema<IViewerTip>(
  {
    type: {
      type: String,
      enum: ["tip-off", "sponsorship"],
      default: "tip-off",
      required: true,
    },
    name: { type: String, required: true, trim: true },
    contact: { type: String, required: true, trim: true },
    location: { type: String, trim: true },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["new", "reviewed", "archived"],
      default: "new",
    },
  },
  {
    timestamps: true,
  }
);

ViewerTipSchema.index({ status: 1, createdAt: -1 });

const ViewerTip: Model<IViewerTip> =
  (mongoose.models.ViewerTip as Model<IViewerTip> | undefined) ||
  mongoose.model<IViewerTip>("ViewerTip", ViewerTipSchema);

export default ViewerTip;
