import { fileURLToPath } from 'node:url';
// Ícones: neutro e tecnológico, não disputa atenção com a ficha técnica.
import { icons as iRemix } from '@iconify-json/ri';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
process.env.STOREFRONT_BASE_DIR = __dirname;

// eslint-disable-next-line import/first
import { genTailwindConfig } from '@cloudcommerce/storefront/config/storefront.tailwind.mjs';

/*
 * Tema da variante "Circuito" (eletro, áudio e informática).
 *
 * As cores de marca (primary/secondary) NÃO vêm daqui: são lidas de
 * `content/settings.json` pelo próprio `genTailwindConfig`, para continuarem
 * editáveis pelo CMS. Aqui fica só o que o CMS não expõe.
 *
 * Vermelho com ciano. O vermelho é o código que o varejo de eletro brasileiro
 * já usa para preço e oferta; o ciano conversa com a luz azul das fotos de
 * placa e de bancada, que é a direção visual desta variante (ver README —
 * foto de eletrodoméstico real quase sempre traz logo de terceiro, então o
 * catálogo é representado por componente e serviço).
 *
 * ── TEMA ESCURO ──────────────────────────────────────────────────────────
 * Esta é a única das lojas de demonstração em fundo escuro, e é de propósito:
 * o varejo de eletro/hardware brasileiro é escuro por convenção (Kabum,
 * Pichau, Terabyte), e sem isso a variante ficava indistinguível da Bitola —
 * as duas herdavam o mesmo header, a mesma densidade e uma display condensada
 * em caixa alta que, de longe, lê igual.
 *
 * A escala `base` abaixo está INVERTIDA em relação ao padrão: `base-50` é a
 * superfície mais escura e `base-900` o texto mais claro. Vale a pena entender
 * por quê antes de mexer.
 *
 * O pacote `@cloudcommerce/storefront` não usa `bg-white` em lugar nenhum —
 * tudo passa por `theme('colors.base.*')` e pela variável `--c-background`.
 * Isso quer dizer que inverter a rampa aqui é suficiente para que TODO o
 * componente do pacote (formulário, prosa, borda, texto secundário) nasça
 * correto no escuro, sem uma única regra de exceção. As poucas ocorrências de
 * `bg-white` que existem estão nos componentes copiados do starter para
 * `src/components/`, e são neutralizadas de uma vez em `assets/style.css`.
 *
 * Consequência prática: `bg-base-900` NÃO é mais "barra escura", virou quase
 * branco. Onde a variante queria uma faixa escura, agora usa `bg-base-50`.
 */
const themeOptions = {
  generalIconSets: [iRemix],
  // Grafite de leve viés azul: neutro puro no escuro fica esverdeado ao lado
  // do ciano da marca.
  baseColor: {
    50: '#10161f',
    100: '#161d28',
    200: '#212a38',
    300: '#2d3849',
    400: '#465469',
    500: '#6b7a92',
    600: '#8996ab',
    700: '#a7b2c4',
    800: '#c6cedb',
    900: '#e4e9f1',
    950: '#f4f7fb',
  },
};

const tailwindConfig = genTailwindConfig(themeOptions);

tailwindConfig.theme.extend.borderRadius = {
  ...tailwindConfig.theme.extend.borderRadius,
  DEFAULT: '0.25rem',
};

export default {
  ...tailwindConfig,
  themeOptions,
};
