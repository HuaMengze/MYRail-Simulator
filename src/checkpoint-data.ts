type Range = readonly [min: number, max: number, integer?: boolean]
type Fields = Record<string, unknown>

export function checkpointObject(value: unknown): Fields {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) throw new TypeError('Invalid checkpoint object')
  return value as Fields
}

export function checkpointNumber(value: unknown, [min, max, integer]: Range): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max || (integer && !Number.isInteger(value))) {
    throw new RangeError('Invalid checkpoint number')
  }
  return value
}

export function checkpointNumbers<Key extends string>(fields: Fields, ranges: Record<Key, Range>): Record<Key, number> {
  const values = {} as Record<Key, number>
  for (const key of Object.keys(ranges) as Key[]) values[key] = checkpointNumber(fields[key], ranges[key])
  return values
}

export function checkpointFlag(value: unknown): boolean {
  if (typeof value !== 'boolean') throw new TypeError('Invalid checkpoint flag')
  return value
}

export function checkpointList(value: unknown, maximum: number): unknown[] {
  if (!Array.isArray(value) || value.length > maximum) throw new RangeError('Invalid checkpoint list')
  return value
}
