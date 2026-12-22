import { lang } from '@/lib/lang';
import { useT } from '@/i18n';

/** 영어 ↔ 한국어. 지금 언어가 아니라 바꿀 언어를 보여줌 */
export default function LangToggle() {
  const t = useT();
  return (
    <button className="lang-toggle" type="button" aria-label={t.langToggle.label} onClick={lang.toggle}>
      {t.langToggle.short}
    </button>
  );
}
