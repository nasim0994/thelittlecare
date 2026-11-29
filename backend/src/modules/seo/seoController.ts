import { RequestHandler } from 'express';
import { catchAsync } from '../../utils/catchAsync';
import { ISeo } from './seoInterface';
import {
  createSeoService,
  getSeoService,
  updateSeoService,
} from './seoService';

export const createSeo: RequestHandler = catchAsync(async (req, res) => {
  const data: ISeo = req.body;

  const result = await createSeoService(data);

  res.status(200).json({
    success: true,
    message: 'Seo create successfully',
    data: result,
  });
});

export const getSeo: RequestHandler = catchAsync(async (req, res) => {
  const result = await getSeoService();

  res.status(200).json({
    success: true,
    message: 'Seo get successfully',
    data: result,
  });
});

export const updateSeo: RequestHandler = catchAsync(async (req, res) => {
  const id = req.params.id;
  const data: ISeo = req.body;

  const result = await updateSeoService(id, data);

  res.status(200).json({
    success: true,
    message: 'Seo update successfully',
    data: result,
  });
});

export const getSeoOgController = catchAsync(async (req, res) => {
  const result = await getSeoService();

  if (!result) {
    res.status(404).send('<h1>Not found</h1>');
    return;
  }

  const escapeHtml = (str = '') =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');

  const stripHtml = (html = '') =>
    String(html)
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const title = escapeHtml(result.ogTitle || result.title || '');
  const description = escapeHtml(
    stripHtml(result.ogDescription || result.description || '').slice(0, 200),
  );
  const image = result.ogImageUrl?.startsWith('http')
    ? result.ogImageUrl
    : `${process.env.BACKEND_URL}${result.ogImageUrl}`;
  const url = result.ogUrl || process.env.FRONTEND_URL;
  const siteName = escapeHtml(result.ogSiteName || '');
  const type = result.ogType || 'website';
  const keywords = escapeHtml(result.keywords || '');
  const author = escapeHtml(result.author || '');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  ${keywords ? `<meta name="keywords" content="${keywords}" />` : ''}
  ${author ? `<meta name="author" content="${author}" />` : ''}

  <meta property="og:type" content="${type}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:image" content="${image}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:site_name" content="${siteName}" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="${image}" />
</head>
<body>
  <h1>${title}</h1>
  <p>${description}</p>
  <img src="${image}" alt="${title}" />
</body>
</html>`;

  res.set('Content-Type', 'text/html');
  res.status(200).send(html);
});
