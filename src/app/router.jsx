import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "./layout/applayout";
import { EventOverviewPage, EventsListPage } from "@/features/events";
import { EventLayout } from "./layout/eventlayout";
import { GuestsPage } from "@/features/guests";
import { VendorsPage } from "@/features/vendors";
import { PaymentsPage } from "@/features/payments";
import { BudgetPage } from "@/features/budget";
import { NotFoundPage } from "./notfoundpage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
            { index: true, element: <EventsListPage /> },
            {
             path: "events/:eventId",
             element: <EventLayout />,
             children: [
                { index: true, element: <EventOverviewPage /> },
                { path: "guests", element: <GuestsPage /> },
                { path: "vendors", element: <VendorsPage /> },
                { path: "payments", element: <PaymentsPage /> },
                { path: "budget", element: <BudgetPage /> },
             ],
            },
            { path: "*", element: <NotFoundPage /> },
        ],
    }
]);