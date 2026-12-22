import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ProjectGallery({ images, name, onOpen, compact = false }: { images: string[]; name: string; onOpen?: () => void; compact?: boolean }) {
  const [index, setIndex] = useState(0);
  const current = Math.min(index, Math.max(0, images.length - 1));
  if (!images.length) return null;
  const move = (direction: number) => setIndex((current + direction + images.length) % images.length);
  return <div role="region" aria-label={`Imagens de ${name}`} className={`relative overflow-hidden rounded-lg border border-border bg-background ${compact ? 'mx-5 mt-5' : ''}`}>
    {onOpen ? <button aria-label={`Ver estudo de caso: ${name}`} onClick={onOpen} className="block w-full"><img src={images[current]} alt={`${name} — imagem ${current + 1}`} loading="lazy" className="aspect-video w-full object-contain" /></button> : <img src={images[current]} alt={`${name} — imagem ${current + 1}`} className="aspect-video w-full object-contain" />}
    {images.length > 1 && <div className="flex items-center justify-between border-t border-border bg-card px-3 py-1.5">
      <Button variant="ghost" size="icon" aria-label="Imagem anterior" onClick={() => move(-1)}><ChevronLeft /></Button>
      <span aria-live="polite" className="font-mono text-xs text-muted-foreground">{current + 1} / {images.length}</span>
      <Button variant="ghost" size="icon" aria-label="Próxima imagem" onClick={() => move(1)}><ChevronRight /></Button>
    </div>}
  </div>;
}