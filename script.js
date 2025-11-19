/*
In script.js :
Import the function from the module
Write a showDestination() function that:
Reads the selected country from the dropdown
Gets the travel data
Updates the result container with emoji + fact
Register the function to the window so it works on click
*/

import { countryInfo } from './country.js';

function showDestination() {
  const countrySelect = document.getElementById('countrySelect').value;
  const countryFact = countryFact(countryInfo);
  const travelInfo = (document.getElementById(
    'travelInfo'
  ).innerHTML = `${countryFact}`);
}

showDestination();
