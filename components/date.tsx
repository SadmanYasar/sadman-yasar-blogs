import React from 'react';
import { parseISO, format, isValid } from 'date-fns';

interface DateProps {
  dateString?: string | Date;
}

export default function DateRenderer({ dateString }: DateProps) {
  if (!dateString) return null;
  const normalized =
    dateString instanceof Date
      ? dateString.toISOString().slice(0, 10)
      : dateString;
  const date = parseISO(normalized);
  if (!isValid(date)) {
    return <span className="text-gray-400">{normalized}</span>;
  }
  return (
    <time className="text-gray-400" dateTime={normalized}>
      {format(date, 'LLLL d, yyyy')}
    </time>
  );
}
