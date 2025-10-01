export function sort(width: number, height: number, length: number, mass: number): string {
  const volume = width * height * length;

  const bulky =
    volume >= 1000000 ||
    width >= 150 ||
    height >= 150 ||
    length >= 150;

  const heavy = mass >= 20;

  if (bulky && heavy) {
    return "REJECTED";
  } else if (bulky || heavy) {
    return "SPECIAL";
  } else {
    return "STANDARD";
  }
}
