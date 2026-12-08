/* Training eligibility is separate from the wave prefix. XT1/2/3 regular ★4 011–025
 * and XT1 legacy 001–003; normal ★5 are NOT assumed eligible.
 * Official: https://pokemonfrienda.com/howto/20.html
 * https://pokemonfrienda.com/howto/18.html
 * https://pokemonfrienda.com/new/xt1.html ; https://pokemonfrienda.com/howto/3.html
 * Attack/energy ratios below are illustrative comparison coefficients, not measured stats.
 */
const xtTraining=(()=>{
  function isEligible(id){return /^3-[123]-(?:01[1-9]|02[0-5])$/.test(id)||/^3-1-L0[123]$/.test(id)||/^3-[12]-07[12]★$/.test(id);}
  function normalize(value){const out={};if(value&&typeof value==='object'&&!Array.isArray(value))for(const [id,v] of Object.entries(value))if(isEligible(id)&&v===true)out[id]=true;return out;}
  return {isEligible,normalize,attackRatio:1.08,energyRatio:1.09};
})();