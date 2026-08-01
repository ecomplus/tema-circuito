# Circuito — loja demo do nicho de eletrônicos

Cópia do starter [`ecomplus/store`](https://github.com/ecomplus/store)
tematizada para **eletro, áudio e informática**. Eletrodoméstico é a 2ª
categoria em faturamento do e-commerce brasileiro e telefonia a 4ª.

> **Este nicho ainda não existe no site institucional.** Não há marca em
> `src/config/brands.ts` nem página em `/segmentos/`. O posicionamento foi
> **proposto**, não portado. Nome, logo e domínio são placeholders.

## ⚠️ A ressalva comercial

É a categoria **mais dominada por marketplace e pelos grandes do varejo**.
Margem apertada e disputa de preço direta. Uma loja independente não ganha aqui
por preço.

Ganha por três coisas que o marketplace faz mal — e é sobre elas, não sobre
desconto, que a seção de nicho inteira foi construída:

1. **Voltagem.** A dor mais brasileira do setor. Comprar 220V para uma casa
   127V é prejuízo imediato, e é o erro que o marketplace mais deixa passar.
   Declarar antes do carrinho é diferencial real, não firula.
2. **Assistência autorizada.** Quando queima, o marketplace some. Rede de
   assistência informada com endereço vale mais que 5% de desconto.
3. **Ficha técnica comparável.** Especificação normalizada lado a lado, em vez
   de descrição copiada do fabricante.

Lojas do setor já na base: **Aolar** (eletroeletrônicos e refrigeração),
**Eletrogel** (refrigeração, 45 anos), **Netfiltros** (purificação de água),
**iSensat** (receptores de TV), **Quality Áudio** (áudio high end), **eFacini**.

## Nota sobre a direção visual

**Foto de eletrodoméstico real quase sempre traz logo de terceiro legível.**
Durante a montagem foram descartadas imagens com **Miele**, **Bosch**,
**Zanussi**, **Panasonic** e **ThinkPad** visíveis — pelo mesmo critério que
derrubou fotos de cosméticos com marca aparente nas variantes anteriores.

Por isso o catálogo é representado por **componente e bancada de serviço**, e
não por produto de vitrine. Além de resolver o problema de marca, casa melhor
com o posicionamento: esta loja vende especificação e conserto, não aspiração.

A única marca legível que sobrou é a de um tapete de bancada de reparo
(`hero-assistencia`), que não compete com nenhuma categoria vendida pela loja.

## O que foi customizado em relação ao starter

| Arquivo | O que mudou |
|---|---|
| `functions/ssr/content/settings.json` | Nome, descrição, domínio, logo/ícone, `primaryColor` vermelho profundo + `secondaryColor` ciano, 10% no Pix, 12x sem juros, frete grátis a partir de R$ 599 |
| `functions/ssr/tailwind.config.js` | Escala neutra cinza-azulada, canto discreto |
| `functions/ssr/content/layout.json` | Pitch bar (Pix/parcelamento, voltagem, frete), submenu alfabético, rodapé com "Departamentos", `ogImage` |
| `functions/ssr/content/pages/home.json` | Hero de 2 slides, 3 vitrines, grade de 3 banners e a seção de nicho |
| `functions/ssr/src/sections/NichoEletronicosSection.astro` | **Novo.** Seletor de voltagem em destaque, comparador de ficha técnica, garantia/assistência e preço à vista |
| `functions/ssr/src/sections/_Sections.astro` | Registro da seção `c:nicho-eletronicos` |
| `functions/ssr/content/extra-pages/` | Contato, trocas + garantia (voltagem errada, garantia legal somada à do fabricante, avaria no transporte) e termos em PT-BR |
| `functions/ssr/public/img/uploads/` | Banners do Unsplash; imagens do starter removidas. Créditos em `CREDITOS.md` |

## Por que a seção de nicho é um componente, e não HTML no CMS

O UnoCSS/Tailwind desta stack varre apenas `./src/**` — classe utilitária
escrita dentro de `content/pages/*.json` (seção `custom-html`) não gera CSS. Por
isso a vitrine do nicho é um `.astro` em `src/sections/`, registrado pela
convenção `c:` que o `_Sections.astro` já previa.

## Rodando

```bash
npm i
npm run dev     # http://localhost:3000
npm run build
```

O catálogo é remoto: sem uma loja E-Com Plus configurada (`npm run setup`), as
vitrines de produto vêm vazias — o hero, os banners e a seção de nicho
renderizam normalmente.

## Pendências conhecidas

- **O seletor de voltagem não filtra o catálogo** e **o comparador de ficha é
  maquete estática.** Os dois dependem de voltagem e especificações estarem
  cadastradas como atributo de produto. Está sinalizado em tela e no componente.
- A rede de assistência é copy: não há cadastro de assistências nem busca por
  cidade.
- Logo e ícone são wordmarks placeholder rasterizados.
- As rotas (`/s/audio`, `/p/voltagem`, `/p/garantia`…) só respondem depois que
  o catálogo e as páginas existirem.

---

Documentação do starter: [SETUP.pt-BR.md](./SETUP.pt-BR.md) ·
[Cloud Commerce](https://github.com/ecomplus/cloud-commerce)
