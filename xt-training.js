/* Training eligibility is separate from the wave prefix. XT1/2/3 regular ★4 011–025
 * and XT1 legacy 001–003; normal ★5 are NOT assumed eligible.
 * Official: https://pokemonfrienda.com/howto/20.html
 * https://pokemonfrienda.com/howto/18.html
 * https://pokemonfrienda.com/new/xt1.html ; https://pokemonfrienda.com/howto/3.html
 * Additional eligible IDs explicitly confirmed by printed XT marks in supplied images.
 * No numerical trained-attack or energy correction is assumed.
 */
const xtTraining=(()=>{
  function isEligible(id){return /^3-[123]-(?:01[1-9]|02[0-5])$/.test(id)||/^3-1-L0[123]$/.test(id)||/^3-[12]-07[12]★$/.test(id)||['3-2-L01','P-zeraora-300','P-ogerpon-296','P-charizard-288','P-darkrai-288','P-terapagos-300'].includes(id);}
  function normalize(value){const out={};if(value&&typeof value==='object'&&!Array.isArray(value))for(const [id,v] of Object.entries(value))if(isEligible(id)&&v===true)out[id]=true;return out;}
  return {isEligible,normalize};
})();