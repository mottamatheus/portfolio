import { describe, expect, it } from 'vitest';
import { site, stats } from '../../src/data/site';

describe('site data', () => {
  it('has the four stats from the mockup, one highlighted', () => {
    expect(stats).toHaveLength(4);
    expect(stats.filter((s) => s.filled)).toHaveLength(1);
  });
  it('uses https for every external link', () => {
    expect(site.links.linkedin).toMatch(/^https:\/\//);
    expect(site.links.github).toMatch(/^https:\/\//);
  });
  it('has a valid email', () => {
    expect(site.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  });
});
