import httpStatus from "http-status";
import type { Express } from "express";
import {
  createProductService,
  deleteProductService,
  getAllProductService,
  getAllShopProductService,
  getByIdProductService,
  getBySlugProductService,
  trueProductIsShowService,
  updateProductActiveService,
  updateProductFeatureService,
  updateProductService,
} from "./productService";
import { catchAsync } from "../../../utils/catchAsync";
import AppError from "../../../errors/AppError";
import { makeSlug } from "../../../utils/makeSlug";
import { deleteFile } from "../../../utils/deleteFile";
import { Product } from "./productModel";

export const createProductController = catchAsync(async (req, res, next) => {
  const files = req.files as { [fieldname: string]: Express.Multer.File[] };

  const thumbnail = files.thumbnail[0].filename;
  const galleries = files.gallery ? files.gallery.map((f) => f.filename) : [];

  try {
    const { title, price, isVariant, variants, stock } = req.body;

    const product = {
      ...req.body,
      thumbnail: `/product/${thumbnail}`,
      galleries:
        galleries?.length > 0
          ? galleries.map((gallery: string) => `/product/${gallery}`)
          : [],
      isVariant,
      variants: isVariant ? variants : [],
      slug: makeSlug(title),
      price: isVariant && variants?.length > 0 ? variants[0].price : price,
      stock:
        isVariant && variants?.length > 0
          ? variants?.reduce(
              (acc: number, variant: { stock: number }) =>
                acc + Number(variant.stock),
              0,
            )
          : stock,
    };

    const result = await createProductService(product);

    res.status(200).json({
      success: true,
      message: "Product add successfully",
      data: result,
    });
  } catch (error) {
    next(error);
    if (thumbnail) deleteFile(`./uploads/product/${thumbnail}`);
    galleries.forEach((gallery: string) =>
      deleteFile(`./uploads/product/${gallery}`),
    );
  }
});

export const getAllProductController = catchAsync(async (req, res) => {
  const { meta, data } = await getAllProductService(req.query);

  res.status(200).json({
    success: true,
    message: "Product get successfully",
    meta,
    data,
  });
});

export const getAllShopProductController = catchAsync(async (req, res) => {
  const { meta, data } = await getAllShopProductService(req.query);

  res.status(200).json({
    success: true,
    message: "Product get successfully",
    meta,
    data,
  });
});

export const getByIdProductController = catchAsync(async (req, res) => {
  const result = await getByIdProductService(req.params.id);
  if (!result) throw new AppError(httpStatus.NOT_FOUND, "Product not found");

  res.status(200).json({
    success: true,
    message: "Product get successfully",
    data: result,
  });
});

export const getBySlugProductController = catchAsync(async (req, res) => {
  const result = await getBySlugProductService(req.params.slug);

  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Product not found");
  }

  const userAgent = req.headers["user-agent"] || "";
  const isBot =
    /facebookexternalhit|Twitterbot|LinkedInBot|WhatsApp|Slackbot|TelegramBot|Pinterest|Discordbot/i.test(
      userAgent,
    );

  if (isBot) {
    const escapeHtml = (str = "") =>
      String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

    const stripHtml = (html = "") =>
      String(html)
        .replace(/<[^>]*>/g, "")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/\s+/g, " ")
        .trim();

    const title = escapeHtml(result?.title || "Product");
    const description = escapeHtml(stripHtml(result.description).slice(0, 150));

    const image = result.thumbnail?.startsWith("http")
      ? result.thumbnail
      : `${process.env.BACKEND_URL}${result.thumbnail}`;
    const url = `${process.env.BACKEND_URL}/product/${result.slug}`;

    const html = `<!DOCTYPE html>
              <html lang="en">
              <head>
                <meta charset="UTF-8" />
                <title>${title}</title>
                <meta property="og:type" content="product" />
                <meta property="og:title" content="${title}" />
                <meta property="og:description" content="${description}" />
                <meta property="og:image" content="${image}" />
                <meta property="og:url" content="${url}" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="${title}" />
                <meta name="twitter:description" content="${description}" />
                <meta name="twitter:image" content="${image}" />
                ${
                  result.price
                    ? `<meta property="product:price:amount" content="${result.price}" />
                <meta property="product:price:currency" content="BDT" />`
                    : ""
                }
              </head>
              <body>
                <h1>${title}</h1>
                <p>${description}</p>
                <img src="${image}" alt="${title}" />
              </body>
              </html>`;

    res.set("Content-Type", "text/html");
    res.status(200).send(html);
    return;
  }

  res.status(200).json({
    success: true,
    message: "Product get successfully",
    data: result,
  });
});

