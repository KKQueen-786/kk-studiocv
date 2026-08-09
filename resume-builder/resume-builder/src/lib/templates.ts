export type LayoutType = 'standard' | 'sidebar-left' | 'sidebar-right' | 'header-split' | 'minimal' | 'two-column' | 'elegant' | 'bold-header';

export interface Template {
  id: string;
  name: string;
  category: 'Modern' | 'Classic' | 'Minimal' | 'Creative' | 'Professional' | 'Elegant' | 'Corporate' | 'Startup' | 'Academic' | 'Executive' | 'Artistic' | 'Simple' | 'Detailed' | 'Colorful' | 'Bold';
  layout: LayoutType;
  defaultAccent: string;
  defaultFont: string;
}

export const templates: Template[] = [
  { id: 'modern-clean', name: 'Clean Modern', category: 'Modern', layout: 'standard', defaultAccent: '#2563eb', defaultFont: 'Inter' },
  { id: 'classic-serif', name: 'Traditional Serif', category: 'Classic', layout: 'standard', defaultAccent: '#1e293b', defaultFont: 'Merriweather' },
  { id: 'minimal-sans', name: 'Absolute Minimal', category: 'Minimal', layout: 'minimal', defaultAccent: '#000000', defaultFont: 'Inter' },
  { id: 'creative-sidebar', name: 'Creative Left', category: 'Creative', layout: 'sidebar-left', defaultAccent: '#ec4899', defaultFont: 'Lato' },
  { id: 'pro-standard', name: 'Pro Standard', category: 'Professional', layout: 'standard', defaultAccent: '#0f172a', defaultFont: 'Roboto' },
  { id: 'elegant-split', name: 'Elegant Split', category: 'Elegant', layout: 'header-split', defaultAccent: '#8b5cf6', defaultFont: 'Playfair Display' },
  { id: 'corporate-blue', name: 'Corporate Blue', category: 'Corporate', layout: 'standard', defaultAccent: '#1d4ed8', defaultFont: 'Roboto' },
  { id: 'startup-bold', name: 'Startup Bold', category: 'Startup', layout: 'bold-header', defaultAccent: '#f97316', defaultFont: 'Inter' },
  { id: 'academic-classic', name: 'Academic Classic', category: 'Academic', layout: 'standard', defaultAccent: '#334155', defaultFont: 'Lora' },
  { id: 'executive-dark', name: 'Executive Dark', category: 'Executive', layout: 'sidebar-left', defaultAccent: '#0f172a', defaultFont: 'Lato' },
  { id: 'artistic-splash', name: 'Artistic Splash', category: 'Artistic', layout: 'sidebar-right', defaultAccent: '#14b8a6', defaultFont: 'Open Sans' },
  { id: 'simple-lines', name: 'Simple Lines', category: 'Simple', layout: 'minimal', defaultAccent: '#64748b', defaultFont: 'Inter' },
  { id: 'detailed-two-col', name: 'Detailed Grid', category: 'Detailed', layout: 'two-column', defaultAccent: '#0369a1', defaultFont: 'Roboto' },
  { id: 'colorful-edge', name: 'Colorful Edge', category: 'Colorful', layout: 'sidebar-left', defaultAccent: '#8b5cf6', defaultFont: 'Lato' },
  { id: 'bold-impact', name: 'High Impact', category: 'Bold', layout: 'bold-header', defaultAccent: '#b91c1c', defaultFont: 'Inter' },
  // Adding more to reach 50+
  { id: 'modern-slate', name: 'Modern Slate', category: 'Modern', layout: 'sidebar-left', defaultAccent: '#475569', defaultFont: 'Inter' },
  { id: 'classic-gold', name: 'Classic Gold', category: 'Classic', layout: 'standard', defaultAccent: '#b45309', defaultFont: 'Lora' },
  { id: 'minimal-space', name: 'Spacious Minimal', category: 'Minimal', layout: 'minimal', defaultAccent: '#171717', defaultFont: 'Open Sans' },
  { id: 'creative-pop', name: 'Pop Art', category: 'Creative', layout: 'bold-header', defaultAccent: '#d946ef', defaultFont: 'Inter' },
  { id: 'pro-executive', name: 'Pro Exec', category: 'Professional', layout: 'sidebar-right', defaultAccent: '#1e3a8a', defaultFont: 'Roboto' },
  { id: 'elegant-rose', name: 'Rose Elegance', category: 'Elegant', layout: 'sidebar-left', defaultAccent: '#be123c', defaultFont: 'Playfair Display' },
  { id: 'corp-structured', name: 'Structured Corp', category: 'Corporate', layout: 'two-column', defaultAccent: '#0f766e', defaultFont: 'Inter' },
  { id: 'startup-agile', name: 'Agile Startup', category: 'Startup', layout: 'sidebar-right', defaultAccent: '#0ea5e9', defaultFont: 'Lato' },
  { id: 'academic-dense', name: 'Dense Academic', category: 'Academic', layout: 'standard', defaultAccent: '#1e293b', defaultFont: 'Merriweather' },
  { id: 'exec-premium', name: 'Premium Exec', category: 'Executive', layout: 'header-split', defaultAccent: '#020617', defaultFont: 'Playfair Display' },
  { id: 'artist-brush', name: 'Brush Stroke', category: 'Artistic', layout: 'sidebar-left', defaultAccent: '#f43f5e', defaultFont: 'Open Sans' },
  { id: 'simple-clean', name: 'Clean Simple', category: 'Simple', layout: 'minimal', defaultAccent: '#4b5563', defaultFont: 'Roboto' },
  { id: 'detail-focus', name: 'Focus Detail', category: 'Detailed', layout: 'two-column', defaultAccent: '#4338ca', defaultFont: 'Inter' },
  { id: 'color-block', name: 'Color Block', category: 'Colorful', layout: 'bold-header', defaultAccent: '#10b981', defaultFont: 'Lato' },
  { id: 'bold-statement', name: 'Statement', category: 'Bold', layout: 'header-split', defaultAccent: '#000000', defaultFont: 'Inter' },
  { id: 'modern-curve', name: 'Modern Curve', category: 'Modern', layout: 'sidebar-right', defaultAccent: '#6366f1', defaultFont: 'Inter' },
  { id: 'classic-navy', name: 'Classic Navy', category: 'Classic', layout: 'standard', defaultAccent: '#1e3a8a', defaultFont: 'Lora' },
  { id: 'minimal-dots', name: 'Dotted Minimal', category: 'Minimal', layout: 'minimal', defaultAccent: '#525252', defaultFont: 'Inter' },
  { id: 'creative-wave', name: 'Wave Creative', category: 'Creative', layout: 'header-split', defaultAccent: '#8b5cf6', defaultFont: 'Lato' },
  { id: 'pro-trust', name: 'Trust Pro', category: 'Professional', layout: 'two-column', defaultAccent: '#0f172a', defaultFont: 'Roboto' },
  { id: 'elegant-script', name: 'Script Elegance', category: 'Elegant', layout: 'standard', defaultAccent: '#9f1239', defaultFont: 'Playfair Display' },
  { id: 'corp-solid', name: 'Solid Corp', category: 'Corporate', layout: 'sidebar-left', defaultAccent: '#1d4ed8', defaultFont: 'Inter' },
  { id: 'startup-vibe', name: 'Vibe Startup', category: 'Startup', layout: 'sidebar-right', defaultAccent: '#ec4899', defaultFont: 'Lato' },
  { id: 'academic-schol', name: 'Scholar', category: 'Academic', layout: 'minimal', defaultAccent: '#334155', defaultFont: 'Merriweather' },
  { id: 'exec-board', name: 'Boardroom', category: 'Executive', layout: 'two-column', defaultAccent: '#020617', defaultFont: 'Roboto' },
  { id: 'artist-canvas', name: 'Canvas Art', category: 'Artistic', layout: 'header-split', defaultAccent: '#f59e0b', defaultFont: 'Open Sans' },
  { id: 'simple-breeze', name: 'Breeze Simple', category: 'Simple', layout: 'standard', defaultAccent: '#64748b', defaultFont: 'Inter' },
  { id: 'detail-matrix', name: 'Matrix Detail', category: 'Detailed', layout: 'sidebar-left', defaultAccent: '#0369a1', defaultFont: 'Lato' },
  { id: 'color-pop', name: 'Color Pop', category: 'Colorful', layout: 'sidebar-right', defaultAccent: '#eab308', defaultFont: 'Inter' },
  { id: 'bold-heavy', name: 'Heavy Bold', category: 'Bold', layout: 'bold-header', defaultAccent: '#b91c1c', defaultFont: 'Roboto' },
  { id: 'modern-flow', name: 'Flow Modern', category: 'Modern', layout: 'two-column', defaultAccent: '#3b82f6', defaultFont: 'Inter' },
  { id: 'classic-wine', name: 'Wine Classic', category: 'Classic', layout: 'sidebar-left', defaultAccent: '#701a75', defaultFont: 'Lora' },
  { id: 'minimal-pure', name: 'Pure Minimal', category: 'Minimal', layout: 'minimal', defaultAccent: '#a3a3a3', defaultFont: 'Open Sans' },
  { id: 'creative-spark', name: 'Spark Creative', category: 'Creative', layout: 'bold-header', defaultAccent: '#d946ef', defaultFont: 'Lato' },
  { id: 'pro-clean', name: 'Clean Pro', category: 'Professional', layout: 'standard', defaultAccent: '#0f172a', defaultFont: 'Inter' },
  { id: 'elegant-luxe', name: 'Luxe Elegance', category: 'Elegant', layout: 'header-split', defaultAccent: '#be185d', defaultFont: 'Playfair Display' },
  { id: 'corp-bank', name: 'Bank Corp', category: 'Corporate', layout: 'two-column', defaultAccent: '#0f766e', defaultFont: 'Roboto' },
  { id: 'startup-tech', name: 'Tech Startup', category: 'Startup', layout: 'sidebar-left', defaultAccent: '#0ea5e9', defaultFont: 'Inter' }
];

