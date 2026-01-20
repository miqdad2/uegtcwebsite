import { Helmet } from 'react-helmet-async';

interface SeoMetadataProps {
    title: string;
    description: string;
    canonical?: string;
    ogType?: 'website' | 'article' | 'product';
    ogImage?: string;
    keywords?: string;
}

export function SeoMetadata({
    title,
    description,
    canonical,
    ogType = 'website',
    ogImage = '/og-image.png',
    keywords
}: SeoMetadataProps) {
    // Base URL (assuming localhost for dev, should be env var in production)
    const siteUrl = 'https://uegtc.com';
    const fullCanonical = canonical
        ? (canonical.startsWith('http') ? canonical : `${siteUrl}${canonical}`)
        : window.location.href;

    const fullTitle = `${title} | United Engineering`;

    return (
        <Helmet>
            {/* Basic Metadata */}
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            {keywords && <meta name="keywords" content={keywords} />}
            <link rel="canonical" href={fullCanonical} />

            {/* Open Graph */}
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:type" content={ogType} />
            <meta property="og:url" content={fullCanonical} />
            <meta property="og:image" content={ogImage} />
            <meta property="og:site_name" content="United Engineering (UEGTC)" />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />
        </Helmet>
    );
}
