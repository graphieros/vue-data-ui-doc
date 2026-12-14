<script setup>
import { ref, computed } from "vue";
import { useMainStore } from "../stores";
import BaseCard from "./BaseCard.vue";

const store = useMainStore();
const isDarkMode = computed(() => store.isDarkMode);

const G = `<span class="text-app-green-dark dark:text-app-green">`;

const headline = ref({
    en: `${G}Save hours of work</span> with smart digital tools`,
    fr: `${G}Gagnez des heures de travail</span> avec des outils numériques intelligents`,
    pt: `${G}Economize horas de trabalho</span> com ferramentas digitais inteligentes`,
    de: `${G}Spare Stunden an Arbeit</span> mit smarten digitalen Tools`,
    zh: `使用智能数字工具，${G}节省数小时工作</span>`,
    ja: `${G}作業時間を大幅に節約</span>できるスマートデジタルツール`,
    es: `${G}Ahorra horas de trabajo</span> con herramientas digitales inteligentes`,
    ko: `스마트 디지털 도구로 ${G}작업 시간을 절약하세요</span>`,
    ar: `${G}وفّر ساعات من العمل</span> باستخدام الأدوات الرقمية الذكية`,
});

const description = ref({
    en: `Stop wasting time with complex setups. Get instant access to production-ready tools that creators, designers, and developers trust: extract data with smart patterns, generate QR codes, convert currencies, transform CSV data, encode Base64, generate UUIDs, check your IP, calculate subnets, create patterns — ${G}all in seconds, completely free.</span>`,
    fr: `Ne perdez plus de temps avec des configurations complexes. Accédez instantanément à des outils prêts pour la production que les créateurs, designers et développeurs utilisent : extrayez des données avec des modèles intelligents, générez des QR codes, convertissez des devises, transformez des données CSV, encodez en Base64, générez des UUID, vérifiez votre IP, calculez des sous-réseaux, créez des modèles — ${G}tout en quelques secondes, entièrement gratuit.</span>`,
    pt: `Pare de perder tempo com configurações complexas. Tenha acesso instantâneo a ferramentas prontas para produção em que criadores, designers e desenvolvedores confiam: extraia dados com padrões inteligentes, gere códigos QR, converta moedas, transforme dados CSV, codifique em Base64, gere UUIDs, verifique seu IP, calcule sub-redes, crie padrões — ${G}tudo em segundos, totalmente grátis.</span>`,
    de: `Verschwende keine Zeit mehr mit komplexen Setups. Erhalte sofortigen Zugriff auf produktreife Tools, denen Kreative, Designer und Entwickler vertrauen: Extrahiere Daten mit intelligenten Mustern, generiere QR-Codes, konvertiere Währungen, transformiere CSV-Daten, kodiere Base64, generiere UUIDs, prüfe deine IP, berechne Subnetze, erstelle Muster — ${G}alles in Sekunden, komplett kostenlos.</span>`,
    zh: `不要再浪费时间在复杂的设置上。即刻获取创作者、设计师和开发人员都信赖的可直接投入生产的工具：提取数据、生成二维码、转换货币、处理CSV数据、编码Base64、生成UUID、检查IP、计算子网、创建模式 — ${G}全部只需几秒，完全免费。</span>`,
    ja: `複雑なセットアップに時間を無駄にしないでください。クリエイター、デザイナー、開発者に信頼される本番環境対応ツールにすぐアクセス：スマートなパターンでデータを抽出、QRコードを生成、通貨を変換、CSVデータを変換、Base64をエンコード、UUIDを生成、IPを確認、サブネットを計算、パターンを作成 — ${G}すべて数秒で、完全無料です。</span>`,
    es: `Deja de perder tiempo con configuraciones complejas. Obtén acceso instantáneo a herramientas listas para producción en las que confían creadores, diseñadores y desarrolladores: extrae datos con patrones inteligentes, genera códigos QR, convierte monedas, transforma datos CSV, codifica en Base64, genera UUIDs, verifica tu IP, calcula subredes, crea patrones — ${G}todo en segundos, completamente gratis.</span>`,
    ko: `복잡한 설정에 시간을 낭비하지 마세요. 크리에이터, 디자이너, 개발자가 신뢰하는 프로덕션 준비 완료 도구에 즉시 액세스하세요: 스마트 패턴으로 데이터 추출, QR 코드 생성, 통화 변환, CSV 데이터 변환, Base64 인코딩, UUID 생성, IP 확인, 서브넷 계산, 패턴 생성 — ${G}모두 몇 초 만에, 완전히 무료.</span>`,
    ar: `توقف عن إضاعة الوقت في الإعدادات المعقدة. احصل فوراً على أدوات جاهزة للإنتاج يثق بها المبدعون والمصممون والمطورون: استخرج البيانات باستخدام أنماط ذكية، أنشئ رموز QR، حوّل العملات، عالج بيانات CSV، شفّر Base64، أنشئ UUID، تحقق من عنوان IP الخاص بك، احسب الشبكات الفرعية، أنشئ أنماطاً — ${G}كل ذلك في ثوانٍ معدودة، مجاناً بالكامل.</span>`,
});

