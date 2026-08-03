<!--
  Seletor de quantidade do card de produto.

  Envolve o componente do pacote só para (a) dar ícone aos controles, que vêm
  sem conteúdo por padrão, e (b) encolher o input: o tamanho original é de
  ficha de produto (h-12 w-14) e estoura a largura de um card de prateleira.
-->
<template>
  <SfQuantitySelector
    v-bind="props"
    v-model="model"
    class="shrink-0 rounded-md border border-base-200
    [&_button]:size-9 [&_input]:size-9 [&_input]:text-sm"
  >
    <template #minus>
      <i class="text-base i-minus"></i>
    </template>
    <template #plus>
      <i class="text-base i-plus"></i>
    </template>
  </SfQuantitySelector>
</template>

<script setup lang="ts">
import SfQuantitySelector from '@@sf/components/QuantitySelector.vue';

export type Props = {
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  readonly?: boolean;
}
const props = withDefaults(defineProps<Props>(), {
  min: 1,
  max: undefined,
  step: undefined,
  disabled: false,
  readonly: false,
});
const model = defineModel<number>({ default: 1 });
</script>
