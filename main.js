import  { knightTravalis } from "./knightTravalis.js"

const knightSim = knightTravalis();

let start = knightSim.vertex(0,0);
let target = knightSim.vertex(7,7);

console.log(knightSim.knightMoves(start, target));