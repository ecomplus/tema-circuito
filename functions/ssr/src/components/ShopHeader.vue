<template>
  <header
    ref="header"
    class="relative top-0 z-50 transition-colors"
    :class="[
      isSticky && !isSidenavOpen ? 'bg-base-50/85' : 'bg-base-50',
      isSticky ? 'py-2 shadow backdrop-blur-md md:py-3' : 'py-3 sm:py-4 md:py-5',
    ]"
  >
    <div class="mx-auto flex w-screen grid-flow-col
      grid-cols-3 items-center justify-between px-1 sm:pl-2 sm:pr-2.5 md:grid
      lg:!flex lg:w-[calc(100vw-1rem)] lg:px-1
      xl:max-w-[82rem] 2xl:max-w-[85rem]">
      <div class="basis-1/4 lg:hidden">
        <button
          class="my-1 px-2"
          popovertarget="headerSidenav"
          :aria-label="$t.i19toggleMenu"
          @click="isSidenavOpen = !isSidenavOpen"
        >
          <i
            class="text-3xl text-base-500"
            :class="isSidenavOpen ? 'i-close' : 'i-bars-3-bottom-left'"
          ></i>
        </button>
      </div>
      <slot name="logo" />

      <!--
        BUSCA PROTAGONISTA — arquétipo dos nichos de catálogo técnico.

        No starter a busca é um ícone que abre um campo flutuante: economiza
        espaço, e faz sentido em loja que se navega por vitrine. Aqui é o
        contrário. Quem compra eletrônico sabe que quer "monitor 27 144hz"
        e digita — obrigar um clique para revelar o campo põe atrito na
        ação principal.

        Por isso o campo fica SEMPRE aberto e ocupa o centro do header, com o
        botão de busca sólido ao lado. O menu de categorias desce para uma
        barra própria (ver abaixo), o que também acomoda melhor um catálogo
        com árvore de três níveis.

        A Bitola parte do mesmo arquétipo — é o certo para catálogo técnico nos
        dois nichos. O que separa visualmente as duas lojas é o tema escuro e o
        ciano: lá o botão de busca é grafite sólido sobre branco, aqui é o
        acento da marca sobre grafite.
      -->
      <form
        action="/s"
        method="get"
        class="relative mx-4 hidden min-w-0 max-w-2xl flex-1 items-stretch lg:flex"
      >
        <label for="HeaderSearch" class="sr-only">
          {{ $t.i19searchProducts }}
        </label>
        <input
          ref="searchInput"
          type="search"
          id="HeaderSearch"
          name="q"
          v-model.trim="searchTerm"
          class="w-full rounded-l border border-base-300 bg-base-100
          px-4 py-2.5 text-base text-base-900 ring-0 placeholder:text-base-500
          focus:border-secondary"
          :placeholder="`${$t.i19searchProducts} — modelo, marca, voltagem...`"
          @focus="isSearchOpen = true"
        />
        <button
          type="submit"
          :aria-label="$t.i19searchProducts"
          class="shrink-0 rounded-r bg-secondary px-5 text-base-50
          transition hover:bg-secondary-400"
        >
          <i class="size-6 i-magnifying-glass"></i>
        </button>
      </form>

      <div class="flex basis-1/4
        items-center justify-end gap-3 px-2 text-base-800 lg:gap-4">
        <!-- No mobile a busca vira ícone: não cabe campo aberto. -->
        <a href="/s" :aria-label="$t.i19searchProducts" class="lg:hidden">
          <i class="size-7 i-magnifying-glass hover:text-primary"></i>
        </a>
        <Suspense>
          <AccountMenu v-if="!isMobile" class="hidden sm:block">
            <template #button="{ open }">
              <i
                class="size-7 i-user-circle
                hover:scale-110 hover:text-primary active:scale-125"
                :class="open ? 'text-secondary scale-110' : null"
              ></i>
            </template>
          </AccountMenu>
        </Suspense>
        <a
          :href="$settings.cartUrl || '/app/'"
          :aria-label="$t.i19openCart"
          @click.prevent="isCartOpen = !isCartOpen"
          class="group relative"
          role="button"
        >
          <i class="size-7 i-shopping-bag group-hover:scale-110
            group-hover:text-primary group-active:scale-125"></i>
          <span
            v-if="cartTotalItems"
            class="absolute -right-1.5 -top-1 ui-badge-pill-sm"
          >
            {{ cartTotalItems }}
          </span>
        </a>
      </div>
    </div>

    <!--
      Barra de categorias, separada do topo. Além de liberar o centro para a
      busca, dá ao mega menu de três níveis uma borda de onde descer — antes
      ele nascia no meio de uma linha cheia de ícones.

      Some quando o header está sticky: ao rolar o catálogo o que importa é a
      busca e o carrinho, não a árvore inteira.

      No tema claro esta faixa era `bg-base-900` (escura) contra um header
      branco. Com a rampa invertida ela é `bg-base-100` — um degrau ACIMA do
      `bg-base-50` do header, que no escuro é como se cria hierarquia: mais
      claro = mais próximo. O painel do submenu deixou de precisar de exceção
      de cor: ele herda `bg-white`, que `style.css` remapeia para a mesma
      superfície, e por isso `text-base-*` já cai claro lá dentro.
    -->
    <div
      v-if="!isMobile && inlineMenuTrees.length && !isSticky"
      class="relative mt-3 hidden border-t border-base-200 bg-base-100 lg:block"
    >
      <ShopHeaderMenu
        v-bind="{ inlineMenuTrees }"
        class="mx-auto w-[calc(100vw-1rem)] px-1 xl:max-w-[82rem]
        2xl:max-w-[85rem]
        [&_a:hover]:text-secondary [&_h3]:py-2.5 [&_h3]:text-[0.8125rem]
        [&_h3]:font-semibold
        [&_h3]:uppercase
        [&_h3]:tracking-wide
        [&_h3]:text-base-900
        [&_ul]:gap-6"
      />
    </div>
    <Drawer
      v-if="!isScreenLg"
      v-model="isSidenavOpen"
      model-to="v-show"
      :has-close-button="false"
      position="absolute"
      id="headerSidenav"
      :popover="isMounted ? null : 'auto'"
      :class="isSticky ? 'mt-2 md:mt-3' : 'mt-3 sm:mt-4 md:mt-5'"
      :style="{
        top: isMounted ? null : sidenavPosTop,
        height: `calc(100vh - ${sidenavPosTop})`,
        maxHeight: `calc(100dvh - ${sidenavPosTop})`,
      }"
    >
      <ShopSidenav class="pt-6" v-bind="{ categoryTrees }" />
    </Drawer>
    <Drawer
      v-model="isSearchOpen"
      :is-hidden="!quickSearchTerm"
      :has-close-button="false"
      :anchor-el="searchInput?.parentElement"
      position="absolute"
      placement="top"
      animation="scale"
      max-width="55rem"
      class="bg-transparent lg:mt-12"
      :class="isSticky ? 'mt-2 md:mt-3' : 'mt-3 sm:mt-4 md:mt-5'"
    >
      <Suspense>
        <SearchModal v-if="isSearchOpenOnce" :term="quickSearchTerm" />
        <template #fallback>
          <div class="container mx-auto">
            <Skeleton class="p-6" is-large is-bold />
          </div>
        </template>
      </Suspense>
    </Drawer>
    <Teleport v-if="isMounted" to="#teleported-overlap">
      <Drawer
        v-model="isCartOpen"
        placement="end"
        backdrop-target="#teleported-overlap"
        class="shadow"
      >
        <Suspense>
          <CartSidebar v-if="isCartOpenOnce" @close="isCartOpen = false" />
          <template #fallback>
            <div class="h-full bg-white">
              <Skeleton class="px-6 pt-16" is-bold />
            </div>
          </template>
        </Suspense>
      </Drawer>
    </Teleport>
  </header>
