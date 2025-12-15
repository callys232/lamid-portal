"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import EventCard from "./eventCard"; // ✅ PascalCase import to match file name
import EventModal from "./eventsModal"; // ✅ PascalCase import to match file name
import type { EventItem } from "@/types/eventTypes";
import { mockEvents } from "@/mocks/mockEvents";

const EventSummary: React.FC = () => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const router = useRouter();

  // ✅ Fetch events once on mount
  useEffect(() => {
    async function fetchEvents() {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "";
        const res = await fetch(`${baseUrl}/api/events`, { cache: "no-store" });

        if (!res.ok) throw new Error("Failed to fetch events");

        const data = await res.json();
        setEvents(Array.isArray(data) ? data : mockEvents);
      } catch (error) {
        console.error("Error fetching events, using mock data:", error);
        setEvents(mockEvents);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);

  // ✅ Pagination logic
  const eventsPerPage = 4;
  const totalPages = Math.ceil(events.length / eventsPerPage);
  const paginatedEvents = Array.from({ length: totalPages }, (_, i) =>
    events.slice(i * eventsPerPage, (i + 1) * eventsPerPage)
  );

  return (
    <div className="min-h-screen bg-black text-white py-6 px-4">
      <main className="max-w-6xl mx-auto">
        {/* ✅ Loading / Empty states */}
        {loading ? (
          <p className="text-center text-gray-400">Loading events...</p>
        ) : events.length === 0 ? (
          <p className="text-center text-gray-400">No events available.</p>
        ) : (
          paginatedEvents.map((pageEvents, pageIndex) => (
            <div
              key={pageIndex}
              className={`${
                pageIndex === activePage ? "block" : "hidden"
              } mb-8`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {pageEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onClick={() => setSelectedEvent(event)}
                  />
                ))}
              </div>
            </div>
          ))
        )}

        {/* ✅ Pagination dots */}
        <div className="flex justify-center space-x-2 mt-8">
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              aria-label={`Go to page ${index + 1}`}
              onClick={() => setActivePage(index)}
              className={`w-4 h-4 rounded-full ${
                index === activePage
                  ? "bg-white"
                  : "bg-gray-600 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </main>

      {/* ✅ Modal */}
      {selectedEvent && (
        <EventModal
          event={selectedEvent}
          isOpen={!!selectedEvent}
          onClose={() => setSelectedEvent(null)}
          primaryAction={{
            label: "Register",
            onClick: () => router.push(`/events/${selectedEvent.id}/register`),
          }}
          secondaryAction={{
            label: "Learn More",
            onClick: () => router.push(`/events/${selectedEvent.id}`),
          }}
        />
      )}
    </div>
  );
};

export default EventSummary;
