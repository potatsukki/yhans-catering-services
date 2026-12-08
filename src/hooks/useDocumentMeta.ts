import { useEffect } from 'react';
import { getRouteSeo, metaAttribute, serializeStructuredData } from '../seo/routeMeta';

export function useDocumentMeta(pathname: string) {
  useEffect(() => {
    const { title, canonical, tags, structuredData } = getRouteSeo(pathname);
    document.title = title;

    for (const element of document.head.querySelectorAll<HTMLMetaElement>('meta[property^="og:"], meta[name^="twitter:"]')) {
      const name = element.getAttribute('property') ?? element.name;
      if (!Object.hasOwn(tags, name)) element.remove();
    }
    for (const [name, content] of Object.entries(tags)) {
      const attribute = metaAttribute(name);
      const element = document.head.querySelector<HTMLMetaElement>('meta[' + attribute + '="' + name + '"]') ?? document.createElement('meta');
      element.setAttribute(attribute, name);
      element.content = content;
      if (!element.isConnected) document.head.appendChild(element);
    }

    const link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]') ?? document.createElement('link');
    if (canonical) {
      link.rel = 'canonical';
      link.href = canonical;
      if (!link.isConnected) document.head.appendChild(link);
    } else {
      link.remove();
    }

    const schema = document.getElementById('site-jsonld') ?? document.createElement('script');
    if (structuredData) {
      schema.id = 'site-jsonld';
      schema.setAttribute('type', 'application/ld+json');
      schema.textContent = serializeStructuredData(structuredData);
      if (!schema.isConnected) document.head.appendChild(schema);
    } else {
      schema.remove();
    }
  }, [pathname]);
}
