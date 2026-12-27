import { ProductKindPicker } from "@/components/onboarding/ProductKindPicker";
import { StarterCategoryPicker } from "@/components/onboarding/StarterCategoryPicker";
import type { KindsChoice } from "@/lib/product-kinds";
import type { OnboardingErrors, OnboardingValues } from "@/lib/onboarding";
import type { StoreCategoryChoice } from "@/lib/types";

// Step 2, "Products" (17.36): what the vendor sells, then the categories
// their store starts with. The preview beside it changes with every tick.

type ProductsStepProps = {
  values: OnboardingValues;
  errors: OnboardingErrors;
  onKindsChange: (kinds: KindsChoice) => void;
  onCategoriesChange: (categories: StoreCategoryChoice[]) => void;
};

export function ProductsStep({
  values,
  errors,
  onKindsChange,
  onCategoriesChange,
}: ProductsStepProps) {
  const kinds: KindsChoice = { category: values.category, sells: values.sells };

  return (
    <div>
      <ProductKindPicker value={kinds} onChange={onKindsChange} error={errors.sells} />

      {values.sells.length > 0 && (
        <div className="mt-7 border-t border-border pt-6">
          <StarterCategoryPicker
            kinds={kinds}
            categories={values.storeCategories}
            onChange={onCategoriesChange}
          />
        </div>
      )}
    </div>
  );
}
