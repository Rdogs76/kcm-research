// Dealer trading results, entered by hand from earnings releases (no free API reports FICC by bank).
// UPDATE EACH EARNINGS SEASON: US banks report mid-Jan/Apr/Jul/Oct; Canadian banks late Feb/May/Aug and early Dec.
// After `nextUpdate`, the dashboard shows a "stale" warning and leaves these figures out of the rates-thesis score.
// Revenue in billions of reporting currency; yoy in %. `primary: false` marks a secondary (news) source.
export const TRADING = {
  quarter: "Q3 2026 (US, quarter ended Sept 30) · Q4 FY2026 (Canada, quarter ended Oct 31)",
  asOf: "2026-12-06",
  nextUpdate: { US: "2027-01-20", CA: "2027-03-07" },
  note: "Equities, not rates, drove dealer trading again. In US Q3 2026, FICC was flat to down at most dealers while equities rose 11–72% despite the Fed's September hike; in Canadian Q4 FY2026 (to Oct 31), markets revenue was roughly flat at RBC, BMO and National and down at TD, with fixed income and rates trading weaker, while Scotiabank (+18%, equities +41%) and CIBC (+10%, financing) led.",
  rows: [
    { symbol: "JPM", region: "US", name: "JPMorgan Chase", ficc: 5.4, ficcYoY: -4, eq: null, eqYoY: 49, driver: "Lower commodities, rates, credit and public finance; currencies & EM up", src: "https://finviz.com/news/401772/jpmorgan-chase-misses-third-quarter-earnings-estimates-as-fixed-income-trading-revenue-declines", primary: false },
    { symbol: "GS", region: "US", name: "Goldman Sachs", ficc: 3.47, ficcYoY: -1, eq: 6.44, eqYoY: 72, driver: "Intermediation −7% (mortgages, credit, rates); financing +14%; currencies & commodities up", src: "https://www.goldmansachs.com/pressroom/press-releases/current/pdfs/2026-q3-results.pdf", primary: true },
    { symbol: "C", region: "US", name: "Citigroup", ficc: 4.39, ficcYoY: 4, eq: 1.73, eqYoY: 14, driver: "Rates & currencies flat (FX up, rates down); spread products +13%", src: "https://www.sec.gov/Archives/edgar/data/0000831001/000110465926115323/c-ex99d1.htm", primary: true },
    { symbol: "MS", region: "US", name: "Morgan Stanley", ficc: 2.01, ficcYoY: -7, eq: 5.8, eqYoY: 41, driver: "Lower securitized credit and commodities", src: "https://www.sec.gov/Archives/edgar/data/0000895421/000089542126000288/a3q26msearningsrelease.htm", primary: true },
    { symbol: "BAC", region: "US", name: "Bank of America", ficc: 2.6, ficcYoY: -17, eq: 2.5, eqYoY: 11, driver: "Weaker mortgages, municipals and credit", src: "https://d1io3yog0oux5.cloudfront.net/_57b47cfcfa36e60b766b86c879f09ca2/bankofamerica/files/pages/fixed-income/09.30.2026_Fixed_Income_Materials.pdf", primary: true },
    { symbol: "RY.TO", region: "CA", name: "Royal Bank of Canada", ficc: null, ficcYoY: null, eq: null, eqYoY: null, markets: 1.787, marketsYoY: 2, driver: "Global Markets C$1.79B (+2%): stronger equities and FX trading, lower fixed income on wider credit spreads; Capital Markets revenue C$3.88B (+8%)", src: "https://www.sec.gov/Archives/edgar/data/0001000275/000119312526485872/d103278dex991.htm", primary: true },
    { symbol: "TD.TO", region: "CA", name: "TD Bank Group", ficc: null, ficcYoY: null, eq: null, eqYoY: null, markets: 0.725, marketsYoY: -16, driver: "Wholesale trading-related revenue (TEB) C$725M vs C$865M; Wholesale revenue C$2.43B (+11%) on equity investments and lending", src: "https://www.cantechletter.com/newswires/td-bank-group-reports-fourth-quarter-and-fiscal-2026-results/", primary: false },
    { symbol: "BMO.TO", region: "CA", name: "BMO Financial Group", ficc: null, ficcYoY: null, eq: null, eqYoY: null, markets: 1.032, marketsYoY: 0, driver: "Global Markets C$1.03B, relatively unchanged: higher equities and commodities trading offset by lower interest rate trading", src: "https://www.sec.gov/Archives/edgar/data/0000927971/000119312526485095/d397270dex991.htm", primary: true },
    { symbol: "BNS.TO", region: "CA", name: "Scotiabank", ficc: null, ficcYoY: null, eq: 0.453, eqYoY: 41, markets: 0.975, marketsYoY: 18, driver: "GBM capital markets +18% (equities C$453M +41%, FICC C$522M +3%); GBM revenue C$1.78B (+12%)", src: "https://www.scotiabank.com/content/dam/scotiabank/corporate/quarterly-reports/2026/q4/Q426_Investor_Presentation.pdf", primary: true },
    { symbol: "CM.TO", region: "CA", name: "CIBC", ficc: null, ficcYoY: null, eq: null, eqYoY: null, markets: 0.910, marketsYoY: 10, driver: "Global markets C$910M vs C$825M on higher financing activity and realized gains; Capital Markets revenue C$1.64B (+8%)", src: "https://www.cibc.com/content/dam/cibc-public-assets/about-cibc/investor-relations/pdfs/quarterly-results/2026/q426newsrelease-en.pdf", primary: true },
    { symbol: "NA.TO", region: "CA", name: "National Bank of Canada", ficc: null, ficcYoY: null, eq: 0.295, eqYoY: -8, markets: 0.481, marketsYoY: -1, driver: "Global Markets C$481M (−1%): equities −8%, rates & credit +2%, commodities & FX +60%", src: "https://www.nbc.ca/content/dam/bnc/a-propos-de-nous/relations-investisseurs/resultats-trimestriels/2026/comm-q4-2026.pdf", primary: true },
  ],
  context: { fed: "FOMC raised the fed funds target range 25 bp to 3.75–4.00% on Sept 16, 2026", src: "https://federalreserve.gov/newsevents/pressreleases/monetary20260916a.htm" },
};

// Which regions' figures are past their next scheduled update.
export function tradingStatus(now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  const stale = Object.entries(TRADING.nextUpdate).filter(([, d]) => today > d).map(([r]) => r);
  return { stale, ageDays: Math.round((now - Date.parse(TRADING.asOf)) / 86400000) };
}