export const updateProductController = catchAsync(async (req, res, next) => {
  const files = req.files as { [fieldname: string]: Express.Multer.File[] };
  const thumbnail = files?.thumbnail ? files?.thumbnail[0].filename : null;

  const newGalleries = files?.gallery
    ? files.gallery.map((f) => f.filename)
    : [];

  try {
    const isExits = await Product.findById(req.params.id);
    if (!isExits) throw new AppError(httpStatus.NOT_FOUND, "Product not found");

    const { title, price, isVariant, variants, stock, galleriesUrl } = req.body;

    const product = {
      ...req?.body,
      slug: makeSlug(title),
      thumbnail: thumbnail ? `/product/${thumbnail}` : isExits?.thumbnail,
      variants: isVariant ? variants : [],
      price: isVariant && variants?.length > 0 ? variants[0].price : price,
      stock:
        isVariant && variants?.length > 0
          ? variants?.reduce(
              (acc: number, variant: { stock: string }) =>
                acc + Number(variant.stock),
              0,
            )
          : stock,
    };

    let finalGalleries: string[] = [];

    if (newGalleries?.length > 0) {
      const newImages = newGalleries.map(
        (gallery: string) => `/product/${gallery}`,
      );

      finalGalleries.push(...finalGalleries, ...newImages);
    }

    if (isExits?.galleries) {
      const filterImages = isExits?.galleries?.filter((gallery: string) =>
        galleriesUrl?.includes(gallery),
      );

      finalGalleries = [...filterImages, ...finalGalleries];
    }

    product.galleries = finalGalleries;

    const result = await updateProductService(req.params.id, product);

    res.status(200).json({
      success: true,
      message: "Product update successfully",
      data: result,
    });

    if (result) {
      if (thumbnail && isExits?.thumbnail) {
        deleteFile(`./uploads/${isExits?.thumbnail}`);
      }

      if (galleriesUrl && isExits?.galleries) {
        const deletedImages = isExits?.galleries?.filter(
          (gallery) => !galleriesUrl?.includes(gallery),
        );

        deletedImages?.forEach((image) => {
          deleteFile(`./uploads/${image}`);
        });
      }

      if (!galleriesUrl && (isExits?.galleries?.length ?? 0) > 0) {
        isExits?.galleries?.forEach((image) => {
          deleteFile(`./uploads/${image}`);
        });
      }
    }
  } catch (error) {
    next(error);
    if (newGalleries?.length > 0) {
      newGalleries?.forEach((gallery: string) => {
        deleteFile(`./uploads/product/${gallery}`);
      });
    }
    if (thumbnail) {
      deleteFile(`./uploads/product/${thumbnail}`);
    }
  }
});

export const deleteProductController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteProductService(id);

  res.status(200).json({
    success: true,
    message: "Product deleted successfully",
  });
});

export const trueProductIsShowController = catchAsync(async (req, res) => {
  const result = await trueProductIsShowService(req.params.id);

  res.status(200).json({
    success: true,
    message: "Product update successfully",
    data: result,
  });
});

export const updateProductFeatureController = catchAsync(async (req, res) => {
  const result = await updateProductFeatureService(req.params.id);

  res.status(200).json({
    success: true,
    message: "Product feature update successfully",
    data: result,
  });
});

export const updateProductActiveController = catchAsync(async (req, res) => {
  const result = await updateProductActiveService(req.params.id);

  res.status(200).json({
    success: true,
    message: "Product active status update successfully",
    data: result,
  });
});
