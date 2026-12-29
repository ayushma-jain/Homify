export type CalendarItemType = "task" | "event" | "expense";

export interface CalendarItem {
  id: string;
  type: CalendarItemType;
  title: string;
  date: string;
  description?: string;
  amount?: number;
  time?: string;
  category?: string;
}

export interface CalendarDayProps {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  items: CalendarItem[];
  onClick: (date: Date) => void;
}

export interface CalendarHeaderProps {
  currentDate: Date;
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
}