import alvin from '@/public/images/alvin-lucier-hero_display_horizontal.jpg'
import awave from '@/public/images/AWP-LOGO-WHITE.svg'
import changes from '@/public/images/changes.jpg'
import electricMelon from '@/public/images/CTA-Confuse-a-Tron-Machine-MCaudill.jpg'
import emy from '@/public/images/matador.jpg'
import faithfully from '@/public/images/detour_photo_by_werder4.jpg'
import ghostses from '@/public/images/AWP007-front_1000.jpg'
import kaosKids from '@/public/images/robot-youth-SFAA-Feb262024-Newspaper_695.jpg'
import sankofaRed from '@/public/images/sankofa-red-vision-reopening.jpg'
import makingLab from '@/public/images/making-lab.jpg'
import makingLabSpace from '@/public/images/mdp_making_lab_03-940x520.jpg'
import radios from '@/public/images/radios_cover_v2.jpg'
import rainforest from '@/public/images/Southland-Rainforest-Rauch-Web-0379_800.jpg'
import tradeSchool from '@/public/images/TS-still-here.jpg'
import yonTiVizit from '@/public/images/AWP011-web-front.jpg'
import type { StaticImageData } from 'next/image'
import masksCover from '@/public/images/illuminated-heritage-masks/dsc05303.jpg'
import masksMaterials from '@/public/images/illuminated-heritage-masks/00-dsc04879.jpg'
import masksCircuitHelp from '@/public/images/illuminated-heritage-masks/0-dsc05005.jpg'
import masksDemonstration from '@/public/images/illuminated-heritage-masks/dsc04865.jpg'
import masksDecorated from '@/public/images/illuminated-heritage-masks/dsc04870.jpg'
import masksLed from '@/public/images/illuminated-heritage-masks/dsc04920.jpg'
import masksTable from '@/public/images/illuminated-heritage-masks/dsc04983.jpg'
import masksRoom from '@/public/images/illuminated-heritage-masks/dsc05118.jpg'
import masksFinished from '@/public/images/illuminated-heritage-masks/dsc05263.jpg'
import weregretSetOne50 from '@/public/images/weregrettoinform-you/2026-11-29-background-set-one-50.png'
import weregretSetOne0 from '@/public/images/weregrettoinform-you/2026-11-29-background-set-one-0.png'
import weregretSetTwo50 from '@/public/images/weregrettoinform-you/2026-11-29-background-set-two-50.png'
import weregretSetTwo71 from '@/public/images/weregrettoinform-you/2026-11-29-background-set-two-71.png'
import weregretSetThree50 from '@/public/images/weregrettoinform-you/2026-11-29-background-set-three-50.png'
import weregretSetThree62 from '@/public/images/weregrettoinform-you/2026-11-29-background-set-three-62.png'
import releaseAwp022 from '@/public/images/awave/releases/awp022.jpg'
import releaseAwp021 from '@/public/images/awave/releases/awp021.jpg'
import releaseAwp018 from '@/public/images/awave/releases/awp018.jpg'
import releaseAwp017 from '@/public/images/awave/releases/awp017.jpg'
import releaseAwp016 from '@/public/images/awave/releases/awp016.jpg'
import releaseAwp014 from '@/public/images/awave/releases/awp014.jpg'
import releaseAwp013 from '@/public/images/awave/releases/awp013.jpg'
import releaseAwp012 from '@/public/images/awave/releases/awp012.jpg'
import releaseAwp011 from '@/public/images/awave/releases/awp011.jpg'
import releaseAwp010 from '@/public/images/awave/releases/awp010.jpg'
import releaseAwp009 from '@/public/images/awave/releases/awp009.jpg'
import releaseAwp008 from '@/public/images/awave/releases/awp008.jpg'
import releaseAwp007 from '@/public/images/awave/releases/awp007.jpg'
import releaseAwp006 from '@/public/images/awave/releases/awp006.jpg'
import releaseAwp005 from '@/public/images/awave/releases/awp005.jpg'
import releaseAwp004 from '@/public/images/awave/releases/awp004.png'
import releaseAwp003 from '@/public/images/awave/releases/awp003.png'
import releaseAwp002 from '@/public/images/awave/releases/awp002.jpg'
import releaseAwp001 from '@/public/images/awave/releases/awp001.png'
import eventMidwestTour from '@/public/images/awave/events/midwest-tour.png'
import eventWestCoastRun from '@/public/images/awave/events/west-coast-run.jpg'
import eventCactusClub from '@/public/images/awave/events/cactus-club.png'
import eventIndexical from '@/public/images/awave/events/indexical.jpg'
import eventOaklandFatboiIckySquaddaMars from '@/public/images/awave/events/oakland-fatboi-icky-squadda-mars.png'
import eventCommunitySolidarityFundraiser from '@/public/images/awave/events/community-solidarity-fundraiser.png'
import eventLeftListeningTour from '@/public/images/awave/events/leftlistening.png'
import tsEventSoundSwap1 from '@/public/images/trade-school/events/sound-swap-1.jpg'
import tsEventSquaddaBEro3 from '@/public/images/trade-school/events/squadda-b-and-ero3.jpg'
import tsEventWorkHurts from '@/public/images/trade-school/events/work-hurts.jpg'
import tsEventRatskinRecords from '@/public/images/trade-school/events/ratskin-records.png'
import tsEventSoundSwap2 from '@/public/images/trade-school/events/sound-swap-2.jpg'
import tsEventEroBeatAcademy from '@/public/images/trade-school/events/ero-beat-academy.jpg'
import tsEventUnwrinkledEar from '@/public/images/trade-school/events/unwrinkled-ear.jpg'
import tsEventDeathbombArc from '@/public/images/trade-school/events/deathbomb-arc.jpg'
import tsEventWorkRules from '@/public/images/trade-school/events/work-rules.png'
import tsEventWorkSucks from '@/public/images/trade-school/events/work-sucks.png'
import tsEventSoundSwap3 from '@/public/images/trade-school/events/sound-swap-3.png'

