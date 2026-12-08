function calcNetFee(months, monthlyFee, discountPercent) {
    let totalFee = months * monthlyFee;
    let discount = totalFee * discountPercent / 100;
    let netFee = totalFee - discount;
    return netFee;
}
console.log(calcNetFee(6, 1800, 10));
console.log(calcNetFee(3, 2200, 0));



const lateFee = function(days) {

    if (days <= 5) {
        return days * 50;
    } else {
        return (5 * 50) + ((days - 5) * 100);
    }

};

console.log(lateFee(3));
console.log(lateFee(8));



const formatRupees = amount => {
    return "₹" + amount.toLocaleString("en-IN");
};
console.log(formatRupees(950));
console.log(formatRupees(9720));
console.log(formatRupees(125000));



function buildReceipt(name, months, monthlyFee, discountPercent, lateDays) {

    let fee = calcNetFee(months, monthlyFee, discountPercent);

    let late = lateFee(lateDays);

    let total = fee + late;

    return name + " | Fee " + formatRupees(fee) +
        " | Late " + formatRupees(late) +
        " | Total " + formatRupees(total);
}

console.log(buildReceipt("Aarav", 6, 1800, 10, 3));
console.log(buildReceipt("Diya", 3, 2200, 0, 8));
console.log(buildReceipt("Riya", 5, 2000, 5, 2));

