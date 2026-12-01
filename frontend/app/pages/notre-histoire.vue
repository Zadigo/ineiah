<template>
  <section id="story">
    <base-jumbotron src="/images/banners/banner1-small.webp" :lead="$t('Notre histoire')" :subtitle="$t('Découvrez notre histoire et la création de notre salon')" :position-y="30" />

    <!-- Quote TODO: Component -->
    <base-quote>
      {{ $t('{businessName}, une vision du cheveu sans compromis', { businessName: get('legalName') }) }}
    </base-quote>

    <div class="px-2 md:px-10 my-10 space-y-5">
      <story-card :invert="false" :image="'/images/natachamorel/natacha-morel-coiffiure.jpg'" class="shadow-none">
        <template #title>
          <span class="italic text-primary-700 dark:text-primary-300">Qui</span> suis-je ?
        </template>

        <p>
          Je suis Natacha Morel, coiffeuse dans l'âme depuis l'âge de 3 ans, c'est du moins ce 
          que me rappelaient mes parents avec tendresse. Née de racines slaves, j'ai grandi bercée par la richesse 
          des cultures, la musique et le mouvement. Ce goût de l'échange et de la découverte, je le retrouve chaque 
          jour dans mon métier : chaque personne qui s'assoit dans mon fauteuil est une rencontre.
        </p>

        <p>
          Mes premiers pas dans la coiffure, je les ai faits à Annecy, dans un salon italien tenu par une 
          famille passionnée de coiffeurs, une véritable école de vie qui a forgé en moi la rigueur, 
          le sens du détail et l'amour du beau geste. J'ai ensuite enrichi mon parcours au fil 
          d'expériences variées, notamment dans un salon proposant des soins inspirés du Taoïsme, 
          où j'ai découvert une approche plus douce et plus globale du cheveu, attentive à l'équilibre 
          du cuir chevelu et au bien-être de la personne autant qu'à sa coiffure.
        </p>

        <p>
          Aujourd'hui, j'aime travailler tous les types de cheveux, avec le même soin et la 
          même exigence. Mais j'ai une passion particulière pour les cheveux texturés, qu'ils soient 
          ondulés, bouclés ou crépus : comprendre leur nature, respecter leur mouvement et les sublimer 
          sans jamais les contraindre. Mon désir est simple : que chaque personne reparte avec une 
          coiffure qui lui ressemble et qui lui donne confiance.
        </p>
      </story-card>

      <story-card :invert="true" :image="'/images/natachamorel/natacha-morel-parcours.jpg'" class="shadow-none">
        <template #title>
          Parcours <span class="italic text-primary-700 dark:text-primary-300">professionnel</span>
        </template>

        <p>
          Mes premiers pas dans le métier, je les ai faits à Annecy, dans un salon atypique tenu par une
          famille italienne de passionnés qui avaient coiffé les plus grandes stars des années 60 et 70 — une école
          de vie qui a forgé en moi l’exigence et l’amour du beau geste. Depuis, plus de 25 ans se sont écoulés et la flamme
          est intacte. Je me suis formée auprès des plus grands : Toni & Guy pour l’art de la coupe sur cheveux secs, Curl Life Matters
          pour les cheveux bouclés et texturés, Connivence — centre de formation haut de gamme à Bordeaux — et Végétalement Provence
          pour des soins naturels d’exception. Car pour moi, coiffer est un art qui se perfectionne sans cesse, au service de chaque
          chevelure, dans le respect de sa nature profonde.
        </p>
      </story-card>

      <story-card :invert="false" :image="'/images/natachamorel/natacha-morel-expertise.jpg'" class="shadow-none">
        <template #title>
          Mon <span class="italic text-primary-700 dark:text-primary-300">expertise</span>
        </template>

        <p>
          Aujourd’hui, transmettre est devenu une évidence. Mon désir est de partager les belles
          valeurs de ce métier avec les coiffeurs de demain — leur apprendre non seulement la technique, mais aussi
          et surtout l’amour de toutes les textures de cheveux, qu’elles soient texturées ou caucasiennes. Parce qu’une
          coiffeuse accomplie est celle qui sait sublimer chaque cheveu, sans exception, avec le même soin et la même passion.
        </p>
      </story-card>

      <div class="mt-10">
        <lazy-card-call-to-action id="tel-call-us-story" hydrate-on-idle />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { PageTitleOrDescription } from '~/types'

definePageMeta({
  label: 'Our Story'
})

/**
 * Business details
 */

const { get } = useBusinessDetails()

/**
 * SEO
 */

const i18n = useI18n()

const titles: PageTitleOrDescription<typeof i18n.locale.value> = {
  fr: 'Notre histoire',
  en: 'Our Story'
}

const descriptions: PageTitleOrDescription<typeof i18n.locale.value> = {
  fr: 'Découvrez notre histoire et la création de notre salon.',
  en: 'Discover our story and the creation of our salon.'
}

const url = useRequestURL()

useSeoMeta({
  title: titles[i18n.locale.value],
  description: descriptions[i18n.locale.value],
  author: get('legalName'),
  ogTitle: titles[i18n.locale.value],
  ogDescription: descriptions[i18n.locale.value],
  ogLocale: i18n.locale.value,
  ogUrl: url.href
})

if (import.meta.env.PROD) {
  defineOgImage('NuxtSeoTakumi', {
    title: titles[i18n.locale.value],
    description: descriptions[i18n.locale.value]
  })
  
  useSchemaOrg(
    [
      defineBreadcrumb({
        itemListElement: [
          {
            '@type': 'ListItem',
            '@id': url.href,
            'name': titles[i18n.locale.value],
            'item': url.href
          }
        ]
      })
    ]
  )
}
</script>
