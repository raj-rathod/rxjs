import { observable, obsFrom, obsOf } from "./src/observables/observable.js";
import { concatMapObs, debounceObs, delayObs, filterObs, forkJoinObs, mapOb, mergeMapObs, switchMapObs, taksObs, tapObs } from "./src/oprators/oprators.js";
import { behaviourSubject, subject } from "./src/subjects/subjects.js";


// observable.subscribe(res=>{
//     console.log(res)
// },
// err=>{
//     console.log(err);
// },
// complete=>{
//     console.log('completed')
// }
// )

// obsFrom.subscribe(res=>{
//     console.log('Value from:',res);
// }, 
// err=>{
//     console.log(err);
// }
// );

// obsOf.subscribe(res=>{
//     console.log('values of:',res)
// })

// mapOb.subscribe(res=>{
//     console.log(res)
// })

// filterObs.subscribe({
//     next: value => {
//         console.log(value)
//     }
// })

// taksObs.subscribe({
//     next:value=>{
//         console.log(value)
//     }
// })

// delayObs.subscribe({
//     next:value=>{
//        console.log(value)
//     }
// })

// tapObs.subscribe({
//     next: value=>{
//         console.log('After map', value)
//     }
// })

// debounceObs.subscribe({
//     next:value=>{
//         console.log(value)
//     }
// })

// mergeMapObs.subscribe({
//     next:v=>{
//         console.log(v)
//     }
// })

// concatMapObs.subscribe({
//     next:v=>{
//         console.log(v);
//     }
// })

// switchMapObs.subscribe({
//     next:v=>{
//         console.log(v)
//     }
// })

// forkJoinObs.subscribe({
//     next:v=>{
//         console.log(v)
//     }
// })

subject.subscribe({
    next: v=>{
       console.log('subject 1:-',v)
    }
})

behaviourSubject.subscribe({
    next: v=>{
        console.log('beSubject 1:-',v);
    }
})

subject.next(2);
behaviourSubject.next('Rama');

subject.subscribe({
    next: v=>{
       console.log('subject 2:-',v)
    }
})

behaviourSubject.subscribe({
    next: v=>{
        console.log('beSubject 2:-',v);
    }
})

subject.next(3);
behaviourSubject.next('Raghav');

