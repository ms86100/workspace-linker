export function useNewOrderAlert(sellerId: string | null) {
  return { pendingAlerts: [], dismiss: () => {}, snooze: () => {} };
}
