import { describe, expect, it } from 'vitest';
import type { Report } from '@/contexts/AdminContext';
import { filterProjects } from './project-utils';

const report = (id: string, tools: string[]): Report => ({ id, name: id, creatorId: '3', description: '', images: [], metrics: [], tools });
describe('project categories', () => {
  const projects = [report('excel', ['Excel']), report('bi', ['Power BI']), report('mixed', ['Excel', 'Python'])];
  it('shows Excel reports and mixed Excel projects in Excel', () => {
    expect(filterProjects(projects, 'excel').map(p => p.id)).toEqual(['excel', 'mixed']);
  });
  it('does not classify Excel-only projects as Power BI', () => {
    expect(filterProjects(projects, 'bi').map(p => p.id)).toEqual(['bi']);
  });
  it('combines the selected category with the search', () => {
    expect(filterProjects(projects, 'excel', 'mixed').map(p => p.id)).toEqual(['mixed']);
  });
});