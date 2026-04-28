import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import {
  useGetProductByIdQuery,
  useUpdateProductMutation,
} from "@/redux/features/product/productApi";
import toast from "react-hot-toast";
import Galleries from "@/components/modules/admin/Product/Galleries";
import ProductInfo from "@/components/modules/admin/Product/ProductInfo";
import PriceDiscount from "@/components/modules/admin/Product/PriceDiscount";
import Variants, {
  type IVariant,
} from "@/components/modules/admin/Product/Variants";
import Featured from "@/components/modules/admin/Product/Featured";
import Details from "@/components/modules/admin/Product/Details";
import type { TResponse } from "@/interface/globalInterface";
import ImageUploader from "@/components/shared/ImageUploader/ImageUploader";
import { BsArrowLeft } from "react-icons/bs";
import BackOrderable from "@/components/modules/admin/Product/BackOrderable";
import Barcode from "react-barcode";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [galleries, setGalleries] = useState<{ name: string; file: File }[]>(
    []
  );
  const [galleriesUrl, setGalleriesUrl] = useState<string[]>([]);

  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [subCategoryId, setSubCategoryId] = useState<string | null>(null);
  const [subSubCategoryId, setSubSubCategoryId] = useState<string | null>(null);
  const [brand, setBrand] = useState<string | null>(null);

  const [price, setPrice] = useState<number>(0);
  const [purchasePrice, setPurchasePrice] = useState<number>(0);
  const [wholesalePrice, setWholesalePrice] = useState<number>(0);
  const [stock, setStock] = useState<number>(0);
  const [discount, setDiscount] = useState<number>(0);
  const [discountType, setDiscountType] = useState<'flat' | 'percentage'>('flat');

  const [featured, setFeatured] = useState(false);
  const [isBackOrderable, setIsBackOrderable] = useState(false);
  const [barcode, setBarcode] = useState<string | null>(null);
  const [details, setDetails] = useState("");

  const [isVariant, setIsVariant] = useState(false);
  const [variants, setVariants] = useState<IVariant[]>([]);

  const { data } = useGetProductByIdQuery(id);
  const product = data?.data;

  const generateBarcode = () => {
    const code = Math.floor(
      100000000000 + Math.random() * 900000000000
    ).toString();
    setBarcode(code);
  };

  useEffect(() => {
    if (isVariant && variants.length > 0) {
      setPrice(Number(variants[0]?.price) || 0);
      setStock(
        variants.reduce((acc, variant) => acc + (Number(variant.stock) || 0), 0)
      );
    } else {
      setPrice(product?.price);
      setStock(product?.stock);
    }
  }, [isVariant, variants, product]);

  useEffect(() => {
    if (product) {
      setGalleriesUrl(product?.galleries);
      setTitle(product?.title);
      setCategoryId(product?.category?._id);
      setSubCategoryId(product?.subCategory?._id);
      setSubSubCategoryId(product?.subSubCategory?._id);
      setBrand(product?.brand);
      setPrice(product?.price);
      setPurchasePrice(product?.purchasePrice);
      setWholesalePrice(product?.wholesalePrice);
      setStock(product?.stock);
      setDiscount(product?.discount);
      setDiscountType(product?.discountType || 'flat');
      setFeatured(product?.featured);
      setDetails(product?.description);
      setIsVariant(product?.isVariant);
      setVariants(product?.variants || []);
      setIsBackOrderable(product?.isBackOrderable || false);
      setBarcode(product?.barcode || null);
    }
  }, [product]);

  const [updateProduct, { isLoading }] = useUpdateProductMutation();
  const handleUpdateProduct = async (e: React.FormEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (!title) return toast.error("Title is required");
    if (!categoryId) return toast.error("Category is required");
    if (!price) return toast.error("Price is required");
    if (!stock) return toast.error("Stock is required");
    if (!details) return toast.error("Description is required");

    if (isVariant && variants.length === 0) {
      return toast.error("At least one variant is required");
    }

    const data = {
      title,
      category: categoryId,
      subCategory: subCategoryId,
      subSubCategory: subSubCategoryId,
      brand,
      price,
      purchasePrice,
      wholesalePrice,
      stock,
      discount,
      discountType,
      isFeatured: featured,
      description: details,
      barcode,
      isBackOrderable,
      isVariant,
      variants,
      galleriesUrl,
    };

    const formData = new FormData();
    if (thumbnail) formData.append("thumbnail", thumbnail);
    if (galleries?.length > 0)
      galleries.forEach((gallery) => formData.append("gallery", gallery.file));
    formData.append("data", JSON.stringify(data));

    const res = (await updateProduct({ id, data: formData })) as TResponse;

    if (res?.data?.success) {
      toast.success("Product updated successfully");
      setThumbnail(null);
      setTitle("");
      setCategoryId("");
      setSubCategoryId("");
      setSubSubCategoryId("");
      setBrand("");
      setDiscount(0);
      setPrice(0);
      setPurchasePrice(0);
      setWholesalePrice(0);
      setStock(0);
      setFeatured(false);
      setVariants([]);
      setDetails("");
      setGalleriesUrl([]);
      navigate("/admin/product/all");
    } else {
      toast.error(
        Array.isArray(res?.error?.data?.error) &&
          res?.error?.data?.error.length > 0
          ? `${res?.error?.data?.error[0]?.path || ""} ${res?.error?.data?.error[0]?.message || ""
            }`.trim()
          : res?.error?.data?.message || "Failed to add product"
      );
      console.log(res);
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 rounded shadow-lg flex justify-between items-center">
        <h2 className="font-medium">Edit Product</h2>
        <div>
          <Link to="/admin/product/all" className="primary_btn">
            <BsArrowLeft /> Back
          </Link>
        </div>
      </div>

      <div className="bg-base-100 p-4 rounded shadow-lg mt-1">
        <div className="grid sm:grid-cols-3 gap-4">
          <ImageUploader
            label="Thumbnail *"
            value={thumbnail}
            onChange={setThumbnail}
            maxSize={1}
            existImage={product?.thumbnail as string}
            labelSmall="Size: 220px * 320px"
          />

          <div className="sm:col-span-2">
            <Galleries
              galleries={galleries}
              setGalleries={setGalleries}
              galleriesUrl={galleriesUrl}
              setGalleriesUrl={setGalleriesUrl}
            />
          </div>
        </div>

        <div className="form_group mt-3">
          <ProductInfo
            title={title}
            setTitle={setTitle}
            categoryId={categoryId}
            setCategoryId={setCategoryId}
            subCategoryId={subCategoryId}
            setSubCategoryId={setSubCategoryId}
            subSubCategoryId={subSubCategoryId}
            setSubSubCategoryId={setSubSubCategoryId}
            brand={brand}
            setBrand={setBrand}
          />

          <PriceDiscount
            price={price}
            setPrice={setPrice}
            discount={discount}
            setDiscount={setDiscount}
            stock={stock}
            setStock={setStock}
            isVariant={isVariant}
            purchasePrice={purchasePrice}
            setPurchasePrice={setPurchasePrice}
            wholesalePrice={wholesalePrice}
            setWholesalePrice={setWholesalePrice}
            discountType={discountType}
            setDiscountType={setDiscountType}
          />

          <div className="mt-3 border rounded p-3">
            <label>Barcode</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                name="barcode"
                value={barcode || ""}
                onChange={(e) => setBarcode(e.target.value)}
                placeholder="Enter barcode or generate one"
              />
              <button
                type="button"
                onClick={generateBarcode}
                className="rounded bg-primary px-3 py-1 text-base-100"
              >
                Generate
              </button>
            </div>

            {barcode && (
              <div className="mt-2">
                <p className="text-xs text-neutral">Preview:</p>
                <div className="max-w-xs overflow-auto bg-base-100 p-2">
                  <Barcode value={barcode} format="CODE128" height={50} />
                </div>
              </div>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Featured featured={featured} setFeatured={setFeatured} />
            <BackOrderable
              isBackOrderable={isBackOrderable}
              setIsBackOrderable={setIsBackOrderable}
            />
          </div>

          <Variants
            isVariant={isVariant}
            setIsVariant={setIsVariant}
            variants={variants}
            setVariants={setVariants}
          />
          <Featured featured={featured} setFeatured={setFeatured} />

          <Details details={details} setDetails={setDetails} />

          <div className="mt-6">
            <button
              onClick={handleUpdateProduct}
              type="submit"
              disabled={isLoading}
              className="rounded bg-primary px-10 py-2 text-base-100"
            >
              {isLoading ? "Loading..." : "Update Product"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
