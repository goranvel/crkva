function vecernjaPocinje (date = new Date()) {
   	const year = date.getFullYear();
	
    const jan = new Date(year, 0, 1).getTimezoneOffset();
    const jul = new Date(year, 6, 1).getTimezoneOffset();

    console.log("jan "+jan)
    console.log("jul "+jul)

    console.log("ctime offset"+date.getTimezoneOffset())
      
   return date.getTimezoneOffset() < Math.max(jan, jul) ? 7 : 5
}

function updateVecernjaPocinje () {
    const vecernjaClass = document.getElementsByClassName("vecernja");

    console.write("Here")

    vecernjaClass.for ((vecernjeEl) => {
        vecernjeEl.textContent = vecernjaPocinje();
    }
}

updateVecernaPocinje()