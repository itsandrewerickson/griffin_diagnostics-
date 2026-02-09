/**
 * SLA Calculator for Griffin Diagnostics
 * Business hours: 8AM - 4PM PST (Pacific Time)
 * SLA: 3-hour response during business hours
 */

const BUSINESS_START_HOUR = 8; // 8 AM PST
const BUSINESS_END_HOUR = 16; // 4 PM PST
const SLA_HOURS = 3;

/**
 * Converts a date to Pacific Time
 */
function toPacificTime(date: Date): Date {
  // Create a date string in Pacific time
  const pacificTime = new Date(
    date.toLocaleString('en-US', { timeZone: 'America/Los_Angeles' })
  );
  return pacificTime;
}

/**
 * Checks if a given hour (in PST) is within business hours
 */
function isBusinessHours(hour: number): boolean {
  return hour >= BUSINESS_START_HOUR && hour < BUSINESS_END_HOUR;
}

/**
 * Checks if a given date is a weekday
 */
function isWeekday(date: Date): boolean {
  const day = date.getDay();
  return day !== 0 && day !== 6; // 0 = Sunday, 6 = Saturday
}

/**
 * Gets the next business day start time
 */
function getNextBusinessDayStart(date: Date): Date {
  const nextDay = new Date(date);
  nextDay.setDate(nextDay.getDate() + 1);
  nextDay.setHours(BUSINESS_START_HOUR, 0, 0, 0);

  // Skip weekends
  while (!isWeekday(nextDay)) {
    nextDay.setDate(nextDay.getDate() + 1);
  }

  return nextDay;
}

export interface SLAResult {
  guaranteedBy: Date;
  isBusinessHours: boolean;
  formattedTime: string;
  formattedDate: string;
  message: string;
}

/**
 * Calculates the SLA deadline based on submission time
 *
 * @param submissionTime - The time the request was submitted (defaults to now)
 * @returns SLA calculation result
 */
export function calculateSLA(submissionTime: Date = new Date()): SLAResult {
  const pacificTime = toPacificTime(submissionTime);
  const hour = pacificTime.getHours();
  const isWeekdaySubmission = isWeekday(pacificTime);
  const isDuringBusinessHours = isWeekdaySubmission && isBusinessHours(hour);

  let guaranteedBy: Date;

  if (isDuringBusinessHours) {
    // During business hours: response within 3 hours
    guaranteedBy = new Date(pacificTime);
    guaranteedBy.setHours(guaranteedBy.getHours() + SLA_HOURS);

    // If the 3-hour window extends past business hours, cap at end of day
    const endOfBusinessToday = new Date(pacificTime);
    endOfBusinessToday.setHours(BUSINESS_END_HOUR, 0, 0, 0);

    if (guaranteedBy > endOfBusinessToday) {
      // Calculate remaining hours needed
      const hoursUsedToday =
        (endOfBusinessToday.getTime() - pacificTime.getTime()) / (1000 * 60 * 60);
      const remainingHours = SLA_HOURS - hoursUsedToday;

      // Continue into next business day
      const nextBusinessDay = getNextBusinessDayStart(pacificTime);
      guaranteedBy = new Date(nextBusinessDay);
      guaranteedBy.setHours(BUSINESS_START_HOUR + Math.ceil(remainingHours), 0, 0, 0);
    }
  } else {
    // Outside business hours: response by 11 AM next business day
    const nextBusinessDay = getNextBusinessDayStart(pacificTime);
    guaranteedBy = new Date(nextBusinessDay);
    guaranteedBy.setHours(11, 0, 0, 0); // 11 AM PST next business day
  }

  // Format the guaranteed time
  const timeFormatter = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'America/Los_Angeles',
  });

  const dateFormatter = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    timeZone: 'America/Los_Angeles',
  });

  const formattedTime = timeFormatter.format(guaranteedBy);
  const formattedDate = dateFormatter.format(guaranteedBy);

  // Create user-friendly message
  let message: string;
  if (isDuringBusinessHours) {
    message = `Report guaranteed by ${formattedTime} today`;
  } else {
    message = `Priority report by ${formattedTime} on ${formattedDate}`;
  }

  return {
    guaranteedBy,
    isBusinessHours: isDuringBusinessHours,
    formattedTime,
    formattedDate,
    message,
  };
}

/**
 * Gets the current SLA status for display
 */
export function getCurrentSLAStatus(): {
  isOpen: boolean;
  statusMessage: string;
  nextOpenTime: string | null;
} {
  const now = new Date();
  const pacificTime = toPacificTime(now);
  const hour = pacificTime.getHours();
  const isWeekdayNow = isWeekday(pacificTime);
  const isOpen = isWeekdayNow && isBusinessHours(hour);

  let statusMessage: string;
  let nextOpenTime: string | null = null;

  if (isOpen) {
    const minutesUntilClose = (BUSINESS_END_HOUR - hour) * 60 - pacificTime.getMinutes();
    if (minutesUntilClose <= 60) {
      statusMessage = `Open - Closing in ${minutesUntilClose} minutes`;
    } else {
      statusMessage = 'Open - 3-hour response active';
    }
  } else {
    const nextBusinessDay = getNextBusinessDayStart(pacificTime);
    const timeFormatter = new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      hour: 'numeric',
      timeZone: 'America/Los_Angeles',
    });
    nextOpenTime = timeFormatter.format(nextBusinessDay);
    statusMessage = `Closed - Opens ${nextOpenTime}`;
  }

  return {
    isOpen,
    statusMessage,
    nextOpenTime,
  };
}
