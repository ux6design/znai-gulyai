const shortRussianWords =
  /(?<![\p{L}\p{N}-])(а|без|в|во|да|для|до|за|и|из|к|ко|либо|на|над|не|ни|но|о|об|от|по|под|при|про|с|со|у|через|или|чтобы)([ \t]+)(?=[«„“"(]*[\p{L}\p{N}])/giu;

export function keepShortWordsTogether(text: string): string {
  return text.replace(shortRussianWords, "$1\u00A0");
}
