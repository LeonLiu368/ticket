import React from "react";
import TicketCard from "./components/TicketCard";

export default function App() {
  return (
    <div className="flex size-full flex-wrap items-center justify-center gap-16 bg-gray-50 p-8">
      <div className="flex flex-col items-center gap-3">
        <p className="text-sm text-gray-500">Default</p>
        <TicketCard variant="default" />
      </div>
      <div className="flex flex-col items-center gap-3">
        <p className="text-sm text-gray-500">Opted in</p>
        <TicketCard variant="optedIn" />
      </div>
      <div className="flex flex-col items-center gap-3">
        <p className="text-sm text-gray-500">Match ready</p>
        <TicketCard variant="matchReady" />
      </div>
      <div className="flex flex-col items-center gap-3">
        <p className="text-sm text-gray-500">Grayed out</p>
        <TicketCard variant="grayedOut" />
      </div>
    </div>
  );
}
