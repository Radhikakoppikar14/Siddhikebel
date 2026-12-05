import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { BrandServicesSection } from '../components/BrandServicesSection';
import { WhyBrands } from '../components/WhyBrands';
import { ProductItem } from '../data/siddhiData';

interface ProductsPageProps {
  selectedBrandId: string;
  onSelectBrand: (brandId: string) => void;
  onOpenSpecs: (product: ProductItem) => void;
  onGoToContact: (productName?: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ onGoToContact }) => {
  return (
    <div>
      <PageHeader
        title="Products"
        breadcrumb="Products"
        category="Siddhi Kabel Corporation Private Limited"
        bgImage="/images/products-banner.webp"
        overlay={false}
      />

      <BrandServicesSection onOpenRfq={onGoToContact} />

      <WhyBrands />
    </div>
  );
};