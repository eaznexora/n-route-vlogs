import mongoose, { Schema, type Document, type Model } from "mongoose";

export type VideoSeries =
  | "30 Days Shift Challenge"
  | "Engineer's Earnings & Toll Math"
  | "Peak Hour Mumbai Gridlock"
  | "Outstation: Pune • Nashik • Goa";

export interface IVideo extends Document {
  title: string;
  youtubeId: string;
  description: string;
  series: VideoSeries;
  routeTag?: string;
  thumbnailUrl: string;
  duration?: string;
  views: number;
  isFeatured: boolean;
  publishedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const VideoSchema = new Schema<IVideo>(
  {
    title: { type: String, required: true, trim: true },
    youtubeId: { type: String, required: true, unique: true, trim: true },
    description: { type: String, default: "", trim: true },
    series: {
      type: String,
      enum: [
        "30 Days Shift Challenge",
        "Engineer's Earnings & Toll Math",
        "Peak Hour Mumbai Gridlock",
        "Outstation: Pune • Nashik • Goa",
      ],
      default: "30 Days Shift Challenge",
      required: true,
    },
    routeTag: { type: String, trim: true },
    thumbnailUrl: { type: String, required: true, trim: true },
    duration: { type: String, trim: true },
    views: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    publishedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

VideoSchema.index({ series: 1, publishedAt: -1 });

const Video: Model<IVideo> =
  (mongoose.models.Video as Model<IVideo> | undefined) ||
  mongoose.model<IVideo>("Video", VideoSchema);

export default Video;
