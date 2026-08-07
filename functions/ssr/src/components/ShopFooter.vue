<!--
  Rodapé — variante Circuito (eletro, áudio e informática). Referência: Kabum.

  Grafite escuro com filete ciano e um bloco de GARANTIA E ASSISTÊNCIA no
  lugar onde as outras põem "atendimento". É o diferencial da loja contra
  marketplace, então repete em toda página — o rodapé é o único bloco que
  aparece sempre.
-->
<template>
  <!-- `bg-base-50` é a superfície MAIS ESCURA aqui: a rampa `base` está
       invertida (ver tailwind.config.js). Era `bg-base-900`. -->
  <footer class="mt-auto w-screen border-t-2 border-secondary bg-base-50
    pt-10 text-base-600">
    <div class="ui-section">
      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <!-- Sem `brightness-0 invert`: o logo já é autorado para fundo
               escuro. Ver a nota em `layouts/PageHeader.astro`. -->
          <div class="[&_img]:max-w-[160px]">
            <slot name="logo" />
          </div>
          <p v-if="$settings.description" class="mt-3 text-xs leading-relaxed">
            {{ $settings.description }}
          </p>
          <div class="mt-3 flex gap-2 text-base-400">
            <span v-for="(href, network) in socialNetworks" :key="network">
              <SocialNetworkLink :network="network" class="p-1 hover:text-secondary">
                <template v-if="network === 'whatsapp'" #append>
                  <span class="ml-1 text-xs">{{ $settings.whatsapp }}</span>
                </template>
              </SocialNetworkLink>
            </span>
          </div>
        </div>

        <div v-if="categories?.length">
          <h4 class="mb-3 font-brand text-base font-bold uppercase
            tracking-wide text-white">
            {{ categoriesColTitle || $t.i19categories }}
          </h4>
          <ul class="space-y-1.5 text-xs">
            <li v-for="({ name, slug }, i) in categories" :key="`c-${i}`">
              <a :href="`/${slug}`" class="hover:text-secondary">{{ name }}</a>
            </li>
            <li>
              <a href="/s/" class="font-semibold text-secondary">
                {{ $t.i19allProducts }}
              </a>
            </li>
          </ul>
        </div>

        <div v-if="pageLinks?.length">
          <h4 class="mb-3 font-brand text-base font-bold uppercase
            tracking-wide text-white">
            {{ pagesColTitle || $t.i19institutional }}
          </h4>
          <ul class="space-y-1.5 text-xs">
            <li v-for="({ title, href }, i) in pageLinks" :key="`p-${i}`">
              <ALink :href="href" class="hover:text-secondary">{{ title }}</ALink>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="mb-3 font-brand text-base font-bold uppercase
            tracking-wide text-white">
            Garantia e assistência
          </h4>
          <p class="text-xs leading-relaxed">
            Garantia legal de 90 dias somada à do fabricante. Nota fiscal e
            número de série guardados na sua conta.
          </p>
          <a
            href="/p/garantia"
            class="mt-2 inline-block text-xs font-semibold text-secondary
            hover:underline"
          >Como funciona</a>
          <div v-if="$settings.phone" class="mt-3 text-xs">
            <ALink
              :href="`tel:${$settings.phone.replace(/\D/g, '')}`"
              class="hover:text-secondary"
            >{{ $settings.phone }}</ALink>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-8 border-t border-base-200">
      <FooterStamps :stamps="stamps" />
    </div>
  </footer>
</template>

<script setup lang="ts">
import type { Categories } from '@cloudcommerce/api/types';
import type { LayoutContent } from '@@sf/content';
import { socialNetworks } from '@@sf/sf-lib';
import SocialNetworkLink from '@@sf/components/SocialNetworkLink.vue';
import FooterStamps from '~/components/FooterStamps.vue';

export type Props = {
  stamps?: LayoutContent['footer']['stamps'];
  categories?: Array<Partial<Categories> & { name: string; slug: string }>;
  categoriesColTitle?: string;
  pageLinks?: Array<{ title: string; href: string }>;
  pagesColTitle?: string;
}
defineProps<Props>();
</script>
