import Link from 'next/link';
import { CONTACT_EMAIL } from '@/config/site';
import { pageMetadata } from '@/lib/seo';
import { LegalShell } from '@/components/LegalShell';

const description =
  'How to have Aapastech delete personal data we received about you from LinkedIn, Facebook, Instagram, YouTube or Google, such as a comment on one of our posts.';

export const metadata = pageMetadata({ title: 'Deleting your data', description, path: '/data-deletion' });

export default function DataDeletionPage() {
  return (
    <LegalShell title="Deleting your data" path="/data-deletion" description={description} updated="8 December 2026">
      <p>
        This page explains how to have Aapastech delete personal data we received about you from LinkedIn, Facebook, Instagram, YouTube or Google, for example because you commented on one of our posts or reviewed one of our businesses.
      </p>
      <h2>The quickest way</h2>
      <p>Delete the comment or review on the platform. Our tool syncs once a day and removes its copy at the next sync.</p>
      <h2>Or ask us</h2>
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}?subject=Delete%20my%20data`}>{CONTACT_EMAIL}</a> with the subject &quot;Delete my data&quot; and tell us:
      </p>
      <ul>
        <li>which platform it was (LinkedIn, Facebook, Instagram, YouTube or Google), and</li>
        <li>your name or username there, or a link to your comment or review.</li>
      </ul>
      <p>
        We reply within 7 days and finish the deletion within 30 days, then confirm by email once it is done. We may ask you to confirm the request from the same account, but we will never ask for a password or an ID document.
      </p>
      <h2>If you connected one of our apps</h2>
      <p>
        If you signed in to any Aapastech product with Facebook or LinkedIn, you can stop us receiving any more data by disconnecting it in that product, or by removing it in the platform&apos;s settings (Facebook: Settings → Apps and websites; LinkedIn: Settings → Data privacy → Permitted services). To delete what we already have, ask us as above.
      </p>
      <p>
        Our full privacy notice is at <Link href="/privacy#social-accounts">aapastech.com/privacy</Link>.
      </p>
    </LegalShell>
  );
}
