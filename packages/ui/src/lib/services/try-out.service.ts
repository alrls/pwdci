const secretPhrases = [
  'Eric likes white cats',
  'Nina walks by the river',
  'Olga loves early morning rain',
  'Max runs faster than rabbits',
  'Tom sings in the shower',
  'Lara paints with watercolors',
  'Ben brews coffee every morning',
  'Zara teaches yoga at sunrise',
  'Ivan collects vintage vinyl records',
  'Sasha climbs tall mountain peaks',
  'Alex sings jazz on weekends',
  'Mira dances under the stars',
  'John grows roses in pots',
  'Ella bakes cookies on Fridays',
  'Leo swims every single day',
  'Sophie sketches flowers from memory',
  'Finn trains dogs for rescue',
  'Maya solves tricky crossword puzzles',
  'Kyle fixes old motorcycles',
  'Nora studies stars with telescopes',
  'Ethan plays piano after dinner',
  'Tina plays chess with kids',
  'Derek watches birds in silence',
  'Clara knits scarves in winter',
  'Jake plays drums in garage',
  'Anna draws manga with friends',
  'Owen skates down steep hills',
  'Jade walks dogs before sunset',
  'Sam builds drones from kits',
  'Nina grows basil on windowsill',
  'Noah sculpts clay on weekends',
  'Rita writes novels at dawn',
  'Dylan codes late at night',
  'Kira loves cool autumn days',
  'Luke plays soccer with neighbors',
  'Lena makes jewelry from stones',
  'Tony does yoga before bed',
  'Tess draws comics during lunch',
  'Ryan roasts beans every weekend',
  'Emma takes photos in forests',
  'Jill solves riddles for fun',
  'Marc fixes radios and clocks',
  'Elle creates music on iPad',
  'Josh loves ice cream sandwiches',
  'Amy collects stamps from Europe',
  'Zane draws robots in notebooks',
  'Milo builds PCs after work',
  'Grace paints cityscapes at night',
  'Ivy mixes colors for art',
  'Cal sings opera on Sundays',
];

const descriptors = [
  'email',
  'email work',
  'Email Family',
  'email :-)',
  'wp',
  'TG',
  'Inst',
  'who is that?',
  'another chat',
  'Mom',
];

export class TryOutService {
  private static getRandomItem(array: string[]): string {
    return array[Math.floor(Math.random() * array.length)];
  }

  public static getRandomSecretPhrase(): string {
    return TryOutService.getRandomItem(secretPhrases);
  }

  public static getRandomDescriptor(): string {
    return TryOutService.getRandomItem(descriptors);
  }
}
