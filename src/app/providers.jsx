import { ToastProvider } from "@/hooks/useToast";
import { EventsProvider } from "@/features/events";

export function Providers({children}){
    return(
        <ToastProvider>
            <EventsProvider>
                {children}
            </EventsProvider>
        </ToastProvider>
    );
}