// Static imports give Next.js the real image dimensions without runtime file reads.
export const WORK_IMAGES: Record<
  string,
  { image: StaticImageData; alt: string }
> = {
  'illuminated-heritage-masks/dsc05303.jpg': {
    image: masksCover,
    alt: 'A participant holds up a white mask with glowing LEDs that cast red light across their face',
  },
  'illuminated-heritage-masks/00-dsc04879.jpg': {
    image: masksMaterials,
    alt: 'Conductive tape, wires, scissors, and mask-making materials on a workshop table',
  },
  'illuminated-heritage-masks/0-dsc05005.jpg': {
    image: masksCircuitHelp,
    alt: 'Casey Anderson helps a participant assemble a small circuit at the workshop table',
  },
  'illuminated-heritage-masks/dsc04865.jpg': {
    image: masksDemonstration,
    alt: 'Casey Anderson demonstrates a white mask while addressing the workshop',
  },
  'illuminated-heritage-masks/dsc04870.jpg': {
    image: masksDecorated,
    alt: 'A participant holds a colorful decorated mask with long feathers',
  },
  'illuminated-heritage-masks/dsc04920.jpg': {
    image: masksLed,
    alt: 'A participant tests a glowing purple LED held between their fingers',
  },
  'illuminated-heritage-masks/dsc04983.jpg': {
    image: masksTable,
    alt: 'A workshop collaborator assists two participants with their mask-making materials',
  },
  'illuminated-heritage-masks/dsc05118.jpg': {
    image: masksRoom,
    alt: 'Participants and facilitators work around tables inside Octavia Lab',
  },
  'illuminated-heritage-masks/dsc05263.jpg': {
    image: masksFinished,
    alt: 'A participant wears a cylindrical cardboard mask illuminated by a blue LED',
  },
  'weregrettoinform-you/2026-11-29-background-set-one-50.png': {
    image: weregretSetOne50,
    alt: 'A rejection email render with negative words visible and background at 50 percent blocked, post format',
  },
  'weregrettoinform-you/2026-11-29-background-set-one-0.png': {
    image: weregretSetOne0,
    alt: 'A rejection email render with negative words visible and background at 0 percent blocked, post format',
  },
  'weregrettoinform-you/2026-11-29-background-set-two-50.png': {
    image: weregretSetTwo50,
    alt: 'A rejection email render with negative words visible and background at 50 percent blocked, post format',
  },
  'weregrettoinform-you/2026-11-29-background-set-two-71.png': {
    image: weregretSetTwo71,
    alt: 'A rejection email render with negative words visible and background at 71 percent blocked, post format',
  },
  'weregrettoinform-you/2026-11-29-background-set-three-50.png': {
    image: weregretSetThree50,
    alt: 'A rejection email render with negative words visible and background at 50 percent blocked, post format',
  },
  'weregrettoinform-you/2026-11-29-background-set-three-62.png': {
    image: weregretSetThree62,
    alt: 'A rejection email render with negative words visible and background at 62 percent blocked, post format',
  },
  'awave/releases/awp022.jpg': {
    image: releaseAwp022,
    alt: 'Cover of awp022, Matt Sargent Presents The Fragility of Time',
  },
  'awave/releases/awp021.jpg': {
    image: releaseAwp021,
    alt: 'Cover of awp021, HOUSECONCERT',
  },
  'awave/releases/awp018.jpg': {
    image: releaseAwp018,
    alt: 'Cover of awp018, Lacunae',
  },
  'awave/releases/awp017.jpg': {
    image: releaseAwp017,
    alt: 'Cover of awp017, TIME IS OVER',
  },
  'awave/releases/awp016.jpg': {
    image: releaseAwp016,
    alt: 'Cover of awp016, The desert of the real itself',
  },
  'awave/releases/awp014.jpg': {
    image: releaseAwp014,
    alt: 'Cover of awp014, Forms',
  },
  'awave/releases/awp013.jpg': {
    image: releaseAwp013,
    alt: 'Cover of awp013, Erik Carlson and T.J. Borden Present Tide by Matt Sargent',
  },
  'awave/releases/awp012.jpg': {
    image: releaseAwp012,
    alt: 'Cover of awp012, Dyads',
  },
  'awave/releases/awp011.jpg': {
    image: releaseAwp011,
    alt: 'Cover of awp011, yon ti vizit',
  },
  'awave/releases/awp010.jpg': {
    image: releaseAwp010,
    alt: 'Cover of awp010, A Vast Room',
  },
  'awave/releases/awp009.jpg': {
    image: releaseAwp009,
    alt: 'Cover of awp009, IDLING 1',
  },
  'awave/releases/awp008.jpg': {
    image: releaseAwp008,
    alt: 'Cover of awp008, Nearfield Edges',
  },
  'awave/releases/awp007.jpg': {
    image: releaseAwp007,
    alt: 'Cover of awp007, Bent Duo Presents ghostses by Casey Anderson',
  },
  'awave/releases/awp006.jpg': {
    image: releaseAwp006,
    alt: 'Cover of awp006, Glorias Navales Presenta El Blues de Istvan',
  },
  'awave/releases/awp005.jpg': {
    image: releaseAwp005,
    alt: 'Cover of awp005, Electrocardiographs of a Cathode Ray Tube',
  },
  'awave/releases/awp004.png': {
    image: releaseAwp004,
    alt: 'Cover of awp004, T Z A T Z I',
  },
  'awave/releases/awp003.png': {
    image: releaseAwp003,
    alt: 'Cover of awp003, Six or Seven Steps to the Door',
  },
  'awave/releases/awp002.jpg': {
    image: releaseAwp002,
    alt: 'Cover of awp002, Ingress',
  },
  'awave/releases/awp001.png': {
    image: releaseAwp001,
    alt: 'Cover of awp001, RADIOS',
  },
  'awave/events/midwest-tour.png': {
    image: eventMidwestTour,
    alt: 'Event flyer for the 2025 Midwest tour with Fatboi Sharif and Icky Reels',
  },
  'awave/events/west-coast-run.jpg': {
    image: eventWestCoastRun,
    alt: 'Event flyer for the 2025 West Coast run with Fatboi Sharif and Icky Reels',
  },
  'awave/events/cactus-club.png': {
    image: eventCactusClub,
    alt: 'Event flyer for Fatboi Sharif and Icky Reels with Thomas Wincek and Duwayne at Cactus Club',
  },
  'awave/events/indexical.jpg': {
    image: eventIndexical,
    alt: 'Event flyer for Fatboi Sharif and Icky Reels with kinch and Inharmonic DJ at Indexical',
  },
  'awave/events/oakland-fatboi-icky-squadda-mars.png': {
    image: eventOaklandFatboiIckySquaddaMars,
    alt: 'Event flyer for Fatboi Sharif, Icky Reels, Squadda B, and mars kumari in Oakland',
  },
  'awave/events/community-solidarity-fundraiser.png': {
    image: eventCommunitySolidarityFundraiser,
    alt: 'Event flyer for the Community Solidarity Project fundraiser with Squadda B and mars kumari',
  },
  'awave/events/leftlistening.png': {
    image: eventLeftListeningTour,
    alt: 'Left Listening Tour poster listing the Seattle, Oakland, and Los Angeles dates',
  },
  'trade-school/events/sound-swap-1.jpg': {
    image: tsEventSoundSwap1,
    alt: 'Poster for the first Trade School Sound Swap on May 31, 2025',
  },
  'trade-school/events/squadda-b-and-ero3.jpg': {
    image: tsEventSquaddaBEro3,
    alt: 'Poster for Squadda B and ERO3 aka EROZilla at Trade School',
  },
  'trade-school/events/work-hurts.jpg': {
    image: tsEventWorkHurts,
    alt: 'Poster for the Work Hurts zine making workshop at Trade School',
  },
  'trade-school/events/ratskin-records.png': {
    image: tsEventRatskinRecords,
    alt: 'Poster for Ratskin Records presenting Trammell Burgon Magill Trio and Sehseiyah at Trade School',
  },
  'trade-school/events/sound-swap-2.jpg': {
    image: tsEventSoundSwap2,
    alt: 'Poster for Trade School Sound Swap 2 on October 5, 2025',
  },
  'trade-school/events/ero-beat-academy.jpg': {
    image: tsEventEroBeatAcademy,
    alt: 'Poster for ERO Beat Academy at Trade School',
  },
  'trade-school/events/unwrinkled-ear.jpg': {
    image: tsEventUnwrinkledEar,
    alt: 'Poster for The Unwrinkled Ear presenting Lauren Sarah Hayes at Trade School',
  },
  'trade-school/events/deathbomb-arc.jpg': {
    image: tsEventDeathbombArc,
    alt: 'Poster for Deathbomb Arc at Trade School',
  },
  'trade-school/events/work-rules.png': {
    image: tsEventWorkRules,
    alt: 'Poster for the Work Rules zine workshop on labor and law at Trade School',
  },
  'trade-school/events/work-sucks.png': {
    image: tsEventWorkSucks,
    alt: 'Poster for the Work Sucks zine workshop on burnout at Trade School',
  },
  'trade-school/events/sound-swap-3.png': {
    image: tsEventSoundSwap3,
    alt: 'Poster for Trade School Sound Swap 3 on April 25, 2026',
  },
  'alvin-lucier-hero_display_horizontal.jpg': {
    image: alvin,
    alt: 'Alvin Lucier',
  },
  'AWP-LOGO-WHITE.svg': { image: awave, alt: 'a wave' },
  'changes.jpg': { image: changes, alt: 'James Tenney: Changes' },
  'CTA-Confuse-a-Tron-Machine-MCaudill.jpg': {
    image: electricMelon,
    alt: 'Electric Melon workshop',
  },
  'matador.jpg': { image: emy, alt: 'Experimental Music Yearbook' },
  'detour_photo_by_werder4.jpg': { image: faithfully, alt: 'Faithfully' },
  'AWP007-front_1000.jpg': { image: ghostses, alt: 'ghostses album artwork' },
  'robot-youth-SFAA-Feb262024-Newspaper_695.jpg': {
    image: kaosKids,
    alt: 'KAOS Kids',
  },
  'sankofa-red-vision-reopening.jpg': {
    // EXIF orientation displays the unchanged original as a portrait image.
    image: { ...sankofaRed, width: 3000, height: 4000 },
    alt: 'Sankofa Red payphone with its red handset outside KAOS Network during the November 2026 Vision Theatre grand reopening celebration',
  },
  // Turbopack doesn't recognize uppercase .JPG imports. Keep the original public
  // URL and its measured dimensions instead of renaming an existing asset.
  'DSC00451_1000.JPG': {
    image: { src: '/images/DSC00451_1000.JPG', width: 1000, height: 666 },
    alt: 'Laboratwa Elektronik Matènwa',
  },
  'making-lab.jpg': { image: makingLab, alt: 'The Making Lab' },
  'mdp_making_lab_03-940x520.jpg': {
    image: makingLabSpace,
    alt: 'The Making Lab workspace',
  },
  'radios_cover_v2.jpg': { image: radios, alt: 'RADIOS album artwork' },
  'Southland-Rainforest-Rauch-Web-0379_800.jpg': {
    image: rainforest,
    alt: 'Rainforest IV',
  },
  'TS-still-here.jpg': { image: tradeSchool, alt: 'Trade School' },
  'AWP011-web-front.jpg': {
    image: yonTiVizit,
    alt: 'Yon Ti Vizit album artwork',
  },
}
