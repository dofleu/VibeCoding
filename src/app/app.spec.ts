import { describe, expect, it } from 'vitest';
import { Dashboard } from './dashboard/dashboard';

describe('App', () => {
  it('should create the dashboard', () => {
    const dashboard = new Dashboard();
    expect(dashboard).toBeTruthy();
  });

  it('should provide the projects created section data', () => {
    const dashboard = new Dashboard();
    expect(dashboard['projectSummary']).toHaveLength(4);
    expect(dashboard['projectSummary'][0].label).toContain('projects au total');
    expect(dashboard['projectRows']).toHaveLength(4);
  });
});
