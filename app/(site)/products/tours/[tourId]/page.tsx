import { notFound } from "next/navigation";
import { TourViewer } from "@/components/tours/TourViewer";
import { findTour, tours } from "@/lib/tours/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return tours.map((t) => ({ tourId: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ tourId: string }> }) {
  const tour = findTour((await params).tourId);
  return {
    title: tour ? `${tour.title} - 360° tour - PhiNova` : "Tour not found - PhiNova",
    description: tour ? `${tour.summary} An interactive 360° sample tour by PhiNova.` : undefined,
  };
}

export default async function TourPage({ params }: { params: Promise<{ tourId: string }> }) {
  const tour = findTour((await params).tourId);
  if (!tour) notFound();

  return (
    <div className="pt-28 px-4 pb-6">
      <div className="max-w-6xl mx-auto h-[calc(100dvh-8.5rem)] min-h-[420px] p-[5px] rounded-[calc(var(--radius-panel)+5px)] bg-white/8 border border-white/10 shadow-[0_2px_8px_rgba(27,44,79,0.08)]">
        <TourViewer key={tour.id} tour={tour} />
      </div>
    </div>
  );
}
