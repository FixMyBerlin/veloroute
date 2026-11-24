import { BASE_CONFIG } from '@config/config'
import { config } from '@keystatic/core'
import { keystaticFaqspageConfig } from '@shared/cms/faqspage.keystatic'
import { keystaticHomepageFactsConfig } from '@shared/cms/homepageFacts.keystatic'
import { keystaticHomepageMilestonesConfig } from '@shared/cms/homepageMilestones.keystatic'
import { keystaticLogosSponsorsConfig } from '@shared/cms/logosSponsors.keystatic'
import { keystaticLogoWebsiteConfig } from '@shared/cms/logoWebsite.keystatic'
import { keystaticMapImagesConfig } from '@shared/cms/mapImages.keystatic'
import { keystaticRoutegeometries } from '@shared/cms/routegeometries.keystatic'
import { keystaticRoutepageConfig } from '@shared/cms/routepage.keystatic'
import { keystaticRoutesegmentdetailsConfig } from '@shared/cms/routesegmentdetails.keystatic'
import { keystaticSimplifiedlanguagepageConfig } from '@shared/cms/simplifiedlanguagepage.keystatic'
import { keystaticSurveyresultsConfig } from '@shared/cms/surveyresults.keystatic'
import { keystaticSurveyresultspageConfig } from '@shared/cms/surveyresultspage.keystatic'
import {
  keystaticFooterConfig,
  keystaticOnepagerFaqsConfig,
  keystaticOnepagerHeroConfig,
  keystaticOnepagerHomepageConfig,
  keystaticOnepagerImprintpageConfig,
  keystaticOnepagerPartnersConfig,
  keystaticOnepagerPrivacypolicypageConfig,
  keystaticOnepagerQuotesConfig,
  keystaticOnepagerRoutesegmentsConfig,
} from '@src/onepager/cms/keystatic'
import { KEYSTATIC_STORAGE_KIND } from 'astro:env/client'

export default config({
  storage: {
    // https://keystatic.com/docs/github-mode#setting-up-git-hub-mode
    kind: KEYSTATIC_STORAGE_KIND,
    repo: {
      owner: 'FixMyBerlin',
      name: BASE_CONFIG.GITHUB_REPO_NAME,
    },
  },
  ui: {
    brand: {
      name: BASE_CONFIG.CMS_NAME,
      mark: () => <img src={BASE_CONFIG.CMS_LOGO_PATH} height={27} />,
    },
    navigation: {
      Startseite: [
        'homepageHero',
        'homepage',
        'homepageQuotes',
        'routesegments',
        'homepageFacts',
        'homepageMilestones',
        'faqs',
        'logosPartners',
      ],
      'Footer & Rechtliches': ['footer', 'imprintpage', 'privacypolicypage', 'logosSponsors'],
    },
  },
  singletons: {
    homepageHero: keystaticOnepagerHeroConfig,
    homepage: keystaticOnepagerHomepageConfig,
    footer: keystaticFooterConfig,
    routespage: keystaticRoutepageConfig,
    surveyresultspage: keystaticSurveyresultspageConfig,
    surveyresults: keystaticSurveyresultsConfig,
    faqspage: keystaticFaqspageConfig,
    simplifiedlanguagepage: keystaticSimplifiedlanguagepageConfig,
    imprintpage: keystaticOnepagerImprintpageConfig,
    privacypolicypage: keystaticOnepagerPrivacypolicypageConfig,
    logoWebsite: keystaticLogoWebsiteConfig,
  },
  collections: {
    homepageQuotes: keystaticOnepagerQuotesConfig,
    homepageFacts: { ...keystaticHomepageFactsConfig, label: 'Kennzahlen' },
    homepageMilestones: { ...keystaticHomepageMilestonesConfig, label: 'Zeitplan' },
    logosSponsors: { ...keystaticLogosSponsorsConfig, label: 'Förderer (Impressum)' },
    logosPartners: keystaticOnepagerPartnersConfig,
    mapImages: keystaticMapImagesConfig,
    routesegments: keystaticOnepagerRoutesegmentsConfig,
    routesegmentdetails: keystaticRoutesegmentdetailsConfig,
    routegeometries: {
      ...keystaticRoutegeometries,
      label: 'Kartenlinien (aus Trassenscout) [READONLY]',
    },
    faqs: keystaticOnepagerFaqsConfig,
  },
})