const fncsyIntro = ref({
    en: "Check out awesome free tools provided by our friends at :",
    fr: "Découvrez des outils gratuits incroyables proposés par nos amis chez :",
    pt: "Confira ferramentas gratuitas incríveis oferecidas por nossos amigos em :",
    de: "Schauen Sie sich tolle kostenlose Tools an, bereitgestellt von unseren Freunden bei :",
    zh: "来看看我们朋友提供的精彩免费工具：",
    ja: "私たちの仲間が提供する素晴らしい無料ツールをご覧ください",
    es: "Descubre increíbles herramientas gratuitas proporcionadas por nuestros amigos en :",
    ko: "우리 친구들이 제공하는 멋진 무료 도구를 확인하세요 :",
    ar: "اطّلع على أدوات مجانية رائعة مقدمة من أصدقائنا في :",
});

const freeProductionReady = ref({
    en: "Free production-ready tools",
    fr: "Outils gratuits prêts pour la production",
    pt: "Ferramentas gratuitas prontas para produção",
    de: "Kostenlose produktionsreife Tools",
    zh: "免费生产级工具",
    ja: "無料の本番環境対応ツール",
    es: "Herramientas gratuitas listas para producción",
    ko: "무료 프로덕션급 도구",
    ar: "أدوات مجانية جاهزة للإنتاج",
});

const personas = ref({
    en: "Fake Persona Generator",
    fr: "Générateur de faux profils",
    pt: "Gerador de personas fictícias",
    de: "Fake-Persona-Generator",
    zh: "虚拟人物生成器",
    ja: "架空ペルソナ生成ツール",
    es: "Generador de personas ficticias",
    ko: "가상 인물 생성기",
    ar: "مولّد الشخصيات الوهمية",
});

const qrCode = ref({
    en: "QR Code Generator",
    fr: "Générateur de QR codes",
    pt: "Gerador de códigos QR",
    de: "QR-Code-Generator",
    zh: "二维码生成器",
    ja: "QRコード生成ツール",
    es: "Generador de códigos QR",
    ko: "QR 코드 생성기",
    ar: "مولّد رموز QR",
});

const cpf = ref({
    en: "CPF Generator",
    fr: "Générateur de CPF",
    pt: "Gerador de CPF",
    de: "CPF-Generator",
    zh: "CPF 生成器",
    ja: "CPF 生成ツール",
    es: "Generador de CPF",
    ko: "CPF 생성기",
    ar: "مولّد أرقام CPF",
});

const soMuchMore = ref({
    en: "...and so much more!",
    fr: "…et bien plus encore !",
    pt: "…e muito mais!",
    de: "…und vieles mehr!",
    zh: "……还有更多功能！",
    ja: "……そして、まだまだあります！",
    es: "¡…y mucho más!",
    ko: "…그리고 더 많은 기능!",
    ar: "…والمزيد من المزايا!",
});

