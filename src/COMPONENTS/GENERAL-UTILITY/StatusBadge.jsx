const good = "bg-brand-soft text-brand-dark";
const waiting = "bg-[#fdf0cf] text-[#7a4f00]";
const bad = "bg-red-50 text-red-700";
const neutral = "bg-gray-100 text-gray-700";

const tones = {
  accepted: good,
  paid: good,
  completed: good,
  delivered: good,
  "in stock": good,
  pending: waiting,
  countered: waiting,
  "counter-offered": waiting,
  processing: waiting,
  shipped: waiting,
  "in transit": waiting,
  rejected: bad,
  "sold out": bad,
};

const StatusBadge = ({ status = "Pending" }) => (
  <span className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${tones[String(status).toLowerCase()] || neutral}`}>
    {status}
  </span>
);

export default StatusBadge;
