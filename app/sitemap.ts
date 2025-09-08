import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: 'https://alvipicks.com',
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 1,
        },
        {
            url: 'https://alvipicks.com/privacy-policy',
            lastModified: new Date('2025-08-06'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
    ]
}