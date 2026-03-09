import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://resultprep.com'
    const now = new Date()

    const routes: {
        path: string
        priority: number
        changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
    }[] = [
            // Core / homepage
            { path: '', priority: 1.0, changeFrequency: 'weekly' },

            // High-traffic exam pages
            { path: '/clat', priority: 0.95, changeFrequency: 'weekly' },
            { path: '/ailet', priority: 0.95, changeFrequency: 'weekly' },
            { path: '/ipmat', priority: 0.95, changeFrequency: 'weekly' },
            { path: '/cuet', priority: 0.95, changeFrequency: 'weekly' },
            { path: '/ipmat-cuet-christ', priority: 0.90, changeFrequency: 'monthly' },
            { path: '/iim-bangalore', priority: 0.85, changeFrequency: 'monthly' },

            // Conversion pages
            { path: '/book-trial', priority: 0.95, changeFrequency: 'monthly' },
            { path: '/pricing', priority: 0.90, changeFrequency: 'monthly' },
            { path: '/compare-batches', priority: 0.85, changeFrequency: 'monthly' },
            { path: '/schedule', priority: 0.85, changeFrequency: 'weekly' },

            // Trust & social proof
            { path: '/results', priority: 0.85, changeFrequency: 'monthly' },
            { path: '/testimonials', priority: 0.80, changeFrequency: 'monthly' },
            { path: '/faculty', priority: 0.80, changeFrequency: 'monthly' },

            // Informational / brand
            { path: '/about', priority: 0.75, changeFrequency: 'monthly' },
            { path: '/gallery', priority: 0.70, changeFrequency: 'monthly' },
            { path: '/blog', priority: 0.75, changeFrequency: 'weekly' },

            // Utility
            { path: '/contact', priority: 0.75, changeFrequency: 'monthly' },
            { path: '/thank-you', priority: 0.30, changeFrequency: 'yearly' },

            // Legal
            { path: '/privacy-policy', priority: 0.20, changeFrequency: 'yearly' },
            { path: '/terms-of-service', priority: 0.20, changeFrequency: 'yearly' },
        ]

    return routes.map(({ path, priority, changeFrequency }) => ({
        url: `${baseUrl}${path}`,
        lastModified: now,
        changeFrequency,
        priority,
    }))
}
