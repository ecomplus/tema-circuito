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
 * Vermelho profundo com ciano. O vermelho é o código que o varejo de eletro
 * brasileiro já usa para preço e oferta; o ciano conversa com a luz azul das
 * fotos de placa e de bancada, que é a direção visual desta variante (ver
 * README — foto de eletrodoméstico real quase sempre traz logo de terceiro,
 * então o catálogo é representado por componente e serviço).
 *
 * TODO: validar — este nicho ainda NÃO tem marca em
 * `www.e-com.plus/src/config/brands.ts` nem página de segmento. A paleta é
 * proposta, não veio de levantamento de temas campeões do nicho.
 */
const themeOptions = {
  generalIconSets: [iRemix],
  baseColor: {
    50: '#f8f8f9',
    100: '#eeeff1',
    200: '#dde0e3',
    300: '#c0c5cb',
    400: '#979ea7',
    500: '#747c86',
    600: '#5c636c',
    700: '#4a5058',
    800: '#383d43',
    900: '#22262b',
    950: '#131518',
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
