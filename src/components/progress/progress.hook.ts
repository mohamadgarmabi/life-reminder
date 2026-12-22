const useProgress = (value: number | null | undefined) => {
  return { indicatorStyle: { width: `${Math.min(100, Math.max(0, value || 0))}%` } } // width, not translateX: fills from the start edge in RTL too
}

export { useProgress }
