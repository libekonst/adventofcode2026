type Fn<A, B> = (a: A) => B;

export function pipe<A>(seed: A): A;
export function pipe<A, B>(seed: A, ab: Fn<A, B>): B;
export function pipe<A, B, C>(seed: A, ab: Fn<A, B>, bc: Fn<B, C>): C;
export function pipe<A, B, C, D>(
  seed: A,
  ab: Fn<A, B>,
  bc: Fn<B, C>,
  cd: Fn<C, D>,
): D;
export function pipe<A, B, C, D, E>(
  seed: A,
  ab: Fn<A, B>,
  bc: Fn<B, C>,
  cd: Fn<C, D>,
  de: Fn<D, E>,
): E;
export function pipe<A, B, C, D, E, F>(
  seed: A,
  ab: Fn<A, B>,
  bc: Fn<B, C>,
  cd: Fn<C, D>,
  de: Fn<D, E>,
  ef: Fn<E, F>,
): F;
export function pipe<A, B, C, D, E, F, G>(
  seed: A,
  ab: Fn<A, B>,
  bc: Fn<B, C>,
  cd: Fn<C, D>,
  de: Fn<D, E>,
  ef: Fn<E, F>,
  fg: Fn<F, G>,
): G;
export function pipe<A, B, C, D, E, F, G, H>(
  seed: A,
  ab: Fn<A, B>,
  bc: Fn<B, C>,
  cd: Fn<C, D>,
  de: Fn<D, E>,
  ef: Fn<E, F>,
  fg: Fn<F, G>,
  gh: Fn<G, H>,
): H;
export function pipe<A, B, C, D, E, F, G, H, I>(
  seed: A,
  ab: Fn<A, B>,
  bc: Fn<B, C>,
  cd: Fn<C, D>,
  de: Fn<D, E>,
  ef: Fn<E, F>,
  fg: Fn<F, G>,
  gh: Fn<G, H>,
  hi: Fn<H, I>,
): I;
export function pipe(seed: unknown, ...fns: Array<Fn<unknown, unknown>>) {
  return fns.reduce((result, fn) => fn(result), seed);
}
