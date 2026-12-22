import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { afterEach, describe, it, expect } from 'vitest';
import ProjectGallery from './ProjectGallery';

afterEach(cleanup);
describe('project images', () => {
  it('moves forward and backward through all project tabs', () => {
    render(<ProjectGallery name="Projeto" images={['/first.jpg', '/second.jpg']} />);
    expect(screen.getByRole('img')).toHaveAttribute('src', '/first.jpg');
    fireEvent.click(screen.getByRole('button', { name: 'Próxima imagem' }));
    expect(screen.getByRole('img')).toHaveAttribute('src', '/second.jpg');
    fireEvent.click(screen.getByRole('button', { name: 'Imagem anterior' }));
    expect(screen.getByRole('img')).toHaveAttribute('src', '/first.jpg');
    fireEvent.click(screen.getByRole('button', { name: 'Imagem anterior' }));
    expect(screen.getByRole('img')).toHaveAttribute('src', '/second.jpg');
  });
  it('does not offer navigation for a single image', () => {
    render(<ProjectGallery name="Projeto" images={['/first.jpg']} />);
    expect(screen.queryByRole('button', { name: 'Próxima imagem' })).toBeNull();
  });
});