/* Created by Goran Veletic, carefully read LICENCE and concur with them.
 * As stated in licence agreement copyrights not reserved, I am too lazy to do so
 */

// Function that returns the time of staturday lidurgy based on DTS (day time saving)
// Ова функција узима датзм и враћа вријеме суботње службе на основу љетњег/зимског рачзнаља временаЋ
function vecernjaPocinje (date = new Date()) {
    const year = date.getFullYear();

    const jan = new Date(year, 0, 1).getTimezoneOffset();
    const jul = new Date(year, 6, 1).getTimezoneOffset();
 
    return date.getTimezoneOffset() < Math.max(jan, jul) ? 7 : 5
}

// this function simply updates all occurances of time for Saturday night liturgy
// Ова функција мјења време литуркије у свим пољима гдје је ХТМЛ таг убачен
function updateVecernjaPocinje () {
    const vecernjaClass = document.getElementsByClassName("vecernja");

    for (vecernjeEl of vecernjaClass)
    {
        vecernjeEl.textContent = vecernjaPocinje();
    }
}

updateVecernjaPocinje()
