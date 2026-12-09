import { I18nRoot } from "@expertcont/i18n/I18nRoot";
import { Footer } from "@expertcont/ui";
import type { Locale } from "@expertcont/i18n";
import { openCookieSettings } from "../lib/analytics";

interface Props {
  locale: Locale;
  address: string;
  phone: string;
  email: string;
  dataProtectionUrl: string;
}

export default function FooterIsland({ locale, address, phone, email, dataProtectionUrl }: Props) {
  return (
    <I18nRoot locale={locale}>
      <Footer
        locale={locale}
        address={address}
        phone={phone}
        email={email}
        dataProtectionUrl={dataProtectionUrl}
        onCookieSettings={openCookieSettings}
      />
    </I18nRoot>
  );
}
