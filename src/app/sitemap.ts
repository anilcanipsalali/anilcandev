import type { MetadataRoute } from 'next';
import config from '../../config.json';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: config.url }];
}
