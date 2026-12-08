import { getCollection, getEntry } from 'astro:content';

export async function site() {
  return (await getEntry('pages', 'site'))!.data as any;
}
export async function pageData(id: string) {
  return (await getEntry('pages', id))!.data as any;
}
export function caseStudyHref(practice: string, id: string) {
  return `/${practice}/${id}`;
}

// Every figure across the case study pages, for the About page strip.
export async function allFigures() {
  const studies = await getCollection('caseStudies');
  const figs: { title: string; href: string; src?: string; alt?: string }[] = [];
  for (const s of studies) {
    const href = caseStudyHref(s.data.practice, s.id);
    const add = (images: any[] = [], count: number) => {
      for (let i = 0; i < count; i++) {
        const img = images[i] || {};
        figs.push({ title: s.data.title, href, src: img.src || img.poster, alt: img.alt });
      }
    };
    const heroImgs = s.data.hero?.images || [];
    add(heroImgs, Math.max(1, heroImgs.length));
    for (const b of s.data.blocks) {
      if (b.type === 'plate') add(b.images, b.photos || 1);
      if (b.type === 'slideshow') add(b.images, Math.max(1, (b.images || []).length));
    }
  }
  return figs;
}
