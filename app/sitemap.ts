import { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/mdx'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  
  const blogUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `https://wecolax.com/blog/${post.meta.slug}`,
    lastModified: new Date(post.meta.date),
    changeFrequency: 'weekly',
    priority: 0.8,
    alternates: {
      languages: {
        en: `https://wecolax.com/blog/${post.meta.slug}`,
      },
    },
  }));

  return [
    {
      url: 'https://wecolax.com',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages: {
          en: 'https://wecolax.com',
        },
      },
    },
    {
      url: 'https://wecolax.com/blog',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: {
          en: 'https://wecolax.com/blog',
        },
      },
    },
    {
      url: 'https://wecolax.com/join/business',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: {
          en: 'https://wecolax.com/join/business',
        },
      },
    },
    {
      url: 'https://wecolax.com/join/creator',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: {
          en: 'https://wecolax.com/join/creator',
        },
      },
    },
    ...blogUrls,
  ]
}
