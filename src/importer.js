export function normalizeRow(row) {
  const shares = Number(row.shares || 0);
  const amount = Number(row.amount || 0);
  return {
    company: row.company,
    type: row.type || "PAID_IN_CAPITAL",
    shares,
    amount,
    valid: shares > 0 && amount > 0,
  };
}
