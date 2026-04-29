import  { knightTravalis } from "./knightTravalis.js"

const knightSim = knightTravalis();

let start = knightSim.vertex(2,3);
let target = knightSim.vertex(6,6);

console.log(knightSim.knightMoves(start, target));