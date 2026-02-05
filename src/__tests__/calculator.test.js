import { describe, it, expect } from 'vitest';
import { calculate } from '../calculator';

describe('calculate', () => {
  it('adds two numbers', () => {
    expect(calculate(2, 3, '+')).toBe(5);
  });

  it('subtracts two numbers', () => {
    expect(calculate(5, 3, '-')).toBe(2);
  });

  it('multiplies two numbers', () => {
    expect(calculate(4, 6, '*')).toBe(24);
  });

  it('throws error for unknown operation', () => {
    expect(() => calculate(2, 3, '/')).toThrow('Unknown operation');
  });

  it('throws error when first argument is not a number', () => {
    expect(() => calculate('2', 3, '+')).toThrow('Invalid numbers');
  });

  it('throws error when second argument is not a number', () => {
    expect(() => calculate(2, '3', '+')).toThrow('Invalid numbers');
  });

  it('throws error when argument is NaN', () => {
    expect(() => calculate(NaN, 3, '+')).toThrow('Invalid numbers');
  });
});