</template>

<script setup lang="ts">
import {
  type Props as UseShopHeaderProps,
  useShopHeader,
} from '@@sf/composables/use-shop-header';
import { isMobile, isScreenLg, requestIdleCallback } from '@@sf/sf-lib';
import Drawer from '@@sf/components/Drawer.vue';
import ShopSidenav from '~/components/ShopSidenav.vue';
import ShopHeaderMenu from '~/components/ShopHeaderMenu.vue';

export type Props = Omit<UseShopHeaderProps, 'header'>
const SearchModal = defineAsyncComponent(() => import('~/components/SearchModal.vue'));
const CartSidebar = defineAsyncComponent(() => import('~/components/CartSidebar.vue'));
const AccountMenu = defineAsyncComponent(async () => {
  if (!import.meta.env.SSR) {
    await new Promise((resolve) => { requestIdleCallback(resolve); });
  }
  return import('~/components/AccountMenu.vue');
});
const props = defineProps<Props>();
const header = ref<HTMLElement | null>(null);
const searchInput = ref<HTMLInputElement | null>(null);
const {
  isSticky,
  positionY,
  categoryTrees,
  inlineMenuTrees,
  isSearchOpen,
  isSearchOpenOnce,
  searchTerm,
  quickSearchTerm,
  toggleSearch,
  isCartOpen,
  isCartOpenOnce,
  cartTotalItems,
  handleOnMounted,
} = useShopHeader({ ...props, header, searchInput });
const isSidenavOpen = ref(false);
const sidenavPosTop = computed(() => `calc(${(positionY.value || 94)}px - .75rem)`);
const isMounted = ref(false);
onMounted(() => {
  isMounted.value = true;
  handleOnMounted();
});
</script>
