import { describe, expect, it } from 'vitest';
import { retiredRoutes } from './site';

describe('informational-site routes', () => {
  it('redirects administration to the services catalog', () => {
    expect(retiredRoutes.find(route => route.path === '/admin')?.destination).toBe('/catalog');
  });
  it('redirects checkout to the services catalog', () => {
    expect(retiredRoutes.find(route => route.path === '/cart')?.destination).toBe('/catalog');
  });
});