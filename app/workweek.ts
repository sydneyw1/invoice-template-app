export type WorkWeek =
  | { weekNumber: number; year: number; hoursWorked: number }
  | { startDate: Date; hoursWorked: number };

export type StandardWorkWeek = {
  kind: "workweek";
  monday: Date;
  friday: Date;
  weekNumber: number;
  hoursWorked: number;
};

function getWeekNumberAndYear(date: Date): {
  weekNumber: number;
  year: number;
} {
  const tempDate = new Date(date.getFullYear(), 0, 1);
  const firstDayOfYear = tempDate.getDay();
  const daysOffset = firstDayOfYear > 0 ? 7 - firstDayOfYear : 0;
  const firstSunday = new Date(date.getFullYear(), 0, 1 + daysOffset);

  if (date < firstSunday) {
    return getWeekNumberAndYear(new Date(date.getFullYear() - 1, 11, 31));
  }
  const diff = Math.floor(
    (date.getTime() - firstSunday.getTime()) / (7 * 24 * 60 * 60 * 1000)
  );
  return { weekNumber: diff + 1, year: date.getFullYear() };
}

function getMondayOfWeek(year: number, weekNumber: number): Date {
  const firstDayOfYear = new Date(year, 0, 1);
  const firstSunday = new Date(firstDayOfYear);
  firstSunday.setDate(firstSunday.getDate() - firstSunday.getDay());
  const monday = new Date(firstSunday);
  monday.setDate(monday.getDate() + weekNumber * 7 - 6);
  return monday;
}

export function standardizeWorkWeeks(
  workWeeks: WorkWeek[]
): StandardWorkWeek[] {
  return workWeeks.map((workweek) => {
    let monday: Date;
    let weekInfo: { weekNumber: number; year: number };

    if ("startDate" in workweek) {
      if (workweek.startDate.getDay() !== 1) {
        throw new Error("Start date must be a Monday");
      }
      weekInfo = getWeekNumberAndYear(workweek.startDate);
      monday = workweek.startDate;
    } else if ("weekNumber" in workweek) {
      monday = getMondayOfWeek(workweek.year, workweek.weekNumber);
      weekInfo = { weekNumber: workweek.weekNumber, year: workweek.year };
    } else {
      throw new Error(
        "Invalid work week data: must provide either (weekNumber, year) or startDate"
      );
    }

    const friday = new Date(monday);
    friday.setDate(friday.getDate() + 4);

    return {
      kind: "workweek",
      monday,
      friday,
      weekNumber: weekInfo.weekNumber,
      hoursWorked: workweek.hoursWorked,
    };
  });
}

export function getLatestWorkWeek(
  workWeeks: StandardWorkWeek[]
): StandardWorkWeek | null {
  if (workWeeks.length === 0) return null;

  return workWeeks.reduce((latest, current) =>
    current.monday > latest.monday ? current : latest
  );
}

export function formatDate(date: Date): string {
  const options: Intl.DateTimeFormatOptions = { month: "long", day: "2-digit" };
  return date.toLocaleDateString("en-US", options);
}

export function nullthrows<T>(
  value: T | null | undefined,
  message?: string
): T {
  if (value == null) {
    throw new Error(
      message ? `Non-null Assertion Failed: ${message}` : "nullthrows exception"
    );
  }
  return value;
}
