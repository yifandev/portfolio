// components/DateText.tsx
"use client";

import { useEffect, useState } from "react";

interface DateTextProps {
  date: Date | string;
  format?: string;
}

export default function DateText({ date, format = "PPP" }: DateTextProps) {
  const [formattedDate, setFormattedDate] = useState("");

  useEffect(() => {
    const dateObj = typeof date === "string" ? new Date(date) : date;
    const formatted = new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(dateObj);
    setFormattedDate(formatted);
  }, [date]);

  return <span>{formattedDate}</span>;
}
