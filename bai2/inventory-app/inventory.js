const products = require("./products");

function importStock(id, amount) {
    if (!Number.isInteger(amount) || amount <= 0) {
        return "Số lượng không hợp lệ";
    }

    const product = products.find(function (product) {
        return product.id === id;
    });

    if (!product) {
        return "Không tìm thấy sản phẩm";
    }

    product.quantity += amount;

    return product;
}

function exportStock(id, amount) {
    if (!Number.isInteger(amount) || amount <= 0) {
        return "Số lượng không hợp lệ";
    }

    const product = products.find(function (product) {
        return product.id === id;
    });

    if (!product) {
        return "Không tìm thấy sản phẩm";
    }

    if (amount > product.quantity) {
        return "Không đủ hàng trong kho";
    }

    product.quantity -= amount;

    return product;
}

function getLowStock(threshold) {
    return products.filter(function (product) {
        return product.quantity < threshold;
    });
}

module.exports = { importStock, exportStock, getLowStock };