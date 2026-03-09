import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/private/', '/thank-you'],
            },
        ],
        sitemap: 'https://resultprep.com/sitemap.xml',
        host: 'https://resultprep.com',
    }
}
