export const toggleListValue = ({
  values,
  value,
}: {
  values: string[]
  value: string
}): string[] => {
  if (values.includes(value)) {
    return values.filter((entry) => {
      return entry !== value
    })
  }
  return [...values, value]
}
