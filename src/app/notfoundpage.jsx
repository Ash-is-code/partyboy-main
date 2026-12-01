import Button from "@/components/ui/button";
import { Link } from "react-router-dom";

export function NotFoundPage(){
    return(
        <div className="py-20 text-center">
            <h1 className="font-family text-4xl font-bold">Page Not Found</h1>
            <p className="mt-2 text-ink/60">That link don't go nowhere.</p>
            <Link to="/" className="mt-6 inline-block">
                <Button>Back to your events</Button>
            </Link>
        </div>
    );
}