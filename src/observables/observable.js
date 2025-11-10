import {Observable} from 'rxjs';
import { from, of } from 'rxjs';

export const observable = new Observable(subscribe=>{
    subscribe.next(1);
    subscribe.next(2);
    subscribe.next(3);
    subscribe.complete();
})

export const obsFrom = from([1,2,3,4,5]);
export const obsOf = of(1,2,3,4)



