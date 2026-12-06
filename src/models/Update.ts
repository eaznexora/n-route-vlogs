import mongoose, { Schema, type Document, type Model } from "mongoose";

export type UpdateCategory =
  | "Mumbai Traffic & Gridlock"
  | "Driver & Earning Alerts"
  | "Street Stories"
  | "Outstation Highway Updates";

export type UpdateSeverity = "normal" | "high" | "critical";

export interface IUpdate extends Document {
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: UpdateCategory;
  severity: UpdateSeverity;
  location: string;
  corridor?: string;
  imageUrl?: string;
  youtubeVideoId?: string;
  isFeatured: boolean;
  isPinnedTicker: boolean;
  published: boolean;
  publishedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UpdateSchema = new Schema<IUpdate>(
  {
    title: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    summary: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    category: {
      type: String,
      enum: [
        "Mumbai Traffic & Gridlock",
        "Driver & Earning Alerts",
        "Street Stories",
        "Outstation Highway Updates",
      ],
      default: "Mumbai Traffic & Gridlock",
      required: true,
    },
    severity: {
      type: String,
      enum: ["normal", "high", "critical"],
      default: "normal",
    },
    location: { type: String, required: true, trim: true },
    corridor: { type: String, trim: true },
    imageUrl: { type: String, trim: true },
    youtubeVideoId: { type: String, trim: true },
    isFeatured: { type: Boolean, default: false },
    isPinnedTicker: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    publishedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

UpdateSchema.index({ published: 1, publishedAt: -1 });
UpdateSchema.index({ category: 1, publishedAt: -1 });

const Update: Model<IUpdate> =
  (mongoose.models.Update as Model<IUpdate> | undefined) ||
  mongoose.model<IUpdate>("Update", UpdateSchema);

export default Update;
