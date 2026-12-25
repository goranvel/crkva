function vecernjaPocinje (date = new Date()) {
    const year = date.getFullYear();

    const jan = new Date(year, 0, 1).getTimezoneOffset();
    const jul = new Date(year, 6, 1).getTimezoneOffset();
 
    return date.getTimezoneOffset() < Math.max(jan, jul) ? 7 : 5
}

function updateVecernjaPocinje () {
    const vecernjaClass = document.getElementsByClassName("vecernja");

    for (vecernjeEl of vecernjaClass)
    {
        vecernjeEl.textContent = vecernjaPocinje();
    }
}

updateVecernjaPocinje()
