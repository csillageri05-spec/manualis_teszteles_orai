export function feladat1(n) {
  let a = 0;

  while (n > 0) {
    let c = n % 10;

    if (c % 2 == 0) {
      a++;
    }
    n = Math.floor(n / 10);
  }
  return a;
}

export function feladat2(n) {
  let b = 0;

  while (n > 0) {
    let c = n % 10;

    if (c == 0) {
      b++;
    }
    n = Math.floor(n / 10);
  }
  return b;
}

export function feladat3(n) {
  let b = n;
  let a = 0;

  while (n > 0) {
    let c = n % 10;
    a = a * 10 + c;
    n = Math.floor(n / 10);
  }
  if (a == b) {
    return true;
  } else {
    return false;
  }
}
