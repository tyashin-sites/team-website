import { Wordmark } from '@/components/ui';
import { getBrandKit } from '@/lib/brand-kit';

/** Brand-kit logo first, the drawn logotype as fallback. Header and footer both sit on light ground. */
export async function BrandMark() {
  const { logo } = await getBrandKit();
  if (!logo.light) return <Wordmark />;
  return <img src={logo.light} alt="Aapastech" className="block h-6 w-auto max-w-[11rem] object-contain" decoding="async" />;
}
