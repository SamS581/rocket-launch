import {fitting} from './fitting.js'
console.log(JSON.stringify(fitting().map(g=>[...['position','normal'].map(k=>Array.from(g.attributes[k].array)),Array.from(g.index.array)])))
