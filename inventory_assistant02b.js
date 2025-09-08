// Coding Challenge 02b

//Step 1
const itemName = "Vinyl";    
const unitCost = 3.25;             
const currentStock = 120;          
const reorderLevel = 100;          
const targetStock = 250;           
const weeklyDemand = 45;           
const supplierLeadTimeWeeks = 3; 

//Step 2
const weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity;

const stockDeficit = Math.max(0, targetStock - currentStock);

const reorderQuantity =
  (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks)
    ? Math.ceil(stockDeficit)
    : 0;

const estimatedReorderCost = reorderQuantity * unitCost;

const reorderNow =
  (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks);

  //Step 3

console.log("Item:", itemName);
console.log(
  "Weeks of Cover:",
  Number.isFinite(weeksOfCover) ? weeksOfCover.toFixed(2) : "Infinity"
);
console.log("Reorder Now?:", reorderNow);
console.log("Recommended Reorder Quantity:", reorderQuantity);
console.log("Estimated Reorder Cost: $" + estimatedReorderCost.toFixed(2));