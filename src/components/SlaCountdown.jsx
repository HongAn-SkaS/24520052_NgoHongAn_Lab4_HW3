
import useAppealSlaTimer from "../hooks/useAppealSlaTimer";

export default function SlaCountdown({
  targetEpochMs,
  serverOffsetMs = 0,
}) {
  const {
    hours,
    minutes,
    seconds,
    isExpired,
  } = useAppealSlaTimer(targetEpochMs, serverOffsetMs);

  const format = (value) => String(value).padStart(2, "0");

  return (
    <section aria-labelledby="sla-title">
      <h3 id="sla-title">Appeal SLA Countdown</h3>

      <output
        aria-live="off"
        aria-label={
          isExpired
            ? "Appeal SLA expired"
            : `${hours} hours ${minutes} minutes ${seconds} seconds remaining`
        }
      >
        {isExpired
          ? "SLA EXPIRED"
          : `${format(hours)}:${format(minutes)}:${format(seconds)}`}
      </output>
    </section>
  );
}
