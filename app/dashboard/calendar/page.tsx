"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";

export default function NamePage() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <>
      <div className=" flex-col gap-4 sm:flex-row">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md border shadow-sm"
          captionLayout="dropdown"
        />
      </div>
      <div className=" flex-col gap-4 sm:flex-row">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md border shadow-sm"
          captionLayout="dropdown"
        />
      </div>
      <div className=" flex-col gap-4 sm:flex-row">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md border shadow"
          captionLayout="dropdown"
        />
      </div>
    </>
  );
}