const tools = computed(() => [
    {
        href: "https://fncsy.com/fake-personas",
        icon: "👤",
        label: personas.value[store.lang],
    },
    {
        href: "https://fncsy.com/qr-code",
        icon: "🔳",
        label: qrCode.value[store.lang],
    },
    {
        href: "https://fncsy.com/cpf-generator",
        icon: "🪪",
        label: cpf.value[store.lang],
    },
]);
</script>

<template>
    <div class="mx-auto w-full min-w-0 max-w-[1000px] px-4 sm:px-20" dir="auto">
        <a href="https://fncsy.com" target="_blank" rel="noopener">
            <div
                class="mt-8 w-full max-w-[800px] text-sm sm:text-[18px] font-inter-bold sm:ps-4 mb-3 sm:mb-4 text-[#4A4A4A] dark:text-[#CCCCCC] flex flex-row gap-3 sm:gap-4 items-start sm:items-center"
            >
                <div class="w-[24px] h-[24px] shrink-0">
                    <VueUiIcon
                        name="externalLink"
                        :stroke="isDarkMode ? '#6A6A6A' : '#8A8A8A'"
                    />
                </div>
                <span>{{ fncsyIntro[store.lang] }}</span>
            </div>
        </a>

        <BaseCard type="dark" padding="p-4 sm:p-6">
            <a
                href="https://fncsy.com"
                target="_blank"
                rel="noopener"
                class="flex flex-row items-center gap-3 sm:gap-4 w-fit"
            >
                <img
                    loading="lazy"
                    decoding="async"
                    src="../assets/fncsy-logo.webp"
                    alt="Fncsy logo"
                    width="56"
                    height="56"
                    class="w-12 h-12 sm:w-14 sm:h-14 shrink-0"
                />
                <div class="flex flex-col min-w-0">
                    <code
                        class="text-app-green-dark dark:text-app-green text-[28px] sm:text-[32px] leading-none"
                        >FNCSY</code
                    >
                    <span
                        class="font-inter-medium text-gray-500 text-xs sm:text-sm mt-1"
                    >
                        {{ freeProductionReady[store.lang] }}
                    </span>
                </div>
            </a>

            <a
                href="https://fncsy.com"
                target="_blank"
                rel="noopener"
                class="block mt-5"
            >
                <p
                    class="font-inter-bold text-lg sm:text-xl leading-snug text-[#2A2A2A] dark:text-[#E0E0E0]"
                    v-html="headline[store.lang]"
                />
                <p
                    class="font-inter-medium mt-2 text-sm sm:text-base leading-relaxed text-[#5A5A5A] dark:text-[#AAAAAA] max-w-[75ch]"
                    v-html="description[store.lang]"
                />
            </a>

            <ul class="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mt-5">
                <li v-for="tool in tools" :key="tool.href" class="min-w-0">
                    <a
                        :href="tool.href"
                        target="_blank"
                        rel="noopener"
                        class="h-full flex flex-row items-center gap-3 rounded-xl px-3 py-2.5 bg-gray-100 dark:bg-[#2E2E2E] border border-gray-300 dark:border-[#3A3A3A] hover:border-app-green-dark dark:hover:border-app-green transition-colors"
                    >
                        <span class="text-2xl shrink-0" aria-hidden="true">{{
                            tool.icon
                        }}</span>
                        <span
                            class="font-inter-medium text-sm leading-tight text-[#2A2A2A] dark:text-[#DDDDDD] min-w-0 break-words"
                        >
                            {{ tool.label }}
                        </span>
                    </a>
                </li>
            </ul>

            <a
                href="https://fncsy.com/tools"
                target="_blank"
                rel="noopener"
                class="inline-block mt-4 text-sm font-inter-medium text-app-green-dark dark:text-app-green hover:underline"
            >
                {{ soMuchMore[store.lang] }}
            </a>
        </BaseCard>
    </div>
</template>
