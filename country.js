/*
In a module file:
Create an object storing country info with emoji and fun fact
Write a function that accepts a country string and returns the info object
Export this function
*/

const countryInfo = {
  japan: {
    fact: 'Home to Mount Fuji',
    emoji: '🗻',
  },
};

export function countryFact(countrySelect) {
  return countryInfo[countrySelect];
}
