"use strict";

/*
   New Perspectives on HTML5, CSS3, and JavaScript 6th Edition
   Tutorial 13
   Case Problem 1

   Author: Craig Adamson
   Date:  5/7/2026 
   
   Filename: mpl_links.js

*/

// Run this code after the page finishes loading
window.addEventListener("load", function() {

   // Reference all select elements inside the govLinks form
   var allSelect = document.forms.govLinks.getElementsByTagName("select");

   // Loop through each select list
   for (var i = 0; i < allSelect.length; i++) {

      // Run this function when a user chooses an option
      allSelect[i].onchange = function(event) {

         // Change the browser location to the selected option value
         location.href = event.target.value;
      };
   }
});

