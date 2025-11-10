import { of, from, interval, forkJoin, combineLatest } from "rxjs";
import {
  map,
  filter,
  take,
  delay,
  debounceTime,
  throttleTime,
  mergeMap,
  concatMap,
  switchMap,
  catchError,
  tap
} from "rxjs/operators";


export const mapOb = of(1,2,3,4,5).pipe(map(x=> x*10));

export const filterObs = from([1,2,3,4,5,6,7]).pipe(filter(x=> x%2));

export const taksObs = interval(500).pipe(take(4));

export const delayObs = of('A','B','C').pipe(delay(1000), map(x=> x.toLowerCase()));

export const tapObs = of("Rajesh", "Ravi")
  .pipe(
    tap(name => console.log("Before map:", name)),
    map(name => name.toUpperCase())
  )

export const debounceObs = interval(200)
  .pipe(debounceTime(500), take(5));

export const mergeMapObs = of("A", "B", "C")
  .pipe(mergeMap(x => of(x + " -> processed").pipe(delay(500))))

export const concatMapObs = of("A", "B", "C")
  .pipe(concatMap(x => of(x + " -> processed").pipe(delay(500))))

export const switchMapObs = of("A", "B", "C", "D")
  .pipe(
    switchMap(x => of(`Switched to stream ${x}`))
  )

const api1$ = of("User").pipe(delay(1000));
const api2$ = of("Account").pipe(delay(1500));

export const forkJoinObs = forkJoin([api1$, api2$]);