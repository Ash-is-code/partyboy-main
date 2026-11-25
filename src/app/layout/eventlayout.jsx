import { Link, NavLink, Outlet, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";
import { EVENT_TYPE, useEvent } from "@/features/events";
import { Badge } from "@/components/ui/Badge";
import { ErrorState } from "@/components/feedback/ErrorState";
import { Spinner } from "@/components/feedback/Spinner";
import { formatDate } from "@/lib/dates";
import { cn } from "@/lib/cn";

const   TABS = [
    { path: "", label: "Overview" },
    { path: "/guests", label: "Guests" },
    { path: "/vendors", label: "Vendors" },
    { path: "/payments", label: "Payments" },
    { path: "/budget",  label: "Bugdet" },
];

export function EventLayout() {
  const { eventId } = useParams();
  const { event, status } = useEvent(eventId);

  if (status === "loading") return <Spinner />;
  if (!event) return <ErrorState message="We couldn't find that event. It may have been deleted." />;

  return (
    <div>
      <Link to="/" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-ink/60 hover:text-ink">
        <ArrowLeft size={14} /> All events
      </Link>

      <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1">
        <h2 className="font-display text-xl font-bold">{event.title}</h2>
        <Badge tone="brand">{EVENT_TYPE[event.type]?.label}</Badge>
        <span className="inline-flex items-center gap-1 text-sm text-ink/60">
          <CalendarDays size={14} /> {formatDate(event.date)}
        </span>
        <span className="inline-flex items-center gap-1 text-sm text-ink/60">
          <MapPin size={14} /> {event.venue}
        </span>
      </div>

      <nav className="mb-8 flex flex-wrap gap-2" aria-label="Event sections">
        {TABS.map((tab) => (
          <NavLink
            key={tab.label}
            end
            to={`/events/${eventId}${tab.path}`}
            className={({ isActive }) =>
              cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                isActive ? "bg-brand-800 text-white" : "bg-white text-ink/70 hover:bg-brand-100",
              )
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </nav>
      <Outlet />
    </div>


  );
}