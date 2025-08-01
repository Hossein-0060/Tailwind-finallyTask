const goldWeight = document.querySelector("#gold-weight");
const dailyPrice = document.querySelector("#daily-price");
const showPrice = document.querySelector("#show-daily-price");
const showConstructionWages = document.querySelector("#show-constructionWages");
const showSalesProfit = document.querySelector("#sales-profit");
const showTax = document.querySelector("#show-tax");
const finalPrice = document.querySelector("#final-price");
const aghasiPrice = document.querySelector("#agasi-price");
const aghsiBenefit = document.querySelector("#agasi-benefit");
const aghasiFinal = document.querySelector("#aghasi-final-price");

goldWeight.addEventListener("input", calcGoldPrice);

function calcGoldPrice() {
  // قیمت طلای روز
  const goldPrice = dailyPrice.value;

  //   محاسبه قیمت طلای محصول : وزن * قیمت طلای روز
  const TotalPrice = goldPrice * goldWeight.value;
  const tolocalPrice = TotalPrice.toLocaleString("fa-IR");
  //   محاسبه اجرت ساخت : قیمت طلای روز * 0.18
  const constructionWages = goldPrice * 0.18;
  console.log(constructionWages);

  //   محاسبه سود فروش : قیمت طلا +اجرت ساخت   *0.7
  const SalesProfit = Math.trunc((TotalPrice + constructionWages) * 0.07);
  console.log(SalesProfit);

  //   محاسبه مالیات : سود فروش + اجرت ساخت *0.9
  const tax = Math.trunc((SalesProfit + constructionWages) * 0.09);

  //   نمایش مقادیر به کابر

  showPrice.innerHTML = tolocalPrice;
  if (TotalPrice !== 0) {
    showConstructionWages.innerHTML = constructionWages.toLocaleString("fa-IR");
    showSalesProfit.innerHTML = SalesProfit.toLocaleString("fa-IR");
    showTax.innerHTML = tax.toLocaleString("fa-IR");
    finalPrice.innerHTML = (
      TotalPrice +
      constructionWages +
      SalesProfit +
      tax
    ).toLocaleString("fa-IR");
    calcAghsiPrice(TotalPrice);
  }
}

function calcAghsiPrice(TotalPrice) {
  aghasiPrice.innerHTML = TotalPrice.toLocaleString("fa-IR");
  const aghasiBenefit = TotalPrice * 0.01;
  aghsiBenefit.innerHTML = aghasiBenefit.toLocaleString("fa-IR");
  aghasiFinal.innerHTML = (TotalPrice + aghasiBenefit).toLocaleString("fa-IR");
}
