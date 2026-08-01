<!--
  Mega menu por HOVER — variante dos nichos de catálogo profundo.

  O submenu do starter usa `Popover` do Headless UI, que abre por CLIQUE. Aqui
  o nicho tem árvore de categorias de verdade (fixação > parafusos >
  sextavados), e navegar isso a cliques é lento: o comprador profissional
  varre o menu, não o opera.

  POR QUE NÃO FOI SÓ TROCAR O GATILHO DO POPOVER: o `PopoverButton` do starter
  fica dentro de um `<a href>`. Disparar `.click()` nele por hover borbulharia
  para a âncora e navegaria a página sozinho. Por isso esta variante controla
  a abertura com estado próprio e dispensa o Headless UI.

  Acessibilidade preservada: `focusin`/`focusout` abrem e fecham pelo teclado,
  e a âncora continua navegando no clique — quem não usa mouse não fica preso.
  O atraso no fechamento evita que o painel suma ao atravessar o vão entre o
  título e as colunas.
-->
<template>
  <div
    @mouseenter="abrir"
    @mouseleave="fecharComAtraso"
    @focusin="abrir"
    @focusout="fecharComAtraso"
  >
    <a :href="`/${categoryTree.slug}`" role="button">
      <slot name="button" v-bind="{ open: aberto }" />
    </a>

    <!--
      Este `div.relative` precisa vir DEPOIS da âncora e envolver só o painel.
      Se o `relative` for o mesmo wrapper do hover (que contém o título), o
      `top-3` passa a contar do topo do texto e o painel cobre os itens
      vizinhos do menu — foi exatamente o que aconteceu na primeira versão.
    -->
    <div class="relative">
      <Transition
        enter-active-class="transition duration-150 ease-out"
        enter-from-class="opacity-0 -translate-y-1"
        leave-active-class="transition duration-100 ease-in"
        leave-to-class="opacity-0"
      >
        <div
          v-if="aberto"
          class="absolute left-1/2 top-3 z-50 w-screen -translate-x-1/2 rounded-sm
          border border-base-200 bg-white px-6 py-4 text-base text-base-700 shadow-lg"
        :class="countMenuCols === 1 ? '!w-60'
          : countMenuCols === 2 ? 'max-w-sm'
          : countMenuCols === 3 ? 'max-w-md'
          : countMenuCols < 6 ? 'max-w-3xl' : 'max-w-5xl'"
      >
        <div class="flex w-full gap-6">
          <ul v-if="subcategoryLinks.length" class="flex-1">
            <li
              v-for="(subcategory, i) in subcategoryLinks"
              :key="`link-${i}`"
              :class="subcategoryLinks.length > 10 ? 'text-sm mb-1' : 'mb-2'"
            >
              <ALink :href="`/${subcategory.slug}`" class="hover:text-primary">
                <h3>{{ subcategory.name }}</h3>
              </ALink>
            </li>
          </ul>

          <div v-for="(subcategory, i) in subcategoryCols" :key="i" class="flex-1">
            <ALink :href="`/${subcategory.slug}`" class="hover:text-primary">
              <h3 class="font-brand text-sm font-bold uppercase tracking-wide">
                {{ subcategory.name }}
              </h3>
            </ALink>
            <ul class="mb-1.5 mt-2 space-y-1 text-sm text-base-600">
              <li v-for="(neta, ii) in subcategory.subcategories" :key="`${i}-${ii}`">
                <ALink :href="`/${neta.slug}`" class="hover:text-primary hover:underline">
                  <h3>{{ neta.name }}</h3>
                </ALink>
              </li>
            </ul>
          </div>

          <div
            v-if="categoryPicture"
            :class="countMenuCols === 2 ? 'basis-1/2'
              : countMenuCols < 5 ? 'basis-2/5' : 'basis-1/3'"
          >
            <AImg :picture="categoryPicture" class="ml-auto rounded-sm" />
          </div>
        </div>

        <ALink
          :href="`/${categoryTree.slug}`"
          class="mt-1 block text-xs leading-snug text-base-600 underline"
        >
          {{ $t.i19seeAll$1Category.replace('$1', categoryTree.name) }}
        </ALink>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  type Props as UseShopHeaderSubmenuProps,
  useShopHeaderSubmenu,
} from '@@sf/composables/use-shop-header-submenu';

export type Props = UseShopHeaderSubmenuProps
const props = defineProps<Props>();
const {
  categoryPicture,
  subcategoryLinks,
  subcategoryCols,
  countMenuCols,
} = useShopHeaderSubmenu(props);

const aberto = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

const abrir = () => {
  if (timer) clearTimeout(timer);
  aberto.value = true;
};
/* Atraso curto: sem ele o painel fecha ao cruzar o vão entre título e colunas. */
const fecharComAtraso = () => {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => { aberto.value = false; }, 180);
};
onBeforeUnmount(() => { if (timer) clearTimeout(timer); });
</script>
