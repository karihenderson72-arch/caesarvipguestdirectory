// Project 2 - Exercise 6: Caesar's VIP Guest Directory

// Start with this initial guest directory object:
const guests = {
  ANTONY: {
    title: "General",
    region: "Rome",
    dietaryPreference: "Vegetarian",
    pastGifts: ["Golden Laurel", "Chariot"]
  },
  CICERO: {
    title: "Orator",
    region: "Arpinum",
    dietaryPreference: "Omnivore",
    pastGifts: ["Scroll of Proverbs", "Quill"]
  }
};

// ------------------------------------------------------------------

// Step 1: Add "BRUTUS" to the guest directory.
guests.BRUTUS = {
  title: "Senator",
  region: "Rome",
  dietaryPreference: "Vegan",
  pastGifts: ["Silver Dagger", "Marble Bust"]
};

// ------------------------------------------------------------------

// Step 2: Update CICERO's past gifts to include a "Golden Lyre".
guests.CICERO.pastGifts.push("Golden Lyre");

// ------------------------------------------------------------------

// Step 3: Retrieve the region of "ANTONY".
const antonyRegion = guests.ANTONY.region;

// For verification (optional)
// console.log("Antony's Region:", antonyRegion); // Should be "Rome"

// ------------------------------------------------------------------

// Step 4: Due to unforeseen political events, "CICERO" needs to be discreetly removed from the guest list.
// Hint: Use the delete keyword to remove properties from an object.
delete guests.CICERO;

// ------------------------------------------------------------------

// Step 5: Assign ANTONY's profile to a new variable named generalProfile. 
// Then, using this new variable, change the region of ANTONY to "Egypt".
const generalProfile = guests.ANTONY;
generalProfile.region = "Egypt";

// ------------------------------------------------------------------

/* // Question 1 Answer:
// After executing Step 5, what will be the region of ANTONY in the original guests object?
//
// The region will be "Egypt". 
// This is because 'generalProfile' is a REFERENCE to the original 'guests.ANTONY' object. 
// Changing the region via the 'generalProfile' variable directly modifies the region in the original 'guests' object.
*/

// For verification (optional)
// console.log(guests.ANTONY.region); // Should be "Egypt"
