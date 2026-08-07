<!--
  Card de produto — variante Circuito (eletro, áudio e informática).
  Referência: Kabum.

  Denso e funcional. O que só existe aqui é a linha de VOLTAGEM logo abaixo do
  nome: é a dor mais brasileira do nicho, e o erro que o marketplace deixa
  passar. Se a informação está no card, ela é vista; se está só na ficha, não.

  O preço à vista aparece com destaque próprio, que é o idioma de preço do
  varejo de eletro no Brasil.

  SELETOR DE QUANTIDADE: aqui vale para o consumível — cabo, pilha, filamento,
  mídia —, que se compra aos pares sem abrir a ficha. Fica FORA do `ALink`
  (input dentro de `<a>` navega ao clicar), e a moldura do card por isso passou
  do link para a div que envolve os dois.

  ATENÇÃO: a voltagem é estática. Ligar de verdade depende de ela estar
  cadastrada como especificação de produto. Consta no README.
-->
<template>
  <article
    ref="card"
    :data-sku="product.sku"
    class="group relative mx-auto h-full max-w-[320px] py-1.5"
  >
    <div
      class="flex h-full flex-col rounded border border-base-200 bg-base-100 p-3
      transition hover:border-secondary"
    >
      <ALink :href="link" class="flex grow flex-col">
        <!--
          Chapa BRANCA atrás da foto, de propósito, e é a única do tema escuro.
          Foto de produto de eletro é quase sempre recorte sobre fundo claro:
          jogada direto no grafite, a peça fica com halo cinza nas bordas
          antisserrilhadas. Não dá para escrever `bg-white`: `style.css` remapeia
          qualquer classe que contenha esse nome para a superfície escura. Daí
          `bg-base-950`, que na rampa invertida é o topo claro (#f4f7fb).
        -->
        <div class="relative rounded-sm bg-base-950">
          <span v-if="images?.length" class="text-xs text-opacity-70">
            <AImg
              :picture="images[0]"
              :alt="title"
              class="block aspect-square w-full object-contain"
            />
          </span>
          <div v-else class="aspect-square w-full bg-base-100" />
          <span
            v-if="discountPercentage"
            class=":uno: absolute left-0 top-0 z-20 rounded bg-primary px-2
            py-0.5 text-xs font-bold text-white"
          >
            -{{ discountPercentage }}%
          </span>
        </div>

        <component
          :is="headingTag"
          class="mt-2.5 line-clamp-2 text-sm font-medium leading-snug
          no-underline"
          :class="isActive ? 'text-base-900' : 'text-base-500'"
        >
          {{ title }}
        </component>
        <p
          class="mt-1 inline-flex w-fit rounded-sm bg-base-200 px-1.5 py-0.5
          font-mono text-[0.6875rem] font-semibold uppercase text-base-800"
        >
          Bivolt
        </p>
        <div class="mt-auto pt-2">
          <div
            v-if="isActive"
            class="ui-price-figure [&_*]:font-bold [&_.text-xl]:text-2xl"
          >
            <Prices :product="product" />
          </div>
          <p
            v-if="isActive"
            class="text-[0.6875rem] font-semibold text-secondary"
          >
            à vista no Pix
          </p>
          <span v-else class="bg-warning-900 text-warning-200 ui-badge">
            {{ !isInStock ? $t.i19outOfStock : $t.i19inactive }}
          </span>
        </div>
      </ALink>

      <div v-if="isActive && !hasVariations" class="pt-2.5">
        <div v-if="isFailedToCart" class="text-sm text-warning-800">
          {{ $t.i19someItemIsUnavailable }}
        </div>
        <div v-else class="flex items-center gap-2">
          <QuantitySelector v-model="quantityToAdd" />
          <button
            class=":uno: w-full ui-btn-sm ui-btn-primary"
            @click.stop.prevent="loadToCart(quantityToAdd)"
          >
            {{ $t.i19addToCart }}
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import {
  type Props as UseProductCardProps,
  useProductCard,
} from '@@sf/composables/use-product-card';
import Prices from '~/components/Prices.vue';
import QuantitySelector from '~/components/QuantitySelector.vue';

export type Props = UseProductCardProps & {
  headingTag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}
const props = withDefaults(defineProps<Props>(), {
  headingTag: 'h3',
});
const {
  product,
  title,
  link,
  images,
  isInStock,
  isActive,
  discountPercentage,
  hasVariations,
  loadToCart,
  isFailedToCart,
} = useProductCard(props as UseProductCardProps);
const card = ref<HTMLElement | null>(null);
const quantityToAdd = ref(1);
</script>