export const fontOptions = [
  { name: 'Inter', value: 'Inter, sans-serif' },
  { name: 'Roboto', value: 'Roboto, sans-serif' },
  { name: 'Open Sans', value: '"Open Sans", sans-serif' },
  { name: 'Lato', value: 'Lato, sans-serif' },
  { name: 'Merriweather', value: 'Merriweather, serif' },
  { name: 'Playfair Display', value: '"Playfair Display", serif' },
  { name: 'Lora', value: 'Lora, serif' }
];

export const colorOptions = [
  '#000000', '#0f172a', '#1e293b', '#334155', '#475569', '#64748b',
  '#dc2626', '#b91c1c', '#991b1b', '#7f1d1d',
  '#ea580c', '#c2410c', '#9a3412', '#7c2d12',
  '#d97706', '#b45309', '#92400e', '#78350f',
  '#65a30d', '#4d7c0f', '#3f6212', '#365314',
  '#16a34a', '#15803d', '#166534', '#14532d',
  '#059669', '#047857', '#065f46', '#064e3b',
  '#0d9488', '#0f766e', '#115e59', '#134e4a',
  '#0891b2', '#0f766e', '#115e59', '#134e4a',
  '#0284c7', '#0369a1', '#075985', '#0c4a6e',
  '#2563eb', '#1d4ed8', '#1e40af', '#1e3a8a',
  '#4f46e5', '#4338ca', '#3730a3', '#312e81',
  '#7c3aed', '#6d28d9', '#5b21b6', '#4c1d95',
  '#9333ea', '#7e22ce', '#6b21a8', '#581c87',
  '#c026d3', '#a21caf', '#86198f', '#701a75',
  '#db2777', '#be185d', '#9d174d', '#831843',
  '#e11d48', '#be123c', '#9f1239', '#881337'
];
