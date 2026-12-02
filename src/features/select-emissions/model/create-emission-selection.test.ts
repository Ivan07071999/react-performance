import { availableEmissions } from '@/entities/country';
import { describe, expect, it } from 'vitest';
import { createEmissionSelection } from './create-emission-selection';

describe('createEmissionSelection', () => {
  it('creates false flags for every available emission', () => {
    const selection = createEmissionSelection();

    availableEmissions.forEach((emission) => {
      expect(selection[emission.key]).toBe(false);
    });
    expect(Object.keys(selection)).toHaveLength(availableEmissions.length);
  });

  it('returns a new object on each call', () => {
    const first = createEmissionSelection();
    const second = createEmissionSelection();

    expect(first).not.toBe(second);
    first.methane = true;

    expect(second.methane).toBe(false);
  });
});