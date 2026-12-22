import { lang } from '@/lib/lang';
import { useT } from '@/i18n';

/** 한국어 ↔ 영어 전환 버튼. 지금 언어가 아니라 바꿀 언어를 보여줌 */
export default function LangToggle() {
  const t = useT();
  return (
    <button className="lang-t" type="button" aria-label={t.langToggle.label} onClick={lang.toggle}>
      {t.langToggle.short}
    </button>
  );
}
