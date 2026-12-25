import { galleryWide } from '@/mocks/products';

/**
 * One continuous corridor (two loops of the 4-product cycle, alternating macro/worn shots).
 * Rendered as curved WebGL screens inside the gift-box scene; positions come from the Stage loop.
 */
export const galleryItems = galleryWide;

export const gallerySrcs = galleryItems.map((g) => g.src);