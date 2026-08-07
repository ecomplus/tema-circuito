<!--
  Carrinho — variante Circuito (eletro e informática).

  Denso como o card: linha de preco a vista no Pix em destaque, porque no
  varejo de eletro a decisao final se da na diferenca entre parcelado e a
  vista, e deixar isso so no checkout perde a conversao.

  O percentual do Pix e estatico — nao ha desconto por meio de pagamento
  configurado nesta demonstracao.
-->
<template>
  <aside class="flex h-screen flex-col bg-white">
    <!-- Rampa `base` invertida: `base-50` é o mais escuro. Era `bg-base-900`. -->
    <header class="flex items-center justify-between bg-base-50 px-5 py-4">
      <span class="font-brand text-base font-bold uppercase text-white">
        {{ $t.i19myShoppingCart }}
      </span>
      <span class="rounded bg-primary px-2 py-0.5 text-sm font-bold text-white">
        {{ totalItems }}
      </span>
    </header>
    <article class="grow overflow-y-auto bg-base-50">
      <div v-if="freeShippingFromValue" class="px-4 py-3 text-center text-sm">
        <template v-if="freeShippingFromValue > shoppingCart.subtotal">
          {{ $t.i19add$1ToEarn.replace('$1',
            $money(freeShippingFromValue - shoppingCart.subtotal)) }}
          <strong class="lowercase">{{ $t.i19freeShipping }}</strong>
        </template>
        <template v-else>
          {{ $t.i19freeShippingFrom }} {{ $money(freeShippingFromValue) }}
        </template>
      </div>
      <ul class="flex flex-col-reverse px-3 pb-2 pt-3">
        <li v-for="(item, i) in shoppingCart.items" :key="item._id || i">
          <CartItem :item="item" class="mb-2 rounded border border-base-200
            bg-white p-2.5" />
        </li>
      </ul>
      <CartSuggestedProducts
        v-if="suggestedProductIds.length"
        :ordered-product-ids="suggestedProductIds"
      />
    </article>
    <footer class="border-t-2 border-base-200 px-5 py-4">
      <div class="flex items-baseline justify-between">
        <span class="text-xs font-semibold uppercase tracking-wide
          text-base-500">
          {{ $t.i19subtotal }}
        </span>
        <Prices :price="shoppingCart.subtotal" class="text-2xl font-bold" />
      </div>
      <p class="mt-1 text-right text-xs font-bold text-secondary">
        5% de desconto à vista no Pix
      </p>
      <CheckoutLink
        to="checkout"
        class="mt-4 block w-full rounded bg-primary py-4 text-center text-sm
        font-bold uppercase tracking-wide text-white no-underline transition
        hover:brightness-110"
      >
        {{ $t.i19checkout }}
      </CheckoutLink>
      <a
        href="#"
        @click.prevent="emit('close')"
        class="mt-3 block text-center text-xs font-semibold uppercase
        tracking-wide text-base-500 ui-link"
      >
        {{ $t.i19continueShopping }}
      </a>
    </footer>
  </aside>
</template>

<script setup lang="ts">
import { freeShippingFromValue } from "@@sf/state/modules-info";
import { shoppingCart, totalItems } from "@@sf/state/shopping-cart";
import CheckoutLink from "@@sf/components/CheckoutLink.vue";
import Prices from "~/components/Prices.vue";
import CartItem from "~/components/CartItem.vue";
import CartSuggestedProducts from "~/components/CartSuggestedProducts.vue";
import { suggestedProductIds } from "~/state/cart-suggested-products";

const emit = defineEmits(["close"]);
</script>
