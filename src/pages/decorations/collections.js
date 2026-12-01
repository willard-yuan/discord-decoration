// Curated identities: never infer membership from a filename substring.
const item = (id, name, avatar, note) => ({ id, name, avatar, note });
export const collections = {
  ideas: {
    label: 'Decoration ideas', heading: 'Discord Avatar Decoration Ideas',
    intro: 'Start with a complete avatar and frame pairing. These editorial picks explore different shapes and moods; choose a combination, then make it your own in the image composer.',
    advice: 'Keep the face inside the central circle. Use a simpler avatar when the frame has lots of detail, and check the animated preview before exporting. These are editorial examples, not a popularity ranking.',
    items: [
      item('cat_ears', 'Cat Ears', 'wumpus_1.png', 'A simple character makes the ear silhouette easy to read.'),
      item('neon_cat_hoodie', 'Neon Cat Hoodie', 'classic_blue.png', 'Try a plain blue base to keep attention on the hoodie.'),
      item('berry_bunny', 'Berry Bunny', 'pink.png', 'A pink base gives this bunny pairing a soft, coordinated look.'),
      item('mochi_bunny_blue', 'Mochi Bunny (Blue)', 'blue.png', 'Match the blue frame with a simple avatar before adding more detail.'),
      item('heartbloom', 'Heartbloom', 'wumpus_2.png', 'Leave space around the character for the surrounding hearts.'),
      item('starlight_tiara', 'Starlight Tiara', 'classic_blue.png', 'A restrained background helps the small light details stand out.'),
      item('constellations', 'Constellations', 'blue.png', 'Use a clean base so the linework remains the focus.'),
      item('toast', 'Toast', 'wumpus_1.png', 'A playful character turns the breakfast frame into a lighthearted pairing.'),
      item('angel', 'Angel', 'pink.png', 'Check how the frame sits around the top and sides of your avatar.'),
      item('cozy_cat', 'Cozy Cat', 'lofi.png', 'Try this pairing for a quiet, relaxed profile style.'),
      item('feeling_cute', 'Feeling Cute', 'wumpus_3.png', 'Pair expressive decoration with a character you can still recognize at small sizes.'),
      item('bubble_tea', 'Bubble Tea', 'chibi_cafe.png', 'A cafe-themed avatar makes a playful starting point for this drink motif.'),
    ],
    questions: [
      ['How were these combinations selected?', 'They are editorial starting points chosen for theme and composition. They are not ranked by user votes, downloads or purchases.'],
      ['Can I change the suggested avatar?', 'Yes. Open a combination in the composer, then choose another preset or upload your own image. The selected decoration stays available.'],
    ],
  },
  'cat-ears': {
    label: 'Cat ears', heading: 'Cat Ear Discord Avatar Decorations',
    intro: 'Compare classic cat ears, neon hoodies and seasonal cat frames on an avatar before you choose. Each selection opens in the image composer with its decoration and example avatar ready to use.',
    advice: 'Classic ears leave more of the center visible. Hoodies and onesies frame more of the head, so try an avatar with some space around the face. Seasonal names describe the artwork, not current availability in the Discord Shop.',
    items: [
      item('cat_ears', 'Cat Ears', 'wumpus_1.png', 'Start with the classic ear shape and a simple character.'),
      item('cat_ears_blue', 'Cat Ears (Blue)', 'blue.png', 'A blue variation for a coordinated color pairing.'),
      item('cat_ears_purple', 'Cat Ears (Purple)', 'wumpus_2.png', 'Try purple ears around a character with a clear silhouette.'),
      item('cat_ears_yellow', 'Cat Ears (Yellow)', 'classic_blue.png', 'Compare the yellow ears against a cooler background.'),
      item('neon_cat_hoodie', 'Neon Cat Hoodie', 'classic_blue.png', 'Keep the avatar simple when choosing a detailed hoodie.'),
      item('neon_cat_hoodie_pink', 'Neon Cat Hoodie (Pink)', 'pink.png', 'A pink variation of the hoodie pairing.'),
      item('cat_onesie', 'Cat Onesie', 'wumpus_1.png', 'Check the space around the face inside the onesie.'),
      item('cat_onesie_black', 'Cat Onesie (Black)', 'pink.png', 'Try the darker onesie with a lighter avatar background.'),
      item('spooky_cat_ears', 'Spooky Cat Ears', 'classic_blue.png', 'A seasonal alternative to the classic ears.'),
      item('santa_cat_ears', 'Holiday Cat Ears', 'wumpus_3.png', 'A festive cat-ear option to preview throughout the year.'),
      item('mischievous_kitties', 'Mischievous Kitties', 'blue.png', 'Choose a simple base when the cats are the main attraction.'),
      item('cozy_cat', 'Cozy Cat', 'lofi.png', 'A relaxed cat-themed alternative to ears and hoodies.'),
    ],
    questions: [
      ['Can I preview Neon Cat Hoodie and Cat Ears?', 'Yes. Select Preview animation on either card, or open it in the composer to try a different avatar.'],
      ['Are Holiday Cat Ears and Spooky Cat Ears currently claimable?', 'This collection shows image-composition assets. It does not confirm current Discord Shop stock, event eligibility or ownership of native decorations.'],
    ],
  },
  cute: {
    label: 'Cute decorations', heading: 'Cute Discord Avatar Decorations',
    intro: 'Explore bunny, heart, expressive and cafe-themed frames for a softer avatar style. Preview a suggested pairing, then use your own picture or a gallery preset in the image composer.',
    advice: 'Choose one visual focus: a bunny, hearts or a small character. If both your avatar and frame are busy, try a plain background first. Pink and blue variants let you compare a coordinated palette without changing the whole idea.',
    items: [
      item('berry_bunny', 'Berry Bunny', 'pink.png', 'A bunny-led pairing with a simple pink background.'),
      item('mochi_bunny_pink', 'Mochi Bunny (Pink)', 'pink.png', 'Start with a matching pink palette.'),
      item('mochi_bunny_blue', 'Mochi Bunny (Blue)', 'blue.png', 'Compare the cooler blue variation.'),
      item('feeling_cute', 'Feeling Cute', 'wumpus_3.png', 'An expressive option for a recognizable character avatar.'),
      item('heartbloom', 'Heartbloom', 'wumpus_2.png', 'Give the hearts room around the avatar edge.'),
      item('heartbloom_purple', 'Heartbloom (Purple)', 'classic_blue.png', 'Compare the purple variation on a cooler background.'),
      item('bunny_zzzs', 'Bunny Zzzs', 'lofi.png', 'A sleepy bunny idea for a relaxed profile.'),
      item('sproutling', 'Sproutling', 'wumpus_1.png', 'Try a small nature motif with a simple character.'),
      item('bloomling', 'Bloomling', 'pink.png', 'A floral alternative to the bunny and heart selections.'),
      item('bubble_tea', 'Bubble Tea', 'chibi_cafe.png', 'Try a cafe-themed combination.'),
      item('jelly_bear', 'Jelly Bear', 'blue.png', 'Keep the center quiet to highlight the bear motif.'),
      item('in_love', 'In Love', 'wumpus_2.png', 'An expressive heart-themed option to compare with Heartbloom.'),
    ],
    questions: [
      ['Which cute decorations can I try here?', 'This selection includes Berry Bunny, Mochi Bunny, Feeling Cute, Heartbloom and other bunny, heart, nature and cafe-themed frames.'],
      ['Where are the cat-ear styles?', 'Cat ears and hoodies have their own collection so you can compare their shapes and color variations together. Follow the Cat ears link below.'],
    ],
  },
};
export const collectionForRoute = route => collections[route.replace('/decorations/', '').replace(/\/$/, '')];
export const composerUrl = item => `/?decoration=${encodeURIComponent(item.id)}&avatar=${encodeURIComponent(item.avatar)}#profile-preview`;
