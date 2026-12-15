const inventory = require("./inventory");

console.log("Danh sách hàng sắp hết:");
console.table(inventory.getLowStock(5));

console.log("Sau khi nhập 10 Mouse:");
console.log(inventory.importStock(2, 10));

console.log("Sau khi xuất 5 Mouse:");
console.log(inventory.exportStock(2, 5));