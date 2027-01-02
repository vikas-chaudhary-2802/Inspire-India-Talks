// =====================================================================
// BUSINESS INSIGHTS  —  data + shared types for all three tabs.
//
// This project has THREE business tabs, each with its OWN data file and
// its OWN image folder:
//   1. Business Insights (news)  -> this file            -> public/images/business-insights/
//   2. Business Legacy           -> businesslegacy.ts    -> public/images/business-legacy/
//   3. Startups                  -> businessstartups.ts  -> public/images/business-startups/
//
// HOW TO ADD A NEWS ARTICLE:
//   1. Copy a { } block below and paste it at the TOP of the list.
//   2. Fill in the fields. Keep the quotes and commas.
//   3. Put the image in  public/images/business-insights/
//      and reference it as "/images/business-insights/your-file.jpg".
//
// Required: id, title, date, image, excerpt, content
// Optional: category, featured, readTime, sources
// =====================================================================
import { businesslegacy } from "./businesslegacy";
import { businessstartups } from "./businessstartups";
import type { ContentSource, EditorialImageMetadata } from "@/data/editorialTypes";

export interface BusinessInsight extends EditorialImageMetadata {
  id: string;
  title: string;
  date: string;        // "DD-MM-YYYY"
  image: string;
  excerpt: string;
  content: string;
  category?: string;
  featured?: boolean;
  readTime?: string;
  sources?: ContentSource[];
}

export const businessinsights: BusinessInsight[] = [
  {
    id: "ola-electric-slips-eighth-ev-two-wheeler-sales-december-2026",
    title: "Ola Electric Slips to Eighth Spot as India’s EV Two-Wheeler Sales Fall 18% in December 2026",
    date: "02-01-2027",
    category: "EV & Mobility",
    image: "/images/business-insights/ev-two-wheeler-sales-december-2026.jpg",
    excerpt: "India’s electric two-wheeler sales dropped 18% month-on-month to 1.85 lakh units in December 2026, with TVS Motor leading the market while Ola Electric slipped to eighth place with 6,085 units.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Electric scooter graphic displaying TVS, Bajaj, Ather, Hero, Greaves Electric Mobility, and Ola Electric logos",
    imageCaption: "TVS Motor led India’s 22.09 lakh-unit EV two-wheeler market across 2026 ahead of Bajaj Auto and Ather Energy.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/ola-electric-slips-to-eighth-spot-as-ev-two-wheeler-sales-fall-18-in-december-12974928",
    sources: [
      {
        title: "Entrackr: Ola Electric slips to eighth spot as EV two-wheeler sales fall 18% in December",
        url: "https://entrackr.com/news/ola-electric-slips-to-eighth-spot-as-ev-two-wheeler-sales-fall-18-in-december-12974928",
        publishedAt: "2027-01-01",
        accessedAt: "2027-01-02"
      }
    ],
    content: `India’s electric two-wheeler market declined 18% month-on-month in December 2026, with overall sales slipping to 1.85 lakh units from 2.25 lakh units in November, according to industry data reported by Entrackr. While nearly every major OEM registered a seasonal drop, TVS Motor held firmly onto the top spot as Ola Electric fell to eighth place.

TVS Motor led December sales with 48,285 units (down 18.41% from 59,179 units in November), capturing a 26.08% market share. Bajaj Auto retained second place at 38,632 units (-26.83% MoM from 52,796 units, 20.86% share), widening TVS Motor’s lead from 6,383 units in November to 9,653 units. Ather Energy stood third with near-flat volume of 33,031 units (vs 33,208 in November, 17.84% share), followed by Hero MotoCorp in fourth at 21,087 units (-25.29%, 11.39% share) and Greaves Electric Mobility in fifth at 8,622 units (-32.04%, 4.66% share).

Further down the table, BGauss Auto climbed 7.56% MoM to 6,647 units, edging past River Mobility (6,110 units, -12.48%) and eighth-ranked Ola Electric, whose volumes dropped 30.89% MoM to 6,085 units (from 8,805 in November, 3.29% share). Smaller challengers Motovolt Mobility (1,768 units) and E-Sprinto Green Energy (1,700 units) posted sharp monthly gains of over 100% and 93.18%, respectively.

Across full-year 2026, India’s electric two-wheeler segment logged 22.09 lakh total sales, with the top five players accounting for 18.23 lakh units (around 82.5% share)—led by TVS Motor (5.8 lakh), Bajaj Auto (4.95 lakh), Ather Energy (3.6 lakh), Hero MotoCorp (2.52 lakh), and Ola Electric (1.35 lakh).`,
  },
  {
    id: "the-souled-store-crosses-700-cr-revenue-fy26-profit-26x",
    title: "The Souled Store Crosses Rs 700 Crore Revenue in FY26 as Net Profit Jumps 2.6X to Rs 29.3 Crore",
    date: "01-01-2027",
    category: "Consumer & D2C",
    image: "/images/business-insights/the-souled-store-fy26-revenue.jpg",
    excerpt: "Pop-culture D2C fashion brand The Souled Store grew FY26 operating revenue 42.5% year-on-year to Rs 701 crore while surging net profit 166% to Rs 29.3 crore and doubling EBITDA to Rs 102 crore.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "The Souled Store founders beside red storefront, logo, and rising revenue bars",
    imageCaption: "The Souled Store surpassed Rs 701 crore in FY26 operating revenue while expanding EBITDA margin from 8% to 14%.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/the-souled-store-crosses-rs-700-cr-revenue-in-fy26-profit-jumps-26x-12968049",
    sources: [
      {
        title: "Entrackr: The Souled Store crosses Rs 700 Cr revenue in FY26; profit jumps 2.6X",
        url: "https://entrackr.com/fintrackr/the-souled-store-crosses-rs-700-cr-revenue-in-fy26-profit-jumps-26x-12968049",
        publishedAt: "2026-12-31",
        accessedAt: "2027-01-01"
      }
    ],
    content: `After seeing profitability dip in FY25, direct-to-consumer fashion brand The Souled Store staged a sharp operational rebound in FY26—lifting operating revenue 42.5% year-on-year to Rs 701 crore from Rs 492 crore in FY25, according to Registrar of Companies (RoC) filings reviewed by Entrackr.

Founded in 2014, The Souled Store builds pop-culture-inspired apparel across superheroes, films, and television franchises, having broadened from graphic T-shirts into footwear and lifestyle merchandise sold across its website and offline retail stores.

Total expenditure increased at a slower 36.8% pace to Rs 667 crore during FY26. Procurement remained the largest cost component at 52% of total spending, rising 42.4% to Rs 346 crore (up from Rs 243 crore in FY25), while employee benefit expenses grew 48% to Rs 80 crore, advertising and promotions climbed 29.8% to Rs 74 crore, depreciation jumped 72.4% to Rs 50 crore, and transportation accounted for Rs 32 crore.

Stronger revenue scale drove significant operating leverage: net profit soared 166% (2.6X) to Rs 29.3 crore from Rs 11 crore in FY25, and EBITDA more than doubled from Rs 40.76 crore to Rs 102 crore—expanding EBITDA margin from 8% to 14% and boosting ROCE from 4.2% to 13.5% while spending Rs 0.95 per rupee of operating revenue. Within India’s competitive new-age apparel segment—alongside Snitch (Rs 835 crore FY26 revenue), Rare Rabbit (around Rs 808 crore in FY25), Bewakoof, and Wrogn (Rs 244 crore in FY26)—The Souled Store’s licensed pop-culture identity and expanding store network stand out.`,
  },
  {
    id: "unacademys-revenue-drops-23-fy26-losses-420-cr",
    title: "Unacademy’s FY26 Operating Revenue Drops 23% to Rs 537.6 Crore as Net Loss Stands at Rs 419.6 Crore",
    date: "31-12-2026",
    category: "EdTech & Financials",
    image: "/images/business-insights/unacademy-fy26-revenue.jpg",
    excerpt: "Unacademy posted a third straight annual revenue contraction in FY26, with operating revenue falling 23.4% to Rs 537.6 crore and net loss standing at Rs 419.6 crore despite slashing employee costs by 46.3%.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Unacademy executive graphic with online lecture laptop, smartphone, graduation cap, and revenue chart",
    imageCaption: "Unacademy trimmed total expenditure 13.6% to Rs 1,098.8 crore in FY26 while closing with Rs 740 crore in cash reserves prior to its upGrad acquisition.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/unacademys-revenue-drops-23-in-fy26-losses-stands-at-rs-420-cr-12967996",
    sources: [
      {
        title: "Entrackr: Unacademy’s revenue drops 23% in FY26, losses stands at Rs 420 Cr",
        url: "https://entrackr.com/fintrackr/unacademys-revenue-drops-23-in-fy26-losses-stands-at-rs-420-cr-12967996",
        publishedAt: "2026-12-31",
        accessedAt: "2026-12-31"
      }
    ],
    content: `Edtech platform Unacademy recorded a third consecutive year of contraction in FY26, with operating revenue dropping 23.4% year-on-year to Rs 537.6 crore from Rs 701.8 crore in FY25 (following a 16.4% decline a year earlier), according to Registrar of Companies (RoC) filings reviewed by Entrackr.

Sales from educational services—nearly 99% of Unacademy’s core operations—fell 23.9% to Rs 531.9 crore (from Rs 699.3 crore), complemented by Rs 3.6 crore from online advertising and Rs 2.1 crore from commissions. Including Rs 131.5 crore in non-operating income from fixed deposit and investment interest brought total FY26 income to Rs 669 crore.

Cost rationalization reduced total expenditure by 13.6% to Rs 1,098.8 crore (vs Rs 1,272.3 crore in FY25). Employee benefit expenses dropped sharply by 46.3% to Rs 296.5 crore (from Rs 552.1 crore), aided by ESOP costs falling from Rs 288.6 crore to Rs 105 crore, while advertising slipped 6.4% to Rs 205.2 crore. Miscellaneous expenses—spanning educator payouts, offline partner fees, content development, payment gateways, and bad debts—totaled Rs 311.6 crore, and depreciation and amortization rose 17.3% to Rs 121.4 crore.

Despite lower spending, operating margins stayed strained: EBITDA loss stood at Rs 411.6 crore (-76.56% margin vs -61.19% in FY25), and Unacademy spent Rs 2.04 to earn every rupee of operating revenue. Net loss reached Rs 419.6 crore (marginally below Rs 435.4 crore in FY25), while cash and bank balances contracted 36.6% to Rs 740 crore as of March 2026. The numbers land shortly after upGrad completed its all-stock acquisition of Unacademy in September 2026 at just over 200 million USD—a steep reset from its 3.4 billion USD peak in 2021—followed by Gaurav Munjal transitioning to Executive Chairman and Akhilendra Kumar taking over as CEO in November.`,
  },
  {
    id: "hangyo-posts-329-cr-revenue-fy26-profit-nosedives-87",
    title: "Hangyo Posts Rs 329 Crore Revenue in FY26 as Net Profit Drops 87% to Rs 1.7 Crore",
    date: "30-12-2026",
    category: "Consumer & D2C",
    image: "/images/business-insights/hangyo-fy26-revenue.jpg",
    excerpt: "Ice cream maker Hangyo grew FY26 operating revenue 9% year-on-year to Rs 329 crore and total income to Rs 334 crore, while rising raw material and payroll costs pulled net profit down 87% to Rs 1.7 crore.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Hangyo leadership in front of Hangyo plant, logo, and ice cream scoops",
    imageCaption: "Hangyo reached Rs 329 crore in FY26 operating revenue across general trade, modern trade, and quick commerce while preserving a 7% EBITDA margin.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/hangyo-posts-rs-329-cr-revenue-in-fy26-profit-nosedives-87-12962615",
    sources: [
      {
        title: "Entrackr: Hangyo posts Rs 329 Cr revenue in FY26, profit nosedives 87%",
        url: "https://entrackr.com/fintrackr/hangyo-posts-rs-329-cr-revenue-in-fy26-profit-nosedives-87-12962615",
        publishedAt: "2026-12-30",
        accessedAt: "2026-12-30"
      }
    ],
    content: `Ice cream maker Hangyo recorded a 9% year-on-year increase in operating revenue to Rs 329 crore in FY26, up from Rs 302 crore in FY25, according to Registrar of Companies (RoC) filings reviewed by Entrackr. Adding Rs 5 crore in finance income lifted total FY26 income to Rs 334 crore compared with Rs 304 crore a year earlier.

Founded in 2003 by Pradeep Pai and Dinesh Pai, Hangyo sells cups, cones, sorbets, sticks, tubs, and kulfis across general trade, modern trade, and digital channels including quick commerce. However, cost inflation squeezed profitability sharply during the fiscal year: material procurement—accounting for 56% of total expenditure—climbed 13.4% to Rs 186 crore (from Rs 164 crore in FY25), employee benefits rose 28.1% to Rs 37.25 crore, and advertising accounted for roughly Rs 20 crore alongside freight, legal, and operating overheads.

With total expenditure rising 16.3% to Rs 332 crore (against Rs 286 crore in FY25), Hangyo’s net profit fell 87% to Rs 1.7 crore from Rs 12.9 crore in FY25. On a unit basis, the company spent Rs 1.01 to generate each rupee of operating revenue while maintaining a 7% positive EBITDA margin and 0.7% ROCE, closing FY26 with Rs 147 crore in current assets including Rs 41.3 crore in cash reserves.

Backed by roughly 30 million USD in funding to date—including a 25 million USD round led by Faering Capital in August 2024—Hangyo competes against NIC Ice Creams, Go Zero, and Hocco amid intensifying competition across India’s organized ice cream market.`,
  },
  {
    id: "uppercase-raises-29-cr-series-b-equentis-accel-co-founders",
    title: "Uppercase Raises Rs 29.06 Crore in Ongoing Series B Round Led by Equentis",
    date: "29-12-2026",
    category: "Consumer & D2C",
    image: "/images/business-insights/uppercase-funding.jpg",
    excerpt: "D2C luggage and travel gear brand Uppercase raised Rs 29.06 crore (over 3 million USD) in an ongoing Series B round led by Equentis with India Accelerator, Accel India, Finvolve, Lead Angels, and co-founders at an estimated Rs 575 crore valuation.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Uppercase founder in front of Uppercase retail storefront and funding chart",
    imageCaption: "Mumbai-based travel gear brand Uppercase secured Rs 29.06 crore in CCPS funding at an estimated Rs 575 crore post-money valuation.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/exclusive/exclusive-uppercase-raises-fresh-funds-from-equentis-india-accelerator-accel-co-founders-others-12955820",
    sources: [
      {
        title: "Entrackr: Exclusive: Uppercase raises fresh funds from Equentis, India Accelerator, Accel, co-founders, others",
        url: "https://entrackr.com/exclusive/exclusive-uppercase-raises-fresh-funds-from-equentis-india-accelerator-accel-co-founders-others-12955820",
        publishedAt: "2026-12-28",
        accessedAt: "2026-12-29"
      }
    ],
    content: `Direct-to-consumer (D2C) luggage brand Uppercase has raised Rs 29.06 crore (over 3 million USD) in an ongoing Series B round led by Equentis, with participation from India Accelerator, existing investor Accel India, Finvolve, Lead Angels, company co-founders, and angel investors.

Per regulatory filings accessed by Entrackr, the Mumbai-based company allotted 1,14,980 compulsorily convertible preference shares (CCPS) at Rs 2,527.5 per share. Equentis anchored the round with Rs 6.05 crore, followed by India Accelerator at Rs 5.6 crore, Accel India at Rs 3 crore, and Finvolve alongside co-founder Sukanya Roy Ghose at Rs 2 crore each. Lead Angels invested Rs 1.5 crore, while Shaila Ulhas Kandalgaokar and joint investors Pratibha Kantilal Dedhia and Jugal Bhavanji Gada invested Rs 1 crore each. Co-founder Arnob Kumar Mondal and seven individual angels contributed Rs 50 lakh each.

Entrackr estimates the latest tranche values Uppercase at roughly Rs 575 crore post-money—building on Rs 20 crore raised from existing backers in April 2026 at a Rs 534 crore (57 million USD) valuation.

Operated under Acefour Accessories and founded by Sudip Ghose alongside Uday Sodhi and Arnob Mondal, Uppercase sells sustainable, durability-focused backpacks, suitcases, and travel gear. While FY26 filings are pending, the company grew FY25 operating revenue 34% year-on-year to Rs 83 crore (vs Rs 62 crore in FY24) as losses widened to Rs 35 crore, with fresh proceeds earmarked for growth and expansion.`,
  },
  {
    id: "olyv-reports-500-cr-income-fy26-profits-triple",
    title: "Olyv Reports Rs 499 Crore Total Income in FY26 as Profit Nearly Triples to Rs 73 Crore",
    date: "28-12-2026",
    category: "FinTech & Lending",
    image: "/images/business-insights/olyv-fy26-income.jpg",
    excerpt: "Digital lending platform Olyv (formerly Smartcoin) grew FY26 operating revenue 37% to Rs 472 crore and total income to Rs 499 crore, while net profit nearly tripled from Rs 26 crore to Rs 73 crore.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Olyv leadership team in front of green financial growth chart and credit score graphic",
    imageCaption: "Olyv expanded total income to Rs 499 crore and posted Rs 88 crore EBITDA while spending Re 0.89 per rupee of operating revenue.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/olyv-reports-rs-500-cr-income-in-fy26-profits-tripples-12955690",
    sources: [
      {
        title: "Entrackr: Olyv reports Rs 500 Cr income in FY26; profits tripples",
        url: "https://entrackr.com/fintrackr/olyv-reports-rs-500-cr-income-in-fy26-profits-tripples-12955690",
        publishedAt: "2026-12-28",
        accessedAt: "2026-12-28"
      }
    ],
    content: `Bengaluru-based digital lending marketplace Olyv (formerly Smartcoin) grew operating revenue 37% year-on-year to Rs 472 crore in FY26 from Rs 345 crore in FY25, according to annual filings reviewed by Entrackr. Adding Rs 27 crore from fixed deposit interest and brokerage commissions pushed total income to Rs 499 crore.

Founded in 2015, Olyv connects micro-merchants, self-employed workers, small retailers, blue- and grey-collar earners, and salaried borrowers with lending partners including Northern Arc, Vivriti Capital, InCred, and Poonawalla Fincorp. Processing fees anchored nearly 52% of operating revenue at Rs 245 crore (+27% YoY from Rs 193 crore), while financial consultancy and support services rose 42% to Rs 115 crore and consumer loan interest jumped 39% to Rs 86 crore alongside Rs 26 crore from allied charges.

With total expenses expanding at a slower 29% pace to Rs 420 crore—led by Rs 136 crore in miscellaneous costs (credit bureau, collection, verification, and indemnification), Rs 82 crore in advertising (+22.4%), Rs 62 crore in employee benefits (+29.2%), Rs 52 crore in NPA provisions (+30%), and Rs 36 crore in finance costs—net profit nearly tripled to Rs 73 crore from Rs 26 crore in FY25.

Olyv posted Rs 88 crore in EBITDA (18.7% margin, 18.3% ROCE), spent Re 0.89 per rupee of operating revenue, and closed FY26 with Rs 819 crore in current assets including Rs 348 crore in cash reserves—momentum that supported nearly 30 million USD in 2026 funding, highlighted by a 23 million USD round led by Fundamentum.`,
  },
  {
    id: "cred-gets-rbi-nod-acquire-remaining-stake-newtap-finance",
    title: "CRED Gets RBI Nod to Acquire Remaining 74.78% Stake in Newtap Finance",
    date: "27-12-2026",
    category: "FinTech & Regulation",
    image: "/images/business-insights/cred-newtap-finance-rbi.jpg",
    excerpt: "CRED parent Dreamplug Technologies secured RBI approval to acquire the remaining 74.78% stake in NBFC Newtap Finance—taking its ownership to 100% and making the lender a wholly owned subsidiary.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "CRED and Newtap Finance puzzle pieces joined in front of Reserve Bank of India stamp",
    imageCaption: "Following RBI approval dated December 22, 2026, CRED will gain full control of Newtap Finance after a three-year regulatory wait.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/cred-gets-rbi-nod-to-acquire-remaining-7478-stake-in-newtap-finance-12950083",
    sources: [
      {
        title: "Entrackr: CRED gets RBI nod to acquire remaining 74.78% stake in Newtap Finance",
        url: "https://entrackr.com/news/cred-gets-rbi-nod-to-acquire-remaining-7478-stake-in-newtap-finance-12950083",
        publishedAt: "2026-12-26",
        accessedAt: "2026-12-27"
      }
    ],
    content: `CRED has secured approval from the Reserve Bank of India (RBI) to acquire the remaining 74.78% stake in Newtap Finance, clearing the path to convert the non-banking financial company (NBFC) into a wholly owned subsidiary.

According to a joint public notice published on December 26, 2026 by Newtap Finance and CRED parent Dreamplug Technologies Pvt Ltd (DTPL), the central bank granted clearance via a letter dated December 22, 2026. Currently holding a 25.22% stake, DTPL will acquire the remaining shares through a combination of secondary purchases from existing investors and a primary equity subscription—reaching 100% paid-up share capital on a fully diluted basis. The transfer takes effect 30 days after notice publication, subject to closing conditions.

The nod marks an important regulatory turnaround over three years after the RBI rejected CRED’s August 2023 application to increase its stake in the lender. Back then, CRED held 23.6% while founder Kunal Shah indirectly controlled the balance via Newtap Technologies after acquiring control in 2022. Newtap Finance (formerly Parfait Financial Investments) subsequently built an independent footprint extending retail loans through digital channels and co-lending partnerships.

Full ownership hands CRED direct control over Newtap’s balance-sheet lending operations, reducing reliance on external NBFC partners while positioning the fintech to expand its credit suite and retain a larger share of lending economics in-house.`,
  },
  {
    id: "pilgrims-revenue-jumps-69-to-691-cr-fy26",
    title: "Pilgrim’s Revenue Surges 69% to Rs 691 Crore in FY26 as Losses Stay Elevated at Rs 73 Crore",
    date: "26-12-2026",
    category: "Consumer & D2C",
    image: "/images/business-insights/pilgrim-fy26-revenue.jpg",
    excerpt: "Mumbai-based beauty and personal care brand Pilgrim scaled FY26 operating revenue 69.36% to Rs 691 crore—nearly 9.5X its FY23 base—while net losses rose 6.5% to Rs 73 crore.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Pilgrim founder Anurag Kedia beside Pilgrim logo and growth bar charts",
    imageCaption: "Pilgrim expanded revenue to Rs 691 crore across 90+ SKUs and 25,000+ pin codes in FY26 while focusing on cost discipline ahead of scale.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/pilgrims-revenue-jumps-69-to-rs-691-cr-in-fy26-losses-remain-elevated-12947017",
    sources: [
      {
        title: "Entrackr: Pilgrim's revenue jumps 69% to Rs 691 Cr in FY26; losses remain elevated",
        url: "https://entrackr.com/fintrackr/pilgrims-revenue-jumps-69-to-rs-691-cr-in-fy26-losses-remain-elevated-12947017",
        publishedAt: "2026-12-25",
        accessedAt: "2026-12-26"
      }
    ],
    content: `Beauty and personal care (BPC) startup Pilgrim grew its operating revenue 69.36% year-on-year to Rs 691 crore in FY26, up from Rs 408 crore in FY25—representing a nearly 9.5X expansion from Rs 73 crore in FY23, according to Registrar of Companies (RoC) filings reviewed by Entrackr.

Founded in 2019 by Anurag Kedia, the Mumbai-based brand sells over 90 SKUs spanning skincare, haircare, face care, and fragrances across more than 25,000 pin codes. Its top line comes entirely from product sales distributed across general trade, salons, exports, modern trade, online marketplaces, third-party seller channels, and direct-to-consumer platforms.

Scaling omnichannel distribution carried heavy operating outlays: total expenses climbed to Rs 773 crore in FY26 compared with Rs 486 crore in FY25. Material procurement remained the largest line item at Rs 235 crore, followed by employee benefits at Rs 64 crore, transportation at Rs 48.5 crore, and commissions at Rs 45.78 crore alongside legal and administrative overheads. As a result, net losses widened 6.5% to Rs 73 crore (from Rs 69 crore in FY25), with an EBITDA margin of -11% and ROCE of -74.6%—equating to Rs 1.12 spent for every rupee of operating revenue.

Pilgrim ended FY26 with Rs 288 crore in total current assets, including Rs 83 crore in cash and bank balances. Having raised over 50 million USD to date—including a Rs 200 crore round in March 2025 at roughly a Rs 3,000 crore pre-money valuation backed by Vertex Ventures, Fireside Ventures, and Narotam Sekhsaria Family Office—the brand competes alongside Minimalist, Mamaearth, and The Derma Co inside an Indian BPC market projected by 1Lattice to expand from 27 billion USD in FY25 to 39 billion USD by FY30.`,
  },
  {
    id: "palmonas-fy26-revenue-6x-to-231-cr-ad-cost-7x",
    title: "Palmonas Clocks 6X FY26 Revenue Growth to Rs 231 Crore as Ad Spend Jumps 7X",
    date: "25-12-2026",
    category: "Consumer & D2C",
    image: "/images/business-insights/palmonas-fy26-revenue.jpg",
    excerpt: "Demi-fine jewellery D2C brand Palmonas surged nearly 6X in FY26 operating revenue to Rs 231 crore while staying EBITDA-positive at Rs 3.75 crore, even as ad spending soared nearly 7X to Rs 112 crore.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Palmonas co-founders Pallavi Mohadikar and Amol Patwari beside Palmonas ring and jewellery boxes",
    imageCaption: "Palmonas crossed Rs 231 crore in operating revenue within three years of launch while closing a 40 million USD Series B round entering FY27.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/palmonas-clocks-6x-revenue-growth-to-rs-231-cr-in-fy26-ad-cost-balloons-7x-12943569",
    sources: [
      {
        title: "Entrackr: Palmonas clocks 6X revenue growth to Rs 231 Cr in FY26, ad cost balloons 7X",
        url: "https://entrackr.com/fintrackr/palmonas-clocks-6x-revenue-growth-to-rs-231-cr-in-fy26-ad-cost-balloons-7x-12943569",
        publishedAt: "2026-12-24",
        accessedAt: "2026-12-25"
      }
    ],
    content: `Demi-fine jewellery brand Palmonas surged nearly six-fold in operating revenue to Rs 231 crore during FY26, up sharply from Rs 39 crore in FY25, according to annual filings reviewed by Entrackr. Factoring in Rs 3 crore of interest income, total revenue climbed to Rs 233 crore compared with Rs 39.5 crore a year earlier.

Founded in 2022 in Pune by Amol Patwari and Pallavi Mohadikar, Palmonas sells 18K gold-vermeil coated stainless steel necklaces, rings, bracelets, earrings, and mangalsutras—with jewellery sales representing 100% of its FY26 operating revenue. Material procurement required just Rs 61 crore against Rs 231 crore in sales, underscoring healthy gross product economics.

However, scaling customer visibility required aggressive marketing spend: advertising expenses jumped nearly seven-fold from Rs 17 crore in FY25 to Rs 112 crore in FY26, while employee benefit costs increased 9.6X to Rs 24 crore. Consequently, total expenses climbed 7.2X year-on-year to Rs 246 crore (vs Rs 34 crore in FY25), pushing Palmonas to a net loss of Rs 11 crore compared with a Rs 4 crore profit in FY25—though EBITDA remained positive at Rs 3.75 crore (2% margin).

At the unit level, Palmonas spent Rs 1.06 to earn every rupee of operating revenue and ended FY26 with Rs 295 crore in current assets, including Rs 1.72 crore in cash and bank balances. Entering FY27, the company closed a 40 million USD Series B round led by Xponentia Capital and Vertex Growth Fund with Vertex Ventures participating—positioning it to build repeat-purchase loyalty while competing against GIVA, BlueStone, COLUXE, Fiona Diamonds, and Jewelbox.`,
  },
  {
    id: "bounce-raises-27-mn-led-by-sofina-eicher-motors",
    title: "Bounce Raises 27 Million USD Led by Sofina as Eicher Motors Joins Strategic Round",
    date: "24-12-2026",
    category: "EV & Mobility",
    image: "/images/business-insights/bounce-sofina-funding.jpg",
    excerpt: "Electric two-wheeler startup Bounce raised 27 million USD (around Rs 240 crore) led by Belgium-based Sofina alongside Eicher Motors, Razor Capital, Accel, and B Capital to expand its rental fleet from 15,000 to 1 lakh scooters.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Bounce co-founders Vivekananda Hallekere, Anil G, and Varun Agni beside a yellow electric scooter",
    imageCaption: "Bounce secured 27 million USD led by Sofina alongside a strategic manufacturing and supply chain partnership with Royal Enfield parent Eicher Motors.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/bounce-raises-27-mn-led-by-sofina-eicher-motors-joins-the-round-12940405",
    sources: [
      {
        title: "Entrackr: Bounce raises 27 Mn USD led by Sofina, Eicher Motors joins the round",
        url: "https://entrackr.com/news/bounce-raises-27-mn-led-by-sofina-eicher-motors-joins-the-round-12940405",
        publishedAt: "2026-12-23",
        accessedAt: "2026-12-24"
      }
    ],
    content: `Electric two-wheeler startup Bounce has raised 27 million USD (approximately Rs 240 crore) in an equity round led by Belgium-based investment firm Sofina, with participation from Eicher Motors, Razor Capital, and existing investors Accel and B Capital.

Alongside its capital commitment, Royal Enfield parent Eicher Motors—making its sole startup investment in the commercial rental segment—has entered a strategic partnership with Bounce covering manufacturing and supply chain capabilities. Bounce intends to scale its electric scooter fleet from 15,000 vehicles to 1 lakh over the next 24 months.

Founded by Vivekananda Hallekere, Anil G, and Varun Agni, Bounce (WickedRide Adventure Services) designs, manufactures at its Bhiwadi plant in Rajasthan, and operates electric scooters tailored for India’s gig and delivery workforce. Its rental and battery-swapping model eliminates upfront vehicle purchase costs for delivery riders across Bengaluru, Delhi-NCR, Hyderabad, and Mumbai—collectively logging over 3.5 crore kilometres monthly at more than 100 kilometres per scooter daily.

Having pivoted back toward scooter rentals after an earlier direct-sales phase, Bounce had scaled to nearly 14,000 rental scooters generating an annualized revenue run rate near 15 million USD by September. For full-year FY26, Bounce posted consolidated operating revenue of Rs 44.05 crore (Rs 35.78 crore from rentals), reported EBITDA of Rs 9.59 crore (adjusted EBITDA loss of Rs 1.83 crore after ESOP and non-cash items), and a consolidated net loss of Rs 5.48 crore.`,
  },
  {
    id: "hocco-raises-460-cr-from-sofina",
    title: "Ice Cream Brand Hocco Raises Rs 460 Crore from Sofina to Accelerate Pan-India Expansion",
    date: "23-12-2026",
    category: "Consumer & D2C",
    image: "/images/business-insights/hocco-sofina-funding.jpg",
    excerpt: "Hocco raised Rs 460 crore (around 49.5 million USD) from Belgium-based Sofina across primary and secondary tranches to expand manufacturing, cold chain capacity, and reach a pan-India footprint by 2028.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Hocco leadership alongside Hocco Ice Cream logo and red ice cream cup",
    imageCaption: "Hocco secured Rs 460 crore from Sofina—comprising Rs 290 crore primary and Rs 170 crore secondary capital—taking cumulative primary funding to Rs 782 crore.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/ice-cream-brand-hocco-raises-rs-460-cr-from-sofina-12938683",
    sources: [
      {
        title: "Entrackr: Ice cream brand Hocco raises Rs 460 Cr from Sofina",
        url: "https://entrackr.com/news/ice-cream-brand-hocco-raises-rs-460-cr-from-sofina-12938683",
        publishedAt: "2026-12-23",
        accessedAt: "2026-12-23"
      }
    ],
    content: `Ice cream maker Hocco has raised Rs 460 crore (approximately 49.5 million USD) from Belgium-based investment firm Sofina, comprising Rs 290 crore in primary equity and Rs 170 crore in secondary share sales. The fresh primary infusion lifts Hocco’s cumulative primary funding to Rs 782 crore.

The capital will be deployed toward expanding manufacturing capacity, entering new geographies, and strengthening cold chain logistics as Hocco works toward a pan-India presence by 2028. Founded in 2023 by third-generation entrepreneur Ankit Chona and his family, Hocco marks the Chona family’s return to the category after selling Havmor to South Korea’s Lotte Confectionery in 2017 for Rs 1,020 crore.

Operating under the Hocco, Huber & Holly, and Chillfi labels with roughly 200 SKUs, the company spans 20 states through over 50,000 retail touchpoints and 400 exclusive distributors. Traditional offline retail generates 80% of sales, with quick commerce contributing the remaining 20%. According to media reports, Hocco crossed Rs 530 crore in net sales during FY26 while competing alongside Walko Foods’ NIC, Hangyo, and NOTO Ice Cream.

The Sofina round follows back-to-back backing from Sauce VC—Rs 115 crore at a Rs 2,000 crore valuation in September 2025 and Rs 100 crore in an April 2026 Series C round at a Rs 2,500 crore valuation—amid brisk sector consolidation as India’s ice cream market tracks toward an IBEF-projected Rs 50,000 crore by 2028.`,
  },
  {
    id: "madras-hc-allows-lokal-revised-brand-names-matrimony-dispute",
    title: "Madras HC Allows Lokal to Use Revised Brand Names and Butterfly Logo in Matrimony.com Dispute",
    date: "22-12-2026",
    category: "Legal & Consumer Tech",
    image: "/images/business-insights/madras-hc-lokal-matrimony.jpg",
    excerpt: "The Madras High Court granted temporary relief to Lokal’s parent Behtar Technology in its trademark dispute with Matrimony.com, letting it operate under revised names such as 'Tamil Local Matrimonial' and a Butterfly logo.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Madras High Court facade flanked by Lokal Matrimony and Matrimony.com logos behind a gavel",
    imageCaption: "An interim Madras High Court order lets Lokal’s parent Behtar Technology continue with revised naming and a Butterfly logo while trademark arguments proceed.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/madras-hc-allows-lokal-to-use-revised-brand-names-amid-matrimonycom-dispute-12933294",
    sources: [
      {
        title: "Entrackr: Madras HC allows Lokal to use revised brand names amid Matrimony.com dispute",
        url: "https://entrackr.com/news/madras-hc-allows-lokal-to-use-revised-brand-names-amid-matrimonycom-dispute-12933294",
        publishedAt: "2026-12-21",
        accessedAt: "2026-12-22"
      }
    ],
    content: `The Madras High Court has granted interim relief to Behtar Technology Pvt Ltd, parent company of hyperlocal consumer platform Lokal, allowing it to continue operating its matchmaking vertical under revised brand names and an updated Butterfly logo while its trademark dispute with Matrimony.com Ltd continues.

The legal dispute centers on six regional and community matchmaking brands previously run by Behtar: Tamil Lokal Matrimony, Marathi Lokal Matrimony, Kannada Lokal Matrimony, Telugu Lokal Matrimony, Gujarati Lokal Matrimony, and Muslim Lokal Matrimony. On November 12, the court had initially granted interim injunction relief to Matrimony.com—which objected to Behtar’s use of regional and community qualifiers alongside 'Matrimony' and its earlier branding artwork.

After Behtar moved to vacate those injunctions, Justice P.B. Balaji passed a common order dated November 27 recording Matrimony.com’s no-objection to Behtar switching its emblem from a Heart logo to a Butterfly logo, alongside a revised naming format. Under the interim tweak, Behtar places 'Lokal' (or 'Local') between the first and third words and replaces 'Matrimony' with 'Matrimonial'—permitting titles such as 'Tamil Local Matrimonial' for now.

The court also noted Matrimony.com’s assurance that it will not initiate contempt proceedings against Behtar over alleged non-compliance with the November 12 order. This interim framework remains active until the court delivers final rulings on the injunction applications and Behtar’s vacating pleas, with further hearings listed for December 10, 2026.

Targeting users across smaller Indian cities and towns, Lokal’s matrimony vertical has reportedly grown roughly tenfold over the past year—making uninterrupted brand continuity critical as competition intensifies in regional matchmaking.`,
  },
  {
    id: "lahori-zeera-fy26-revenue-784-cr-fy27-projection",
    title: "Lahori Zeera Reports Rs 784 Crore FY26 Revenue; Targets Rs 1,150 Crore in FY27",
    date: "21-12-2026",
    category: "Consumer & D2C",
    image: "/images/business-insights/lahori-zeera-fy26-revenue.jpg",
    excerpt: "Archian Foods-operated beverage brand Lahori Zeera clocked Rs 784 crore in FY26 revenue with Rs 63 crore EBITDA and Rs 54 crore profit before tax, while eyeing Rs 1,150 crore sales in FY27.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Lahori Zeera co-founder Nikhil Doda beside Lahori Zeera bottles and green financial growth charts",
    imageCaption: "Lahori Zeera expanded to nearly 20 states on the back of its Rs 10 jeera drink and localized co-bottling model.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/lahori-zeeras-fy26-revenue-grows-to-rs-784-cr-coo-projects-rs-1150-cr-sales-in-fy27-12931837",
    sources: [
      {
        title: "Entrackr: Lahori Zeera’s FY26 revenue grows to Rs 784 Cr; COO projects Rs 1,150 Cr sales in FY27",
        url: "https://entrackr.com/news/lahori-zeeras-fy26-revenue-grows-to-rs-784-cr-coo-projects-rs-1150-cr-sales-in-fy27-12931837",
        publishedAt: "2026-12-21",
        accessedAt: "2026-12-21"
      }
    ],
    content: `Homegrown carbonated beverage brand Lahori Zeera, operated by Archian Foods, recorded Rs 784 crore in revenue for the financial year ended March 2026 (including year-end revenue cut-off adjustments), according to documents accessed by Entrackr.

Operating EBITDA reached Rs 63 crore at an approximate 8% margin, while Rs 9.46 crore in interest income lifted total EBITDA to Rs 72.21 crore and profit before tax (PBT) to Rs 54 crore. This builds directly on FY25, when revenue jumped 73% year-on-year to Rs 540 crore alongside a Rs 25 crore net profit.

Founded in 2017 in Punjab, Lahori Zeera has scaled across nearly 20 states with its signature Rs 10 jeera beverage—carving out meaningful shelf share against Coca-Cola, PepsiCo, and Reliance-backed Campa. Speaking with Entrackr, co-founder and COO Nikhil Doda highlighted a steady 30–40% annual CAGR (climbing from Rs 20 crore in year three through Rs 80 crore, Rs 235 crore, Rs 312 crore, and Rs 540 crore) and projected FY27 revenue of roughly Rs 1,150 crore.

To tame beverage freight costs, the company is aggressively scaling an asset-light co-bottling model: adding five partner plants alongside three company-owned facilities in Punjab, Gujarat, and Lucknow, with plans to reach 15 locations by April 2027. Doda noted that supplying within a 100–200 km plant radius yields 14–15% EBITDA, compared with roughly 10% across 500–600 km routes.

Currently generating 45% of revenue from North India and 55% from other markets—with Uttar Pradesh, Delhi, and Maharashtra leading—Lahori is deepening South India reach across Bengaluru, Hyderabad, and Chennai, alongside quick-commerce launches such as a Rs 20 stevia-based sugar-free jeera bottle. Having raised around 46 million USD to date from investors including Verlinvest and Motilal Oswal, the profitable brand does not require fresh capital as it targets revenue past Rs 2,000 crore.`,
  },
  {
    id: "cred-reports-2846-cr-revenue-159-cr-operating-loss-fy26",
    title: "CRED Reports Rs 2,846 Crore Revenue in FY26 as Operating Losses Shrink 46% to Rs 159 Crore",
    date: "20-12-2026",
    category: "FinTech & Financials",
    image: "/images/business-insights/cred-fy26-financials.jpg",
    excerpt: "Fintech unicorn CRED posted Rs 2,846 crore in FY26 operating revenue (+4% YoY) while slashing operating losses 46% to Rs 159 crore, crossing 2 crore annual transacting users and Rs 9 lakh crore in transaction value.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "CRED logo, smartphone app, stacked coins, and financial growth chart graphics",
    imageCaption: "CRED recorded its third straight year of revenue growth alongside narrowing operating losses in FY26.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/cred-reports-rs-2846-cr-revenue-and-rs-159-cr-operating-loss-in-fy26-12921209",
    sources: [
      {
        title: "Entrackr: CRED reports Rs 2,846 Cr revenue and Rs 159 Cr operating loss in FY26",
        url: "https://entrackr.com/news/cred-reports-rs-2846-cr-revenue-and-rs-159-cr-operating-loss-in-fy26-12921209",
        publishedAt: "2026-12-18",
        accessedAt: "2026-12-20"
      }
    ],
    content: `Fintech unicorn CRED reported Rs 2,846 crore in operating revenue for FY26—a 4% year-on-year rise—while trimming its operating losses by 46% to Rs 159 crore, according to a company press release.

This represents CRED’s third consecutive fiscal year of expanding revenue alongside narrowing operating losses. By comparison, revenue had grown 16% to Rs 2,735 crore in FY25 with operating losses at Rs 298 crore, underscoring a deliberate push toward cost efficiency even as top-line growth moderated.

Beyond its core credit card bill payments funnel, CRED’s multi-product financial suite gained meaningful scale in FY26. Its lending vertical surpassed Rs 23,000 crore in assets under management (AUM), while its insurance vertical reached 10 lakh members. Meanwhile, wealth management platform Kuvera—acquired in February 2024—received product upgrades in April 2026 focused on asset allocation and portfolio tracking, and CRED secured final Reserve Bank of India (RBI) authorisation to operate as a payment aggregator in March 2026.

User depth also strengthened across the platform: CRED crossed 2 crore annual transacting users and 1.4 crore monthly transacting users (MTUs), handling over Rs 9 lakh crore in total transaction volume during FY26. Roughly 30% of active members adopted five or more products, pushing average revenue per user (ARPU) above Rs 2,000 per MTU even as CRED raised member reward investments by 24%.

Interim CEO Miten Sampat described FY25-26 as an inflection point toward operating profitability, building momentum ahead of CRED’s 900 million USD investment from Meta in July 2026 at an estimated 4.54 billion USD valuation.`,
  },
  {
    id: "wealthq-raises-22-cr-seed-round-chiratae-ventures",
    title: "WealthQ Raises Rs 22 Crore in Maiden Seed Round Led by Chiratae Ventures",
    date: "19-12-2026",
    category: "FinTech & WealthTech",
    image: "/images/business-insights/wealthq-seed-funding.jpg",
    excerpt: "Bengaluru-based AI wealthtech platform WealthQ raised Rs 21.81 crore (about 2.4 million USD) in its maiden seed round led by Chiratae Ventures alongside Zeropearl VC at an estimated Rs 96 crore valuation.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "WealthQ co-founders Shivam Chandak and Anmol Sinha beside WealthQ app interface and growth graphics",
    imageCaption: "WealthQ raised Rs 21.81 crore in a seed round led by Chiratae Ventures with participation from Zeropearl VC.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/exclusive/exclusive-wealthq-raises-rs-22-cr-in-seed-round-led-by-chiratae-ventures-12921429",
    sources: [
      {
        title: "Entrackr: Exclusive: WealthQ raises Rs 22 Cr in seed round led by Chiratae Ventures",
        url: "https://entrackr.com/exclusive/exclusive-wealthq-raises-rs-22-cr-in-seed-round-led-by-chiratae-ventures-12921429",
        publishedAt: "2026-12-18",
        accessedAt: "2026-12-19"
      }
    ],
    content: `AI-powered personal finance startup WealthQ has raised Rs 21.81 crore (around 2.4 million USD, or roughly Rs 22 crore) in its maiden funding round, led by Chiratae Ventures with participation from Zeropearl VC.

According to Registrar of Companies (RoC) filings for parent company WealthQ AI Pvt Ltd accessed by Entrackr, the board approved issuing 33,930 seed compulsory convertible preference shares (CCPS) priced at Rs 6,430 per share. Chiratae Ventures anchored the round with Rs 16 crore (about 1.73 million USD) across two funds, while Zeropearl VC invested Rs 5.81 crore. Entrackr estimates Bengaluru-based WealthQ’s post-money valuation at approximately Rs 96 crore (10.4 million USD).

Founded in 2026 by Shivam Chandak and Anmol Sinha, WealthQ is developing an AI-driven wealth platform focused on helping individuals and households make sharper financial decisions. By factoring in family cash flows, existing investments, and long-term financial goals, the platform aims to widen access to structured, personalized advice. Following the seed allotment, co-founders Chandak and Sinha hold a combined 67.1% stake, while Chiratae Ventures owns 16.69% and Zeropearl VC holds 6.07%.

The deal reflects strong investor appetite for wealth management innovation in India beyond retail broking. Per Entrackr tracking, Indian wealthtech startups raised roughly 320 million USD through September 2026—highlighted by PowerUp Money’s 10 million USD round led by Flourish Ventures, Ionic Wealth’s Rs 177 crore raise, and ZFunds’ Rs 50 crore Series A led by Elevation Capital.`,
  },
  {
    id: "rio-innobev-set-to-raise-41-cr-at-2x-valuation",
    title: "Rio Innobev Set to Raise Rs 41.26 Crore from S.R. Foundation at Over 2X Valuation Jump",
    date: "17-12-2026",
    category: "Consumer & D2C",
    image: "/images/business-insights/rio-innobev-funding.jpg",
    excerpt: "Beverage maker Rio Innobev is raising Rs 41.26 crore (about 4.5 million USD) from S.R. Foundation at an estimated Rs 108 crore valuation—more than double its April 2025 pre-Series A valuation.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Rio Innobev co-founders Rahul Sangoi, Rajiv Sangoi, and Rohan Sangoi with RIO beverage can and growth graphics",
    imageCaption: "Rio Innobev is raising Rs 41.26 crore from S.R. Foundation through CCPS allotment alongside a secondary share transfer.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/exclusive/exclusive-rio-innobev-set-to-raise-rs-41-cr-at-2x-valuation-jump-12917954",
    sources: [
      {
        title: "Entrackr: Exclusive: Rio Innobev set to raise Rs 41 Cr at 2X valuation jump",
        url: "https://entrackr.com/exclusive/exclusive-rio-innobev-set-to-raise-rs-41-cr-at-2x-valuation-jump-12917954",
        publishedAt: "2026-12-17",
        accessedAt: "2026-12-17"
      }
    ],
    content: `Rio Innobev, the company behind the RIO line of sparkling fruit drinks and energy beverages, is set to raise Rs 41.26 crore (approximately 4.5 million USD) from S.R. Foundation—marking its first major equity raise in over 1.5 years since its Rs 10 crore pre-Series A round led by Atomic Capital in April 2025.

According to regulatory filings reviewed by Entrackr, Rio Innobev’s board has approved issuing 8,931 compulsorily convertible preference shares (CCPS) to S.R. Foundation at an issue price of Rs 46,199.55 apiece. In a separate secondary component of the transaction, S.R. Foundation will also purchase 200 equity shares from existing shareholders, giving it control of the company while the promoters retain a 41.93% fully diluted stake.

Entrackr estimates the round values Rio Innobev at roughly Rs 108 crore—more than double the Rs 50 crore valuation at which it closed its April 2025 pre-Series A round.

Founded in 2014 by brothers Rahul Sangoi, Rajiv Sangoi, and Rohan Sangoi, Rio Innobev manufactures and distributes consumer beverages across India under the RIO brand. Post-allotment (excluding the secondary transfer), S.R. Foundation will become the largest external shareholder with a 38.47% stake, followed by Atomic Capital at 12.58%. The three co-founders will collectively hold 41.93% (around 13.98% each), alongside a 6.15% ESOP pool.

While Rio Innobev has yet to file its FY26 statements with the Registrar of Companies (RoC), filings show operating revenue climbed from Rs 21 crore in FY24 to Rs 25.60 crore in FY25, with net losses widening from Rs 39 lakh in FY24 to Rs 2.80 crore in FY25.`,
  },
  {
    id: "nykaa-acquires-55-stake-in-deepika-padukones-82e",
    title: "Nykaa Acquires 55% Stake in Deepika Padukone’s 82°E for Up to Rs 40.4 Crore",
    date: "16-12-2026",
    category: "Consumer & D2C",
    image: "/images/business-insights/nykaa-acquires-82e.jpg",
    excerpt: "FSN E-Commerce Ventures, parent of beauty and fashion retailer Nykaa, is acquiring a 55% stake in Deepika Padukone’s skincare brand 82°E for up to Rs 40.4 crore in cash and will rebrand it as 82 East under House of Nykaa.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Nykaa leadership Falguni Nayar and Adwaita Nayar alongside 82°E founder Deepika Padukone",
    imageCaption: "Nykaa agreed to acquire a 55% stake in Deepika Padukone’s skincare brand 82°E for up to Rs 40.4 crore in an all-cash deal.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/nykaa-acquires-55-stake-in-deepika-padukones-82e-for-rs-404-cr-12913280",
    sources: [
      {
        title: "Entrackr: Nykaa acquires 55% stake in Deepika Padukone’s 82°E for Rs 40.4 Cr",
        url: "https://entrackr.com/news/nykaa-acquires-55-stake-in-deepika-padukones-82e-for-rs-404-cr-12913280",
        publishedAt: "2026-12-16",
        accessedAt: "2026-12-16"
      }
    ],
    content: `FSN E-Commerce Ventures, the parent company behind omnichannel beauty and fashion platform Nykaa, has agreed to acquire a 55% controlling stake in actor Deepika Padukone’s skincare label 82°E for up to Rs 40.4 crore.

The transaction will be executed entirely in cash and is expected to close by January 31, 2027. Following the acquisition, the label will be rebranded as 82 East and integrated into the House of Nykaa portfolio, which spans beauty and lifestyle brands developed in-house alongside acquired labels.

Incorporated in May 2021, 82°E sells skincare, beauty, and personal care products. After posting Rs 23.66 crore in revenue during FY24, the company’s topline softened to Rs 15.16 crore in FY25 and Rs 5.67 crore in FY26—making Nykaa’s distribution muscle and merchandising engine a timely strategic catalyst.

Nykaa stated that the partnership combines Padukone’s brand vision with Nykaa’s consumer insights, formulation capabilities, and nationwide retail reach. Both parties will collaborate on a brand relaunch and refreshed product lineup over the coming months.

Adwaita Nayar, co-founder and executive director of Nykaa and CEO of House of Nykaa, noted that the deal aligns with Nykaa’s strategy of backing founder-led consumer brands. With 82 East joining labels such as Dot & Key (acquired in 2021), Kay Beauty, Aminu, and Simply Nam, House of Nykaa continues consolidating high-recall beauty propositions under its omnichannel umbrella.`,
  },
  {
    id: "country-delight-raises-25-mn-from-temasek",
    title: "Country Delight Raises 25 Million USD from Temasek Ahead of Next Equity Round",
    date: "15-12-2026",
    category: "Consumer & D2C",
    image: "/images/business-insights/country-delight-temasek-funding.jpg",
    excerpt: "Direct-to-home dairy and daily kitchen essentials brand Country Delight secured 25 million USD from Singapore-based Temasek via a convertible instrument to expand processing, supply chain capacity, and natural protein-rich foods.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Country Delight co-founders holding fresh produce and pouring milk beside a blue Country Delight delivery scooter",
    imageCaption: "Country Delight raised 25 million USD from Temasek via a convertible instrument ahead of its next priced equity round.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/country-delight-raises-25-mn-from-temasek-12910649",
    sources: [
      {
        title: "Entrackr: Country Delight raises 25 Mn USD from Temasek",
        url: "https://entrackr.com/news/country-delight-raises-25-mn-from-temasek-12910649",
        publishedAt: "2026-12-15",
        accessedAt: "2026-12-15"
      }
    ],
    content: `Direct-to-home (D2H) dairy and daily kitchen essentials platform Country Delight has raised 25 million USD from Singapore-based investment firm Temasek through a convertible instrument ahead of its next priced equity round. Temasek is an existing backer of the company and has participated across multiple prior funding rounds.

According to a press release, Country Delight plans to deploy the fresh capital primarily toward capital expenditure, expanding processing and supply chain capacity, scaling overall operations, and strengthening its footprint across India’s dairy and protein-rich food segment.

Founded in 2013, Country Delight is steadily widening its portfolio beyond fresh milk into protein-rich dairy offerings developed through natural formulations without relying on added protein powders. Management noted that nearly three in four Indians face a daily protein deficit, making accessible dairy nutrition a high-conviction category, particularly for vegetarian households.

Across its broader consumer basket—spanning milk, dairy derivatives, fruits, vegetables, groceries, and kitchen staples—Country Delight states that it operates with over 2,500 employees and a distribution network exceeding 10,000 partners nationwide. Its dairy products undergo more than 140 quality checks, supported by ISO, USFDA (FSVP-FSMA), and FSSC certifications.

The round reinforces sustained investor appetite for subscription-led farm-to-home supply chains in India. Earlier in 2026, Akshayakalpa Organic raised Rs 175 crore in a Series D round led by ABC Impact Fund in March, Sid’s Farm secured over Rs 81 crore in a pre-Series B round led by Omnivore in July, and Doodhvale Farms raised 1 million USD from Atomic Capital in July following its 3 million USD Series A round in November 2024.`,
  },
  {
    id: "octopus-energy-acquires-majority-stake-flock-energy",
    title: "Octopus Energy Acquires Majority Stake in Flock Energy to Expand India Presence",
    date: "14-12-2026",
    category: "CleanTech & Energy",
    image: "/images/business-insights/octopus-energy-flock-energy.jpg",
    excerpt: "Global clean energy tech giant Octopus Energy acquired a majority stake in Noida-based Flock Energy to launch a consumer-led virtual power plant (VPP) and expand grid flexibility in India.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Octopus Energy and Flock Energy leadership with solar panels, wind turbines, and logos",
    imageCaption: "Octopus Energy partnered with Noida-based Flock Energy to build a consumer-led virtual power plant uniting households, businesses, and Indian DISCOMs.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/snippets/octopus-energy-acquires-majority-stake-in-flock-energy-to-expand-india-presence-12900108",
    sources: [
      {
        title: "Entrackr: Octopus Energy acquires majority stake in Flock Energy to expand India presence",
        url: "https://entrackr.com/snippets/octopus-energy-acquires-majority-stake-in-flock-energy-to-expand-india-presence-12900108",
        publishedAt: "2026-12-11",
        accessedAt: "2026-12-14"
      }
    ],
    content: `Global clean energy and technology powerhouse Octopus Energy has acquired a majority stake in Noida-based energy technology startup Flock Energy, marking its formal entry into India’s fast-evolving energy flexibility market.

Through the strategic partnership, the two companies intend to build what they describe as India’s largest consumer-led virtual power plant (VPP)—connecting households, commercial businesses, and electricity distribution companies (DISCOMs) to optimize demand, stabilize power grids, and reward consumers for shifting usage toward periods of abundant renewable generation.

The expansion arrives as India’s electricity demand grows over 6% annually this decade alongside an ambitious national target of 500 GW in non-fossil fuel capacity by 2030. Integrating intermittent solar and wind energy reliably requires agile demand-side flexibility across both urban and industrial feeders.

Founded in 2023 by Ankur Sharma and headquartered in Noida, Flock Energy operates an AI-driven platform enabling homes and enterprises to monitor electricity consumption down to the appliance level and automate smart load shifting without sacrificing comfort. For DISCOMs, its analytics support sharper demand forecasting and distribution planning.

Backed by Innovate UK and already collaborating with Indian DISCOMs, the Ministry of Power, and REC Limited on smart metering initiatives, Flock Energy previously won the Ministry of Power’s Powerthon 2.0 and GEAPP’s ENTICE 2.0 programs. Combining Flock’s utility ecosystem with Octopus Energy’s global flexibility software—serving roughly 11 million households across 27 countries alongside a £7 billion renewable energy portfolio—positions the partnership to lower electricity bills and curb renewable energy curtailment across India.`,
  },
  {
    id: "qpiai-raises-50-cr-pennives-valuation",
    title: "QpiAI Raises Rs 50 Cr from Pennives Venture and Investors at Rs 2,050 Cr Valuation",
    date: "13-12-2026",
    category: "DeepTech & Quantum AI",
    image: "/images/business-insights/qpiai-funding-round.jpg",
    excerpt: "Bengaluru-based quantum computing and AI startup QpiAI raised Rs 50 crore via CCDs led by Pennives Venture at an estimated Rs 2,050 crore (215 million USD) valuation as it advances toward a 64-qubit system.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "QpiAI founder Nagendra Nagaraja beside quantum processor and AI neural graphics",
    imageCaption: "Bengaluru quantum-AI startup QpiAI raised Rs 50 crore via CCDs led by Pennives Venture while scaling toward a 1,000-qubit roadmap by 2030.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/exclusive/exclusive-qpiai-raises-rs-50-cr-from-pennives-and-other-investors-12898843",
    sources: [
      {
        title: "Entrackr: Exclusive: QpiAI raises Rs 50 Cr from Pennives and other investors",
        url: "https://entrackr.com/exclusive/exclusive-qpiai-raises-rs-50-cr-from-pennives-and-other-investors-12898843",
        publishedAt: "2026-12-11",
        accessedAt: "2026-12-13"
      }
    ],
    content: `Quantum computing and enterprise artificial intelligence startup QpiAI has raised Rs 50 crore in a fresh financing tranche led by Pennives Venture, alongside participation from Kailash Ramanlal Jhaveri and Swapnil Dhondu Goriwale, Riverstone Holding, and other investors.

According to regulatory filings reviewed by Entrackr, QpiAI allotted 10,793 compulsory convertible debentures (CCDs) at a face value of Rs 46,320 apiece. Pennives Venture anchored the round with Rs 15 crore, followed collectively by Kailash Ramanlal Jhaveri and Swapnil Dhondu Goriwale at Rs 14 crore. Riverstone Holding, Madan Lal Jain, and Jignesh Vijay Shah invested Rs 5 crore each, while Wallfort Diversified Fund and Wallfort WAM added Rs 4 crore and Rs 2 crore, respectively.

The round arrives swiftly after QpiAI raised Rs 50 crore in debt financing from InnoVen Capital in October 2026, building on its 32 million USD (around Rs 279 crore) Series A round in July 2025 co-led by Avataar Ventures and the National Quantum Mission. Entrackr estimates QpiAI’s valuation at roughly Rs 2,050 crore (215 million USD).

Founded in 2019 in Bengaluru by Nagendra Nagaraja, QpiAI engineers full-stack quantum computing hardware and software paired with applied AI platforms serving enterprise workloads across pharmaceuticals, drug discovery, materials science, manufacturing, and finance.

On the hardware roadmap, the startup has already built a 25-qubit quantum computer, is actively advancing toward a 64-qubit machine, and targets scaling to 1,000 qubits by 2030. While FY26 financial filings remain pending, QpiAI remained in an early pre-revenue commercialization phase during FY25, reporting approximately Rs 2 crore in operating revenue against a Rs 16.67 crore net loss.`,
  },
  {
    id: "navi-swings-to-rs-131-cr-profit-h1-fy27-revenue-doubles",
    title: "Navi Swings to Rs 131 Cr Profit in H1 FY27 Ahead of Rs 3,000 Cr IPO; Revenue Doubles",
    date: "12-12-2026",
    category: "Fintech & Public Markets",
    image: "/images/business-insights/navi-h1-fy27-profit-revenue.jpg",
    excerpt: "Ahead of its proposed Rs 3,000 crore all-fresh IPO, Sachin Bansal-founded Navi Technologies doubled operating revenue to Rs 2,533 crore in H1 FY27 and swung to a net profit of Rs 131 crore.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Navi founder Sachin Bansal with Navi app growth charts and financial icons",
    imageCaption: "Navi Technologies filed its DRHP for a Rs 3,000 crore fresh IPO after doubling H1 FY27 revenue to Rs 2,533 crore and swinging to Rs 131 crore profit.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/navi-swings-to-rs-131-cr-profit-in-h1-fy27-revenue-doubles-12898265",
    sources: [
      {
        title: "Entrackr: Navi swings to Rs 131 Cr profit in H1 FY27, revenue doubles",
        url: "https://entrackr.com/fintrackr/navi-swings-to-rs-131-cr-profit-in-h1-fy27-revenue-doubles-12898265",
        publishedAt: "2026-12-11",
        accessedAt: "2026-12-12"
      }
    ],
    content: `Fintech powerhouse Navi Technologies has filed its draft red herring prospectus (DRHP) for a Rs 3,000 crore initial public offering (IPO), backing its public market debut with a sharp operational turnaround in the first half of FY27 (H1 FY27).

Founded by Sachin Bansal in 2018, Bengaluru-based Navi spans lending (primarily via Navi Finserv), UPI payments, general insurance, and asset management—with its payments app serving as a high-frequency acquisition funnel across its financial suite. Prior to filing its DRHP, the company raised 100 million USD in a Series B round led by Elevation Capital and Prosus.

According to DRHP financial disclosures for the six months ended September 2026 (H1 FY27), Navi’s operating revenue doubled year-on-year to Rs 2,533 crore from Rs 1,260 crore in H1 FY26. Including Rs 65 crore in non-operating income, total income reached Rs 2,598 crore.

Revenue engines across H1 FY27:
- Interest income remained the core pillar (76.7% share), climbing 77.6% year-on-year to Rs 1,943 crore across personal and housing loans.
- Net gains on financial instruments jumped nearly 5X to Rs 243 crore, while service revenue rose to Rs 149 crore and insurance premium income grew 72.5% to Rs 119 crore.

Meanwhile, total expenditure expanded at a significantly slower 45.7% pace to Rs 2,349 crore—led by finance costs (Rs 784 crore, up 57.4%), marketing (Rs 445 crore, up 84.6%), employee benefits (Rs 339 crore), and expected credit loss provisions (Rs 315 crore). Consequently, Navi swung decisively into the black with a Rs 131 crore net profit in H1 FY27 versus a Rs 269 crore loss a year earlier, rebounding sharply from its Rs 466 crore loss in full-year FY26.

Holding Rs 13,792 crore in current assets (including Rs 2,913 crore in cash and bank balances), Navi proposes an all-fresh Rs 3,000 crore IPO—earmarking Rs 1,200 crore for Navi Finserv, Rs 500 crore for debt repayment, Rs 620 crore for customer acquisition, and the remainder for general corporate needs.`,
  },
  {
    id: "accel-trims-stake-in-blackbuck-block-deal",
    title: "Accel Trims Stake in BlackBuck Through Rs 136 Cr Block Deal Bought by SBI Mutual Fund",
    date: "11-12-2026",
    category: "Logistics & Public Markets",
    image: "/images/business-insights/accel-trims-blackbuck-stake.jpg",
    excerpt: "Early backer Accel India offloaded 27 lakh shares (1.48% stake) in logistics tech company BlackBuck for Rs 136.35 crore at Rs 505 per share, with SBI Mutual Fund picking up the entire block.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "BlackBuck leadership with branded freight truck background",
    imageCaption: "Accel India pared its holding in BlackBuck down to roughly 4.2% via a Rs 136.35 crore block trade absorbed by SBI Mutual Fund.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/accel-trims-stake-in-blackbuck-through-rs-136-cr-block-deal-12882718",
    sources: [
      {
        title: "Entrackr: Accel trims stake in BlackBuck through Rs 136 Cr block deal",
        url: "https://entrackr.com/news/accel-trims-stake-in-blackbuck-through-rs-136-cr-block-deal-12882718",
        publishedAt: "2026-12-10",
        accessedAt: "2026-12-11"
      }
    ],
    content: `Venture capital firm Accel India has executed another secondary block sale in listed logistics technology firm BlackBuck, offloading 27 lakh equity shares worth Rs 136.35 crore on the open market.

According to stock exchange bulk and block deal disclosures, Accel India IV (Mauritius) divested the shares at Rs 505 apiece—representing roughly a 1.48% ownership stake in the Bengaluru-headquartered freight tech pioneer. Domestic institutional powerhouse SBI Mutual Fund absorbed the entire block.

This transaction marks Accel’s second major secondary trim in BlackBuck within three months. Earlier in September 2026, the venture backer sold 27 lakh shares worth Rs 155.5 crore at Rs 576.05 per share to Abakkus Investment Managers, lowering its holding from 7.17% to 5.69%. Following the latest sale, Accel’s residual shareholding eases to approximately 4.2%. Having first invested in BlackBuck in 2015, Accel had previously booked partial liquidity during the company’s November 2024 IPO.

Founded in 2015, BlackBuck operates India’s leading digital ecosystem for commercial truck operators, spanning FASTag tolling, fuel payments, GPS telematics, digital freight matching, and commercial vehicle financing.

Strong Q2 FY27 operational performance continues to anchor institutional interest:
- Operating revenue jumped 56% year-on-year to Rs 235 crore in Q2 FY27, up from Rs 151 crore in the year-ago quarter.
- Truck operator services generated Rs 232 crore, contributing nearly 99% of top-line revenue.
- Net profit expanded 42% year-on-year to Rs 41.4 crore from Rs 29.2 crore, even as quarterly expenses increased 64% to Rs 210 crore.

Trading around Rs 519.2 per share on the day of the transaction, BlackBuck commands a market capitalization of roughly Rs 9,462 crore (1.02 billion USD).`,
  },
  {
    id: "flipkart-invests-in-ninjacart-at-700-mn-valuation",
    title: "Flipkart Set to Invest Rs 57.28 Cr in Ninjacart at Flat 700 Mn USD Valuation",
    date: "10-12-2026",
    category: "AgriTech & Supply Chain",
    image: "/images/business-insights/flipkart-ninjacart-investment.jpg",
    excerpt: "Fresh produce supply chain platform Ninjacart is set to raise Rs 57.28 crore (6 million USD) from Flipkart India in an ongoing Series D round, valuing the firm at around Rs 6,485 crore (700 million USD).",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Ninjacart logo with fresh vegetables, farm, logistics truck, and investment sack",
    imageCaption: "B2B agritech platform Ninjacart is raising Rs 57.28 crore from Flipkart India as it targets EBITDA profitability and a two-year IPO timeline.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/exclusive/exclusive-flipkart-set-to-invest-in-ninjacart-at-700-mn-valuation-12894241",
    sources: [
      {
        title: "Entrackr: Exclusive: Flipkart set to invest in Ninjacart at 700 Mn USD valuation",
        url: "https://entrackr.com/exclusive/exclusive-flipkart-set-to-invest-in-ninjacart-at-700-mn-valuation-12894241",
        publishedAt: "2026-12-10",
        accessedAt: "2026-12-10"
      }
    ],
    content: `Fresh produce B2B supply chain startup Ninjacart is set to raise Rs 57.28 crore (6 million USD) in its ongoing Series D financing round from existing strategic investor Flipkart India Pvt Ltd.

According to regulatory filings accessed by Entrackr, Ninjacart has allotted 1,083 Series D1 compulsorily convertible preference shares (CCPS) priced at Rs 5,28,892 apiece to Flipkart India. The fresh capital closely follows an earlier 6 million USD infusion in July 2026 backed by Accel, Tiger Global, and Infosys co-founder Nandan Nilekani.

Based on Entrackr estimates, the new tranche pegs Ninjacart’s post-money valuation at roughly Rs 6,485 crore (approximately 700 million USD), unchanged from its prior round. A Flipkart spokesperson confirmed the follow-on investment while refraining from commenting on valuation figures as the financing round remains open.

Founded in 2015 by Kartheeswaran KK, Thirukumaran Nagarajan, and Ashutosh Vikram, Bengaluru-headquartered Ninjacart operates a full-stack agricultural supply chain linking farmers directly with neighborhood retailers, quick-commerce operators, modern trade chains, exporters, and HoReCa businesses. Back in December 2021, the startup had raised 145 million USD from Walmart and Flipkart at an 815 million USD valuation.

Post-allotment shareholding snapshot:
- Tiger Global remains the largest external investor with a 17.61% stake, followed by Accel India at 13.09% and Flipkart at 12.29%.
- Minu Kataria holds 11.40%, while STIC and Syngenta Ventures hold 4.20% and 3.86%, respectively.
- Co-founders Thirukumaran Nagarajan (2.51%), Ashutosh Vikram (1.61%), Sharath Loganathan (1.54%), Vasudevan Chinnathamb (1.54%), and Kartheeswaran KK (1.42%) hold the founding equity stakes.

In July 2026, Ninjacart reported achieving EBITDA profitability and outlined plans to prepare for a public listing over the next two years. On the statutory ledger, however, FY25 revenue from operations declined to Rs 1,634 crore from Rs 2,007 crore in FY24, while net losses narrowed marginally to Rs 256 crore from Rs 260 crore.`,
  },
  {
    id: "p-tal-extends-pre-series-a-at-75-valuation-premium",
    title: "P-TAL Raises Rs 15.78 Cr in Extended Pre-Series A at 75% Valuation Jump to Rs 210 Cr",
    date: "09-12-2026",
    category: "D2C & Consumer",
    image: "/images/business-insights/p-tal-pre-series-a-extension.jpg",
    excerpt: "Handcrafted cookware and home decor brand P-TAL raised Rs 15.78 crore led by Rainmatter, Venture Catalysts, and Zeropearl, marking a 75% jump in valuation to Rs 210 crore as FY26 revenue grew 40%.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "P-TAL founders Aditya Agrawal, Kirti Goel, and Gaurav Garg with brass cookware and funding illustration",
    imageCaption: "D2C cookware brand P-TAL secured Rs 15.78 crore led by Rainmatter at a Rs 210 crore valuation following 40% FY26 revenue growth.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/exclusive/exclusive-p-tal-extends-its-pre-series-a-at-75-valuation-premium-12880723",
    sources: [
      {
        title: "Entrackr: Exclusive: P-TAL extends its pre-Series A at 75% valuation premium",
        url: "https://entrackr.com/exclusive/exclusive-p-tal-extends-its-pre-series-a-at-75-valuation-premium-12880723",
        publishedAt: "2026-12-09",
        accessedAt: "2026-12-09"
      }
    ],
    content: `Handcrafted kitchenware and home decor brand P-TAL has raised Rs 15.78 crore in an extended pre-Series A funding round led by existing backer Rainmatter, alongside continued participation from Venture Catalysts, Zeropearl, Connecticut Innovations, and other investors.

According to regulatory filings reviewed by Entrackr, the company allotted 52,049 compulsorily convertible preference shares (CCPS) at an issue price of Rs 3,031 apiece. Rainmatter spearheaded the tranche with Rs 5 crore, followed by Venture Catalysts at Rs 3.55 crore and Zeropearl at Rs 2.91 crore. Connecticut Innovations and Kiran Vyapar contributed Rs 95 lakh each, while Tarusa Capital, Touchstone Venture LLP, Kronos Venture, Somdutta Singh, Mohit Gadam, and Sankaranarayanan Sangameswaran accounted for the remaining Rs 2.74 crore.

Based on Entrackr estimates, the fresh round assigns P-TAL a post-money valuation of Rs 210 crore—a 75% premium over its previous valuation of roughly Rs 120 crore when it raised 3 million USD in September 2025.

Founded in 2019 by Aditya Agrawal, Kirti Goel, and Gaurav Garg, P-TAL (Punjab Thathera Art Legacy) revives traditional Indian metalcraft by selling handcrafted copper, brass, and kansa cookware, drinkware, and decor. The brand also gained national prominence on Season 3 of Shark Tank India, securing a Rs 1 crore all-five-shark deal from Aman Gupta, Anupam Mittal, Amit Jain, Namita Thapar, and Vineeta Singh.

Post-allotment cap table snapshot:
- Rainmatter remains the largest external shareholder with an 8.83% stake, followed by Venture Catalysts (4.49%) and Anicut Capital (3.94%).
- Connecticut Innovations holds 3.70%, while Titan Capital co-founders Kunal Bahl and Rohit Bansal own 2.54% each, and Zeropearl holds 2.16%.

On the financial front, P-TAL’s operating revenue climbed 40% year-on-year to Rs 29.86 crore in FY26 from Rs 21.36 crore in FY25, though net losses widened over 3.3X to Rs 9.4 crore from Rs 2.78 crore as the brand invested in scaling distribution and operations.`,
  },
  {
    id: "swara-baby-products-trims-ipo-size-21-percent",
    title: "Swara Baby Products Trims IPO Size by 21% to Rs 631.69 Cr After Weak Investor Response",
    date: "07-12-2026",
    category: "D2C & Public Markets",
    image: "/images/business-insights/swara-baby-products-ipo.jpg",
    excerpt: "FirstCry-backed hygiene manufacturer Swara Baby Products reduced its IPO size by 21% from Rs 800 crore to Rs 631.69 crore after ending its December bidding window at 66% subscription.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Swara Baby Products leadership with Swara IPO graphics and BSE backdrop",
    imageCaption: "FirstCry-backed Swara Baby Products scaled down both its fresh issue and OFS components following muted institutional and retail demand.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/swara-baby-products-trims-ipo-size-by-21-after-weak-investor-response-12872797",
    sources: [
      {
        title: "Entrackr: Swara Baby Products trims IPO size by 21% after weak investor response",
        url: "https://entrackr.com/news/swara-baby-products-trims-ipo-size-by-21-after-weak-investor-response-12872797",
        publishedAt: "2026-12-07",
        accessedAt: "2026-12-07"
      }
    ],
    content: `FirstCry-backed hygiene manufacturer Swara Baby Products has reduced the size of its initial public offering (IPO) by roughly 21% to Rs 631.69 crore after witnessing lukewarm investor appetite during its public subscription window.

According to a regulatory filing submitted to the NSE on December 6 by its parent entity Brainbees Solutions, the offering closed Friday with bids for around 3.5 crore equity shares against 5.3 crore shares on offer—translating to an overall subscription of just 0.66 times (66%).

Open for subscription between December 2 and December 4 within a price band of Rs 105 to Rs 111 per share, the IPO structure has now been trimmed across both components:
- The fresh equity issue has been pared down from Rs 500 crore to Rs 450 crore, comprising 4.05 crore shares.
- The Offer for Sale (OFS) component has been slashed from Rs 300 crore to Rs 181.69 crore, covering 1.64 crore shares.
- Under the revised terms, selling shareholders Brainbees Solutions and promoter entity Anadya Bon Merchari LLP will divest shares worth Rs 90.84 crore each (with Brainbees lowering its planned sale from Rs 150 crore).

This marks the second downward revision for Swara Baby’s listing plans: the company had originally proposed a Rs 1,000 crore IPO in its July SEBI draft prospectus before sizing it down to Rs 800 crore ahead of launch.

Founded in 2018, Swara Baby Products is a major contract manufacturer of baby diapers, adult diapers, sanitary napkins, and panty liners for clients including FirstCry, Piramal Pharma, and Himalaya Wellness, alongside marketing its own in-house brands Cuddles and Shields. Despite muted primary market sentiment, the company posted resilient FY26 fundamentals, with operating revenue climbing 23.4% year-on-year to Rs 1,163.9 crore and net profit growing 18.5% to Rs 95.6 crore.`,
  },
  {
    id: "kedaara-capital-invests-in-mosaic-wellness",
    title: "Kedaara Capital Acquires Secondary Stake in Profitable Mosaic Wellness as Revenue Crosses Rs 1,259 Cr",
    date: "05-12-2026",
    category: "D2C & HealthTech",
    image: "/images/business-insights/kedaara-capital-mosaic-wellness.jpg",
    excerpt: "Private equity giant Kedaara Capital invested in Mosaic Wellness via a secondary share purchase of under 10% from existing backers, as the profitable D2C health startup grew FY26 revenue 71% to Rs 1,259 crore.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Mosaic Wellness founders and leadership team standing in front of company logo",
    imageCaption: "Kedaara Capital bought a secondary stake under 10% in Mosaic Wellness as the Man Matters and Be Bodywise parent projects Rs 1,700 crore in FY27 revenue.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/kedaara-capital-invests-in-mosaic-wellness-12867362",
    sources: [
      {
        title: "Entrackr: Kedaara Capital invests in Mosaic Wellness",
        url: "https://entrackr.com/news/kedaara-capital-invests-in-mosaic-wellness-12867362",
        publishedAt: "2026-12-04",
        accessedAt: "2026-12-05"
      }
    ],
    content: `Private equity major Kedaara Capital has acquired an equity stake in Mosaic Wellness, the digital-first consumer health house behind flagship brands Man Matters, Be Bodywise, and Little Joys.

Executed entirely through a secondary transaction, the deal involved Kedaara Capital purchasing shares from existing stakeholders without any primary capital infusion into the company. As part of the transaction, existing investors collectively divested less than 10% of their combined holdings and continue to retain over 90% ownership in the enterprise.

The secondary liquidity event follows Mosaic Wellness’s Rs 200 crore primary fundraise in March 2026 led by 360 ONE Asset, which also facilitated a partial exit for early backer Spring Marketing Capital.

Founded in 2020 by Revant Bhate and Dhyanesh Shah, Mosaic Wellness operates dedicated telehealth and wellness brands spanning men's health, women's personal wellness, and children's nutrition. Its institutional cap table includes Elevation Capital, Peak XV Partners, Z47, 360 ONE Asset, and Think Investments.

Commenting on the partnership, Co-founder and CEO Revant Bhate noted that Mosaic Wellness sought a long-term partner experienced in building some of India’s largest consumer businesses as it enters its next scale phase. Kedaara Capital currently manages over 6 billion USD in assets across consumer, healthcare, financial services, and technology verticals.

Underpinning institutional investor appetite is the company's standout financial trajectory:
- Revenue from operations expanded 71% year-on-year to Rs 1,259 crore in FY26, up sharply from Rs 736 crore in FY25 and Rs 333 crore in FY24.
- Having turned profitable during FY26, Mosaic Wellness sustained profitability into FY27 and expects annual revenues to surpass Rs 1,700 crore in FY27.`,
  },
  {
    id: "oyo-parent-prism-fast-tracks-ipo-rhp",
    title: "OYO Parent PRISM Fast-Tracks IPO; Set to File RHP Next Week with Rs 3,350 Cr Fresh Issue",
    date: "04-12-2026",
    category: "Hospitality & Public Markets",
    image: "/images/business-insights/oyo-parent-prism-ipo-rhp.jpg",
    excerpt: "OYO parent PRISM is accelerating its public listing timeline and plans to file its RHP next week for an all-fresh Rs 3,350 crore IPO, backed by 50% FY26 revenue growth to Rs 9,358 crore.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "PRISM and OYO founder Ritesh Agarwal in front of SEBI headquarters with IPO magnifying glass",
    imageCaption: "PRISM is accelerating its IPO to this quarter with a trimmed Rs 3,350 crore fresh issue and no offer for sale.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/oyo-parent-prism-fast-tracks-ipo-to-file-rhp-next-week-12866028",
    sources: [
      {
        title: "Entrackr: OYO parent PRISM fast-tracks IPO, to file RHP next week",
        url: "https://entrackr.com/news/oyo-parent-prism-fast-tracks-ipo-to-file-rhp-next-week-12866028",
        publishedAt: "2026-12-04",
        accessedAt: "2026-12-04"
      }
    ],
    content: `PRISM, the parent entity behind hospitality giant OYO, is fast-tracking its long-anticipated initial public offering (IPO) and could launch the public issue as early as next week, according to sources cited by Entrackr.

Previously slated for the January–March 2027 quarter, the company is now moving to tap the public markets within the current quarter by filing its Red Herring Prospectus (RHP) next week.

Significantly, the restructured IPO is expected to feature a fresh equity issue of up to Rs 3,350 crore—without any Offer for Sale (OFS) component from existing investors. This marks an almost 50% reduction from the Rs 6,650 crore fresh issue size initially proposed in PRISM’s Updated Draft Red Herring Prospectus (UDRHP) filed in June 2026.

Sources indicate the accelerated schedule reflects robust institutional appetite from sovereign wealth funds, foreign institutional investors (FIIs), leading domestic mutual funds, and prominent family offices. PRISM originally submitted its IPO papers confidentially in December 2025 before securing formal clearance from the Securities and Exchange Board of India (SEBI) in June 2026, alongside a provision for up to Rs 1,330 crore in pre-IPO placement.

Operating an expansive hospitality technology network across more than 35 countries, PRISM has served over 119 million unique customers since inception across hotel and vacation-home stays, with a substantial majority of bookings originating outside India.

The listing push follows standout FY26 financial metrics:
- Operating revenue surged 49.7% year-on-year to Rs 9,358 crore.
- Operating EBITDA more than doubled to Rs 2,594 crore.
- Profit after tax (PAT) jumped over fourfold to Rs 994 crore in FY26 from Rs 245 crore in FY25, bolstered in part by a deferred tax credit of Rs 678 crore.

With streamlined capital requirements, zero promoter or investor sell-down via OFS, and surging operational profitability, PRISM is poised to anchor one of India’s most closely watched consumer tech listings.`,
  },
  {
    id: "simplismart-series-c-42-mn-peak-xv-valuation",
    title: "Simplismart Set to Raise 42 Mn USD Led by Peak XV at 243 Mn USD Valuation",
    date: "03-12-2026",
    category: "AI & DeepTech",
    image: "/images/business-insights/simplismart-peak-xv-funding.jpg",
    excerpt: "Generative AI infrastructure startup Simplismart is set to raise Rs 396 crore (42 million USD) in a Series C round led by Peak XV at a 2.6X valuation jump to 243 million USD.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Simplismart co-founders Amritanshu Jain and Devansh Ghatak in modern office with Simplismart logo",
    imageCaption: "AI infrastructure startup Simplismart is raising 42 million USD in Series C funding led by Peak XV at a 243 million USD valuation.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/exclusive/exclusive-simplismart-set-to-raise-42-mn-led-by-peak-xv-at-243-mn-valuation-12862115",
    sources: [
      {
        title: "Entrackr: Exclusive: Simplismart set to raise 42 Mn USD led by Peak XV at 243 Mn USD valuation",
        url: "https://entrackr.com/exclusive/exclusive-simplismart-set-to-raise-42-mn-led-by-peak-xv-at-243-mn-valuation-12862115",
        publishedAt: "2026-12-03",
        accessedAt: "2026-12-03"
      }
    ],
    content: `Generative artificial intelligence infrastructure startup Simplismart is set to raise Rs 396 crore (42 million USD) in a Series C funding round led by Peak XV Partners, with continued participation from existing backers Accel, Dallas Ventures, Shastra VC, and Mehta Alternative Fund.

According to internal corporate documents reviewed by Entrackr, the company has issued 2 equity shares and 498 Series C preference shares priced at Rs 79,24,498 apiece to execute the financing. Peak XV is leading the tranche with an investment of Rs 287 crore, while Accel is deploying Rs 47.5 crore, alongside contributions from Dallas Ventures, Mehta Fund, and Shastra Venture Capital.

Based on Entrackr estimates, the fresh round assigns Simplismart a post-money valuation of Rs 2,281 crore (243 million USD)—a sharp 2.6X surge from its Series B valuation of Rs 880 crore (95 million USD). Following the allotment, Accel remains the company’s largest external shareholder with a 17.58% stake, while new lead investor Peak XV will command a 12.57% equity stake.

The proceeds will support ongoing business expansion, platform engineering, working capital requirements, and general corporate initiatives.

Founded in 2022 by former Oracle and Google engineers Amritanshu Jain and Devansh Ghatak, Simplismart develops no-code AI infrastructure software that empowers enterprises to deploy, manage, and optimize production-grade machine learning workloads. Its inference-first architecture maximizes GPU utilization while compressing latency and serving costs across large language models (LLMs), vision-language systems, speech recognition, and multimodal image and video generation.

Simplismart counts Tata 1mg, Mindtickle, InVideo, and Dashtoon among its enterprise clientele and maintains a strategic partnership with Nvidia to run its AI inference engine directly on Nvidia infrastructure. On the financial front, the startup remains in an early commercialization phase, recording Rs 3.5 crore in operating revenue and Rs 23 crore in losses during FY26.`,
  },
  {
    id: "rangsons-aerospace-raises-170-cr-valuequest-valuation",
    title: "Rangsons Aerospace Raises Rs 170 Cr from ValueQuest at Rs 2,025 Cr Valuation",
    date: "02-12-2026",
    category: "Aerospace & Defence",
    image: "/images/business-insights/rangsons-aerospace-funding-round.jpg",
    excerpt: "Aerospace and defence technology firm Rangsons Aerospace raised Rs 170 crore from existing backer ValueQuest Tristar Fund at a valuation of Rs 2,025 crore to fuel R&D, fixed assets, and acquisitions.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Rangsons Aerospace leadership portrait with satellite, rupee currency coins, and growth chart",
    imageCaption: "Mysuru and Bengaluru-based Rangsons Aerospace secured Rs 170 crore from ValueQuest Tristar Fund at a Rs 2,025 crore valuation.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/exclusive/exclusive-rangsons-aerospace-raises-rs-170-cr-from-valuequest-at-rs-2025-cr-valuation-12858566",
    sources: [
      {
        title: "Entrackr: Exclusive: Rangsons Aerospace raises Rs 170 Cr from ValueQuest at Rs 2,025 Cr valuation",
        url: "https://entrackr.com/exclusive/exclusive-rangsons-aerospace-raises-rs-170-cr-from-valuequest-at-rs-2025-cr-valuation-12858566",
        publishedAt: "2026-12-02",
        accessedAt: "2026-12-02"
      }
    ],
    content: `Rangsons Aerospace, an indigenous product technology company operating across aerospace, defence, and homeland security, has raised Rs 170 crore from ValueQuest Tristar Fund, the investment vehicle of its existing institutional backer ValueQuest.

According to regulatory filings reviewed by Entrackr, the company allotted 2,267 equity shares at an issue price of Rs 7.5 lakh per share to complete the tranche. Based on Entrackr estimates, the fresh investment places Rangsons Aerospace at a valuation of Rs 2,025 crore, stepping up from its previous valuation benchmark of Rs 1,855 crore.

Following this capital infusion:
- Promoter entity Rangsons Holdings retains a commanding 75.31% majority stake.
- ValueQuest now holds a 24.69% equity stake in the company.

The new funds will be deployed toward research and product development, working capital requirements across the parent entity and subsidiaries, capital expenditure in fixed assets, strategic mergers and acquisitions (M&A), and business development expansion. Earlier in March 2025, the company had secured Rs 300 crore in a financing round led by ValueQuest Investment Advisors, with Anand Rathi Advisors serving as financial advisor.

Part of the Mysuru-headquartered NR Group, Rangsons Aerospace engineers and manufactures mission-critical aerospace and defence systems from three manufacturing facilities situated across Bengaluru and Mysuru. Its roster of marquee global and domestic clients includes aviation giants Boeing, Airbus, and Honeywell, alongside premier Indian strategic agencies ISRO, Hindustan Aeronautics Limited (HAL), and the Defence Research and Development Organisation (DRDO).

On the financial front, while FY26 numbers are yet to be filed, the firm delivered sharp top-line momentum in FY25: operating revenue jumped 87.7% year-on-year to Rs 119 crore, up from Rs 63.38 crore in FY24, while net losses widened modestly to Rs 5.42 crore from Rs 1.96 crore in the preceding fiscal as the company scaled capacity.`,
  },
  {
    id: "ambak-raises-15-mn-z47-quona-capital",
    title: "Home Loan Distribution Startup Ambak Raises 15 Mn USD Led by Z47 and Quona Capital",
    date: "01-12-2026",
    category: "Fintech & Lending",
    image: "/images/business-insights/ambak-funding-round.jpg",
    excerpt: "Gurugram-based home loan distribution platform Ambak raised 15 million USD co-led by Z47 and Quona Capital, with participation from Peak XV Partners, AdvantEdge VC, and DeVC, to expand affordable housing loans and AI credit tools.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Ambak co-founders standing in front of Ambak logo and fintech mortgage illustrations",
    imageCaption: "Home loan distribution startup Ambak raised 15 million USD co-led by Z47 and Quona Capital to scale its mortgage network and AI underwriting capabilities.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/home-loan-distribution-startup-ambak-raises-15-mn-led-by-z47-and-quona-capital-12855227",
    sources: [
      {
        title: "Entrackr: Home loan distribution startup Ambak raises 15 Mn USD led by Z47 and Quona Capital",
        url: "https://entrackr.com/news/home-loan-distribution-startup-ambak-raises-15-mn-led-by-z47-and-quona-capital-12855227",
        publishedAt: "2026-12-01",
        accessedAt: "2026-12-01"
      }
    ],
    content: `Gurugram-based home loan distribution startup Ambak has raised 15 million USD in a fresh funding round co-led by Z47 (formerly Matrix Partners India) and Quona Capital. Existing backers Peak XV Partners, AdvantEdge VC, and DeVC also participated in the financing.

With this round, Ambak builds on the 7 million USD it previously raised across Seed and Pre-Series A tranches, bringing its total capital raised to 22 million USD.

The company plans to deploy the fresh capital across three strategic pillars:
- Expanding its construction finance and secured business loan offerings.
- Developing specialized affordable housing loan products in collaboration with partner financiers.
- Strengthening its artificial intelligence (AI) capabilities alongside its existing credit assessment and automated matching tools.

Co-founded in 2023 by Raghuveer Malik, Rameshwar Gupta, Rashi Garg, Pranav Khattar, and Ashish Lohia, Ambak streamlines India's notoriously fragmented mortgage journey through a transparent three-step process. Leveraging Digital Public Infrastructure (DPI) and bank rule engines, its tech-enabled, assisted distribution model matches homebuyers directly with the right lending institutions while simplifying paperwork and underwriting workflows for both borrowers and banks.

To date, Ambak claims to serve over 15,000 customers and integrates with a network of more than 50 lender partners across India.

Investor momentum across India's mortgage tech and housing distribution ecosystem has accelerated sharply as platforms tap into underserved non-metro demand:
- Nivasa Finance raised Rs 25 crore (3 million USD) in a seed round led by Prime Venture Partners alongside Blume Ventures and Whiteboard Capital.
- Easy Home Finance secured 30 million USD in a Series C round led by Investcorp in January 2026 to scale paperless home financing.
- BASIC Home Loan previously raised 10.6 million USD in Series B funding to deepen agent-led mortgage access for middle- and low-income households.`,
  },
  {
    id: "battery-smart-converts-to-public-company-ipo",
    title: "Battery Smart Converts into Public Company Ahead of Planned IPO",
    date: "30-11-2026",
    category: "EV & CleanTech",
    image: "/images/business-insights/battery-smart-public-company-ipo.jpg",
    excerpt: "Battery-swapping network Battery Smart has converted into a public limited company in preparation for an initial public offering (IPO), following a valuation of Rs 4,170 crore (440 million USD) and strong 44% revenue growth in FY26.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Battery Smart co-founders Pulkit Khurana and Siddharth Sikka with EV battery swap station and IPO graphics",
    imageCaption: "Battery Smart has transitioned into a public entity as it prepares for an IPO following back-to-back fundraises valuing it at Rs 4,170 crore.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/exclusive/exclusive-battery-smart-converts-into-public-company-after-back-to-back-fundraises-12850986",
    sources: [
      {
        title: "Entrackr: Exclusive: Battery Smart converts into public company after back-to-back fundraises",
        url: "https://entrackr.com/exclusive/exclusive-battery-smart-converts-into-public-company-after-back-to-back-fundraises-12850986",
        publishedAt: "2026-11-29",
        accessedAt: "2026-11-30"
      }
    ],
    content: `Gurugram-based electric vehicle (EV) infrastructure startup Battery Smart has taken a major stride toward the public markets, officially converting from a private limited company into a public entity as it gears up for an initial public offering (IPO).

According to regulatory filings accessed by Entrackr, the company’s shareholders passed a special resolution approving the conversion of Battery Smart Private Limited into Battery Smart Limited, dropping "Private" from its corporate name. The resolution noted the company's explicit intent to list its equity shares on one or more Indian stock exchanges through an IPO.

Founded in 2020 by IIT Kanpur alumni Pulkit Khurana and Siddharth Sikka, Battery Smart operates a dense, interoperable battery-swapping network primarily catering to commercial electric two-wheelers and three-wheelers. Its Battery-as-a-Service (BaaS) model decouples battery ownership from vehicle purchase, enabling gig-economy delivery riders and auto drivers to swap depleted battery packs in under two minutes rather than waiting hours for stationary charging or bearing heavy upfront battery replacement expenses.

The corporate restructuring follows rapid fundraising momentum:
- The startup recently secured Rs 100 crore in fresh capital from an existing investor, pegging its post-money valuation at approximately Rs 4,170 crore (440 million USD).
- Across 2026 alone, Battery Smart raised close to 52 million USD through a blend of equity and debt, including a 7.2 million USD pre-Series C round, 15 million USD in green debt financing from Mirova, and 19.5 million USD in an August Series C tranche.
- To date, the company has accumulated over 221 million USD in total funding from marquee venture backers, including Tiger Global, Blume Ventures, and Ecosystem Integrity Fund.

On the operational and financial front, Battery Smart’s revenue from operations surged 43.8% year-on-year to Rs 358 crore in FY26, up from Rs 249 crore in FY25. Demonstrating improving operational leverage across its swapping infrastructure, net losses narrowed by 12.8% to Rs 23.55 crore during the same period.

With India's commercial fleet electrification accelerating rapidly across delivery, logistics, and passenger transit, Battery Smart’s transition to a public company highlights the growing institutional maturity of India's EV infrastructure ecosystem.`,
  },
  {
    id: "foxtales-income-nearly-doubles-to-rs-400-cr-in-fy26-losses-narrow",
    title: "Foxtale’s Income Nearly Doubles to Rs 400 Cr in FY26; Losses Narrow 10%",
    date: "28-11-2026",
    category: "D2C & Beauty",
    image: "/images/business-insights/foxtale-fy26-financials.jpg",
    excerpt: "Mumbai-based direct-to-consumer skincare brand Foxtale grew its operating revenue by 93% to Rs 382.6 crore in FY26 and crossed Rs 400 crore in total income, while narrowing its net losses by 10% to Rs 66.1 crore.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Foxtale founder Romita Mazumdar beside skincare product line and financial growth chart",
    imageCaption: "D2C skincare brand Foxtale scaled total income to Rs 400 crore in FY26 while holding cash and bank balances of Rs 109 crore.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/foxtales-income-nearly-doubles-to-rs-400-cr-in-fy26-losses-narrow-10-12844924",
    sources: [
      {
        title: "Entrackr: Foxtale’s income nearly doubles to Rs 400 Cr in FY26; losses narrow 10%",
        url: "https://entrackr.com/fintrackr/foxtales-income-nearly-doubles-to-rs-400-cr-in-fy26-losses-narrow-10-12844924",
        publishedAt: "2026-11-27",
        accessedAt: "2026-11-28"
      }
    ],
    content: `India’s direct-to-consumer (D2C) beauty and personal care ecosystem has emerged as a high-stakes battleground where specialized science-backed skincare brands compete fiercely for digital and retail shelf space. Navigating this competitive landscape, Mumbai-based skincare startup Foxtale delivered strong top-line momentum during the fiscal year ended March 2026 (FY26).

According to consolidated financial filings sourced from the Registrar of Companies (RoC), Foxtale’s revenue from operations surged 92.6% year-on-year to Rs 382.6 crore in FY26, up from Rs 198.7 crore in FY25. Along with non-operating interest income of Rs 17.6 crore earned on deposits and investments, the startup's total income crossed the Rs 400 crore mark.

Founded in 2021 by Romita Mazumdar, Foxtale formulates targeted skincare solutions—such as serums, cleansers, moisturizers, and sunscreens—specifically designed for Indian weather conditions and diverse skin types. Product sales across digital marketplaces and its proprietary storefront represented the company's sole source of operating revenue.

To fuel this rapid customer acquisition, Foxtale scaled its operational expenditures by 67% year-on-year to Rs 466.3 crore in FY26:
- Advertising and promotional marketing formed the single largest cost center, climbing 68.5% to Rs 178.3 crore, accounting for 38.2% of total company spending.
- Procurement of raw materials and packaging supplies increased 88% to Rs 138.3 crore, representing roughly 30% of overall costs.
- Employee benefit expenses rose 57.3% to Rs 48.3 crore, which included Rs 6 crore in stock-based compensation (ESOPs).
- Logistics and delivery charges expanded 42% to Rs 23.5 crore, while outsourced manpower support costs stood at Rs 21.4 crore.

On a unit economics level, Foxtale spent Rs 1.22 to generate every single rupee of operating revenue during the fiscal year. Consequently, its net losses narrowed by 10% to Rs 66.1 crore in FY26 from Rs 73.4 crore in FY25.

As of March 2026, Foxtale maintained a robust balance sheet with current assets of Rs 263 crore, including cash and bank balances of Rs 109 crore. In a sector where peers like HUL-backed Minimalist (Rs 700 crore revenue) and Innovist (Rs 686 crore revenue) are scaling rapidly, Foxtale’s doubling of top line while keeping cash reserves intact positions it strongly for long-term category expansion.`,
  },
  {
    id: "namma-yatri-raises-27-cr-michael-susan-dell-foundation",
    title: "Namma Yatri Raises Rs 27.25 Cr Led by Michael & Susan Dell Foundation",
    date: "27-11-2026",
    category: "Mobility & Tech",
    image: "/images/business-insights/namma-yatri-funding-round.jpg",
    excerpt: "Open-mobility platform Namma Yatri raised Rs 27.25 crore in a pre-Series A funding round led by the Michael & Susan Dell Foundation, valuing parent entity Moving Tech at Rs 526 crore.",
    readTime: "2 min read",
    featured: true,
    imageAlt: "Moving Tech and Namma Yatri co-founder Shan M S with auto rickshaw and cab fleet illustration",
    imageCaption: "Namma Yatri parent Moving Tech raised Rs 27.25 crore from Michael & Susan Dell Foundation, driving its zero-commission open mobility expansion.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/exclusive/exclusive-namma-yatri-raises-rs-2725-cr-led-by-michael-susan-dell-foundation-12844724",
    sources: [
      {
        title: "Entrackr: Exclusive: Namma Yatri raises Rs 27.25 Cr led by Michael & Susan Dell Foundation",
        url: "https://entrackr.com/exclusive/exclusive-namma-yatri-raises-rs-2725-cr-led-by-michael-susan-dell-foundation-12844724",
        publishedAt: "2026-11-27",
        accessedAt: "2026-11-27"
      }
    ],
    content: `Google-backed community mobility platform Namma Yatri has raised Rs 27.25 crore in an ongoing pre-Series A funding round led by global philanthropic investor Michael & Susan Dell Foundation, with strategic participation from healthcare provider Narayana Hrudayalaya Limited.

According to regulatory filings, the board of parent entity Moving Tech passed a resolution allotting 86,31,602 Series A2 compulsorily convertible preference shares (CCPS) at an issue price of Rs 31.57 per share alongside 10 equity shares. The Michael & Susan Dell Foundation contributed Rs 27 crore, while Narayana Hrudayalaya invested Rs 25 lakh.

The transaction values the Bengaluru-based open-mobility company at a post-money valuation of approximately Rs 526 crore. The capital infusion will fund ongoing technological development, driver welfare initiatives, and regional expansion across key Indian urban hubs.

Founded in Bengaluru, Moving Tech operates direct-to-driver transit applications including Namma Yatri, Yatri Sathi, and Bharat Taxi. Unlike legacy ride-hailing aggregators that extract high percentage commissions from fares, Namma Yatri runs on the open ONDC protocol and charges drivers a nominal daily subscription or SaaS fee, allowing drivers to retain 100% of rider fares directly.

Post-allotment cap table dynamics:
- Payments infrastructure giant Juspay remains the single largest shareholder with a 27.93% stake.
- Juspay founder Vimal Kumar holds 13.19%.
- Early backer Blume Ventures commands 10.43%.
- Co-founders Magizhan Selvan and Shanmugavel Mani Subbiah (Shan M S) hold 7.68% and 6.28% respectively.
- Global venture firm Antler holds 5.48%, while the Michael & Susan Dell Foundation holds 5.13%.
- Other notable stakeholders include the Moving Tech Collaborators Trust (4.89%), Sheetal Lalwani (3.49%), and Google (3.17%).

The fresh financing follows strong operating momentum. In FY26, Moving Tech’s revenue from operations surged 89.4% year-on-year to Rs 37.5 crore from Rs 19.8 crore in FY25, while net losses narrowed 14.8% to Rs 43.8 crore, proving the commercial sustainability of open, community-led mobility rails in India.`,
  },
  {
    id: "libas-revenue-grows-19-to-rs-726-cr-fy26-losses-narrow",
    title: "Libas Revenue Grows 19% to Rs 726 Cr in FY26; Losses Narrow Marginally",
    date: "26-11-2026",
    category: "D2C & Fashion",
    image: "/images/business-insights/libas-fy26-financials.jpg",
    excerpt: "Gurugram-based ethnic fashion brand Libas expanded its operating revenue by 19% year-on-year to Rs 726 crore in FY26, while maintaining positive operating EBITDA at Rs 4 crore and narrowing net losses to Rs 15.2 crore.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Libas founder Sidhant Keshwani seated in front of Libas retail store and apparel display rack",
    imageCaption: "Gurugram-based ethnic wear brand Libas grew operating revenue 19% to Rs 726 crore in FY26 while holding operating EBITDA positive.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/libas-revenue-grows-19-to-rs-726-cr-in-fy26-losses-narrow-marginally-12840277",
    sources: [
      {
        title: "Entrackr: Libas’ revenue grows 19% to Rs 726 Cr in FY26; losses narrow marginally",
        url: "https://entrackr.com/fintrackr/libas-revenue-grows-19-to-rs-726-cr-in-fy26-losses-narrow-marginally-12840277",
        publishedAt: "2026-11-25",
        accessedAt: "2026-11-26"
      }
    ],
    content: `India’s organized ethnic and contemporary fusion wear market is experiencing intense brand building as homegrown labels balance aggressive direct-to-consumer (D2C) online scale with expanding physical storefronts. Amidst this competitive environment, Gurugram-based fast-fashion ethnic brand Libas demonstrated consistent growth during the fiscal year ended March 2026 (FY26).

According to annual financial statements filed with the Registrar of Companies (RoC), Libas’ revenue from operations grew 19% year-on-year to Rs 726 crore in FY26, up from Rs 610 crore in FY25. The brand's sales of women's apparel—encompassing kurtas, sarees, lehengas, fusion suits, and everyday bottom wear—formed its primary revenue engine.

Founded originally in 1985 and later revitalized under the leadership of CEO Sidhant Keshwani into a modern omnichannel retail powerhouse, Libas has deepened its reach across Tier-II and Tier-III cities alongside major metropolitan clusters through exclusive brand outlets (EBOs) and leading e-commerce marketplaces.

On the expenditure ledger, total operational costs expanded 19.6% year-on-year to Rs 742.8 crore in FY26 from Rs 621.2 crore in FY25:
- Procurement of raw materials and fabric remained the single largest cost driver, increasing 34.6% to Rs 426.7 crore, accounting for 57.4% of total expenditure.
- Employee benefit expenses climbed 53% to Rs 67.7 crore as the company scaled its offline retail workforce and corporate teams.
- Advertising and brand promotions grew 17.9% to Rs 66 crore.
- Conversely, selling and logistics distribution expenses fell 20.2% to Rs 46.1 crore, while stitching and fabrication overheads contracted 32.5% to Rs 40.35 crore through improved supply chain efficiencies.

On a unit economics basis, Libas spent Rs 1.02 to generate every rupee of operating revenue in FY26. Consequently, the company recorded a net loss of Rs 15.2 crore, marking a 7.9% improvement compared to the Rs 16.5 crore loss posted in FY25. On an operating level, Libas remained EBITDA positive, delivering an operating surplus of Rs 4 crore with an EBITDA margin of 0.55%.

As of March 2026, the company held total current assets of Rs 377.6 crore, including cash and bank balances of Rs 41.4 crore. Having secured Rs 150 crore (around 18 million USD) from ICICI Venture’s IAF Series 5 fund in its maiden external institutional financing round, Libas is well-capitalized to compete alongside entrenched industry incumbents like Biba Fashion (Rs 765 crore revenue in FY25) and Vedant Fashions / Manyavar (Rs 1,436 crore revenue in FY26).`,
  },
  {
    id: "flipkart-group-ceo-kalyan-krishnamurthy-step-down-report",
    title: "Flipkart Group CEO Kalyan Krishnamurthy to Step Down After Decade-Long Stint: Report",
    date: "25-11-2026",
    category: "E-commerce & Leadership",
    image: "/images/business-insights/kalyan-krishnamurthy-flipkart-ceo.png",
    excerpt: "Flipkart Group CEO Kalyan Krishnamurthy is reportedly preparing to step down in the coming weeks, concluding a ten-year tenure steering the Walmart-backed e-commerce titan through intense market competition and strategic expansions.",
    readTime: "2 min read",
    featured: true,
    imageAlt: "Portrait of Kalyan Krishnamurthy CEO of Flipkart Group in navy polo shirt",
    imageCaption: "Kalyan Krishnamurthy is reportedly preparing to step down as Flipkart Group CEO after leading the company for nearly a decade.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/flipkart-group-ceo-kalyan-krishnamurthy-to-step-down-report-12839924",
    sources: [
      {
        title: "Entrackr: Flipkart Group CEO Kalyan Krishnamurthy to step down: Report",
        url: "https://entrackr.com/news/flipkart-group-ceo-kalyan-krishnamurthy-to-step-down-report-12839924",
        publishedAt: "2026-11-25",
        accessedAt: "2026-11-25"
      }
    ],
    content: `In a landmark leadership transition for India’s e-commerce landscape, Flipkart Group Chief Executive Officer Kalyan Krishnamurthy is likely to step down from his role over the coming weeks, according to a report by Moneycontrol. The development marks the impending conclusion of his decade-long tenure steering the Walmart-controlled retail giant.

Flipkart reportedly convened an emergency all-hands town hall on Wednesday afternoon to address the organizational restructuring and transition plan with employees.

Krishnamurthy initially joined Flipkart's leadership orbit in 2013 as interim Chief Financial Officer and head of category management while serving as a senior executive at Tiger Global, the company's early marquee backer. He assumed complete operational leadership as CEO in early 2017 and subsequently steered the company through Walmart's historic 16 billion USD majority acquisition in 2018, which saw the exit of co-founders Sachin Bansal and Binny Bansal.

Over the past decade, Krishnamurthy transformed Flipkart into an expansive consumer ecosystem, defending domestic market dominance against global titan Amazon and navigating the rise of low-price disruptors like Meesho:
- Led Flipkart's expansion into new verticals, including travel through the acquisition of Cleartrip, wholesale B2B commerce, and digital healthcare.
- Supercharged the company's entry into the high-intensity quick commerce sector via "Flipkart Minutes," competing head-to-head against Blinkit, Swiggy Instamart, and Zepto.
- Oversaw massive logistics infrastructure development through Ekart, building an automated supply chain network serving every serviceable postal code in India.

The anticipated transition comes at a pivotal moment for Flipkart as it navigates ongoing fundraising efforts, prepares to flip its corporate domicile from Singapore back to India, and fine-tunes readiness for its long-awaited domestic initial public offering (IPO).`,
  },
  {
    id: "steadview-capital-sells-stake-in-lenskart-block-deal",
    title: "Steadview Capital Sells 0.73% Stake in Lenskart for Rs 921 Cr via Block Deal",
    date: "24-11-2026",
    category: "Retail & Public Markets",
    image: "/images/business-insights/steadview-capital-lenskart-block-deal.jpg",
    excerpt: "San Francisco-based Steadview Capital offloaded a 0.73% stake in omnichannel eyewear leader Lenskart for Rs 920.58 crore through a block deal on the NSE, with Goldman Sachs and Societe Generale acquiring the shares.",
    readTime: "2 min read",
    featured: true,
    imageAlt: "Lenskart Opticals store and founder Peyush Bansal with financial growth chart background",
    imageCaption: "Steadview Capital secured a Rs 921 crore partial secondary exit in Lenskart through a block deal on the NSE at an enterprise valuation of Rs 1,24,306 crore.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/steadview-capital-sells-073-stake-in-lenskart-for-rs-921-cr-through-block-deal-12835966",
    sources: [
      {
        title: "Entrackr: Steadview Capital sells 0.73% stake in Lenskart for Rs 921 Cr through block deal",
        url: "https://entrackr.com/news/steadview-capital-sells-073-stake-in-lenskart-for-rs-921-cr-through-block-deal-12835966",
        publishedAt: "2026-11-23",
        accessedAt: "2026-11-24"
      }
    ],
    content: `San Francisco-based investment firm Steadview Capital has executed a significant secondary transaction, offloading a 0.73% equity stake in omnichannel eyewear powerhouse Lenskart for Rs 920.58 crore through a series of block deals on the National Stock Exchange (NSE).

According to stock exchange disclosures, Steadview Capital executed the divestment through two key investment entities—Steadview Capital Mauritius Ltd-FDI and LTR Focus Fund—offloading a combined total of 1.27 crore equity shares at an agreed price of Rs 725 per share.

The shares were absorbed by marquee global institutional investors:
- Societe Generale ODI acquired 61.76 lakh shares valued at Rs 447.8 crore.
- Global investment banking major Goldman Sachs, acting via two separate investment vehicles, purchased a combined 65.21 lakh shares worth approximately Rs 473 crore.

All trades were settled at Rs 725 per share, representing a modest 2.6% discount to Lenskart's previous market closing price of Rs 744.35. Following the transaction, Lenskart shares closed at Rs 714.50 on the NSE, giving the eyewear giant an overall market capitalization of Rs 1,24,306 crore (approximately 13 billion USD).

Prior to this block deal, Steadview Capital held a 3.31% stake in Lenskart as of September 2026, marking this transaction as a strategic partial liquidity harvest while retaining long-term upside in the company.

The block deal follows an exceptional second quarter (Q2 FY27) performance delivered by Lenskart. The company recorded a 35.7% year-on-year surge in operating revenue to Rs 2,845 crore, while net profit more than doubled to Rs 232 crore. Operating EBITDA expanded 50% year-on-year to Rs 662 crore, underscoring strong domestic retail execution and deepening international footprint across Southeast Asia and the Middle East.`,
  },
  {
    id: "paytm-pine-labs-mobikwik-shares-tank-upi-mdr-delay",
    title: "Paytm, Pine Labs, MobiKwik Shares Tank Over 7% Amid Reports of Further UPI MDR Delay",
    date: "23-11-2026",
    category: "Fintech & Public Markets",
    image: "/images/business-insights/paytm-pine-labs-mobikwik-upi-mdr.jpg",
    excerpt: "Shares of listed fintech giants Paytm, MobiKwik, and Pine Labs dropped between 4% and 8% following reports that the government may delay introducing merchant discount rates (MDR) on UPI transactions beyond 2027 elections.",
    readTime: "3 min read",
    featured: true,
    imageAlt: "Paytm, MobiKwik, and Pine Labs logos with UPI QR code and stock decline chart",
    imageCaption: "Fintech stocks faced sharp selling pressure as reports suggested UPI MDR implementation may be deferred past upcoming state elections.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/all-article/paytm-pine-labs-mobikwik-shares-tank-over-7-amid-reports-of-further-upi-mdr-delay-12823081",
    sources: [
      {
        title: "Entrackr: Paytm, Pine Labs, MobiKwik shares tank over 7% amid reports of further UPI MDR delay",
        url: "https://entrackr.com/all-article/paytm-pine-labs-mobikwik-shares-tank-over-7-amid-reports-of-further-upi-mdr-delay-12823081",
        publishedAt: "2026-11-22",
        accessedAt: "2026-11-23"
      }
    ],
    content: `Shares of India’s leading listed fintech companies witnessed a sharp sell-off on the bourses, triggered by media reports suggesting that the central government is likely to defer the introduction of a Merchant Discount Rate (MDR) on Unified Payments Interface (UPI) transactions past the crucial 2027 state assembly elections.

During the trading session, market pioneer One97 Communications (Paytm) plunged as much as 7.85% to touch an intraday low of Rs 1,741.6, while digital wallet and payments provider One MobiKwik Systems dropped 7.42% to Rs 209.9. Newly listed point-of-sale and merchant commerce leader Pine Labs also fell 4.6% to trade at Rs 161.5.

The market downturn stems from persistent regulatory ambiguity surrounding the long-debated revival of transaction charges on UPI. Industry stakeholders and payment aggregators had lobbied for a tiered MDR framework—proposing a modest fee of 0.3% to 0.5% exclusively on high-value Peer-to-Merchant (P2M) transactions exceeding Rs 2,000—aimed at easing the financial burden of maintaining robust digital payments infrastructure.

However, sources cited by financial dailies indicate that policymakers remain cautious about any move that might disincentivize small and medium merchants or trigger inflation concerns ahead of major electoral cycles, prompting further postponement of any charge framework.

The market reaction came despite resilient operating momentum across India's top fintech players in recent quarters:
- One97 Communications (Paytm) clocked its sixth consecutive profitable quarter in Q2 FY27, reporting Rs 225 crore in net profit on operating revenue of Rs 2,090 crore, bolstered by merchant device subscriptions and loan distribution.
- Pine Labs delivered strong Q2 FY27 operating performance with Rs 610 crore in revenue and Rs 39 crore in net profit, fueled by enterprise POS deployments and payment gateway services.
- MobiKwik achieved its highest-ever quarterly profit after tax of Rs 11.8 crore on revenue of Rs 315 crore, driven by soundbox subscriptions and short-term consumer credit.

While zero-MDR ensures exponential consumer and merchant adoption across India's digital payments rail—now handling over 16 billion transactions a month—fintechs remain reliant on peripheral monetization engines such as soundbox rental fees, credit distribution, and software solutions to fund infrastructure and maintain profitability.`,
  },
  {
    id: "rooters-revenue-jumps-2x-to-rs-170-cr-fy26-losses-shrink-40",
    title: "Rooter Revenue Jumps Over 2X to Rs 170 Cr in FY26; Losses Shrink 40%",
    date: "21-11-2026",
    category: "Gaming / Creator Economy",
    image: "/images/business-insights/rooter-fy26-financials.jpg",
    excerpt: "Gaming live-streaming and digital commerce platform Rooter more than doubled its operating revenue to Rs 170.4 crore in FY26, while shrinking net losses by 40% to Rs 19.2 crore as in-game commerce surged.",
    readTime: "2 min read",
    featured: false,
    imageAlt: "Rooter founder Piyush Kumar with gaming app screens and platform logo",
    imageCaption: "Gaming live-streaming and digital commerce platform Rooter scaled FY26 operating revenue to Rs 170.4 crore while cutting net losses by 40%.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/rooters-revenue-jumps-over-2x-to-rs-170-cr-in-fy26-losses-shrink-40-12825913",
    sources: [
      {
        title: "Entrackr: Rooter’s revenue jumps over 2X to Rs 170 Cr in FY26; losses shrink 40%",
        url: "https://entrackr.com/fintrackr/rooters-revenue-jumps-over-2x-to-rs-170-cr-in-fy26-losses-shrink-40-12825913",
        publishedAt: "2026-11-20",
        accessedAt: "2026-11-21"
      }
    ],
    content: `India’s gaming economy is expanding rapidly beyond casual mobile gameplay into competitive esports, livestreaming entertainment, and in-game digital commerce. Benefiting from this macro surge, gaming community and livestreaming platform Rooter reported strong financial numbers for the fiscal year ended March 2026 (FY26).

According to annual financial statements reviewed by Entrackr, Rooter’s operating revenue more than doubled, jumping 116% year-on-year to Rs 170.4 crore in FY26 from Rs 78.9 crore in FY25. 

Founded in 2016 by Piyush Kumar and Dipesh Agarwal, Rooter began as a sports engagement app before pivoting into game streaming across hit titles like BGMI, Call of Duty, Free Fire, and Valorant. In recent years, the startup expanded aggressively into gaming commerce through its marketplace "Rooter Shop," which sells in-game currencies, vouchers, and digital gift cards directly to gamers alongside its creator tipping and virtual gifting features.

On the expenditure front, company costs grew 69.5% to Rs 189.7 crore in FY26 from Rs 111.9 crore in FY25. The primary cost component was the procurement of digital goods—including in-game game credits and vouchers sourced from publishers—which surged 3.4X to Rs 146.7 crore, accounting for nearly 77% of total company spending.

Conversely, operational leverage showed clear signs of maturity: employee benefit costs decreased 21% to Rs 14.6 crore, while general, IT, and administrative overheads held steady at approximately Rs 28 crore.

As a result of sharp revenue expansion and tight cost controls on operating overheads, Rooter reduced its net losses by 40% to Rs 19.2 crore in FY26, down from Rs 32 crore in FY25. Its EBITDA margin improved substantially to -9.97%, with the company spending Rs 1.11 to earn every rupee of operating revenue, positioning it within striking distance of operational break-even.

Backed by investors including Lightbox Ventures, Duane Park Ventures, and March Gaming with over 40 million USD in total equity funding, Rooter currently commands a registered community of over 85 million users. With India's domestic gaming market crossing 1.04 billion USD across 511 million gamers in 2025 according to Niko Partners, Rooter’s blended strategy of esports content and digital commerce is unlocking a clear trajectory toward near-term profitability.`,
  },
  {
    id: "decoding-cap-table-aman-gupta-ranveer-singh-him",
    title: "Decoding Cap Table of Aman Gupta and Ranveer Singh’s H.I.M: Valuation at Rs 29.5 Cr",
    date: "20-11-2026",
    category: "D2C / Personal Care",
    image: "/images/business-insights/him-cap-table-aman-gupta-ranveer-singh.jpg",
    excerpt: "Men's personal care brand H.I.M (Handsome Indian Man), co-founded by Bollywood star Ranveer Singh and boAt co-founder Aman Gupta, raised Rs 15 crore from OFF/BEAT at an estimated valuation of Rs 29.5 crore.",
    readTime: "2 min read",
    featured: false,
    imageAlt: "Aman Gupta and Ranveer Singh co-founders of men personal care brand H.I.M with cap table graphic",
    imageCaption: "Aman Gupta and Ranveer Singh launch men's personal care label H.I.M with Rs 15 crore in seed funding from venture studio OFF/BEAT.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/decoding/decoding-cap-table-of-aman-gupta-and-ranveer-singhs-him-12822472",
    sources: [
      {
        title: "Entrackr: Decoding captable of Aman Gupta and Ranveer Singh's H.I.M",
        url: "https://entrackr.com/decoding/decoding-cap-table-of-aman-gupta-and-ranveer-singhs-him-12822472",
        publishedAt: "2026-11-19",
        accessedAt: "2026-11-20"
      }
    ],
    content: `In a growing shift where Indian celebrities transition from traditional brand ambassadors into active venture co-founders, Bollywood actor Ranveer Singh and boAt co-founder Aman Gupta have launched men’s grooming brand H.I.M (Handsome Indian Man). 

According to regulatory filings accessed and analyzed by Entrackr, the startup has raised an initial capital infusion of Rs 15 crore from OFF/BEAT, a consumer-focused venture studio founded by Gupta. The company allotted 10,409 equity shares at an issue price of Rs 14,411 per share to OFF/BEAT, pegging H.I.M’s post-money valuation at approximately Rs 29.5 crore.

Following this allotment, the cap table reveals clear operational control and strategic equity division:
• OFF/BEAT (Aman Gupta) emerges as the controlling promoter with a 51% majority stake.
• Ranveer Singh holds 44.54% equity as active co-founder.
• Talent management and entertainment agency Collective Artists Network owns the remaining 4.45% stake.

Unlike traditional celebrity endorsement deals that rely solely on marketing collateral and equity sweeteners, Singh joined Gupta as an operational co-founder. Formulations for H.I.M were developed specifically to address Indian men's skin in tropical climates—tackling humidity, heavy pollution, heat, and hard water using a proprietary active delivery system branded as IN-XT.

The venture enters India's highly competitive men’s personal care and grooming sector, currently populated by established direct-to-consumer players including Beardo (acquired by Marico), The Man Company (acquired by Emami), and Ustraa. With Aman Gupta’s proven D2C brand-building playbook from boAt and Ranveer Singh’s massive pop-culture reach, H.I.M represents a well-capitalized challenger aiming to disrupt modern retail shelves and digital quick-commerce channels alike.`,
  },
  {
    id: "boba-bhai-raises-18-mn-series-b-left-lane-titan-big-capital",
    title: "Boba Bhai Raises 18 Mn USD in Series B Led by Left Lane Capital and Titan Capital",
    date: "19-11-2026",
    category: "QSR / Food & Beverage",
    image: "/images/business-insights/boba-bhai-funding.jpg",
    excerpt: "Bubble tea and Korean street food brand Boba Bhai secured 18 million USD in Series B funding with participation from US-based Left Lane Capital, BIG Capital, and Titan Capital to scale its 120-outlet retail footprint.",
    readTime: "2 min read",
    featured: false,
    imageAlt: "Boba Bhai founder Dhruv Kohli with signature bubble tea beverages and store backdrop",
    imageCaption: "Bengaluru-based bubble tea and Korean quick-service chain Boba Bhai secured 18 million USD to expand its pan-India retail network.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/boba-bhai-raises-18-mn-from-left-lane-titan-and-big-capital-12821882",
    sources: [
      {
        title: "Entrackr: Boba Bhai raises 18 Mn USD from Left Lane, Titan and BIG Capital",
        url: "https://entrackr.com/news/boba-bhai-raises-18-mn-from-left-lane-titan-and-big-capital-12821882",
        publishedAt: "2026-11-19",
        accessedAt: "2026-11-19"
      }
    ],
    content: `Fast-growing bubble tea and Korean street food chain Boba Bhai has secured 18 million USD in a Series B funding round, drawing marquee international and domestic venture backing as youth beverage culture takes deep root in India.

The round marked the entry of US-based venture capital firm Left Lane Capital, alongside follow-on participation from BIG Capital and existing early-stage investor Titan Capital. Left Lane Capital, globally recognized for backing disruptive quick-service and consumer food concepts such as Blank Street Coffee and 7th Street Burger, marked Boba Bhai as its fourth portfolio bet in India.

Founded by Dhruv Kohli in October 2023, Boba Bhai has emerged as one of the fastest-scaling homegrown quick-service restaurant (QSR) brands in recent years. Within three years of inception, the company has built an operational network of 120 stores across metro and Tier 1 cities, fulfilling more than 3 lakh orders per month across dine-in, takeaway, and digital delivery channels.

The company plans to deploy the fresh capital to expand its physical footprint across India and incubate new fast-casual food and beverage brands under its parent umbrella, Boba Bhai Ventures. By leveraging its existing cold-chain supply operations, centralized kitchen infrastructure, and digital distribution partnerships, the brand aims to establish high-density clusters in high-traffic retail hubs and university catchments.

The Series B fundraise follows Boba Bhai’s Rs 40 crore round in March 2026, which was led by 8i Ventures, Titan Capital Winners Fund, and Global Growth Capital. 

On the financial front, the brand experienced sharp top-line acceleration in FY26. Operating revenue surged 139% year-on-year to Rs 68 crore in FY26, up from Rs 28.44 crore in FY25. Parallel to rapid geographic expansion and front-loaded store rollout expenses, net losses widened 2.2X to Rs 21.8 crore in FY26 from Rs 9.96 crore in the previous fiscal. With fresh institutional capital in place, Boba Bhai is aggressively positioning itself to capture India's burgeoning Gen Z-driven specialty beverage and Asian fast-casual dining market.`,
  },
  {
    id: "moglix-posts-rs-6129-cr-revenue-rs-160-cr-loss-fy26",
    title: "Moglix Posts Rs 6,129 Cr Revenue and Rs 160 Cr Loss in FY26",
    date: "18-11-2026",
    category: "B2B Commerce / Supply Chain",
    image: "/images/business-insights/moglix-fy26-financials.png",
    excerpt: "B2B industrial commerce unicorn Moglix recorded an 8% rise in operating revenue to Rs 6,129 crore in FY26, while net losses widened 11% to Rs 160 crore ahead of its planned public market debut in 2027.",
    readTime: "2 min read",
    featured: false,
    imageAlt: "Moglix founder Rahul Garg with industrial supply chain and financial growth illustration",
    imageCaption: "B2B manufacturing commerce platform Moglix crossed Rs 6,129 crore in revenue for FY26 as it prepares for an initial public offering in 2027.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/moglix-posts-rs-6129-cr-revenue-and-rs-160-cr-loss-in-fy26-12818948",
    sources: [
      {
        title: "Entrackr: Moglix posts Rs 6,129 Cr revenue and Rs 160 Cr loss in FY26",
        url: "https://entrackr.com/fintrackr/moglix-posts-rs-6129-cr-revenue-and-rs-160-cr-loss-in-fy26-12818948",
        publishedAt: "2026-11-18",
        accessedAt: "2026-11-18"
      }
    ],
    content: `As B2B industrial procurement unicorn Moglix advances preparations for its anticipated public market debut in 2027, its financial statements for the fiscal year ended March 2026 (FY26) present a picture of disciplined top-line scale alongside persistent bottom-line pressures.

According to annual financial filings reviewed by Entrackr, Moglix’s revenue from operations grew 8% to Rs 6,129 crore in FY26, compared to Rs 5,674 crore in FY25. 

Founded by Rahul Garg, Moglix operates an enterprise B2B platform that supplies industrial and manufacturing products, ranging from maintenance, repair, and operations (MRO) items to electrical gear, safety products, industrial tools, and packaging supplies. In addition to direct distribution, the company offers integrated warehousing, digital procurement SaaS, and supply chain financing solutions for manufacturing enterprises.

Product sales continued to drive almost the entirety of Moglix's business, accounting for 99% of operating revenue. Income from product distribution increased to Rs 6,074 crore in FY26, up from Rs 5,638 crore in FY25, while the remainder stemmed from enterprise support contracts, trade commissions, and IT services.

On the cost front, material procurement formed the overwhelming share of spending, accounting for 89% of total expenditures. The cost of procured goods rose 7.3% to Rs 5,643 crore in FY26 from Rs 5,261 crore in the previous year. Employee benefit outlays grew moderately to Rs 239 crore, while logistics, legal, and operational overheads pushed total company expenditure up 8% to Rs 6,307 crore from Rs 5,839 crore in FY25.

Because expenses grew in tandem with sales, net loss widened 11% to Rs 160 crore in FY26, compared with Rs 144 crore in FY25. On a unit economics basis, Moglix spent Rs 1.03 to earn each rupee of operating revenue during the fiscal year. The company reported an EBITDA margin of -2% and a return on capital employed (ROCE) of -18.5%.

Moglix’s performance arrives amidst intense public market momentum across India’s B2B supply chain ecosystem. Zetwerk completed its stock market debut on October 23, 2026, delivering Rs 4,599 crore in Q2 FY27 revenue, while peer OfBusiness closed FY26 with Rs 20,645 crore in revenue and a Rs 724 crore net profit. For Moglix, improving gross margins and operating leverage on its Rs 6,000+ crore base will be crucial as investors evaluate its road to sustainable profitability ahead of the 2027 IPO.`,
  },
  {
    id: "handpickd-posts-rs-28-6-cr-revenue-rs-43-cr-loss-fy26",
    title: "Handpickd Posts Rs 28.6 Cr Revenue and Rs 43 Cr Loss in FY26",
    date: "17-11-2026",
    category: "Agritech / Quick Commerce",
    image: "/images/business-insights/handpickd-fy26-financials.png",
    excerpt: "Gurugram-based farm-to-fork platform Handpickd scaled its operating revenue 3.3X to Rs 28.6 crore in FY26, while net losses expanded to Rs 43.1 crore as procurement and delivery expenditures rose.",
    readTime: "2 min read",
    featured: false,
    imageAlt: "Handpickd founder Anant Goel with fresh produce and supply chain logistics warehouse illustration",
    imageCaption: "Gurugram-based fresh grocery platform Handpickd scaled revenue to Rs 28.6 crore in FY26 using an inventory-free farm-to-table procurement model.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/handpickd-posts-rs-286-cr-revenue-and-rs-43-cr-loss-in-fy26-12815932",
    sources: [
      {
        title: "Entrackr: Handpickd posts Rs 28.6 Cr revenue and Rs 43 Cr loss in FY26",
        url: "https://entrackr.com/fintrackr/handpickd-posts-rs-286-cr-revenue-and-rs-43-cr-loss-in-fy26-12815932",
        publishedAt: "2026-11-17",
        accessedAt: "2026-11-17"
      }
    ],
    content: `Farm-to-fresh grocery delivery in India has historically been notoriously difficult to crack. High perishability, supply chain leakage, and steep logistics expenses forced well-funded category pioneers like Otipy (raised 49 million USD), Fraazo (raised 61 million USD), and Deep Rooted (raised 20 million USD) to shutter operations. 

Gurugram-based Handpickd (formerly Sorted) is attempting to beat that historical curse by deploying a distinctive inventory-free approach. According to the company's annual financial filings sourced from the Registrar of Companies (RoC), Handpickd’s revenue from operations surged 3.3X to Rs 28.6 crore in FY26, up from Rs 8.7 crore in FY25.

Founded in 2024 by Milkbasket co-founder Anant Goel alongside Nitin Gupta and Sahil Madan, Handpickd eliminates dark stores and holding warehouses entirely. Instead of forecasting volatile demand and stocking perishables in centralized depots, the platform aggregates consumer orders digitally throughout the day, procures the precise volume directly from farmers overnight, and delivers fresh produce to customer doorsteps the following morning.

Alongside its operating revenue from product sales, the startup reported Rs 1.2 crore in interest income on bank deposits, pushing total income to Rs 29.8 crore in FY26 compared to Rs 8.91 crore in FY25.

However, the rapid top-line expansion brought mounting burn. Total expenditure surged 3.6X to Rs 72.9 crore in FY26 from Rs 20.1 crore in FY25. Procurement of raw materials formed the single largest cost bucket at nearly 40% of overall spending, jumping 3.7X to Rs 28.9 crore from Rs 7.7 crore in FY25. Notably, procurement costs of Rs 28.9 crore slightly exceeded total product revenue of Rs 28.6 crore, leaving gross margins negative even before factoring in logistics.

Operating overheads also expanded substantially: employee benefit outlays tripled to Rs 13 crore, while packaging and delivery expenses reached Rs 12 crore. Consequently, Handpickd’s net loss widened 3.85X to Rs 43.1 crore in FY26, compared to Rs 11.2 crore in the prior fiscal year. On a unit basis, the company spent Rs 2.55 to generate a single rupee of operating revenue in FY26, compared to Rs 2.31 in FY25.

Handpickd recently secured a 15 million USD Series A round to finance its ongoing infrastructure scale. While its inventory-free model insulates the business from warehouse spoilage and heavy static capital costs, building durable gross margins and optimizing delivery density across North India will be decisive in proving whether next-morning farm deliveries can turn unit-economics positive.`,
  },
  {
    id: "frnd-posts-rs-367-cr-revenue-fy26-profit-jumps-10x",
    title: "FRND Posts Rs 367 Cr Revenue in FY26; Net Profit Jumps 10X to Rs 19 Cr",
    date: "16-11-2026",
    category: "Social Media / Consumer Tech",
    image: "/images/business-insights/frnd-fy26-financials.jpg",
    excerpt: "Voice-based social network FRND surged 88% YoY in operating revenue to Rs 367 crore in FY26, while net profit leaped 10X to Rs 19.27 crore, marking its third consecutive profitable fiscal year.",
    readTime: "2 min read",
    featured: false,
    imageAlt: "FRND founders Bhanu Pratap Singh Tanwar and Harshvardhan Chhangani with audio community illustration",
    imageCaption: "Bengaluru-based audio networking platform FRND scaled revenue by 88% to Rs 367 crore in FY26 while growing net profit nearly ten-fold.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/frnd-posts-rs-367-cr-revenue-in-fy26-profit-jumps-10x-12814582",
    sources: [
      {
        title: "Entrackr: FRND posts Rs 367 Cr revenue in FY26; profit jumps 10X",
        url: "https://entrackr.com/news/frnd-posts-rs-367-cr-revenue-in-fy26-profit-jumps-10x-12814582",
        publishedAt: "2026-11-16",
        accessedAt: "2026-11-16"
      }
    ],
    content: `Bengaluru-headquartered voice-first social networking platform FRND delivered a breakout financial performance in the fiscal year ended March 2026 (FY26), recording an 88% year-on-year surge in revenue to Rs 367 crore, compared to Rs 195 crore in FY25.

Alongside top-line acceleration, the startup achieved a remarkable leap in bottom-line profitability. FRND’s net profit expanded nearly 10 times to Rs 19.27 crore in FY26, up from Rs 2 crore in FY25. Operating earnings demonstrated parallel strength, with EBITDA jumping dramatically to Rs 22.37 crore from Rs 40 lakh in the previous fiscal, underlining expanding operating leverage.

Founded in 2019 by Bhanu Pratap Singh Tanwar and Harshvardhan Chhangani, FRND operates an audio-driven social dating and community app tailored specifically for users across India’s Tier 2 to Tier 4 towns and rural heartlands. The platform enables users to connect via voice chat rooms, livestreamed audio radio, and interactive social games, monetizing through microtransactions where users purchase virtual coins to unlock premium community features and send digital gifts.

A core growth driver has been the platform's vibrant creator ecosystem. FRND disclosed paying Rs 136 crore to community creators and audio hosts in FY26, marking a 72% increase over the previous year. To maintain momentum, advertising and marketing outlays rose to Rs 153 crore from Rs 84 crore in FY25, while the company allocated close to Rs 5 crore toward AI-powered safety, moderation, and fraud-detection infrastructure.

The platform currently commands approximately 4.5 million monthly active users (MAUs), who spend an average of 30 minutes daily on the app. While Bharat remains its core bastion, international markets—including the US and the Middle East and North Africa (MENA) region—contributed 7.2% of total revenue. On the back of strong October 2026 traction, FRND reported an annualized revenue run-rate (ARR) of Rs 600 crore, solidifying its position as a rare consumer social startup delivering sustained multi-year profitability.`,
  },
  {
    id: "softbank-sells-1-65-percent-stake-meesho-rs-1885-cr-block-deal",
    title: "SoftBank Sells 1.65% Stake in Meesho for Rs 1,885 Cr Through Block Deal",
    date: "14-11-2026",
    category: "E-commerce / Investments",
    image: "/images/business-insights/softbank-meesho-block-deal.png",
    excerpt: "Japanese tech conglomerate SoftBank offloaded a 1.65% stake in e-commerce giant Meesho for approximately Rs 1,885 crore via a secondary block deal, with major institutional funds including Fidelity and Societe Generale stepping in.",
    readTime: "2 min read",
    featured: false,
    imageAlt: "Meesho founders Vidit Aatrey and Sanjeev Barnwal with e-commerce logistics artwork",
    imageCaption: "SoftBank offloaded 7.64 crore shares in Meesho for Rs 1,885 crore in a secondary block deal, bringing its shareholding to approximately 5.19%.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/softbank-sells-165-stake-in-meesho-for-rs-1885-cr-through-block-deal-12807590",
    sources: [
      {
        title: "Entrackr: SoftBank sells 1.65% stake in Meesho for Rs 1,885 Cr through block deal",
        url: "https://entrackr.com/news/softbank-sells-165-stake-in-meesho-for-rs-1885-cr-through-block-deal-12807590",
        publishedAt: "2026-11-13",
        accessedAt: "2026-11-14"
      }
    ],
    content: `Japanese investment conglomerate SoftBank has trimmed its holding in Bengaluru-based e-commerce major Meesho, offloading a 1.65% equity stake for approximately Rs 1,885 crore through a large secondary market block deal.

According to National Stock Exchange (NSE) transaction disclosures, SoftBank's investment affiliate SVF II Meerkat (DE) LLC sold 7.64 crore equity shares of Meesho at an average price of Rs 246.75 per share, realizing a total transaction value of Rs 1,885.17 crore.

The block deal drew robust institutional participation from prominent global and domestic asset managers. International asset managers Fidelity and Societe Generale led the buying consortium, picking up 1.88 crore and 1.47 crore shares respectively, alongside allocations to Morgan Stanley Asia Singapore, Goldman Sachs Bank Europe, the Government of Singapore, and Norway's sovereign wealth fund Norges Bank. Domestic institutional investors—including HDFC Mutual Fund, Motilal Oswal Mutual Fund, Aditya Birla Sun Life Mutual Fund, and Bajaj Allianz Life Insurance—also absorbed sizable blocks.

SoftBank previously held a 6.84% stake in Meesho as of September 2026. Following this latest secondary divestment, its residual stake is estimated at approximately 5.19%. The sale follows a preceding exit tranche in September 2026, where the Japanese investor offloaded a 1.73% stake valued at Rs 1,650 crore.

On the operational performance front, Meesho continues to strengthen its bottom-line fundamentals. The e-commerce platform recorded a 38% year-on-year expansion in Q2 FY27 operating revenue to Rs 4,132 crore, while its consolidated net loss narrowed significantly by 68% to Rs 132 crore, down from Rs 411 crore in Q2 FY26. Following the transaction, Meesho shares closed at Rs 257.07 on the NSE, giving the company a market capitalization of Rs 1,19,049 crore (around 12.5 billion USD).`,
  },
  {
    id: "paytm-rbi-in-principle-nod-wallet-licence-ppsl",
    title: "Paytm Secures RBI's In-Principle Approval for Fresh Wallet Licence via PPSL",
    date: "13-11-2026",
    category: "Fintech / Banking & Regulations",
    image: "/images/business-insights/paytm-rbi-wallet-licence.png",
    excerpt: "One 97 Communications' subsidiary Paytm Payments Services Limited has secured in-principle authorisation from the RBI to issue prepaid payment instruments, marking a major step toward reviving its digital wallet business.",
    readTime: "2 min read",
    featured: false,
    imageAlt: "Paytm founder Vijay Shekhar Sharma and digital wallet ecosystem",
    imageCaption: "Paytm moves a major step closer to reviving its iconic digital wallet offering under Paytm Payments Services Limited following RBI's in-principle approval.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/paytm-gets-rbis-in-principle-nod-for-wallet-licence-12806445",
    sources: [
      {
        title: "Entrackr: Paytm gets RBI’s in-principle nod for wallet licence",
        url: "https://entrackr.com/news/paytm-gets-rbis-in-principle-nod-for-wallet-licence-12806445",
        publishedAt: "2026-11-13",
        accessedAt: "2026-11-13"
      }
    ],
    content: `In a major regulatory milestone for fintech giant One 97 Communications, its wholly owned subsidiary Paytm Payments Services Limited (PPSL) has received in-principle authorization from the Reserve Bank of India (RBI) to issue and operate prepaid payment instruments (PPIs), including digital wallets.

Disclosed through an official regulatory exchange filing, Paytm confirmed that the central bank granted approval on November 13, 2026, under the provisions of the Payment and Settlement Systems Act, 2007. The in-principle nod marks a critical turning point for the fintech pioneer as it seeks to reinstate its consumer wallet offering under a newly ringfenced operational architecture.

Under the terms of the authorization, PPSL is required to complete an extensive system audit, encompassing rigorous cybersecurity compliance checks, and submit the audit report to the RBI within six months. Meeting these criteria remains mandatory, as failure to comply within the prescribed window will lead to the automatic lapse of the in-principle clearance. The company can formally recommence issuing new prepaid instruments and wallets only upon receiving the final Certificate of Authorisation from the regulator.

Paytm formally submitted its application for a fresh PPI licence via PPSL in July 2026, signaling its intent to reintroduce the digital wallet following the RBI's cancellation of Paytm Payments Bank Limited’s (PPBL) banking licence in April 2026. The company had highlighted to investors in its June quarter earnings presentation that restoring a native wallet is central to delivering an all-inclusive digital payments suite for millions of daily consumers and retail merchants.

Historically, Paytm’s digital wallet served as the bedrock of India's cashless payments boom, particularly following the 2016 demonetization. However, regulatory restrictions placed on PPBL in early 2024 barred users from topping up wallets, ultimately leading to the licence revocation on April 24, 2026, over operational non-compliances.

Securing the RBI's in-principle approval provides Paytm with a clear, compliant path to resurrecting one of India's most recognized consumer fintech products, reinforcing merchant ecosystem stickiness and re-establishing trust in its core consumer offerings.`,
  },
  {
    id: "unacademy-gaurav-munjal-executive-chairman-akhilendra-kumar-ceo",
    title: "Unacademy Restructures Leadership: Gaurav Munjal Becomes Executive Chairman, Akhilendra Kumar Elevated to CEO",
    date: "12-11-2026",
    category: "EdTech / Corporate Strategy",
    image: "/images/business-insights/unacademy-gaurav-munjal-akhilendra-kumar.jpg",
    excerpt: "In a major leadership realignment following its acquisition by upGrad, Unacademy co-founder Gaurav Munjal transitions to Executive Chairman while Chief Business Officer Akhilendra Kumar takes charge as CEO.",
    readTime: "2 min read",
    featured: false,
    imageAlt: "Unacademy leadership transition with Gaurav Munjal and new CEO Akhilendra Kumar",
    imageCaption: "Gaurav Munjal transitions to Executive Chairman as Akhilendra Kumar steps up as CEO amidst Unacademy's consolidation under upGrad.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/unacademys-gaurav-munjal-moves-to-executive-chairman-cbo-akhilendra-kumar-becomes-ceo-12801626",
    sources: [
      {
        title: "Entrackr: Unacademy’s Gaurav Munjal moves to Executive Chairman, CBO Akhilendra Kumar becomes CEO",
        url: "https://entrackr.com/news/unacademys-gaurav-munjal-moves-to-executive-chairman-cbo-akhilendra-kumar-becomes-ceo-12801626",
        publishedAt: "2026-11-11",
        accessedAt: "2026-11-12"
      }
    ],
    content: `Bengaluru-based edtech major Unacademy has announced a major executive leadership reshuffle, with co-founder and long-time Chief Executive Officer Gaurav Munjal moving to the role of Executive Chairman, and Chief Business Officer (CBO) Akhilendra Kumar being elevated to Chief Executive Officer.

Announcing the transition, Munjal shared that while he will step away from day-to-day administrative helm, he will remain actively involved in strategic company operations alongside Kumar, while also dedicating attention to upGrad's forthcoming initial public offering (IPO). Kumar, who has served at Unacademy for nearly five years driving business operations, steps into the top executive seat during a pivotal phase for the platform.

The leadership transition unfolds approximately two months after higher education and skilling conglomerate upGrad finalized its acquisition of Unacademy in September 2026. The all-stock transaction valued Unacademy at slightly over 200 million USD—representing a dramatic correction from its peak bull-market valuation of 3.4 billion USD in 2021.

The acquisition provided upGrad a formidable gateway into India's highly competitive test preparation sector—encompassing UPSC, IIT-JEE, NEET, and GATE—while integrating Unacademy’s extensive digital educator ecosystem with upGrad's portfolio of executive degrees, skilling, and study-abroad programs.

At the time of the merger, Munjal reported that Unacademy was operating at an annualized topline of approximately Rs 400 crore, with key core business verticals achieving profitability or operating near break-even, supported by a healthy treasury cushion of around Rs 900 crore. Concurrently, upGrad registered a 7% year-on-year increase in FY26 gross revenue to Rs 2,070 crore (total income of Rs 1,732 crore under Ind-AS accounting), alongside a provisional profit of Rs 38.8 crore for the 11-month period ended February 2026.

As part of upGrad's post-acquisition rationalization, operations across subsidiaries are being centralized. Medical test prep subsidiary PrepLadder has shifted its operational base from Chandigarh to Bengaluru, uniting Unacademy, PrepLadder, Airlearn, and Graphy under a consolidated Bengaluru tech corridor to optimize shared resources and drive sustainable unit economics.`,
  },
  {
    id: "rentomojo-q2-fy27-results-revenue-grows-53-percent",
    title: "RentoMojo Posts First Post-Listing Quarterly Results: Q2 FY27 Revenue Surges 53%",
    date: "11-11-2026",
    category: "E-Commerce / Consumer Tech",
    image: "/images/business-insights/rentomojo-q2-fy27-results.jpg",
    excerpt: "Bengaluru-based rental platform RentoMojo reported a 52.7% YoY surge in Q2 FY27 revenue to Rs 142 crore, while profit before tax grew 54% to Rs 24.3 crore in its maiden post-listing results.",
    readTime: "2 min read",
    featured: false,
    imageAlt: "RentoMojo founder Geetansh Bamania and rental appliance offerings",
    imageCaption: "RentoMojo delivered strong top-line and bottom-line growth in its maiden post-IPO quarterly report for Q2 FY27.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/rentomojo-reports-first-quarterly-results-post-listing-q2-fy27-revenue-grows-53-12800852",
    sources: [
      {
        title: "Entrackr: RentoMojo reports first quarterly results post listing, Q2 FY27 revenue grows 53%",
        url: "https://entrackr.com/fintrackr/rentomojo-reports-first-quarterly-results-post-listing-q2-fy27-revenue-grows-53-12800852",
        publishedAt: "2026-11-11",
        accessedAt: "2026-11-11"
      }
    ],
    content: `Bengaluru-based furniture and appliance rental platform RentoMojo reported robust operational and financial growth in its first quarterly earnings report since listing on the Indian stock exchanges, with revenue from operations growing 52.69% year-on-year in Q2 FY27.

According to consolidated financial statements filed with the National Stock Exchange (NSE), RentoMojo's revenue from operations surged to Rs 142 crore for the quarter ended September 30, 2026, compared to Rs 93 crore in Q2 FY26. Other non-operating income of Rs 1.6 crore brought total income for the quarter to Rs 144 crore.

Founded by Geetansh Bamania, RentoMojo operates a subscription-first rental platform for home appliances and furniture, serving urban millennial households and mobile professionals across India's tier-1 and major metropolitan centers.

On the expenditure side, operational scaling drove total expenses up 53.85% to Rs 120 crore in Q2 FY27, up from Rs 78 crore in the corresponding period last fiscal:
• Employee benefit expenses stood at Rs 19.5 crore during the quarter.
• Finance charges, asset depreciation on rental inventory, and operational overheads made up the remaining expenditure.

Despite rising operational expenses, RentoMojo demonstrated strong operating leverage on the profitability front:
• Profit before tax (PBT) grew 54.19% to Rs 24.3 crore in Q2 FY27 from Rs 15.8 crore in Q2 FY26.
• Net profit (PAT) for the quarter came in at Rs 18.1 crore.

For the first half of the fiscal year (H1 FY27), the company recorded consolidated operating revenue of Rs 268 crore, up 51.70% from Rs 177 crore in H1 FY26, alongside a half-yearly PBT of Rs 28.5 crore.

RentoMojo debuted on the Indian bourses in September 2026 at a 19% listing premium, supported by immense retail and institutional appetite that saw its Rs 1,256 crore initial public offering (IPO) subscribed 72.87 times. Following the earnings announcement, shares were trading at approximately Rs 615 per share—up over 52% from its IPO issue price of Rs 404—pegging RentoMojo's market capitalization at around Rs 6,459 crore.`,
  },
  {
    id: "blue-tokai-crosses-500-cr-revenue-fy26-loss-widens",
    title: "Blue Tokai Crosses Rs 500 Cr Revenue in FY26; Losses Up 54%",
    date: "10-11-2026",
    category: "Food & Beverage / D2C",
    image: "/images/business-insights/blue-tokai-fy26-financials.jpg",
    excerpt: "Speciality coffee chain Blue Tokai surged 59.4% in operating revenue to cross Rs 518 crore in FY26, even as rapid cafe expansion widened net losses by 53.7% to Rs 83 crore.",
    readTime: "2 min read",
    featured: false,
    imageAlt: "Blue Tokai coffee roasters founders and cafe concept",
    imageCaption: "Blue Tokai scaled past Rs 500 crore in top-line revenue in FY26 while investing aggressively in store network expansion.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/blue-tokai-crosses-rs-500-cr-revenue-in-fy26-losses-up-54-12798434",
    sources: [
      {
        title: "Entrackr: Blue Tokai crosses Rs 500 Cr revenue in FY26; losses up 54%",
        url: "https://entrackr.com/fintrackr/blue-tokai-crosses-rs-500-cr-revenue-in-fy26-losses-up-54-12798434",
        publishedAt: "2026-11-10",
        accessedAt: "2026-11-10"
      }
    ],
    content: `Gurugram-based speciality coffee chain Blue Tokai Coffee Roasters crossed the landmark Rs 500 crore revenue threshold during the fiscal year ended March 2026 (FY26), propelled by strong footfalls across its rapidly expanding cafe network and growing direct-to-consumer beans sales.

According to consolidated financial statements reviewed by Entrackr, Blue Tokai's revenue from operations surged 59.4% year-on-year to Rs 518 crore in FY26, up from Rs 325 crore in FY25. With other non-operating income contributing Rs 7.5 crore, total income for the fiscal reached Rs 525.5 crore.

Core sales of roasted coffee beans, beverages, and cafe culinary offerings formed the primary revenue pillar, climbing 59.3% to Rs 513 crore compared to Rs 322 crore in the prior fiscal year. Lease income rose 36.2% to Rs 3.5 crore, while service revenues contributed Rs 1 crore.

However, the aggressive pace of physical outlet rollouts and rising operational overheads weighed on the bottom line. Blue Tokai's total expenditure escalated 61.7% to Rs 608 crore in FY26 from Rs 376 crore in FY25:
• Procurement of raw materials—including green coffee beans and dairy—remained the largest cost center, rising 65.5% to Rs 187 crore.
• Employee benefit expenses increased 35.9% to Rs 130.5 crore.
• Rent and property leases jumped 59.6% to Rs 26.65 crore as the chain expanded into high-footfall metro retail hubs.
• Depreciation charges nearly doubled to Rs 87 crore, while finance costs rose 68.8% to Rs 27 crore.
• Other administrative and operational expenses expanded 70.5% to Rs 150 crore.

Consequently, net losses widened 53.7% to Rs 83 crore in FY26, compared to Rs 54 crore in FY25. On the operational profitability front, Blue Tokai posted an EBITDA of Rs 23 crore (an EBITDA margin of 4.44%, down from 5.97% in FY25). On a unit economic level, the coffee chain spent Rs 1.17 to generate every single rupee of operating revenue, closing the year with cash and bank balances of Rs 39 crore and total assets of Rs 697 crore.

Blue Tokai operates in an intensely competitive organized cafe market, competing against players like Third Wave Coffee and market incumbent Tata Starbucks, which recorded Rs 1,367 crore in operating revenue during the same period. As Blue Tokai continues to build brand salience, unlocking store-level profitability and optimizing supply chain efficiencies will remain paramount to achieving sustained long-term unit economics.`,
  },
  {
    "id": "meesho-kirana-club-retailer-network-acquisition-2026",
    "title": "Meesho’s Kirana Club Deal Adds a Retailer-Distribution Bet",
    "date": "09-11-2026",
    "image": "/images/business-insights/meesho-vidit-aatrey-2026.webp",
    "excerpt": "Meesho’s 7 November filing confirms two Kirana Club acquisition tranches closed; the commercial test is whether retailer access becomes repeat ordering at viable fulfilment cost.",
    "content": "On 7 November 2026, Meesho disclosed that it had completed the first and second tranches of its Kirana Club transaction. The filing says Meesho acquired 92.74% of Kirana Club Pte. Ltd. and Retail Pulse Labs Private Limited, directly and indirectly, for ₹186.71 crore. This is a completion update, not confirmation that the entire original transaction is finished: in June, Meesho had disclosed an intended acquisition valued at about ₹202.09 crore in three tranches.\n\nThe exchange filing describes Retail Pulse Labs as a B2B marketplace connecting kirana and small retailers with FMCG brands and distributors, mainly across Tier 2–4 and rural India. It earns through commissions and advertising, according to the disclosure. For FY26, the Indian subsidiary reported ₹16.04 crore in turnover and a ₹1.60 crore loss; the Singapore entity reported turnover of SGD 45,808 and a loss of SGD 837,754. These are target-company figures, not Meesho’s consolidated performance.\n\nThe strategic thesis is distribution access: Meesho’s June announcement said the combination could widen category coverage and improve fulfilment economics by using its supplier and logistics network. That is an expected benefit, not a result already demonstrated. A retailer network can create value only if stores actively order, return for repeat purchases and receive products at viable cost.\n\nFor operators assessing this kind of acquisition, watch active retailer buyers, order frequency, assortment and contribution after fulfilment costs—not registered reach alone. The practical test is whether community access becomes a durable sourcing channel with repeat economics.",
    "category": "E-commerce & Retail",
    "readTime": "2 min read",
    "imageAlt": "Vidit Aatrey, Chairman, Managing Director and CEO of Meesho, in an official company portrait.",
    "imageCaption": "Vidit Aatrey, Chairman, Managing Director and CEO of Meesho. Photo credit: Meesho.",
    "imageCredit": "Meesho",
    "imageSourceUrl": "https://investor.meesho.com/governance/vidit-aatrey",
    "sources": [
      {
        "title": "Meesho Limited: Intimation of Completion of First and Second Tranche of Kirana Club and Retail Pulse Labs Acquisition",
        "url": "https://nsearchives.nseindia.com/corporate/MEESHO_07112026173212_MLBM_Intimation_under_reg_30_-_KC_acqusition__1_.pdf",
        "publishedAt": "2026-11-07",
        "accessedAt": "2026-11-09"
      },
      {
        "title": "Meesho Limited: Press Release on the Kirana Club Acquisition",
        "url": "https://static-assets.meesho.com/investor-relations/1781263303291/AnnouncementunderRegulation30LODR-PressReleaseMediaRelease.pdf",
        "publishedAt": "2026-06-12",
        "accessedAt": "2026-11-09"
      },
      {
        "title": "The Economic Times: Meesho to Buy Kirana Club for Rs 202 Crore, Eyes Deeper Retail Play",
        "url": "https://economictimes.indiatimes.com/tech/technology/meesho-to-buy-kirana-club-for-rs-202-crore-eyes-deeper-kirana-play/articleshow/131683344.cms",
        "publishedAt": "2026-06-12",
        "accessedAt": "2026-11-09"
      }
    ]
  },
  {
    "id": "sonata-software-margin-conversion-q2-fy27-2026",
    "title": "Sonata Software’s Q2 Shows Why Revenue Growth Needs a Margin Check",
    "date": "08-11-2026",
    "image": "/images/business-insights/sonata-ceo-rajsekhar-2026.webp",
    "excerpt": "Sonata Software’s Q2 FY27 results separate topline growth from profit conversion, showing why segment margins belong beside revenue in an operating review.",
    "content": "Sonata Software’s 5 November Q2 FY27 release is a useful reminder that revenue growth does not automatically translate into earnings growth. For the quarter ended 30 September 2026, consolidated revenue rose 15.4% year over year to ₹2,445.2 crore. Reported EBITDA, measured before other income, foreign-exchange and exceptional items, increased 3.9% to ₹179.5 crore, while consolidated profit after tax (PAT) was ₹116.4 crore, 3.2% lower than a year earlier. Sequential comparisons tell a different story: revenue was down 25.4% from June while PAT rose 7.7%.\n\nThe segment detail shows why a single topline can hide different economics. Sonata reported international IT-services revenue growth of 9.3% year over year, but segment EBITDA fell 2.0% and PAT fell 11.4%. In domestic products and services, revenue increased 19%, EBITDA 20%, and PAT 12.2%. Those movements do not establish why margins diverged, but they show that sales growth alone is an incomplete scorecard.\n\nFor a services business, the practical review pairs new revenue with delivery costs, project utilisation, segment margins and cash collection. For a product or distribution line, managers can examine whether stronger sales also improve contribution after support and channel costs. The question is where incremental revenue is converting into earnings—and where it is not—before overall growth is treated as operating leverage. Multi-quarter trends and management explanations should be checked too: deal timing, mix or unusual costs can make one quarter a poor guide.",
    "category": "Corporate Strategy / Services",
    "readTime": "2 min read",
    "imageAlt": "Rajsekhar Datta Roy, Chief Executive Officer of Sonata Software Limited, in an official company portrait.",
    "imageCaption": "Rajsekhar Datta Roy, CEO of Sonata Software Limited. Photo credit: Sonata Software.",
    "imageCredit": "Sonata Software",
    "imageSourceUrl": "https://www.sonata-software.com/executive-leadership",
    "sources": [
      {
        "title": "Sonata Software: Q2 FY27 Earnings Press Release",
        "url": "https://www.sonata-software.com/newsroom/press-release/sonata-software-q2-fy27-earnings-press-release",
        "publishedAt": "2026-11-05",
        "accessedAt": "2026-11-08"
      },
      {
        "title": "LiveMint: Sonata Software Q2 Results",
        "url": "https://www.livemint.com/market/market-stats/sonata-software-q2-results-s0003476",
        "publishedAt": "2026-11-06",
        "accessedAt": "2026-11-08"
      }
    ]
  },
  {
    id: "physicswallah-q2-fy27-revenue-1242-cr-profit-jumps-2x",
    title: "PhysicsWallah Revenue Rises 18% to Rs 1,242 Cr in Q2 FY27; Profit Jumps 2.1X",
    date: "06-11-2026",
    category: "EdTech / Financials",
    image: "/images/business-insights/physicswallah-q2-fy27.png",
    excerpt: "Noida-based edtech major PhysicsWallah recorded an 18.2% YoY growth in Q2 FY27 operational revenue to Rs 1,242 crore, while quarterly net profit surged 2.1X to Rs 144 crore.",
    readTime: "2 min read",
    featured: false,
    imageAlt: "PhysicsWallah founder Alakh Pandey and financial growth metrics",
    imageCaption: "PhysicsWallah posted Rs 1,242 crore in Q2 FY27 revenue with net profit surging 2.1X to Rs 144 crore, driven by online and offline momentum.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/physicswallah-revenue-rises-18-to-rs-1242-cr-in-q2-fy27-profit-jumps-21x-12783496",
    sources: [
      {
        title: "Entrackr: PhysicsWallah revenue rises 18% to Rs 1,242 Cr in Q2 FY27; profit jumps 2.1X",
        url: "https://entrackr.com/fintrackr/physicswallah-revenue-rises-18-to-rs-1242-cr-in-q2-fy27-profit-jumps-21x-12783496",
        publishedAt: "2026-11-04",
        accessedAt: "2026-11-06"
      }
    ],
    content: `Noida-based edtech powerhouse PhysicsWallah (PW) delivered a stellar financial performance for the second quarter ended September 30, 2026 (Q2 FY27), combining steady top-line expansion with a dramatic surge in bottom-line profitability.

According to consolidated financial filings submitted to the National Stock Exchange (NSE), PhysicsWallah's revenue from operations increased 18.2% year-on-year to Rs 1,242 crore in Q2 FY27, up from Rs 1,051 crore in the corresponding quarter of the previous fiscal. Other non-operating income of Rs 93 crore lifted total income for the quarter to Rs 1,335 crore.

A deep dive into revenue channels reveals balanced execution across digital and physical classrooms:
• Online Operations: The digital learning platform remained the primary growth engine, bringing in 55.84% of total operating revenue at Rs 693.5 crore—a rapid 26.3% year-on-year climb.
• Offline Coaching: Physical classroom centers (Vidyapeeth and Pathshala) accounted for 43.56% of top-line revenue, rising 9.1% to Rs 541 crore.
• Other operating services generated an additional Rs 8 crore.

On the cost management front, PhysicsWallah exercised prudent discipline, keeping expense growth below revenue gains. Total quarterly expenses rose 10.5% to Rs 1,105 crore from Rs 1,000 crore in Q2 FY26:
• Employee benefit costs, the largest expenditure head, grew 10.4% to Rs 522 crore from Rs 473 crore.
• Cost of educational materials consumed climbed 22.6% to Rs 195 crore.
• Depreciation and amortisation expenses rose 7.6% to Rs 113 crore, while finance costs stood at Rs 26 crore.
• Other administrative and operating costs were limited to Rs 249 crore (a 4.6% increase).

Reflecting strong operational leverage, net profit surged 2.1X (105.7%) to Rs 144 crore in Q2 FY27, up from Rs 70 crore in Q2 FY26.

On a half-yearly basis (H1 FY27), PhysicsWallah demonstrated equally formidable momentum:
• Operating revenue rose 20.8% to Rs 2,293 crore, compared to Rs 1,898 crore in H1 FY26.
• Profitability staged a complete turnaround, delivering a net profit of Rs 55.35 crore for H1 FY27 compared to a net loss of Rs 57.30 crore in H1 FY26.

Following the announcement, PhysicsWallah's stock closed at Rs 127.41, giving the edtech market leader a valuation of Rs 37,376 crore. In an industry defined by venture-funded retrenchment and high cash burn, PhysicsWallah continues to showcase how democratised pricing paired with disciplined cost controls can build a self-sustaining educational behemoth.`,
  },
  {
    id: "giva-raises-over-100-mn-funding-multiples-pe",
    title: "GIVA Raises Over 100 Million USD in Funding Round Led by Multiples PE",
    date: "04-11-2026",
    category: "D2C / Jewellery",
    image: "/images/business-insights/giva-funding-100mn.jpg",
    excerpt: "Bengaluru-based fine jewellery startup GIVA has secured over 100 million USD in a major funding round led by Multiples Alternate Asset Management, targeting retail expansion to 1,000 stores.",
    readTime: "2 min read",
    featured: false,
    imageAlt: "GIVA founder Ishendra Agarwal with fine jewellery collection",
    imageCaption: "GIVA raised over 100 million USD in a round led by Multiples PE to accelerate offline store expansion and manufacturing.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/news/giva-raises-over-100-mn-in-funding-round-led-by-multiples-pe-12779542",
    sources: [
      {
        title: "Entrackr: GIVA raises over $100 Mn in funding round led by Multiples PE",
        url: "https://entrackr.com/news/giva-raises-over-100-mn-in-funding-round-led-by-multiples-pe-12779542",
        publishedAt: "2026-11-03",
        accessedAt: "2026-11-04"
      }
    ],
    content: `Bengaluru-based fine jewellery brand GIVA has raised a landmark funding round of over 100 million USD led by private equity firm Multiples Alternate Asset Management, alongside its co-investors, marking one of the largest capital infusions in India's direct-to-consumer (D2C) jewellery segment this year.

The company plans to deploy the fresh capital to expand its retail footprint, fortify in-house manufacturing capabilities, and accelerate omnichannel distribution. According to company disclosures, GIVA aims to scale its network to more than 1,000 retail outlets over the next three to five years.

Founded in 2019 by Ishendra Agarwal, GIVA initially made waves by democratising everyday fine jewellery through premium 925 sterling silver designs. Over the past few years, the brand has aggressively broadened its portfolio to include 14K and 18K solid gold jewellery as well as certified lab-grown diamonds, tapping into the soaring demand among young professionals and brides seeking contemporary, accessible luxury.

GIVA currently operates over 400 physical stores across Tier I and Tier II cities in India and Sri Lanka, complemented by a thriving D2C digital presence and partnerships across major e-commerce and rapid quick-commerce delivery platforms.

The brand has maintained strong commercial momentum, clocking a compound annual growth rate (CAGR) exceeding 70% over the last three years to conclude FY26 with top-line revenues of approximately Rs 865 crore. Previously in FY25, GIVA's operating revenue jumped 89% year-on-year to Rs 518 crore, while net losses stood at Rs 72 crore as it invested heavily in store rollouts.

With this latest tranche, GIVA has raised over 258 million USD in cumulative equity and debt funding to date. The round follows a 28 million USD debt facility raised earlier this year and a Rs 110 crore Series C extension led by HPV CC1 Ltd in February. 

The mega round positions GIVA for aggressive market capture as India's fine jewellery industry rapidly shifts from unorganised neighborhood jewellers to branded, design-led omnichannel powerhouses, intensifying competition with established rivals such as CaratLane, BlueStone, and Melorra.`,
  },
  {
    id: "vedantu-revenue-grows-17-to-267-cr-fy26-cuts-losses",
    title: "Vedantu Revenue Grows 17% to Rs 267 Cr in FY26; Cuts Losses Before Exceptional Items",
    date: "03-11-2026",
    category: "EdTech / Startups",
    image: "/images/business-insights/vedantu-fy26-financials.png",
    excerpt: "Edtech unicorn Vedantu grew its operating revenue by 17.6% to Rs 267 crore in FY26 while reducing losses before exceptional items by 18.6% to Rs 171 crore, supported by disciplined cost control.",
    readTime: "2 min read",
    featured: false,
    imageAlt: "Vedantu offline learning center and online master classes",
    imageCaption: "Vedantu expanded its top-line to Rs 267 crore in FY26 while keeping overheads flat, trimming operational losses to Rs 171 crore.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/vedantu-revenue-grows-17-to-rs-267-cr-in-fy26-cuts-losses-before-exceptional-items-12778184",
    sources: [
      {
        title: "Entrackr: Vedantu revenue grows 17% to Rs 267 Cr in FY26; cuts losses before exceptional items",
        url: "https://entrackr.com/fintrackr/vedantu-revenue-grows-17-to-rs-267-cr-in-fy26-cuts-losses-before-exceptional-items-12778184",
        publishedAt: "2026-11-02",
        accessedAt: "2026-11-03"
      }
    ],
    content: `Bengaluru-based edtech unicorn Vedantu demonstrated notable operational recovery during the fiscal year ending March 2026 (FY26), recording double-digit top-line growth while reining in expenditures and narrowing operational losses.

According to consolidated financial statements reviewed by Entrackr, Vedantu's revenue from operations rose 17.6% year-on-year to Rs 267 crore in FY26, compared to Rs 227 crore in FY25. Including other non-operating income of Rs 3.8 crore, the company recorded total income of Rs 270 crore.

Core tuition and online tutoring fees continued to anchor the platform's cash generation, climbing 16.8% to Rs 222 crore from Rs 190 crore in the preceding fiscal year. Revenue from ancillary educational products—including books, uniforms, and learning kits—jumped 31.8% to Rs 29 crore, while income from specialized e-learning projects contributed Rs 6.3 crore.

Crucially, Vedantu achieved this revenue acceleration while maintaining tight fiscal discipline on expenses. Total expenses for FY26 stood virtually flat at Rs 442 crore, compared to the prior year:
• Employee benefit costs, which previously constituted the heaviest burn rate, shrank 12.8% to Rs 191 crore from Rs 219.5 crore (including non-cash ESOP charges of Rs 7.2 crore).
• Outlays on contract resources and outsourced services rose 54.3% to Rs 71 crore, giving the company greater operational elasticity.
• Depreciation charges declined 5.8% to Rs 65 crore.
• Marketing and promotional expenditures were maintained conservatively, edging up 7.4% to Rs 29 crore, while IT and technology infrastructure expenses stood at Rs 12 crore.

With top-line growth outpacing costs, Vedantu's net loss before exceptional items and tax contracted 18.6% to Rs 171 crore in FY26 from Rs 210 crore in FY25. The company closed the financial year with healthy cash and bank balances of Rs 77.25 crore and total current assets of Rs 160 crore.

Vedantu's improved fundamentals come at a pivotal juncture for India's edtech ecosystem. In the wake of Byju's dramatic collapse and Unacademy's operational consolidation, the competitive landscape has shifted fundamentally from cash-guzzling customer acquisition towards sustainable unit economics, hybrid learning centers, and measurable student outcomes. Backed by marquee investors including ABC World Asia, Accel, and Omidyar, Vedantu's steady march towards cash sustainability signals a maturing chapter for India's post-pandemic edtech sector.`,
  },
  {
    id: "yulu-reports-281-cr-revenue-97-cr-loss-fy26",
    title: "Yulu Reports Rs 281 Cr Revenue and Rs 97 Cr Loss in FY26",
    date: "02-11-2026",
    category: "Electric Vehicles / Mobility",
    image: "/images/business-insights/yulu-fy26-financials.jpg",
    excerpt: "Bengaluru-based EV rental pioneer Yulu Bikes narrowed its annual losses by 23% to Rs 97 crore in FY26, as operational revenue grew 18.6% to Rs 281 crore driven by its booming EV rental business.",
    readTime: "2 min read",
    featured: false,
    imageAlt: "Yulu electric bikes and fleet operations",
    imageCaption: "Yulu Bikes narrowed its FY26 loss to Rs 97 crore on operating revenues of Rs 281 crore, buoyed by strong B2B EV rental demand.",
    imageCredit: "Entrackr",
    imageSourceUrl: "https://entrackr.com/fintrackr/yulu-reports-rs-281-cr-revenue-and-rs-97-cr-loss-in-fy26-12770548",
    sources: [
      {
        title: "Entrackr: Yulu reports Rs 281 Cr revenue and Rs 97 Cr loss in FY26",
        url: "https://entrackr.com/fintrackr/yulu-reports-rs-281-cr-revenue-and-rs-97-cr-loss-in-fy26-12770548",
        publishedAt: "2026-10-31",
        accessedAt: "2026-11-02"
      }
    ],
    content: `Bengaluru-based shared electric mobility startup Yulu Bikes narrowed its annual net losses by 23% during the fiscal year ended March 2026 (FY26), as sharp operational efficiencies and robust demand across its rental vertical kept expenditure growth contained.

According to consolidated financial statements filed by the company, Yulu's revenue from operations increased 18.6% year-on-year to Rs 281 crore in FY26, compared to Rs 237 crore in FY25. Total income reached Rs 284.5 crore when accounting for treasury and other income.

The core engine of growth remained its electric two-wheeler rental vertical, which caters extensively to gig delivery partners and urban commuters. Rental revenue surged 30.3% to Rs 262 crore from Rs 201 crore in FY25, accounting for more than 93% of the company's total operating revenue. 

Elsewhere across its revenue mix:
• Delivery services income registered a massive 22-fold leap to Rs 2.6 crore.
• Franchisee income grew 122.2% to Rs 80 lakh from Rs 36 lakh.
• In contrast, revenue from the sale of goods declined 59.3% to Rs 9.2 crore, and manpower services dropped 57% to Rs 5.7 crore as the firm focused squarely on high-yield rental operations.

On the expenditure side, Yulu maintained disciplined cost controls, with overall expenses increasing by a modest 7.4% to Rs 377 crore in FY26 from Rs 351 crore in FY25. 
• Employee benefit expenses formed the single largest cost bucket, rising 6.8% to Rs 94 crore.
• Battery-as-a-service costs, central to maintaining its swappable EV fleet, edged up 3.6% to Rs 87 crore.
• Depreciation expenses eased marginally by 1.5% to Rs 65 crore.
• Technology and infrastructure expenses grew 11.6% to Rs 15 crore, while finance costs rose 40.9% to Rs 15.5 crore.
• Cost of materials consumed dropped 60% to Rs 8 crore.

As revenue outpaced expense growth, Yulu’s net losses contracted 23% to Rs 97 crore in FY26 from Rs 126 crore in FY25. The company noticeably strengthened its unit economics, needing Rs 1.34 of operating expense to generate every single rupee of operating revenue, an improvement from Rs 1.48 in FY25. Meanwhile, EBITDA margins improved to -5.89% from -15.41% in the preceding fiscal.

Yulu raised 93 million USD in August 2026 and currently deploys a fleet of around 50,000 electric vehicles. Backed by strategic partners such as Bajaj Auto and Magna, Yulu plans to expand into 20 cities over the coming year and scale its fleet to 200,000 EVs by 2028, solidifying its place at the heart of India's electric quick commerce and last-mile logistics revolution.`,
  },
  {
    id: "tvs-retains-ev-two-wheeler-lead-october-ather-ola",
    title: "TVS Retains EV Two-Wheeler Lead in October; Ather Grows 3%, Ola Declines 10%",
    date: "01-11-2026",
    category: "Electric Vehicles / Auto",
    image: "/images/business-insights/ev-two-wheeler-october-2026.jpg",
    excerpt: "India's electric two-wheeler registrations reached 2,23,847 units in October 2026, with TVS Motor extending its lead at 27% market share, while Ola Electric slipped 10%.",
    readTime: "2 min read",
    featured: false,
    content: `India's electric two-wheeler market sustained its strong festive momentum in October 2026, with overall monthly registrations rising to 2,23,847 units from 2,08,705 units in September, according to the government's official Vahan portal.

Legacy auto giant TVS Motor firmly reinforced its market leadership, clocking 60,429 registrations in October—capturing an impressive 27% market share. TVS witnessed an 11.08% month-on-month (MoM) growth from 54,403 units sold in September, powered by the ongoing popularity of its iQube lineup.

Bajaj Auto retained the second spot on the podium with 49,067 registrations and a 21.92% market share, registering modest MoM growth of 0.67% over 48,742 units delivered in September.

Ather Energy held onto third place with 31,796 registrations, representing a 14.2% market share and a 2.75% MoM increase. Ather's volume stability comes hot on the heels of turning profitable in Q2 FY27, where revenue surged 63% year-on-year to Rs 1,464 crore.

Hero MotoCorp followed closely in fourth place with 29,901 units registered, translating to an eye-catching 22.34% MoM leap from 24,440 units, commanding a 13.36% market share as its Vida brand scales up.

In stark contrast, Ola Electric stood as the only player among the top five manufacturers to experience a contraction. Ola settled in fifth position with 12,096 registrations and a 5.4% market share, falling 10.12% MoM from 13,458 units in September.

Further down the rankings, Greaves Electric Mobility secured sixth place with 10,838 units (up 16.3%), followed by River Mobility with 6,796 units (up 20.3%), and BGauss with 5,554 units. Notably, Motovolt Mobility broke into the top 10 with a staggering 168% surge to 1,702 units, while Bounce dropped out of the top rankings after sales plunged 65% to 1,075 units.`,
  },
  {
    id: "boba-bhai-revenue-losses-jump-two-fold-fy26",
    title: "Boba Bhai Revenue and Losses Jump Over Two-Fold in FY26",
    date: "31-10-2026",
    category: "QSR / Food & Beverage",
    image: "/images/business-insights/boba-bhai-fy26.jpg",
    excerpt: "Bengaluru-based tea and beverage chain Boba Bhai more than doubled its operating revenue to Rs 68 crore in FY26, while losses expanded to Rs 21.8 crore amid rapid network expansion.",
    readTime: "2 min read",
    featured: false,
    content: `Bengaluru-based quick-service tea and beverage chain Boba Bhai more than doubled its top-line revenue during the fiscal year ending March 2026 (FY26), driven by aggressive network expansion across key urban hubs.

According to financial statements filed with the Ministry of Corporate Affairs and reviewed by Entrackr, Boba Bhai's revenue from operations surged 139% to Rs 68 crore in FY26, up from Rs 28.44 crore in FY25. Core food and beverage sales formed 99% of total operating income, bringing in Rs 67.26 crore (a 137.1% jump), while scrap sales and other income brought total income to Rs 69 crore.

However, the rapid roll-out of dozens of new outlets also caused overall costs to surge. Boba Bhai's total expenses climbed 2.3X to Rs 90.4 crore in FY26, compared to Rs 39 crore in the prior fiscal year. Procurement of raw materials and ingredients remained the single largest cost head, jumping 138.5% to Rs 25 crore. 

Employee benefit expenses grew more than threefold to Rs 13.5 crore as the startup's team expanded to 188 on-roll employees by March 2026. Marketing and advertising expenses climbed 139.9% to Rs 13 crore, while channel commissions rose 155.9% to Rs 11.44 crore. Other operating expenses accounted for another Rs 31.46 crore.

Consequently, net losses widened 2.2X to Rs 21.8 crore in FY26 from Rs 9.96 crore in FY25. On the operational efficiency front, the startup saw marginal improvement, spending Rs 1.33 to generate every single rupee of operating revenue compared to Rs 1.37 previously, with its EBITDA margin improving to -30.35% from -34.67%. Cash balances stood at Rs 2.85 crore at the end of the year.

Backed by investors like Titan Capital, Boba Bhai raised Rs 40 crore in March 2026. The chain currently operates around 100 outlets across eight cities and has set an aggressive target to enter 10 cities while adding another 150 to 200 stores by the close of FY27, testing its ability to achieve store-level profitability at scale.`,
  },
  {
    id: "traya-nears-600-cr-revenue-fy26-loss-29-cr",
    title: "Traya Nears Rs 600 Cr Revenue in FY26, Posts Rs 29 Cr Loss",
    date: "30-10-2026",
    category: "HealthTech / D2C",
    image: "/images/business-insights/traya-fy26-revenue.png",
    excerpt: "Personalised haircare startup Traya surged 72.6% in operating revenue to reach Rs 585 crore in FY26, approaching the Rs 600 crore mark while navigating heavy advertising expenses.",
    readTime: "2 min read",
    featured: false,
    content: `What began as an attempt to solve chronic hair loss and the deep emotional anxieties surrounding it among India's youth has transformed Traya into a powerhouse approaching Rs 600 crore in annual business.

According to its consolidated annual financial statements filed with the Ministry of Corporate Affairs, Traya's revenue from operations surged 72.6% year-on-year to Rs 585 crore in FY26, up from Rs 339 crore in FY25. With gains from the sale of investments contributing an additional Rs 8 crore, the company's total income reached Rs 593 crore for the fiscal year ending March 2026.

Founded in 2019 by husband-and-wife duo Altaf Saiyed and Saloni Anand, Traya addresses hair loss holistically by diagnosing root causes across genetics, diet, hormones, stress, and gut health. Its customized, multi-therapy regimen brings together Ayurveda, modern dermatology, and clinical nutrition, supplemented by regular consultations with assigned hair coaches and doctors. The sale of these tailored hair treatment kits constitutes the company's sole operating revenue stream.

On the expenditure side, aggressive brand marketing and performance advertising continued to command the lion's share of costs. Advertising expenses nearly doubled to Rs 275 crore in FY26, representing approximately 44% of total outlays. 

Meanwhile, procurement and raw material costs rose 68.7% to Rs 140 crore, and employee benefit expenses stood at Rs 81 crore. Propelled by customer acquisition and fulfillment costs, total expenses climbed 70.2% to Rs 623 crore.

Consequently, Traya closed the fiscal year with a net loss of Rs 29 crore, slightly widening from Rs 23.5 crore in FY25. On a unit economics basis, the company spent Rs 1.06 for every single rupee of operating revenue earned, while EBITDA margin and return on capital employed (ROCE) stood at -6.19% and -44.7%, respectively.

To date, Traya has raised roughly Rs 96 crore from institutional investors including Xponentia Capital, Fireside Ventures, Kae Capital, and Whiteboard Capital, and is currently in advanced talks to raise an additional Rs 300 crore from Verlinvest to fuel future growth and profitability milestones.`,
  },
  {
    "id": "wework-india-occupancy-capacity-economics-2026",
    "title": "Why WeWork India Separates Mature-Centre Occupancy from Portfolio Growth",
    "date": "29-10-2026",
    "image": "/images/business-insights/wework-india-workspace-q2fy27-2026.webp",
    "excerpt": "WeWork India’s Q2 FY27 update shows why flexible-workspace operators need to read new-centre ramp-up alongside mature-site utilisation.",
    "content": "On 26 October 2026, WeWork India Management released its results and operating update for the quarter ended 30 September. The company reported Q2 FY27 revenue of ₹768.7 crore, up 31.6% year over year, and said operational desk capacity was 145.3 thousand, 26.9% higher. Membership reached 121.7 thousand, up 32.5%. These figures are on an IGAAP-equivalent basis, as stated in its investor-relations materials.\n\nAn occupancy split gives more useful operating context than capacity alone: portfolio occupancy was 83.7%, while mature centres stood at 87.7%. The four-percentage-point gap is consistent with newer sites still ramping, though the disclosure does not show centre-level payback or how long each location takes to mature. It is a reason to read portfolio and mature-centre metrics together, not proof that every new centre will reach the mature rate.\n\nWorkspace operators take on rent, fit-out and operating obligations before every desk is filled. If memberships grow faster than desk supply, that can support utilisation; if new locations take longer to fill, the portfolio average can soften even as established centres remain busy. The useful management question is therefore not only how many desks were opened, but how quickly cohorts build occupancy and what margin they contribute after rent and service costs.\n\nFor buyers and investors assessing flexible-workspace growth, compare new-centre ramp with mature-site economics, then look for cash flow or disclosed returns to test the expansion story. A strong quarter headline alone is not a unit-economics measure.",
    "category": "Commercial Real Estate",
    "readTime": "2 min read",
    "imageAlt": "A furnished WeWork India workspace with open desks, meeting tables, lounge seating and large windows.",
    "imageCaption": "A furnished workspace shown on WeWork India’s official site. Photo credit: WeWork India.",
    "imageCredit": "WeWork India",
    "imageSourceUrl": "https://wework.co.in/",
    "sources": [
      {
        "title": "Q2 FY 2027 Financial Information — WeWork India",
        "url": "https://wework.co.in/investors-relations/financial-information/",
        "publishedAt": "2026-10-26",
        "accessedAt": "2026-10-29"
      },
      {
        "title": "Investor Presentation on H1 & Q2 FY27 Earnings — WeWork India",
        "url": "https://wework.co.in/investors-relations/WeWork%20-%20Investor%20Presentation-q2-27.pdf",
        "publishedAt": "2026-10-26",
        "accessedAt": "2026-10-29"
      },
      {
        "title": "WeWork India H1 Net Profit Rises 150%, Revenue Up 30.1% — The Economic Times",
        "url": "https://cssm.etimg.com/markets/stocks/earnings/wework-india-h1-net-profit-rises-150-revenue-up-30-1/articleshow/135232036.cms",
        "publishedAt": "2026-10-27",
        "accessedAt": "2026-10-29"
      }
    ]
  },
  {
    "id": "simplismart-inference-cost-latency-2026",
    "title": "AI Inference Economics: Meet the Workload’s Cost and Latency Target",
    "date": "28-10-2026",
    "image": "/images/business-insights/amritanshu-jain-simplismart-inference-2026.jpeg",
    "excerpt": "A customer example shared by Simplismart shows why production AI serving should be tuned to a workload’s latency and cost limits together.",
    "content": "AI inference is often presented as a race for the fastest response or the lowest cost. A business needs a configuration that meets both its service promise and its unit economics.\n\nIn an update published on 27 October 2026, Simplismart described a customer example with Ema. The target was roughly 200 milliseconds of latency at about nine cents per million tokens. One configuration cost five cents but took 350 milliseconds; another reached 100 milliseconds at 12 cents. Simplismart said it delivered a configuration at seven cents and 180 milliseconds. These are company-reported figures from a customer case, not independently audited benchmarks.\n\nThe commercial mechanism is workload-specific tuning. Batching, caching, numerical precision and GPU allocation can alter throughput, response time and cost together. Selecting a setup by one metric can create a poor trade: a cheaper endpoint may be too slow for a voice interaction, while the fastest option may make each customer session uneconomic. The relevant question is whether a system meets a defined service level at a sustainable cost per task.\n\nFor a company deploying AI, set latency and quality thresholds first, then test configurations against representative traffic and measure total serving cost. Separate real-time requests from jobs that can wait. Revisit the settings as usage changes. This turns infrastructure spend into a product decision: performance should match what the customer needs, not a generic leaderboard.",
    "category": "Artificial Intelligence",
    "readTime": "2 min read",
    "imageAlt": "Amritanshu Jain, Simplismart co-founder and CEO, in a professional company portrait.",
    "imageCaption": "Amritanshu Jain, Co-founder and CEO of Simplismart. Photo credit: Simplismart.",
    "imageCredit": "Simplismart",
    "imageSourceUrl": "https://simplismart.ai/blog/nvidia-backs-our-14m-series-b",
    "sources": [
      {
        "title": "NVIDIA Backs Our $14M Series B — Simplismart",
        "url": "https://simplismart.ai/blog/nvidia-backs-our-14m-series-b",
        "publishedAt": "2026-10-27",
        "accessedAt": "2026-10-28"
      },
      {
        "title": "Nvidia Backs Indian Startup Helping Companies Run AI Models With Fewer GPUs — TechCrunch",
        "url": "https://techcrunch.com/2026/10/27/nvidia-backs-indian-startup-helping-companies-run-ai-models-with-fewer-gpus/",
        "publishedAt": "2026-10-27",
        "accessedAt": "2026-10-28"
      },
      {
        "title": "Simplismart — AI Inference and Deployment Platform",
        "url": "https://simplismart.ai/",
        "accessedAt": "2026-10-28"
      }
    ]
  },
  {
    "id": "makemytrip-myra-travel-booking-assistance-2026",
    "title": "MakeMyTrip’s Myra: Put AI Assistance Inside the Booking Journey",
    "date": "27-10-2026",
    "image": "/images/business-insights/rajesh-magow-makemytrip-2026.jpg",
    "excerpt": "Q2 FY27 results show how embedded travel assistance can support bookings and automate service, while the reported conversion gap still needs causal testing.",
    "content": "On 26 October 2026, MakeMyTrip discussed Myra, its AI travel assistant, in its Q2 FY27 earnings call. The quarter ended on 30 September 2026. Management said Myra handled more than 90,000 daily conversations during the quarter, resolved over 53% of post-booking flight and hotel queries, and assisted an average of more than 3,000 completed bookings a day. It also reported that customers using Myra converted at about 1.7 times the rate of those who did not. These are company-reported operating measures, not audited causal findings.\n\nThe commercial mechanism is placement. Myra is available inside the booking journey, where a traveller may need an answer before committing or help after purchase. Timely guidance can support booking completion; automating routine post-booking questions may also reduce service effort. The two outcomes should be measured separately: assisted bookings are not automatically incremental bookings, and resolved queries are not the same as conversion.\n\nThere is a selection effect to consider. As MakeMyTrip’s CEO explained on the call, customers invoking Myra were already in the regular consumer flow and asked clarifying questions along the way. Their higher conversion may reflect stronger purchase intent as well as the assistant’s contribution. A business testing conversational help should compare similar users with and without the feature, then track incremental completed bookings, query-resolution quality, service cost per booking, cancellations and refunds. Conversation volume alone is a weak commercial scorecard. The practical lesson is to put assistance close to the decision, but judge it on verified lift and operating savings rather than engagement alone.",
    "category": "Artificial Intelligence",
    "readTime": "2 min read",
    "imageAlt": "Rajesh Magow, MakeMyTrip co-founder and Group CEO, in a company portrait.",
    "imageCaption": "Rajesh Magow, Co-founder and Group CEO of MakeMyTrip. Photo credit: MakeMyTrip.",
    "imageCredit": "MakeMyTrip",
    "imageSourceUrl": "https://www.makemytrip.com/about-us",
    "sources": [
      {
        "title": "MakeMyTrip Q2 FY27 Earnings Call Transcript",
        "url": "https://www.fool.com/earnings/call-transcripts/2026/10/26/makemytrip-mmyt-q2-2027-earnings-call-transcript/",
        "publishedAt": "2026-10-26",
        "accessedAt": "2026-10-27"
      },
      {
        "title": "MakeMyTrip Limited Announces Fiscal 2027 Second Quarter Results",
        "url": "https://www.sec.gov/Archives/edgar/data/1495153/000119312526430976/mmyt-ex99_1.htm",
        "publishedAt": "2026-10-26",
        "accessedAt": "2026-10-27"
      },
      {
        "title": "MakeMyTrip Limited — Q2 FY27 Press Releases",
        "url": "https://investors.makemytrip.com/us/investors/press-releases",
        "publishedAt": "2026-10-26",
        "accessedAt": "2026-10-27"
      },
      {
        "title": "MakeMyTrip Leadership: Rajesh Magow",
        "url": "https://www.makemytrip.com/about-us",
        "accessedAt": "2026-10-27"
      }
    ]
  },
  {
    "id": "tech-mahindra-finastra-cash-management-acquisition-2026",
    "title": "Tech Mahindra’s Finastra Deal Moves a Banking Partner Into Product Ownership",
    "date": "26-10-2026",
    "image": "/images/business-insights/mohit-joshi-tech-mahindra-2026.jpg",
    "excerpt": "The October 23 acquisition gives Tech Mahindra ownership of Finastra cash-management software it previously implemented, shifting the opportunity from services delivery to product stewardship.",
    "content": "On 23 October 2026, Tech Mahindra said it had acquired Finastra’s Cash Management product suite: Fusion Cash Management, Fusion Virtual Accounts and Fusion Liquidity Management. The company also said the transaction includes associated intellectual property and capabilities, and that product engineering and customer-success employees will move to Tech Mahindra. Deal terms, acquired revenue and customer numbers were not disclosed.\n\nThe strategic change is a shift in position. In August 2024, Tech Mahindra said it would be Finastra’s exclusive global implementation partner for the Cash Management platform. That put it close to bank deployments and customer requirements; the acquisition now makes it the owner of the products as well. This can align software roadmaps with implementation experience, but it also transfers responsibility for product investment, support and continuity. Tech Mahindra says existing customers should retain platform access and ongoing services.\n\nFor banks, the immediate question will be how reliably releases, integrations and support continue through the transition. For Tech Mahindra, the commercial test is whether product ownership helps retain users and supports new deployments without weakening service delivery. Ownership alone does not establish recurring revenue or margins; the companies have not disclosed those numbers. The practical lesson for services firms considering product acquisitions is to value the customer relationship, engineering team and long-term support obligations alongside the intellectual property. A software product becomes a durable business only if customers keep using it and new clients keep adopting it.",
    "category": "Financial Services",
    "readTime": "2 min read",
    "imageAlt": "Mohit Joshi, Managing Director and CEO of Tech Mahindra, in a formal portrait.",
    "imageCaption": "Mohit Joshi, Managing Director and CEO of Tech Mahindra. Photo credit: Mahindra & Mahindra Ltd.",
    "imageCredit": "Mahindra & Mahindra Ltd.",
    "imageSourceUrl": "https://www.mahindra.com/mohit-joshi",
    "sources": [
      {
        "title": "Tech Mahindra Acquires Finastra’s Cash Management Product Suite",
        "url": "https://www.techmahindra.com/insights/press-releases/tech-mahindra-acquires-finastras-cash-management-product-suite/",
        "publishedAt": "2026-10-23",
        "accessedAt": "2026-10-26"
      },
      {
        "title": "Digital Banking Products & Platforms | Tech Mahindra",
        "url": "https://www.techmahindra.com/industries/banking-financial-services/banking-products/",
        "accessedAt": "2026-10-26"
      },
      {
        "title": "Finastra and Tech Mahindra Sign Strategic Partnership to Accelerate Digital Transformation for Corporate Banks",
        "url": "https://www.techmahindra.com/insights/press-releases/finastra-and-tech-mahindra-sign-strategic-partnership-accelerate-digital-transformation/",
        "publishedAt": "2024-08-01",
        "accessedAt": "2026-10-26"
      }
    ]
  },
  {
    "id": "idfc-first-q2-fy27-fcnr-liquidity-funding-mix-2026",
    "title": "IDFC FIRST Bank’s Q2: How FCNR Deposits Change the Funding Mix",
    "date": "25-10-2026",
    "image": "/images/business-insights/idfc-first-v-vaidyanathan-2026.png",
    "excerpt": "IDFC FIRST Bank reported a sharp Q2 profit increase and raised ₹34,390 crore in FCNR(B) deposits. The longer-tenor funding can improve liquidity and cost, while changing reported margin measures.",
    "content": "For the quarter ended September 30, 2026, IDFC FIRST Bank reported profit after tax of ₹1,045 crore, up 196.5% year on year. The more revealing operating detail may be the funding mix: the bank said it mobilised ₹34,390 crore of FCNR(B) deposits during Q2, largely with three-to-five-year tenors. It described the fully loaded cost, including priority-sector lending benefits, as about one percentage point below comparable domestic fixed deposits.\n\nThat can provide a bank with longer-dated liquidity and a lower funding cost. But the balance-sheet effect complicates headline comparisons. IDFC FIRST said the inflows expanded the balance sheet by ₹24,885 crore as its IBU branch extended loans backed by those deposits. The additional balances were optically dilutive to net interest margin, even as the bank expected the funding to support net interest income and returns over time. Average CASA was 48.4%, down from 50.1%, with the bank attributing the change primarily to the FCNR(B) mobilisation.\n\nThe practical lesson for operators is to read deposit growth with its tenor, currency, cost and deployment plan. A low-cost deposit is valuable only when its maturity and foreign-exchange exposure are managed and the funds earn an adequate return after hedging, liquidity and capital costs. Growth in customer balances, net interest margin and profit describe different parts of that equation. In Q2 FY27, IDFC FIRST’s reported core operating profit excluding trading gains rose 38.5% to ₹2,527 crore, while the quarter’s PAT reflected the combined effect of funding, lending and expenses. The quality of the new funding will be tested by how sustainably the bank converts it into earnings.",
    "category": "Banking / Business Strategy",
    "readTime": "2 min read",
    "imageAlt": "V. Vaidyanathan, Managing Director and CEO of IDFC FIRST Bank, in an official bank portrait.",
    "imageCaption": "V. Vaidyanathan, Managing Director & CEO of IDFC FIRST Bank. Photo credit: IDFC FIRST Bank.",
    "imageCredit": "IDFC FIRST Bank",
    "imageSourceUrl": "https://www.idfcfirst.bank.in/about-us/about-md-and-ceo",
    "sources": [
      {
        "title": "IDFC FIRST Bank: Q2 FY27 press release for results for the quarter and half year ended September 30, 2026",
        "url": "https://www.idfcfirst.bank.in/content/dam/idfcfirstbank/pdf/news-media/press-release/IDFC-FIRST-Bank-Q2-FY27-Results-PAT-up-196-5-percent-YoY-at-rs-1045-Crore.pdf",
        "publishedAt": "2026-10-24",
        "accessedAt": "2026-10-25"
      },
      {
        "title": "Moneycontrol: IDFC First Bank Q2 net profit jumps to Rs 1,044.6 crore",
        "url": "https://www.moneycontrol.com/news/business/earnings/idfc-first-bank-q2-net-profit-jumps-to-rs-1-044-6-crore-14059216.html",
        "publishedAt": "2026-10-24",
        "accessedAt": "2026-10-25"
      },
      {
        "title": "IDFC FIRST Bank: Official profile of Managing Director and CEO V. Vaidyanathan",
        "url": "https://www.idfcfirst.bank.in/about-us/about-md-and-ceo",
        "accessedAt": "2026-10-25"
      }
    ]
  },
  {
    "id": "godrej-properties-q2-cash-conversion-2026",
    "title": "Godrej Properties’ Q2: Why Cash Collections Matter Alongside Bookings",
    "date": "24-10-2026",
    "image": "/images/business-insights/pirojsha-godrej-2026.webp",
    "excerpt": "Godrej Properties reported stronger collections but lower Q2 profit. The divergence shows why bookings, cash receipts and accounting earnings must be read separately.",
    "content": "Godrej Properties’ results for the quarter ended September 30, 2026 show why developers need to be read through both operating and accounting measures. In the company’s October 23 press release, Q2 FY27 booking value was ₹8,008 crore. First-half bookings reached ₹16,659 crore, up 7% year on year. Customer collections rose 31% in the quarter to ₹5,318 crore, and reported operating cash flow was ₹1,584 crore. The same release reported Q2 total income of ₹2,575 crore, up 38%, while net profit fell 62% to ₹154 crore and EBITDA declined 72% to ₹171 crore. These are reported company figures; bookings are not recognized revenue, and collections are not profit.\n\nThe commercial mechanism is timing. A booking records a customer commitment; cash arrives according to payment schedules; accounting income and profit depend on project progress, expenses and recognition rules. A strong collection quarter can improve liquidity even when reported earnings are weaker, while construction outflows and future delivery obligations still need funding.\n\nFor operators and partners, the useful test is conversion across the chain: bookings into collections, collections into completed projects, and completed work into sustainable margins and cash generation. Compare these measures over several periods and read management guidance as a plan, not an achieved result. In real estate, a headline sales figure describes demand at one stage; execution and cash discipline determine whether that demand becomes durable business performance.",
    "category": "Business Strategy / Real Estate",
    "readTime": "2 min read",
    "imageAlt": "Pirojsha Godrej, chairperson of Godrej Properties, in an official company portrait.",
    "imageCaption": "Pirojsha Godrej, Chairperson of Godrej Properties. Photo credit: Godrej Properties.",
    "imageCredit": "Godrej Properties",
    "imageSourceUrl": "https://www.godrejproperties.com/know-us/leadership/pirojsha-godrej",
    "sources": [
      {
        "title": "NSE: Godrej Properties press release for financial results for the quarter and half year ended September 30, 2026",
        "url": "https://nsearchives.nseindia.com/corporate/GODREJPROP_23102026122944_SEIntimationPR.pdf",
        "publishedAt": "2026-10-23",
        "accessedAt": "2026-10-24"
      },
      {
        "title": "Business Standard: Godrej Properties’ Q2FY27 results and collections",
        "url": "https://www.business-standard.com/companies/news/godrej-properties-q2fy27-results-net-profit-falls-62-to-154-crore-126102400024_1.html",
        "publishedAt": "2026-10-24",
        "accessedAt": "2026-10-24"
      },
      {
        "title": "Godrej Properties: Official leadership profile of Pirojsha Godrej and portrait",
        "url": "https://www.godrejproperties.com/know-us/leadership/pirojsha-godrej",
        "accessedAt": "2026-10-24"
      }
    ]
  },
  {
    "id": "himadri-capacity-expansion-commercial-execution-2026",
    "title": "Himadri’s ₹1,613 Crore Expansion: Capacity Is Only the First Milestone",
    "date": "23-10-2026",
    "image": "/images/business-insights/himadri-anurag-choudhary-2026.png",
    "excerpt": "Himadri’s announced investments span LFP, speciality chemicals, carbon nanotubes and carbon black. The business test is converting planned capacity into qualified products and repeat demand.",
    "content": "On 22 October 2026, Himadri Speciality Chemical said it planned ₹1,613 crore of capacity investments across four areas: ₹1,125 crore in lithium iron phosphate (LFP), ₹248 crore in speciality chemicals, ₹70 crore in carbon nanotubes and ₹170 crore in super-speciality carbon black. PTI, carried by Rediff, said the projects combine greenfield and brownfield work and are expected to be completed by the fourth quarter of the next financial year. These are proposed investments, not completed capacity or realized sales.\n\nThe commercial mechanism is portfolio extension. Himadri is using an established chemicals business to enter battery materials while also expanding adjacent specialty products. Shared process capabilities, customer relationships or infrastructure may support the move, but the announcement alone does not establish those synergies or their returns. Each new line still needs commissioning, consistent quality, customer qualification and enough utilization to cover its capital and operating costs.\n\nThat makes execution the useful business lens. Track project milestones against the stated schedule, then look for evidence of commercial qualification, production volumes and segment contribution. Capacity headlines describe what a company intends to build; they do not show whether customers will buy at attractive economics. For operators considering diversification, the lesson is to evaluate the conversion chain from capital committed to commissioned assets, qualified products and repeat orders. Himadri’s roadmap is ambitious; the commercial result will be measured after those steps, not at the announcement.",
    "category": "Corporate Strategy / Chemicals & Energy Transition",
    "readTime": "2 min read",
    "imageAlt": "Anurag Choudhary, Chairman and Managing Director and CEO of Himadri Speciality Chemical Ltd, seated in his office.",
    "imageCaption": "Anurag Choudhary, Chairman and Managing Director and CEO of Himadri Speciality Chemical Ltd. Photo credit: Himadri Speciality Chemical Ltd.",
    "imageCredit": "Himadri Speciality Chemical Ltd",
    "imageSourceUrl": "https://www.himadri.com/CMD.php",
    "sources": [
      {
        "title": "PTI via Rediff: Himadri announces ₹1,613 crore capacity expansion",
        "url": "https://money.rediff.com/news/market/himadri-chemicals-rs-1-613-cr-expansion-for-energy-transition/56659220261022",
        "publishedAt": "2026-10-22",
        "accessedAt": "2026-10-23"
      },
      {
        "title": "Himadri Speciality Chemical: FY2026–27 Q2 investor presentation and performance documents",
        "url": "https://www.himadri.com/home/performance",
        "accessedAt": "2026-10-23"
      },
      {
        "title": "Himadri Speciality Chemical: Chairman and Managing Director profile and official portrait",
        "url": "https://www.himadri.com/CMD.php",
        "accessedAt": "2026-10-23"
      }
    ]
  },
  {
    "id": "truist-hyderabad-gcc-supplier-consolidation-2026",
    "title": "Truist’s Hyderabad GCC Makes Supplier Consolidation the Real Test",
    "date": "22-10-2026",
    "image": "/images/business-insights/steve-hagerman-truist-2026.png",
    "excerpt": "Infosys and Truist are bringing capabilities from multiple India-based suppliers into a Hyderabad centre. Its business value will depend on end-to-end ownership and performance, not headcount alone.",
    "content": "On 21 October 2026, People Matters reported that Infosys and Truist expected to mark the onboarding of more than 1,000 colleagues into Truist’s expanding Hyderabad Global Capability Centre later that month. The underlying Infosys announcement, dated 19 October, says Truist is bringing capabilities previously delivered through multiple India-based suppliers into a more integrated operating model. It does not disclose the contract value or a breakdown of roles and transfers.\n\nThe commercial mechanism is supplier consolidation followed by a build-operate-transfer (BOT) transition. Infosys is helping Truist assemble teams and combine technology, data, operations and AI capabilities; the bank’s stated aim is to build a centre it can eventually operate as a self-sustaining capability hub. In a 19 October interview, Moneycontrol reported that Truist’s Hyderabad centre had already grown to more than 1,400 employees over six months. That headcount is not a measure of net new jobs or cost savings, and the companies have not published a financial return for the arrangement.\n\nFor a bank, grouping related work can reduce coordination across vendors and keep product, engineering and operations teams closer to business decisions. But the transition also carries costs: knowledge must move, controls must remain intact, and teams need clear ownership as responsibilities shift. A practical way to judge a GCC is to track complete business domains transferred, service quality, delivery speed and the cost of operating each function—not just the number of people onboarded. The value of a centre depends on what it can own end to end.",
    "category": "Corporate Strategy / Global Capability Centres",
    "readTime": "2 min read",
    "imageAlt": "Steve Hagerman, Truist’s Chief Technology and Operations Officer, in an official company newsroom headshot.",
    "imageCaption": "Steve Hagerman, Chief Technology & Operations Officer at Truist. Photo credit: Truist Financial Corporation.",
    "imageCredit": "Truist Financial Corporation",
    "imageSourceUrl": "https://media.truist.com/Steve-Hagerman",
    "sources": [
      {
        "title": "People Matters: Infosys onboards over 1,000 employees as Truist expands Hyderabad GCC",
        "url": "https://www.peoplematters.in/amp/news/business/infosys-onboards-over-1000-employees-as-truist-expands-hyderabad-gcc-52842",
        "publishedAt": "2026-10-21",
        "accessedAt": "2026-10-22"
      },
      {
        "title": "Infosys: Strategic collaboration with Truist to build a Hyderabad global capability centre",
        "url": "https://www.infosys.com/newsroom/press-releases/2026/collaboration-build-global-capability-center-india.html",
        "publishedAt": "2026-10-19",
        "accessedAt": "2026-10-22"
      },
      {
        "title": "Moneycontrol: Truist’s Hyderabad GCC scales past 1,400 employees",
        "url": "https://www.moneycontrol.com/news/business/infosys-helps-scale-truist-s-hyderabad-gcc-to-1-400-employees-further-expansion-planned-14055505.html",
        "publishedAt": "2026-10-19",
        "accessedAt": "2026-10-22"
      }
    ]
  },
  {
    "id": "even-healthcare-outcome-focused-hospital-expansion-2026",
    "title": "Even Healthcare’s Hospital Bet Tests Outcome-Based Care Economics",
    "date": "20-10-2026",
    "image": "/images/business-insights/even-healthcare-hospital-2026.jpg",
    "excerpt": "After announcing a $50 million Series B on 19 October, Even Healthcare plans five more Bengaluru hospitals. The expansion tests whether coordinated, outcome-focused care can scale alongside the fixed costs of hospital operations.",
    "content": "On 19 October 2026, Bengaluru-based Even Healthcare announced a $50 million Series B led by existing investor Khosla Ventures, with Alpha Wave participating. The company said the capital will fund five additional hospitals in Bengaluru over the next six months. This is a funding announcement and expansion plan, not evidence that the new sites are already operating or profitable.\n\nThe commercial question is whether an outcome-focused care model can work when a company owns more of the delivery system. Even began with memberships and partner hospitals; it now operates hospitals as well. In a 19 October interview with TechCrunch, co-founder Mayank Banerjee said doctors receive fixed salaries rather than pay linked to the number of procedures, with bonuses tied to patient-reported outcomes. The company also works with insurers and follows members before and after hospital care.\n\nThis changes the operating equation. Preventive consultations and follow-up may cost money today while reducing expensive admissions or readmissions later. Running hospitals gives Even more control over coordination and costs, but adds leases, equipment, staffing and utilisation risk. Moneycontrol reported that Even plans to place hospitals within five kilometres of its Bengaluru members, a density strategy that could make continuity easier if enough members use the facilities.\n\nFor healthcare operators, the useful measures are not just patient volume or new locations. Track clinical outcomes alongside cost per episode, occupancy, repeat use and the share of members served across settings. The expansion will test whether better coordination can support both patient outcomes and sustainable hospital economics.",
    "category": "Healthcare & Healthtech",
    "readTime": "2 min read",
    "imageAlt": "Exterior of Even Hospitals’ Race Course Road hospital in Bengaluru.",
    "imageCaption": "Even Hospitals’ Race Course Road facility in Bengaluru. Photo credit: Even Healthcare, via TechCrunch.",
    "imageCredit": "Even Healthcare via TechCrunch",
    "imageSourceUrl": "https://techcrunch.com/2026/10/19/khosla-ventures-doubles-down-on-even-healthcare-to-challenge-indias-hospital-economics/",
    "sources": [
      {
        "title": "TechCrunch: Khosla Ventures doubles down on Even Healthcare to challenge India’s hospital economics",
        "url": "https://techcrunch.com/2026/10/19/khosla-ventures-doubles-down-on-even-healthcare-to-challenge-indias-hospital-economics/",
        "publishedAt": "2026-10-19",
        "accessedAt": "2026-10-20"
      },
      {
        "title": "Moneycontrol: Even Healthcare raises $50 mn in funding led by Khosla Ventures",
        "url": "https://www.moneycontrol.com/news/business/startup/even-healthcare-raises-50-mn-in-funding-led-by-khosla-ventures-14055446.html",
        "publishedAt": "2026-10-19",
        "accessedAt": "2026-10-20"
      },
      {
        "title": "Even Hospitals: Official Race Course Road hospital page",
        "url": "https://even.in/hospitals/",
        "accessedAt": "2026-10-20"
      }
    ]
  },
  {
    "id": "araku-coffee-premium-demand-channel-mix-2026",
    "title": "Araku Coffee’s Premium Bet: Can New Channels Protect Value?",
    "date": "19-10-2026",
    "image": "/images/business-insights/araku-coffee-farmers-2026.jpg",
    "excerpt": "An 18 October report on Araku Coffee describes a trade-off: selling less coffee at higher value can still pressure revenue. E-commerce and institutional sales may widen demand, but each channel has to preserve the premium.",
    "content": "Araku Coffee is trying to persuade more Indian consumers to pay for home-grown specialty coffee. In a report published on 18 October 2026, Fortune India described a commercial tension: selling lower volumes at higher value had affected revenue. The company has responded by investing in e-commerce and expanding business-to-business sales to institutions and premium coffee chains, alongside its cafés and consumer business.\n\nThe mechanism is channel mix. A premium brand needs customers willing to pay for quality and origin, but a narrow route to market limits how many of those customers it can reach. Direct online sales can expose more buyers to small lots and product detail; institutional and café partnerships can create repeat demand at larger volumes. Fortune India reported that some of Araku’s nano-lots sold out quickly, with much of that demand coming from business-to-consumer buyers. That is evidence of interest in limited releases, not proof that every product or channel will scale the same way.\n\nAraku’s official history describes a cooperative model that processes coffee and sells through its own brand as well as other roasters. That structure links farmer returns, quality control and market access, while the consumer brand carries the cost of educating buyers about origin and production.\n\nFor specialty food businesses, the practical test is to track realised price, sell-through time, repeat purchase and channel costs together. Premium pricing creates value only when enough customers return and distribution does not consume the margin. A strong origin story can open the door; consistent quality and accessible routes to purchase determine whether the premium becomes a durable business.",
    "category": "Food & Beverage",
    "readTime": "2 min read",
    "imageAlt": "A coffee-growing couple in Araku Valley with a basket of coffee cherries and an Araku coffee tin.",
    "imageCaption": "Coffee growers pictured in Araku Valley on the official Araku Coffee story page.",
    "imageCredit": "Araku Coffee",
    "imageSourceUrl": "https://www.arakucoffee.com/en/pages/notre-histoire",
    "sources": [
      {
        "title": "Fortune India: How Araku Coffee is trying to get Indians to pay a premium for home-grown specialty coffee",
        "url": "https://www.fortuneindia.com/business-news/its-farmer-first-strategy-has-put-indian-specialty-coffee-on-the-global-map-araku-coffee-is-now-trying-to-get-indians-to-pay-a-premium/165454",
        "publishedAt": "2026-10-18",
        "accessedAt": "2026-10-19"
      },
      {
        "title": "Araku Coffee: Official history and farmer-cooperative model",
        "url": "https://www.arakucoffee.com/en/pages/notre-histoire",
        "accessedAt": "2026-10-19"
      },
      {
        "title": "ARAKU Coffee: Company background and seed-to-cup model",
        "url": "https://www.arakucoffee.in/pages/about",
        "accessedAt": "2026-10-19"
      }
    ]
  },
  {
    "id": "urban-company-insthelp-density-unit-economics-2026",
    "title": "Urban Company’s InstaHelp: Can Density Outrun Discounts?",
    "date": "17-10-2026",
    "image": "/images/business-insights/urban-company-service-professional-2026.png",
    "excerpt": "In Q2 FY27, Urban Company linked a lower InstaHelp loss per order to local demand density, even as introductory pricing pulled down average order value.",
    "content": "Urban Company’s Q2 FY27 results, announced on 16 October 2026 for the quarter ended 30 September, show the economics behind its quick home-help service InstaHelp. The company reported 6.2 million orders, up 63% sequentially, and net transaction value of ₹71 crore. The service’s adjusted EBITDA loss was ₹174 crore. Average net order value fell from ₹138 in Q1 to ₹114 in Q2, which the company attributed to competitive intensity and introductory pricing.\n\nThe more revealing movement was loss per order: Urban Company reported an improvement from ₹346 to ₹279. It attributed the change primarily to densification—more bookings within a micro-market, shorter travel between jobs and lower support cost per order. This is a useful operating mechanism for a local service marketplace. When demand is geographically concentrated, a worker can spend more paid time serving customers and less time travelling, while dispatch and customer support costs are spread across more completed jobs.\n\nBut improving unit economics is not the same as reaching profitability. InstaHelp remained loss-making on an adjusted EBITDA basis in Q2, and lower order values suggest that introductory pricing was still part of the growth mix. The results do not establish how quickly the service can reduce those losses as promotions change.\n\nFor operators, the practical test is to track contribution per order by neighbourhood alongside repeat use, travel time and discounting. Expanding into a new area may add orders but weaken density; adding supply without enough repeat demand can do the same. Local growth is valuable when bookings cluster tightly enough to lower the cost of each fulfilled service.",
    "category": "Business Strategy",
    "readTime": "2 min read",
    "imageAlt": "Urban Company home-service professional wearing a branded black polo shirt",
    "imageCaption": "A home-service professional pictured on Urban Company’s official investor-relations site.",
    "imageCredit": "Urban Company",
    "imageSourceUrl": "https://investorrelations.urbancompany.com/",
    "sources": [
      {
        "title": "Urban Company: Shareholders’ Letter and Results, Q2 FY27",
        "url": "https://uc-investor-reports.s3.ap-southeast-1.amazonaws.com/Urban_Company_Shareholders%27_Letter_and_Results_Q2_FY27.pdf",
        "publishedAt": "2026-10-16",
        "accessedAt": "2026-10-17"
      },
      {
        "title": "Economic Times: Urban Company Q2 results, revenue and loss",
        "url": "https://economictimes.indiatimes.com/markets/stocks/earnings/urban-company-q2-results-loss-widens-to-rs-182-crore-revenue-rises-41/articleshow/134992492.cms",
        "publishedAt": "2026-10-16",
        "accessedAt": "2026-10-17"
      },
      {
        "title": "Urban Company Investor Relations: Financial reports",
        "url": "https://investorrelations.urbancompany.com/financials",
        "accessedAt": "2026-10-17"
      }
    ]
  },
  {
    "id": "zluri-infotech-operational-data-advisory-insight-2026",
    "title": "Zluri and Infotech: Turning IT Data Into More Useful Advice",
    "date": "16-10-2026",
    "image": "/images/business-insights/ritish-reddy-zluri-2026.webp",
    "excerpt": "Infotech’s completed Zluri acquisition links software discovery and identity governance with its CIO advisory platform. The commercial test is whether operational data leads to clearer, measurable decisions.",
    "content": "On 14 October 2026, Infotech announced that it had completed its acquisition of Bengaluru-founded Zluri and launched CIO Analytics globally. The transaction’s price was not disclosed. Zluri’s application discovery and identity governance products are set to become modules in the new platform, which combines operational IT data with Infotech’s research, benchmarks, AI-assisted services and analyst expertise.\n\nThe commercial mechanism is a tighter connection between advice and the systems a client actually uses. Traditional advisory work can start with interviews, surveys or files that describe an organisation at a particular moment. Application and access data can add a current view of which software is in use, who has access and where spending sits. Infotech says API connections reduce manual discovery work, leaving analysts more time for interpretation and action planning. That is the company’s stated model; the announcement does not yet establish customer outcomes from the combination.\n\nFor Zluri, the deal places its software inside a wider advisory relationship. Infotech says it serves more than 30,000 IT leaders globally, while Zluri says it will continue supporting existing customers as a standalone division. Whether the combination creates durable value depends on integration, customer adoption and the quality of the recommendations that follow from the data.\n\nThe practical lesson for a CIO evaluating data-linked advice is to test the decision loop, not the dashboard. Choose one costly or risky area, such as unused software licences or excessive access. Define a baseline, document what data is collected, and measure whether recommendations lead to verified savings or reduced exposure. Better visibility is useful when it changes a decision and the result can be checked.",
    "category": "Enterprise Technology",
    "readTime": "2 min read",
    "imageAlt": "Ritish Reddy, co-founder and CEO of Zluri",
    "imageCaption": "Ritish Reddy, co-founder and CEO of Zluri. Portrait published on Zluri’s official website.",
    "imageCredit": "Zluri",
    "imageSourceUrl": "https://www.zluri.com/our-story",
    "sources": [
      {
        "title": "Infotech: Acquisition completion and launch of CIO Analytics",
        "url": "https://www.infotech.com/about/press-releases/infotech-launches-api-driven-advisory-acquires-zluri-to-expand-cio-analytics-platform",
        "publishedAt": "2026-10-14",
        "accessedAt": "2026-10-16"
      },
      {
        "title": "Zluri: Acquisition announcement and product integration details",
        "url": "https://www.zluri.com/blog/infotech-acquires-bengaluru-based-zluri-to-expand-saas-management-and-identity-governance-capabilities",
        "publishedAt": "2026-10-14",
        "accessedAt": "2026-10-16"
      },
      {
        "title": "TechTarget: Infotech launches CIO Analytics platform and acquires Zluri",
        "url": "https://www.techtarget.com/it-strategy/news/366652103/Infotech-launches-CIO-Analytics-platform-acquires-Zluri",
        "publishedAt": "2026-10-14",
        "accessedAt": "2026-10-16"
      }
    ]
  },
  {
    "id": "scimplify-supplier-qualification-business-insight-2026",
    "title": "Scimplify: Why Supplier Qualification Can Be a Manufacturing Advantage",
    "date": "15-10-2026",
    "image": "/images/business-insights/scimplify-sachin-santhosh-2026.jpg",
    "excerpt": "Scimplify's $25 million strategic round highlights an opportunity in connecting research, qualified factories and dependable delivery, with batch acceptance deciding the commercial value.",
    "content": "A laboratory result becomes a business when it can be reproduced consistently, documented and delivered at the buyer's required scale. That handoff creates a commercial opportunity for companies that connect research with manufacturing.\n\nScimplify's $25 million strategic round, reported on 14 October 2026, puts that opportunity in focus. Hitachi Ventures led the round, while Henkel and Teknor Apex joined as new investors. Scimplify describes a model combining its research capabilities with qualified manufacturing partners and on-site technical teams.\n\nOur editorial takeaway is that supplier qualification can be a source of value. A buyer needs a process that meets its specification, a factory able to repeat it and documentation that supports acceptance. Coordinating those steps can reduce the work involved in turning a promising sample into dependable supply.\n\nHenkel and Teknor Apex are also customers, according to Entrackr. Their investment signals interest in the model, while each new order still needs its own technical and commercial approval.\n\nThe economics depend on execution. A broad factory network creates coordination costs: transferring process knowledge, checking batches, managing lead times and resolving rejected material. More available capacity helps only when it produces material the customer can actually use.\n\nFor buyers, the useful comparison is the total cost of an accepted, on-time batch. Include testing, rework, freight, inventory held during delays and the internal time spent managing suppliers.\n\nThe practical lesson for a manufacturing business is to make quality and delivery evidence visible. Track first-pass acceptance, repeat-order rates and delivery reliability alongside sales. That is how a coordination service earns a durable place in the customer's supply chain.",
    "category": "Manufacturing / Supply Chain",
    "readTime": "2 min read",
    "imageAlt": "Sachin Santhosh, co-founder of Scimplify",
    "imageCaption": "Sachin Santhosh, co-founder of Scimplify.",
    "imageCredit": "Scimplify",
    "imageSourceUrl": "https://techcrunch.com/2026/10/14/scimplify-raises-25m-to-challenge-chinas-grip-on-critical-materials-with-ai/",
    "sources": [
      {
        "title": "Entrackr: Scimplify strategic funding round",
        "url": "https://entrackr.com/news/scimplify-raises-25-mn-in-strategic-round-led-by-hitachi-ventures-12676144",
        "publishedAt": "2026-10-14",
        "accessedAt": "2026-10-15"
      },
      {
        "title": "Mint: Scimplify manufacturing expansion and strategic investors",
        "url": "https://www.livemint.com/companies/start-ups/b2b-manufacturing-startup-scimplify-raises-25-mn-led-by-hitachi-ventures-11791971883039.html",
        "publishedAt": "2026-10-14",
        "accessedAt": "2026-10-15"
      },
      {
        "title": "Scimplify: Research, qualified manufacturing and scale",
        "url": "https://www.scimplify.com/",
        "accessedAt": "2026-10-15"
      },
      {
        "title": "Scimplify official company funding update",
        "url": "https://in.linkedin.com/company/scimplify",
        "accessedAt": "2026-10-15"
      }
    ]
  },
  {
    "id": "clueso-content-maintenance-business-insight-2026",
    "title": "Clueso: The Business Case for Keeping Training Content Current",
    "date": "14-10-2026",
    "image": "/images/business-insights/clueso-founders-series-a-2026.jpg",
    "excerpt": "Clueso's $10 million Series A highlights an operational opportunity: reducing the recurring cost of keeping customer education and employee training accurate as businesses change.",
    "content": "Every software release creates another job: explaining the change. If a training video shows an outdated screen, a customer may need support instead of completing the task independently.\n\nClueso's $10 million Series A, announced on 13 October 2026 and led by Dharana Capital, highlights this gap. The company says its platform can capture software workflows, generate business videos and refresh content as products or processes change.\n\nThe commercial opportunity is reducing repeat work. Connecting reusable footage, editable narration and distribution can make a small change cheaper to communicate across onboarding, customer education and internal training. The buyer's useful metric is the total cost of keeping an explanation accurate.\n\nClueso says customers have reported productivity improvements exceeding fivefold and an 80% reduction in video production costs. The announcement provides company-reported customer outcomes; it does not establish independently audited benchmarks.\n\nOur editorial takeaway is to evaluate one frequently changing workflow first. Measure the staff hours needed to create, review, update and distribute its instructions before and after a pilot. Include software fees, integration work and human review. Faster production has limited value if incorrect steps require extra support or if updates never reach the places employees actually use.\n\nThis is also where implementation matters. Someone must own the source process, confirm each change and approve the finished explanation. Integrations need to fit existing access and publication controls.\n\nMake documentation maintenance part of the product release process. Track how quickly approved instructions reach users, then check whether related support requests decline.",
    "category": "Enterprise AI / Operations",
    "readTime": "2 min read",
    "imageAlt": "Clueso co-founders Prajwal Prakash, Akash Anand and Neel Balar",
    "imageCaption": "Clueso co-founders Prajwal Prakash, Akash Anand and Neel Balar.",
    "imageCredit": "Clueso / GlobeNewswire",
    "imageSourceUrl": "https://www.globenewswire.com/news-release/2026/10/13/3379717/0/en/clueso-raises-10m-series-a-to-build-the-agentic-video-platform-for-businesses.html",
    "sources": [
      {
        "title": "Clueso company-issued Series A announcement",
        "url": "https://www.globenewswire.com/news-release/2026/10/13/3379717/0/en/clueso-raises-10m-series-a-to-build-the-agentic-video-platform-for-businesses.html",
        "publishedAt": "2026-10-13",
        "accessedAt": "2026-10-14"
      },
      {
        "title": "Entrackr: Clueso Series A reporting",
        "url": "https://entrackr.com/news/ai-video-platform-clueso-raises-10-mn-in-series-a-round-led-by-dharana-capital-12672619",
        "publishedAt": "2026-10-13",
        "accessedAt": "2026-10-14"
      },
      {
        "title": "Clueso: Product-video maintenance workflow",
        "url": "https://www.clueso.io/blog/why-product-videos-take-so-long",
        "publishedAt": "2026-10-12",
        "accessedAt": "2026-10-14"
      }
    ]
  },
  {
    id: "qualcomm-exits-shadowfax-157-cr-stake-sale",
    title: "Qualcomm Exits Shadowfax with Rs 157 Cr Stake Sale",
    date: "13-10-2026",
    category: "Logistics / Markets",
    image: "/images/business-insights/qualcomm-shadowfax-exit.png",
    excerpt: "Qualcomm Ventures has sold Rs 157.28 crore worth of shares in logistics giant Shadowfax Technologies via an open market transaction, marking a complete exit.",
    readTime: "2 min read",
    featured: false,
    content: `Qualcomm Ventures has officially sold Rs 157.28 crore worth of shares in logistics provider Shadowfax Technologies through an open market bulk transaction on the BSE. 

According to exchange data, Qualcomm Asia Pacific Pte Ltd, an affiliate of the US-based chipmaker, offloaded 57.13 lakh shares—representing a 0.98% stake—at an average price of Rs 275.30 per share. 

This follows an earlier stake sale in August, where Qualcomm sold 75 lakh shares (1.28% stake) for Rs 183.85 crore at Rs 245.13 per share. Across both transactions, Qualcomm has realized approximately Rs 341 crore from its investment in Shadowfax. As of the end of June 2026, Qualcomm held a 2.26% stake in the logistics firm.

The exit comes amid a flurry of secondary sell-offs by early backers taking advantage of Shadowfax's strong post-listing performance. Recently, TPG-backed NewQuest Asia Fund IV also offloaded multiple tranches of shares, selling around 2.85 crore shares since July.

Founded in 2015 by Abhishek Bansal and Vaibhav Khandelwal, Shadowfax provides tech-enabled logistics across 16,000 pincodes for leading e-commerce, quick-commerce, and D2C brands. The firm delivered stellar earnings in Q1 FY27, with consolidated net profit surging over eightfold to Rs 65.4 crore on an operating revenue of Rs 1,358 crore. Shadowfax is currently trading around Rs 296 per share with a market capitalization exceeding Rs 17,390 crore.`,
  },
  {
    id: "mesa-school-of-business-raises-110-cr-equity-debt",
    title: "Mesa School of Business Raises Rs 110 Cr in Equity and Debt",
    date: "13-10-2026",
    category: "EdTech / Higher Education",
    image: "/images/business-insights/mesa-school-of-business-funding.jpg",
    excerpt: "Startup-focused business school Mesa School of Business has raised Rs 110 crore in Series A equity and venture debt at a valuation of Rs 385 crore.",
    readTime: "2 min read",
    featured: false,
    content: `Bengaluru-based startup-focused business school and edtech company Mesa School of Business has raised Rs 110 crore in a fresh funding round, valuing the institution at Rs 385 crore. 

The fundraise comprises approximately Rs 85 crore in Series A equity funding co-led by Dharana Capital and existing investor Elevation Capital, alongside Rs 25 crore in venture debt from InnoVen Capital and Alteria Capital. Mesa is also backed by prominent startup founders, including Kunal Shah (CRED), Vidit Aatrey (Meesho), Abhiraj Bhal (Urban Company), and Vijay Shekhar Sharma (Paytm).

The capital will be deployed to expand its AI-first curriculum, launch and scale new programs, and forge deeper hiring partnerships across the startup ecosystem.

Co-founded in 2023 by Ankit Agarwal and Varun Limaye, Mesa offers residential programs designed to train students for leadership roles in an AI-driven economy. Every student builds and operates a live micro-business while using AI tools to design and ship technology products. 

Mesa has expanded from an initial postgraduate cohort to over 550 students across three programs: a one-year PGP in Startup Leadership, a four-year undergraduate business degree, and Forge (a one-year program for fresh graduates). Over 100 founders have taught on campus, and students have executed over 200 real-world projects with tech companies. 

Graduates from its first cohorts recorded an average CTC of Rs 26 lakh (with the top 25% averaging Rs 36.5 lakh) across startups like Zomato, Zepto, Urban Company, and Scapia. In addition, its in-house incubation residency, Mesa Startup Lab, currently houses over 50 student ventures that have raised over Rs 25 crore in funding.`,
  },
  {
    id: "zetwerk-sets-ipo-price-band-eyes-5012-cr",
    title: "Zetwerk Sets IPO Price Band at Rs 143-151; Eyes Rs 5,012 Cr from Issue",
    date: "12-10-2026",
    category: "IPO / Manufacturing",
    image: "/images/business-insights/zetwerk-ipo-price-band.png",
    excerpt: "Manufacturing unicorn Zetwerk has fixed its IPO price band at Rs 143-151 per share, seeking to raise around Rs 5,012 crore at a valuation of Rs 25,583 crore.",
    readTime: "2 min read",
    featured: false,
    content: `Manufacturing platform unicorn Zetwerk has officially fixed the price band for its massive initial public offering (IPO) at Rs 143–151 per share. 

The Bengaluru-based company aims to raise approximately Rs 5,012 crore through the public issue, valuing the business at around Rs 25,583 crore at the upper end of the price band. The IPO will officially open for public subscription on October 15 and close on October 19, with the anchor investor book opening on October 14. Listing on the stock exchanges is scheduled for October 23.

According to its Red Herring Prospectus (RHP), the public issue consists of a fresh issue of shares worth Rs 2,830 crore (increased from Rs 2,600 crore in its previous draft) and an Offer for Sale (OFS) of 14.45 crore shares by founders and marquee early investors. 

Promoters Amrit Pratik Acharya and Srinath Ramakkrushnan will each sell 1.42 crore shares, while existing investors Lightspeed Venture Partners, Peak XV Partners, and Accel will also partially offload their holdings. 

Zetwerk plans to deploy Rs 1,300 crore from the fresh issue to repay or prepay existing borrowings at the company level, while an additional Rs 860 crore will go towards debt repayment across nine of its subsidiaries. The remainder will fund future acquisitions and strategic expansions.

Founded in 2017, Zetwerk operates a technology-led contract manufacturing platform connecting businesses with global manufacturing suppliers across high-growth verticals like aerospace, defense, electronics, energy, and industrial automation. On the financial front, Zetwerk reported revenue from continuing operations of Rs 15,913 crore in FY26, up from Rs 11,332 crore in FY25, while narrowing its losses significantly in Q1 FY27.`,
  },
  {
    id: "hero-electronix-tessolve-semiconductor-raises-75-mn",
    title: "Hero Electronix’s Tessolve Semiconductor Raises $75 Mn Led by Vector Line Capital",
    date: "12-10-2026",
    category: "Semiconductor / DeepTech",
    image: "/images/business-insights/tessolve-semiconductor-funding.jpg",
    excerpt: "Semiconductor engineering leader Tessolve, a Hero Electronix venture, has secured $75 million in funding led by US-based Vector Line Capital to fuel global acquisitions.",
    readTime: "2 min read",
    featured: false,
    content: `Tessolve Semiconductor, a prominent Hero Electronix venture, has raised $75 million in a fresh funding round led by US-based strategic investment firm Vector Line Capital.

The proceeds will be deployed to aggressively drive future growth, finance strategic global acquisitions to expand capabilities, widen its service portfolio, and strengthen its international presence.

Founded by Srini Chinamilli, Tessolve is a turnkey semiconductor engineering company providing full-stack solutions spanning chip architecture, silicon design, validation, testing, and embedded systems. With an engineering workforce of over 3,500 specialists across 10 countries and nine state-of-the-art testing laboratories globally, Tessolve is a trusted partner to top foundries, IP providers, and EDA giants.

The company caters to hyperscalers, global semiconductor firms, chip startups, and system manufacturers in high-growth segments like Artificial Intelligence (AI), high-performance computing (HPC), automotive electronics, and data centers. Impressively, Tessolve works with 18 of the world's top 20 semiconductor companies. 

The company also disclosed that it is currently in advanced discussions to close multiple cross-border acquisitions over the next few quarters to solidify its market position.`,
  },
  {
    id: "gst-council-removes-arrest-powers-raises-prosecution-threshold",
    title: "GST Council Removes Arrest Powers, Raises Prosecution Threshold to Rs 5 Cr",
    date: "09-10-2026",
    category: "Policy / Economy",
    image: "/images/business-insights/gst-council-policy-reforms.jpg",
    excerpt: "The GST Council has proposed sweeping reforms to simplify compliance, including removing arrest provisions under GST and raising the prosecution threshold.",
    readTime: "2 min read",
    featured: false,
    content: `In a massive win for businesses across the country, the GST Council has recommended a series of sweeping reforms aimed at simplifying tax compliance and reducing the heavy-handed involvement of tax officials.

The critical decisions were finalized at the 57th GST Council meeting held on October 8, 2026. One of the most significant changes is the Council's recommendation to completely remove the arrest provisions under the GST framework. Furthermore, the Council has moved to raise the prosecution threshold from Rs 1 crore up to Rs 5 crore, and proposed drastically reducing the general penalty from Rs 25,000 to just Rs 10,000.

The government is also taking aim at the infamously slow GST refund process. The strict timeline for issuing an acknowledgment or deficiency memo will be slashed from 15 days down to 10 days. Notably, for eligible refund claims related to zero-rated supplies and inverted duty structures, 90% of the claimed amount will now be sanctioned provisionally through an automated, risk-based system—completely eliminating the need for officer intervention.

Small and medium e-commerce sellers also received a massive boost. Sellers using e-commerce platforms will now have an easier route to register in other states, as they will be allowed to use the e-commerce operator's warehouse as their "principal place of business" (subject to certain conditions).

Finally, the Council tightened the rules around goods moving between states; physical interception will now be strictly restricted to cases based on specific intelligence and must be explicitly authorized by a senior tax officer. 

While these process reforms are expected to go into effect from April 1, 2027, the Council notably did not announce any GST rate changes during this session.`,
  },
  {
    id: "exclusive-gramiyaa-raises-capital-series-a-110-cr-valuation",
    title: "Exclusive: Gramiyaa Raises Fresh Capital in Series A Round at Rs 110 Cr Valuation",
    date: "09-10-2026",
    category: "D2C / Startups",
    image: "/images/business-insights/gramiyaa-series-a.jpg",
    excerpt: "Bengaluru-based cold-pressed oil brand Gramiyaa has successfully raised Rs 18.65 crore in a Series A funding round, pushing its valuation to Rs 110 crore.",
    readTime: "2 min read",
    featured: false,
    content: `Bengaluru-based D2C cold-pressed oil brand Gramiyaa has officially raised Rs 18.65 crore in a Series A funding round, signaling continued investor interest in the health-focused consumer goods sector.

The round was led by new investor Optiscape Network Holdings, alongside participation from existing backers Homegrown Ventures and Campus Fund. This marks a solid progression for the startup, which previously raised Rs 7.2 crore in a pre-Series A round in March 2025.

According to regulatory filings, Gramiyaa’s board allotted 32,968 Series A CCPS at Rs 5,657 per share. Optiscape Network Holdings led the charge with a Rs 9 crore investment, while Homegrown Ventures and Campus Fund contributed Rs 4.5 crore and Rs 4 crore, respectively. Additional investors including Sarya Global Holdings and Rasagna Pulapaka also participated. 

Following this fresh capital injection, Gramiyaa’s valuation surged 49% to hit Rs 110 crore, up from Rs 74 crore in its pre-Series A round.

Founded in 2016 by Sibi Manivannan, Gramiyaa specializes in producing traditional, in-house cold-pressed oils. Their product portfolio includes groundnut, coconut, sesame, mustard, virgin coconut, and olive oils. The startup employs an omnichannel approach, selling directly through its website while also maintaining a strong presence on quick commerce and e-commerce platforms like Amazon, Blinkit, Zepto, Swiggy Instamart, and BigBasket.

Following this allotment, Homegrown Ventures remains the largest external shareholder with a 17.34% stake. While the company is yet to file its FY26 financials, Gramiyaa reported robust top-line growth in FY25, with revenue jumping 72.7% YoY to Rs 19 crore, though losses also widened.`,
  },
  {
    id: "tpg-backed-newquest-offloads-115-cr-shadowfax-stake-bulk-deal",
    title: "TPG-Backed NewQuest Offloads Rs 115 Cr Shadowfax Stake in Bulk Deal",
    date: "08-10-2026",
    category: "Logistics / Markets",
    image: "/images/business-insights/shadowfax-newquest-stake-sale.jpg",
    excerpt: "TPG-backed NewQuest Asia Fund IV has sold 40 lakh shares of logistics giant Shadowfax Technologies in a bulk deal worth Rs 114.8 crore, continuing its partial exit.",
    readTime: "2 min read",
    featured: false,
    content: `TPG-backed NewQuest Asia Fund IV has sold another 40 lakh shares of newly-listed logistics giant Shadowfax Technologies in a massive bulk deal worth Rs 114.8 crore. 

According to exchange data, NewQuest Asia Fund IV (Singapore) offloaded the shares at Rs 287 per share, representing approximately 0.68% of Shadowfax's paid-up equity capital. 

This transaction actually marks the fourth consecutive time the private equity investor has offloaded Shadowfax shares in just the past three months. Previously, NewQuest sold 1.25 crore shares worth around Rs 300.6 crore in August, followed by another massive sale of 80 lakh shares for nearly Rs 200 crore in early September, and a subsequent sale of 40 lakh shares for Rs 113.6 crore on September 30. 

With this latest transaction, NewQuest has now sold a total of 2.85 crore Shadowfax shares since July, effectively reducing its overall stake by around 4.86 percentage points. As of June 2026, NewQuest held an 11.53% stake in the logistics company.

Founded in 2015 by Abhishek Bansal and Vaibhav Khandelwal, Shadowfax provides highly optimized, tech-enabled logistics services to major e-commerce, quick-commerce, and D2C companies. The company went public earlier this year at an IPO price of Rs 124 per share and has delivered incredible returns since.

The logistics firm has been reporting exceptionally strong financial performance to back up its market valuation. Shadowfax's consolidated net profit surged more than eightfold to Rs 65.4 crore in Q1 FY27 (up from just Rs 8 crore in the year-ago period), while its operating revenue rose an impressive 65% year-on-year to Rs 1,358 crore. 

Shadowfax currently operates across more than 16,000 pincodes and is aggressively expanding its quick-commerce network to dominate the last-mile delivery market. As of this report, the company boasts a total market capitalization of Rs 16,895 crore.`,
  },
  {
    id: "green-sm-parent-infuses-153-cr-indian-subsidiary-ev-ride-hailing",
    title: "Green SM Parent Infuses Rs 153 Cr in Indian Subsidiary to Scale EV Ride-Hailing",
    date: "08-10-2026",
    category: "EV / Mobility",
    image: "/images/business-insights/green-sm-india-infusion.jpg",
    excerpt: "Vietnam-based electric mobility startup Green SM has infused Rs 152.65 crore into its Indian subsidiary to build its all-electric fleet and expand its ride-hailing network.",
    readTime: "2 min read",
    featured: false,
    content: `Vietnam-based electric mobility startup Green SM has infused Rs 152.65 crore into its Indian subsidiary through a massive rights issue, signaling aggressive expansion plans for the country's EV ride-hailing market. 

This latest capital infusion closely follows an earlier Rs 85 crore investment made into the Indian subsidiary in June 2026, taking the parent company's total investment in India to nearly Rs 238 crore in just a few months.

According to regulatory filings, the board of GREEN SM INDIA PRIVATE LIMITED formally approved the allotment of 15.27 crore equity shares at Rs 10 per share to its parent entity (GSM Green and Smart Mobility Joint Stock Company). The fresh capital will be deployed entirely to expand existing operations, rapidly build out its EV fleet, and scale its ride-hailing network across major Indian metros.

Green SM is the dedicated electric mobility arm of the massive Vietnamese conglomerate Vingroup. It entered the Indian market in June 2026 with the launch of 'Green SM Limo', a premium, fully electric taxi service initially focused on the Delhi-NCR market. 

Strategically, Green SM is moving fast to capture the massive void left by BluSmart, which shut down its ride-hailing operations in 2025. Mirroring BluSmart's highly praised operational structure, Green SM utilizes an all-electric fleet with a strict company-managed model. This strongly contrasts with the traditional, often fragmented aggregator models utilized by established incumbents like Ola, Uber, and Rapido. 

Founded just over a year ago in April 2023, Green SM has already expanded from Vietnam into Laos, Indonesia, the Philippines, Kazakhstan, and now India.`,
  },
  {
    id: "firstcry-backed-swara-baby-gets-sebi-nod-1000-cr-ipo",
    title: "FirstCry-Backed Swara Baby Products Gets SEBI Nod for Rs 1,000 Cr IPO",
    date: "07-10-2026",
    category: "IPO / Manufacturing",
    image: "/images/business-insights/swara-baby-ipo.jpg",
    excerpt: "Swara Baby Products, India’s largest hygiene contract manufacturer backed by FirstCry, has received SEBI approval for a massive Rs 1,000 crore IPO.",
    readTime: "2 min read",
    featured: false,
    content: `Swara Baby Products, a leading contract manufacturer of disposable hygiene products, has officially received approval from the Securities and Exchange Board of India (SEBI) for its highly anticipated Rs 1,000 crore initial public offering (IPO).

The massive IPO comprises a fresh issue of Rs 500 crore and an Offer for Sale (OFS) of Rs 500 crore. As part of the OFS, FirstCry's parent company, Brainbees Solutions (which acts as a corporate promoter), will offload shares worth Rs 300 crore, while Anadya Bon Merchari LLP will sell shares worth Rs 200 crore.

Founded in 2018, Swara Baby manufactures baby diapers, adult diapers, sanitary napkins, and panty liners. FirstCry is naturally one of its major clients, alongside marquee names like Piramal Pharma and Himalaya Wellness. The company also sells products under its own proprietary brands, including 'Cuddles' (baby diapers) and 'Shield' (adult diapers).

According to its Draft Red Herring Prospectus (DRHP), Swara Baby is a dominant force in the industry. It was India's largest hygiene contract manufacturer by value in FY25, commanding a 37% share of the baby diaper contract manufacturing market and an estimated 36% of the adult diaper segment.

Financially, the company has shown incredibly robust performance. Swara Baby's operating revenue grew 23% to Rs 1,163.9 crore in FY26 (up from Rs 942.97 crore in FY25), while its profit increased by 18% to Rs 95.58 crore. 

The company plans to utilize roughly Rs 198.2 crore from the fresh proceeds to aggressively set up a new manufacturing facility in Madhya Pradesh. An additional Rs 100 crore will be used for debt repayment, and Rs 27.5 crore will be invested directly into its subsidiaries (Solis Hygiene, Swara Hygiene, and KAEHPL). The remaining funds are earmarked for future acquisitions and general corporate purposes.`,
  },
  {
    id: "chiratae-leads-10-mn-round-photonic-quantum-startup-quanfluence",
    title: "Chiratae Ventures Leads $10 Mn Round in Photonic Quantum Startup Quanfluence",
    date: "07-10-2026",
    category: "DeepTech / Quantum Computing",
    image: "/images/business-insights/quanfluence-funding.png",
    excerpt: "Bengaluru-based photonic quantum technology startup Quanfluence has raised $10 million in a funding round led by Chiratae Ventures to build a four-qubit quantum computer.",
    readTime: "2 min read",
    featured: false,
    content: `In a major boost for India's deep-tech ecosystem, Bengaluru-based photonic quantum technology startup Quanfluence has successfully raised $10 million in a fresh funding round. The round was led by Chiratae Ventures, with strong participation from Rainmatter by Zerodha and existing investor Pi Ventures.

The startup had previously raised $2 million in a seed round led by Pi Ventures in December 2024. 

Founded in 2021 by Sujoy Chakravarty, Ravi Mehta, Biman Chattopadhyay, Anil Prabhakar, Aditi Vaidya, and Sandeep Goyal, Quanfluence is building photonic quantum computing technology specifically designed to tackle high-dimensional optimization problems. 

Unlike conventional quantum computing systems that require incredibly complex, bulky, and expensive sub-zero cooling infrastructure, Quanfluence’s unique technology combines optics and hardware to operate at room temperature. Its optical Ising machine utilizes light waves and FPGAs for optimization processing, which the startup claims can be up to 100 times faster than classical computing for specific workloads.

According to a press release, the fresh funds will be immediately deployed to build and officially launch a four-qubit quantum computer in the near term. The company’s long-term goal is to target a larger prototype featuring around 100 qubits by 2029, and eventually develop a fault-tolerant, general-purpose quantum computer over the next five to six years.

Currently, Quanfluence is actively testing an advanced version of its system capable of processing 10-25 million permutations for complex optimization problems in areas like financial risk management, logistics, and delivery route planning.

The quantum computing sector in India has been gaining massive traction recently, heavily supported by the government's Rs 6,000+ crore National Quantum Mission. Other startups in the space, such as QpiAI and QuBeats, have also attracted significant institutional interest and funding.`,
  },
  {
    id: "mamaearth-parent-honasa-eyes-30-percent-nsv-growth-q2",
    title: "Mamaearth Parent Honasa Eyes Over 30% NSV Growth in Q2 FY27",
    date: "06-10-2026",
    category: "D2C / FMCG",
    image: "/images/business-insights/honasa-mamaearth-q2-growth.jpg",
    excerpt: "Honasa Consumer, the parent company of beauty brand Mamaearth, projects a massive 30% year-on-year growth in Net Sales Value (NSV) for Q2 FY27, driven by strong offline expansion.",
    readTime: "2 min read",
    featured: false,
    content: `Honasa Consumer, the parent powerhouse behind major D2C brands like Mamaearth and The Derma Co., is signaling exceptionally strong financials for the ongoing fiscal year. 

According to a quarterly update filed with the stock exchanges, the beauty and personal care giant expects its Net Sales Value (NSV) to grow in the early-thirties (roughly over 30%) year-on-year during the second quarter of FY27 (ending September 2026).

Mamaearth, which remains Honasa's flagship and largest brand, is expected to post high-teens YoY growth in NSV this quarter. The company attributes this sustained momentum to a massive expansion in its offline footprint and steadily increasing brand affinity. 

Interestingly, Honasa’s portfolio of younger brands—including The Derma Co., Aqualogica, BBlunt, Dr. Sheth's, and Staze—is driving a massive secondary growth engine, collectively expected to record mid-forties YoY growth in NSV. 

Honasa noted that the offline channel continues to lead its broader growth narrative. Both general trade and modern trade have posted incredibly strong numbers, driven by deeper direct distribution and highly effective execution at the point of sale. Meanwhile, its legacy online business continues to safely maintain its growth momentum.

On the profitability front, Honasa projects that it will maintain an early double-digit operating margin profile for Q2 FY27. Following the release of these highly optimistic growth projections, Honasa Consumer’s shares jumped roughly 5% to Rs 465 per share, pushing the company’s market capitalization up to roughly Rs 15,175 crore.`,
  },
  {
    id: "fireside-leads-110-cr-series-b-beyond-appliances",
    title: "Fireside Leads Rs 110 Cr Series B Round in Beyond Appliances",
    date: "06-10-2026",
    category: "Startups / Funding",
    image: "/images/business-insights/beyond-appliances-series-b.png",
    excerpt: "Smart kitchen technology company Beyond Appliances has raised Rs 110 crore ($11.4 million) in a Series B funding round led by Fireside Ventures to scale its intelligent appliances.",
    readTime: "2 min read",
    featured: false,
    content: `Bengaluru-based smart kitchen technology startup Beyond Appliances has officially raised Rs 110 crore (approximately $11.4 million) in a significant Series B funding round. The round was led by Fireside Ventures, with strong participation from existing investor Dharana Capital.

This marks rapid progression for the hardware startup, which previously secured $4 million in a Series A round (also led by Fireside) in August last year, and a $2 million seed round in November 2024. 

Co-founded in 2024 by Eshwar K Vikas and Rakesh Patil, Beyond Appliances develops connected, intelligent kitchen appliances tailored for modern Indian households. Its expanding portfolio currently includes Android-powered chimneys, "Plug-N-Play" chimneys, smart hobs, and advanced cooktops. 

The fresh capital injection will be deployed directly towards intensive research and development (R&D) and the establishment of a brand new manufacturing plant to scale the production of next-generation kitchen tech. 

According to the company, it has already doubled its marketplace market share over the past year. Furthermore, the brand is seeing robust organic traction, reporting that 15% of its total revenue now comes purely through customer referrals. 

While strong online, Beyond Appliances is also rapidly expanding its physical footprint. It currently operates offline retail channels and experience centers across Delhi, Mumbai, Bengaluru, and Hyderabad. Over the next three years, the brand aims to expand to 10 additional cities and ambitiously cross the Rs 500 crore Annual Recurring Revenue (ARR) milestone.

This funding underscores a massive surge in India’s smart home and consumer tech ecosystem, alongside peers like Upliance.ai (which recently raised from Khosla Ventures), EDT, and Curaa.`,
  },
  {
    id: "bhavish-aggarwal-pledges-ola-electric-stake-rights-issue",
    title: "Bhavish Aggarwal Pledges 4.32% Ola Electric Stake to Fund Rights Issue",
    date: "05-10-2026",
    category: "EV / Corporate",
    image: "/images/business-insights/ola-bhavish-rights-issue.png",
    excerpt: "Ola Electric promoter Bhavish Aggarwal has pledged a 4.32% stake in the EV maker to fund his participation in the company’s upcoming Rs 1,000 crore rights issue.",
    readTime: "2 min read",
    featured: false,
    content: `In a significant corporate move, Ola Electric promoter Bhavish Aggarwal has officially pledged a 4.32% stake in the electric two-wheeler maker. According to a filing with the National Stock Exchange (NSE), this pledge has been created strictly to fund Aggarwal’s own subscription to the company’s upcoming rights issue.

The filing clarified that no shares are being outright sold as part of this transaction; rather, Aggarwal is using a portion of his existing holdings as collateral to secure funds to reinvest back into the company. 

Ola Electric’s board recently approved a major rights issue of up to Rs 1,000 crore on September 28, subsequently filing its Draft Letter of Offer with the exchanges. The exact amount Aggarwal is raising against the pledged shares, and his specific investment amount in the rights issue, has not been publicly disclosed. 

This financial maneuvering comes at a critical time for Ola Electric. The company is actively looking to bolster its balance sheet amid mounting business pressures. In Q1 FY27, Ola's operating revenue declined 45% year-on-year to Rs 455 crore, down from Rs 828 crore in the same quarter last year. EV registrations also fell 25% to 43,908 units during the period, although the company successfully narrowed its net loss by 21.1% to Rs 336 crore.

This rights issue follows a recent Rs 780 crore qualified institutional placement (QIP) that took place in June. As competition in the electric two-wheeler space fiercely intensifies—with legacy players like TVS Motor and Bajaj Auto, alongside Ather Energy, turning up the heat—Ola Electric is utilizing every financial tool available to support its manufacturing and expansion plans. 

Currently, the company's total market capitalization sits around Rs 17,162 crore.`,
  },
  {
    id: "nykaa-expects-30-percent-gmv-growth-q2-fy27",
    title: "Nykaa Expects Around 30% GMV Growth in Q2 FY27",
    date: "05-10-2026",
    category: "E-commerce / Fashion",
    image: "/images/business-insights/nykaa-gmv-growth-q2-fy27.png",
    excerpt: "Beauty and fashion retailer Nykaa projects its consolidated GMV to grow close to 30% YoY in Q2 FY27, driven by strong momentum in both its beauty and fashion verticals.",
    readTime: "2 min read",
    featured: false,
    content: `FSN E-Commerce Ventures, the parent company of the popular beauty and fashion retailer Nykaa, is signaling strong momentum heading into the new quarter. According to its latest quarterly business update, the company expects its consolidated Gross Merchandise Value (GMV) to grow close to 30% year-on-year for the quarter ending September 2026 (Q2 FY27).

Breaking down the numbers, Nykaa expects its consolidated Net Sales Value (NSV) to grow in the early thirties, while net revenue growth is confidently projected to land in the late twenties. 

This growth is being heavily driven by continuous strong performance in its core beauty business, as well as a rapidly scaling fashion vertical. The beauty segment alone is expected to post NSV and net revenue growth in the late twenties. Nykaa also aggressively expanded its retail footprint, adding 14 net new stores during the quarter, bringing its total physical store count to 338.

Meanwhile, Nykaa's fashion vertical is seeing exceptional acceleration. The company expects NSV for fashion to grow in the late forties, with net revenue in the early forties. New customer acquisition remains a key driver here. The fashion platform added over 250 new brands during the quarter and noted that its exclusive partnership with Nike is seeing encouraging early traction through exclusive product drops.

This update follows a stellar Q1 FY27, where Nykaa reported a 29% year-on-year growth in operating revenue (Rs 2,782 crore) and an impressive 3.3X surge in profit to Rs 80 crore. 

Looking forward, Nykaa has also strategically partnered with BOLD, the corporate venture capital arm of L'Oréal, to jointly invest in emerging high-growth Indian beauty and personal care startups, offering them both capital and access to Nykaa’s extensive distribution network.`,
  },
  {
    id: "ipv-leads-7-cr-seed-round-cybersecurity-startup-zaperon",
    title: "IPV Leads Rs 7 Cr Seed Round in Cybersecurity Startup Zaperon",
    date: "03-10-2026",
    category: "Cybersecurity / Funding",
    image: "/images/business-insights/zaperon-ipv-seed.png",
    excerpt: "Cybersecurity startup Zaperon has raised Rs 7 crore in a seed funding round led by Inflection Point Ventures (IPV) to launch enterprise-grade AI security frameworks.",
    readTime: "2 min read",
    featured: false,
    content: `Zaperon, a Delhi-based cybersecurity startup, has successfully raised Rs 7 crore in a seed funding round led by Inflection Point Ventures (IPV). 

The startup plans to deploy this fresh capital to advance its core product capabilities, officially launch enterprise-grade AI security frameworks, and aggressively expand its footprint in both India and the US. 

Co-founded in 2021 by Vineet Gupta and Sachin Aggarwal, Zaperon offers a holistic, platform-centric approach to enterprise security. The platform is designed to allow organizations to seamlessly secure their entire IT landscape through a single, unified console. By bringing together identity security, data security, and AI governance, Zaperon enables enterprises to strictly control how users, applications, and AI agents access and interact with sensitive data.

Zaperon aims to replace highly fragmented, legacy security controls with consistent, identity- and context-aware policies deployed across digital and AI environments. Its enterprise client base already spans critical sectors including banking, financial services, healthcare, and manufacturing.

This seed round highlights a massive surge in the Indian cybersecurity ecosystem. According to market data, Indian cybersecurity startups raised $89 million across 17 funding rounds in H1 2026, nearly double the $47 million raised in H1 2025, with major recent deals including QNu Labs, Mitigata, and CloudSEK.`,
  },
  {
    id: "otpless-elevates-manas-poddar-cbo",
    title: "After CEO, COO Elevations, OTPless Elevates Manas Poddar as CBO",
    date: "03-10-2026",
    category: "Startups / Appointments",
    image: "/images/business-insights/otpless-manas-cbo.png",
    excerpt: "Bengaluru-based identity and access management startup OTPless has elevated early team member Manas Poddar to Chief Business Officer as it expands into broader identity infrastructure.",
    readTime: "2 min read",
    featured: false,
    content: `Bengaluru-based identity and access management startup OTPless has officially elevated early team member Manas Poddar to the role of Chief Business Officer (CBO). The move comes as the company aims to aggressively expand its core authentication business into a broader identity infrastructure play. 

As CBO, Poddar will oversee revenue generation, enterprise sales, and critical strategic partnerships. Poddar joined OTPless in 2023 as one of its earliest core team members and has spearheaded the business vertical since. Prior to joining the startup, he worked at BharatPe (2020–2022), where he was part of the technical team deeply involved in the PMC Bank revival and the foundational groundwork for Unity Small Finance Bank.

This strategic appointment closely follows the recent elevations of OTPless co-founders Satyam Nathani and Tanmay Sagar to CEO and COO, respectively, on September 18. Both Nathani and Sagar also share a history at BharatPe as founding members.

OTPless provides next-generation authentication and identity solutions to consumer businesses through technologies like Silent Network Authentication, WhatsApp Authentication, Device Intelligence, and Passkeys. 

The startup claims to have rapidly scaled to authenticate over 300 million users and boasts Rs 36 crore in annualized revenue—a massive 2.5X year-on-year growth. The lean 12-member startup also reported profitability for the past two quarters. Its massive client base includes major names like Meesho, Zepto, Navi, PhysicsWallah, and Shiprocket.`,
  },
  {
    id: "teachmint-revenue-jumps-28x-to-205-cr-fy26",
    title: "Teachmint Revenue Jumps 2.8X to Rs 205 Cr in FY26",
    date: "02-10-2026",
    category: "EdTech / Startups",
    image: "/images/business-insights/teachmint-fy26.png",
    excerpt: "Edtech startup Teachmint continued its strong growth trajectory in FY26, with operating revenue crossing the Rs 200 crore mark while simultaneously narrowing its losses.",
    readTime: "2 min read",
    featured: false,
    content: `Edtech startup Teachmint has continued its exceptionally strong growth trajectory into FY26, with its operating revenue officially crossing the Rs 200 crore mark while simultaneously narrowing its financial losses.

According to audited consolidated financial filings with the Ministry of Corporate Affairs, Teachmint's operating revenue jumped 2.8X to Rs 205.3 crore in FY26, a massive leap from the Rs 74.2 crore reported in FY25. 

The surge in revenue was primarily driven by massive demand for "Teachmint X," the company's AI-powered connected classroom device. Teachmint X combines an AI teaching assistant with a digital interactive board. The platform empowers teachers to plan lessons, create quizzes, assign homework, and grade student submissions, all aligned with the curriculum. It acts as a single, unified platform connecting teachers and students for classroom planning, engagement, and tracking progress.

The company stated that Teachmint X is gaining rapid traction not just in India, but in international markets including the Middle East, SAARC countries, and Southeast Asia. The company was recently recognized as India's No. 1 interactive flat panel brand by market share (for Jan–June 2026) by global market research firm DISCIEN.

On the profitability front, Teachmint's loss before share-based expenses fell by an impressive 34.2% to Rs 28.9 crore in FY26, compared to Rs 43.9 crore in FY25. The company benefited heavily from improved operating leverage; while revenue grew 2.8X, operating expenses (excluding the cost of goods sold) increased by a mere 11.6% during the fiscal year. 

Teachmint plans to aggressively expand its network across domestic and overseas markets while continuing to deepen the integration of AI across everyday teaching workflows.`,
  },
  {
    id: "seeds-fincap-raises-100-cr-series-b",
    title: "Seeds Fincap Raises Rs 100 Cr in Series B Led by Michael & Susan Dell Foundation",
    date: "02-10-2026",
    category: "FinTech / NBFC",
    image: "/images/business-insights/seeds-fincap-series-b.png",
    excerpt: "Gurugram-based NBFC Seeds Fincap has raised more than Rs 100 crore in a Series B funding round to expand into new markets and strengthen its branch network.",
    readTime: "2 min read",
    featured: false,
    content: `Gurugram-based Non-Banking Financial Company (NBFC) Seeds Fincap has officially raised over Rs 100 crore (approximately $10.4 million) in a highly anticipated Series B funding round. 

The round was led by the Michael & Susan Dell Foundation, with strong participation from existing investors Z47 (formerly Matrix Partners India) and Lok Capital, alongside Norinchukin Capital and Alteria Capital. This follows the company's Rs 50 crore fundraise last year and an $8.5 million Series A round in July 2024.

Founded in 2021 by Subhash Chandra Acharya, Avishek Sarkar, and Sumeet Dhall, Seeds Fincap focuses on providing credit to underserved individuals and MSME borrowers. The startup offers loans ranging from Rs 50,000 to Rs 10 lakh, utilizing a unique cash-flow-based approach to accurately assess borrower viability. This approach specifically targets nano enterprises and small businesses whose cash flows are often overlooked by traditional credit assessments.

The company plans to deploy this fresh capital to aggressively expand into new geographic markets, strengthen its physical branch network, and enhance its technology and risk management capabilities. Seeds Fincap is ambitiously targeting Rs 1,000 crore in Assets Under Management (AUM) by March 2027.

Financially, Seeds Fincap is on very solid ground, having closed both FY25 and FY26 profitably. The company disbursed around Rs 620 crore in FY26, bringing its total AUM to Rs 722 crore as of August 2026. It currently operates a robust network of 164 branches serving more than 70,000 active members.`,
  },
  {
    id: "kuku-clocks-1484-cr-revenue-1100-cr-marketing-fy26",
    title: "Kuku Clocks Rs 1,484 Cr Revenue and Rs 89 Cr PBT in FY26; Spends Rs 1,100 Cr on Marketing",
    date: "01-10-2026",
    category: "Audio / Entertainment",
    image: "/images/business-insights/kuku-fm-fy26.jpg",
    excerpt: "Audio platform Kuku FM recorded a massive 6X revenue surge to Rs 1,484 crore in FY26, fueled by an aggressive Rs 1,105 crore marketing push ahead of its IPO.",
    readTime: "2 min read",
    featured: false,
    content: `Audio and video content platform Kuku FM has reported staggering financial numbers for FY26, highlighting an incredibly aggressive path to profitability as it prepares for a massive Rs 3,500 crore IPO.

According to its Registrar of Companies (RoC) filings, parent company Kuku Technologies saw its operating revenue balloon more than six-fold, surging to an incredible Rs 1,484.2 crore in FY26, up from just Rs 241.5 crore in FY25. Subscriptions remained the absolute core of the business, contributing over 99% (Rs 1,475.4 crore) of the operating revenue. 

This hockey-stick growth was heavily fueled by an unprecedented marketing push. Kuku splurged a massive Rs 1,105 crore on marketing and advertising in FY26, nearly four times the Rs 284.8 crore spent in the previous fiscal year. 

Despite the aggressive Rs 1,105 crore marketing spend—and a 3.5X rise in total expenditure to Rs 1,421.7 crore—the massive revenue leap allowed Kuku to absorb the costs and swing into profitability. The company posted a net profit of Rs 182.7 crore in FY26 (compared to a massive loss of Rs 152.6 crore in FY25) and a Profit Before Tax (PBT) of Rs 88.6 crore.

A major driver of this growth is Kuku TV, its microdrama platform launched in 2024. The company currently produces over 150 microdramas a month. To sustain this output while managing costs ahead of its IPO, Kuku is actively building a 1,000-member AI-led content production unit, noting that 60-70% of its content already utilizes AI tools across writing, dubbing, and post-production.`,
  },
  {
    id: "niyos-income-jumps-78-to-178-cr-in-fy26",
    title: "Niyo’s Income Jumps 78% to Rs 178 Cr in FY26",
    date: "01-10-2026",
    category: "FinTech / Travel",
    image: "/images/business-insights/niyo-fy26.jpg",
    excerpt: "Travel fintech platform Niyo saw its income grow 78% year-on-year to Rs 178 crore in FY26 while successfully cutting its losses by 58%.",
    readTime: "2 min read",
    featured: false,
    content: `Travel fintech platform Niyo has reported robust financial growth for the fiscal year ending March 2026. According to the company's latest press release, its total income jumped 78% year-on-year, reaching Rs 178 crore compared to Rs 100 crore in FY25. 

Alongside the impressive top-line growth, Niyo successfully slashed its losses by 58%, bringing them down to Rs 33 crore in FY26 from Rs 78 crore the previous year. The company attributed this significant improvement to enhanced operational efficiency, specifically highlighting the integration of AI across customer service, marketing, and product development.

While operating expenses did rise 20% to Rs 201 crore (with employee expenses increasing 17% to Rs 92 crore), the higher costs were primarily tied to the expansion of Kanji Forex, which operates under Niyo’s own AD-II license. Despite this spending, the company's EBITDA loss nearly halved to Rs 32 crore.

Niyo is aggressively expanding its offerings beyond its core travel card business. The platform is now generating revenue through a diversified portfolio that includes forex cash, cross-border remittances, flight and hotel bookings, international eSIMs, and insurance. 

Looking ahead, Niyo CFO Gourav Kumar stated that the company is heavily focused on extracting more value from its existing customer base and pushing toward absolute profitability. Backed by marquee investors like Accel and Lightrock, Niyo expects to maintain an annual growth rate of over 50% in the coming years.`,
  },
  {
    id: "itc-completes-100-percent-acquisition-yoga-bar",
    title: "ITC Completes 100% Acquisition of Yoga Bar Parent Sproutlife",
    date: "30-09-2026",
    category: "FMCG / M&A",
    image: "/images/business-insights/itc-yoga-bar.png",
    excerpt: "FMCG giant ITC has fully acquired Sproutlife Foods, the parent company of the popular D2C health food brand Yoga Bar, following a final Rs 645 crore secondary purchase.",
    readTime: "2 min read",
    featured: false,
    content: `FMCG behemoth ITC has officially completed the 100% acquisition of Sproutlife Foods, the parent company of the popular D2C health and nutrition brand Yoga Bar.

According to recent exchange filings, ITC acquired the remaining 13,445 equity shares of Sproutlife via a secondary purchase for approximately Rs 645 crore. This transaction increased ITC's shareholding from roughly 47.5% to a complete 100%, officially making Sproutlife a wholly owned subsidiary of ITC as of late September. The transaction was executed entirely through cash consideration.

This acquisition perfectly aligns with ITC's aggressive strategy to strengthen its "future-ready" portfolio in the rapidly expanding health foods segment. Positioned as a digital-first brand, Yoga Bar has built a massive presence across D2C and e-commerce channels, while rapidly growing its offline retail footprint. 

Financially, Yoga Bar has been on an absolute tear. The company recorded exceptional growth in recent years, with its turnover more than doubling to Rs 452 crore in FY26, up from Rs 200 crore in FY25 (and just Rs 108 crore in FY24). 

ITC’s relationship with Yoga Bar began in May 2023 when it initially acquired a 39.42% stake for Rs 175 crore. The giant then gradually increased its holding before executing this final buyout. 

This deal is part of a much wider acquisition push by legacy FMCG companies desperately attempting to capture the new-age digital-first consumer market. Just recently, HUL expanded its wellness portfolio by acquiring Minimalist and OZiva, while Marico has brought brands like Cosmix into its D2C fold.`,
  },
  {
    id: "jedlik-motors-ev-startup-urban-pods",
    title: "EV Startup Jedlik Motors Building Enclosed Electric Pods for Urban Commuters",
    date: "30-09-2026",
    category: "EV / Startups",
    image: "/images/business-insights/jedlik-motors.png",
    excerpt: "Chennai-based startup Jedlik Motors is developing the e-POD, a fully enclosed electric two-wheeler blending scooter maneuverability with car-like comfort.",
    readTime: "2 min read",
    featured: false,
    content: `Chennai-based EV startup Jedlik Motors is making waves with its development of the "e-POD"—a fully enclosed electric two-wheeler designed to combine the tight maneuverability of a scooter with the comfort, safety, and weather protection of a car. 

Founded by Raguram SK, the company is currently at the MVP stage with a working prototype. The e-POD is specifically designed for urban commuters facing dense traffic and unpredictable weather. It is slated to feature air conditioning, pushback seats, an infotainment system, and around 600 liters of boot space. 

One of the most innovative features is its "crab walking" steering mechanism, designed to allow incredibly tight turns and easier navigation in congested urban environments. The startup is targeting an on-road price of Rs 2.5 lakh, though they are actively exploring a Battery-as-a-Service (BaaS) model that could drop the upfront cost to Rs 1.5 lakh with a monthly subscription of Rs 2,000 to Rs 2,500.

Jedlik Motors is also building a B2B version tailored for food delivery, quick commerce, and large industrial campuses, and is already in early conversations with giants like Mahindra, Tata Motors, Rapido, and Ashok Leyland. 

To support these ambitions, the startup is developing its own autonomous driving capabilities, motors, controllers, and steer-by-wire systems. Over 90% of component designs are developed in-house at its Chennai facility. 

Jedlik Motors plans to officially launch the e-POD by June 2027, starting with a pilot in Bengaluru. The company has secured early angel funding and government grants and is currently seeking Rs 7 crore in a pre-seed round to support its next phase of rapid development.`,
  },
  {
    id: "sc-declines-stay-upi-mdr-rollout",
    title: "SC Declines Stay on UPI MDR Rollout, Seeks Response from Centre, RBI, NPCI on Plea",
    date: "29-09-2026",
    category: "FinTech / Policy",
    image: "/images/business-insights/upi-mdr-sc.jpg",
    excerpt: "The Supreme Court has refused to grant an interim stay on the October 15 rollout of the new Merchant Discount Rate (MDR) framework for specified UPI transactions.",
    readTime: "2 min read",
    featured: false,
    content: `In a major development for India's digital payments ecosystem, the Supreme Court has officially declined to stay the impending rollout of the new Merchant Discount Rate (MDR) framework for specified UPI merchant transactions above Rs 2,000, set to take effect on October 15.

A bench comprising Chief Justice of India Surya Kant, alongside Justices Joymalya Bagchi and V Mohana, heard a plea challenging the Centre's September 14 notification introducing the charge. The bench directed the Centre, the Reserve Bank of India (RBI), and the National Payments Corporation of India (NPCI) to file formal responses within four weeks, seeking a clear explanation regarding the basis and legal character of the charge.

Under the new MDR framework, a 0.4% charge will apply to specified person-to-merchant (P2M) UPI transactions above Rs 2,000, which will be capped at Rs 300 for transactions of Rs 75,000 and above. Certain sectors, including railways, telecom, insurance, fuel, and agricultural inputs, will attract a flat MDR of Rs 5 on transactions above Rs 2,000. 

Crucially, standard UPI payments to merchants of up to Rs 2,000 and all person-to-person (P2P) transactions will continue to remain completely free. Small merchants receiving up to Rs 1 lakh per month through UPI are also given zero-MDR treatment.

According to the Finance Ministry, this new framework is expected to affect only around 4% of merchant UPI transactions, leaving approximately 96% completely unaffected. The ministry also firmly clarified that the MDR is neither a tax nor a government charge, and that banks are responsible for ensuring that merchants do not pass this MDR on to customers.

Despite the ongoing legal challenge, the lack of an interim stay means the framework will be implemented as scheduled on October 15, officially ending the zero-MDR regime for large merchant UPI transactions that has been in place since 2020.`,
  },
  {
    id: "d2c-fashion-the-indian-garage-co-growth-tapers-fy26",
    title: "D2C Fashion Brand 'The Indian Garage Co' Growth Tapers Down in FY26",
    date: "29-09-2026",
    category: "D2C / Fashion",
    image: "/images/business-insights/tigc-fy26.png",
    excerpt: "The Indian Garage Co (TIGC) saw its operating revenue grow 15% to Rs 234.6 crore in FY26, much slower than the 2X growth recorded the previous year.",
    readTime: "2 min read",
    featured: false,
    content: `As competition in India's D2C fashion market intensifies with brands like Snitch, Rare Rabbit, and Bewakoof scaling rapidly, The Indian Garage Co (TIGC) is experiencing a noticeable slowdown. 

The Aditya Birla Digital (TMRW)-backed brand saw its operating revenue grow by 15% in FY26 to Rs 234.6 crore (up from Rs 204.2 crore in FY25). This is a stark contrast to the massive 2X growth it recorded in the previous fiscal year. However, as top-line growth tapered, losses unfortunately widened, increasing 27% to Rs 28.7 crore.

According to its RoC filings, the primary driver for this widening loss was an aggressive spike in marketing expenditure as the company battled for consumer attention. Advertising and promotional expenses more than doubled, jumping to Rs 29.3 crore in FY26 from Rs 14 crore in FY25. 

Other major costs included material expenses (rising 13% to Rs 117.5 crore) and employee benefits (rising 24% to Rs 21 crore). Consequently, on a unit level, the company spent Rs 1.18 to earn a single rupee of operating revenue in FY26.

Aditya Birla Group's TMRW had previously invested around Rs 155 crore in TIGC in October 2023 and currently holds a 51% majority stake. TIGC's latest financial numbers underscore a challenging phase for scaled D2C fashion brands in India, where aggressive customer acquisition costs can quickly erode unit economics, highlighting the critical need for strong retention and inventory discipline.`,
  },
  {
    id: "weekly-funding-report-sep-21-26-2026",
    title: "Weekly Funding Report: Indian Startups Raise $188.49M [Sep 21 - Sep 26]",
    date: "28-09-2026",
    category: "Funding / Startups",
    image: "/images/business-insights/funding-sep21-26.png",
    excerpt: "Indian startups raised $188.49 million across 17 deals this week, bolstered by two major growth-stage transactions.",
    readTime: "2 min read",
    featured: false,
    content: `The Indian startup ecosystem saw a solid rebound in funding activity this week (Sep 21 - Sep 26), with 17 startups raising a collective $188.49 million across two growth-stage deals, 12 early-stage deals, and three undisclosed rounds. 

This represents a notable increase in capital inflow compared to the sharp dip seen in the previous week, largely driven by significant growth-stage activity. E-commerce and DeepTech emerged as the most active sectors, alongside major developments in FinTech and Artificial Intelligence. 

The week also saw several high-impact ecosystem news items:
- Private equity firm Samara Capital acquired stakes in Associated Road Carriers (ARC) and Calyx Container Terminals to build an integrated logistics platform.
- Early-stage VC firm Lavni Ventures successfully closed its second deep-tech impact fund at its Rs 200 crore target corpus.
- Nykaa and L'Oréal's corporate venture capital fund, BOLD, announced a strategic partnership to jointly invest in emerging Indian beauty and personal care startups.

On the IPO front, there were highly significant movements across the board:
- The National Stock Exchange (NSE) made its massive stock market debut, though the listing was relatively muted with a mere 0.84% premium over its IPO price of Rs 1,785.
- Used-car retailing giant Spinny confidentially pre-filed its draft IPO papers with SEBI, reportedly aiming to raise around Rs 2,500-3,000 crore.
- AceVector (the parent company of Snapdeal and Unicommerce) officially filed its RHP for an IPO featuring a Rs 287 crore fresh issue, after turning free cash flow positive in FY26.

Finally, in secondary market action, Mastercard officially exited its investment in merchant commerce platform Pine Labs, selling its entire 4.31% stake for Rs 933.5 crore through bulk deals.`,
  },
  {
    id: "accel-360one-offload-stake-bluestone-bulk-deals",
    title: "Accel, 360 ONE Offload 4.07% Stake in BlueStone for Rs 513 Cr via Bulk Deals",
    date: "26-09-2026",
    category: "D2C / Startups",
    image: "/images/business-insights/bluestone-bulk-deals.png",
    excerpt: "Venture capital firm Accel and investment firm 360 ONE have sold a combined 4.07% stake in omnichannel jewellery retailer BlueStone for around Rs 513 crore.",
    readTime: "2 min read",
    featured: false,
    content: `In a major secondary transaction, prominent venture capital firm Accel and investment firm 360 ONE have sold a combined 4.07% stake in omnichannel jewelry retailer BlueStone for approximately Rs 513 crore. 

According to BSE data, the bulk and block deals involved Accel India III (Mauritius) offloading 28 lakh shares (a 1.84% stake) and funds managed by 360 ONE selling around 33.98 lakh shares (a 2.23% stake). The shares were sold at a price of Rs 827.60 apiece. Following the transaction, Accel's holding in BlueStone declined from 10.55% to 8.71%.

The shares saw extremely strong demand and were rapidly picked up by a mix of heavy-hitting domestic and overseas institutional investors. Mirae Asset Mutual Fund emerged as a top buyer, acquiring around 20.8 lakh shares. Nippon India Mutual Fund, SBI Life Insurance, and Bajaj Life Insurance each acquired around 9.5 lakh shares. Other institutional buyers included Bandhan Mutual Fund, Goldman Sachs, Citigroup Global Markets Singapore, and the Kuwait Investment Authority. 

This marks the second major stake sale by Accel and 360 ONE in BlueStone this year. Earlier in June, they had sold shares worth around Rs 243 crore alongside IvyCap Ventures.

These secondary sell-offs align with BlueStone’s increasingly robust financial performance. The jewelry retailer recently announced its third consecutive profitable quarter. In Q1 FY27, BlueStone posted a consolidated net profit of Rs 5.96 crore (a dramatic turnaround from a net loss of Rs 34.74 crore in the same quarter the previous year) and saw its total income surge 49% year-on-year to Rs 751.81 crore.`,
  },
  {
    id: "edtech-startup-arivihan-raising-series-a",
    title: "Exclusive: Edtech Startup Arivihan Raising Rs 96 Cr at Rs 570 Cr Valuation",
    date: "26-09-2026",
    category: "EdTech / AI",
    image: "/images/business-insights/arivihan-series-a.jpg",
    excerpt: "AI Edtech startup Arivihan is set to raise Rs 96 crore in a Series A round co-led by existing investors Accel and Prosus at a Rs 570 crore valuation.",
    readTime: "2 min read",
    featured: false,
    content: `Indore-based AI Edtech startup Arivihan is reportedly finalizing a Rs 95.86 crore ($10 million) Series A funding round, co-led by prominent existing investors Accel and Prosus. This marks the two-year-old firm's second major fundraise in the past 15 months.

According to regulatory filings, Arivihan's board has officially approved the issuance of 4,648 Series A CCPS at an issue price of Rs 2,06,248.06 per share. Accel and Prosus are slated to lead the round with equal investments of Rs 47.48 crore each. Several notable angel investors, including Rajesh Sawhney (Founder and CEO of GSF Accelerator) and Gaurav Kapur, are also participating.

This new injection of capital has caused Arivihan's valuation to surge nearly 3.3X, reaching an estimated Rs 570 crore (up from Rs 171 crore during its previous pre-Series A round). Post-allotment, Accel India and Prosus will hold significant stakes of 23.54% and 18.57%, respectively.

Founded in 2024, Arivihan is an AI-powered educational platform that focuses heavily on providing personalized learning experiences for students in tier-II cities and rural areas. The startup offers targeted coaching, rapid doubt-solving, and structured study plans tailored for Class 12, CBSE, and NEET aspirants. 

Arivihan plans to deploy the fresh capital to expand its geographical reach, support working capital requirements, and accelerate its overall growth trajectory. Financially, the startup demonstrated exceptional early traction in FY25, when its revenue jumped nearly 14.8X to Rs 3.14 crore from just Rs 21.29 lakh in FY24.`,
  },
  {
    id: "oziva-spends-246-cr-marketing-for-463-cr-revenue",
    title: "Oziva Spends Rs 246 Cr on Marketing for Rs 463 Cr Revenue in FY26",
    date: "25-09-2026",
    category: "FMCG / Startups",
    image: "/images/business-insights/oziva-fy26-marketing.jpg",
    excerpt: "HUL-owned nutrition and wellness brand Oziva recorded strong 80% revenue growth in FY26, but its losses widened 4.4X due to a massive jump in advertising spend.",
    readTime: "2 min read",
    featured: false,
    content: `Hindustan Unilever-owned plant-based nutrition brand Oziva posted a robust 80% surge in revenue from operations for the fiscal year ending March 2026, reaching Rs 463.4 crore compared to Rs 257.8 crore in FY25. 

However, this aggressive top-line growth came at a massive cost to profitability. According to its RoC filings, Oziva's overall losses widened 4.4X from Rs 4.2 crore in FY25 to Rs 18.5 crore in FY26. 

The primary driver of this loss was a massive spike in customer acquisition and brand-building costs. Oziva's advertising and promotional expenditure more than doubled year-on-year to hit Rs 246.2 crore. To put this in perspective, marketing alone accounted for over 51% of the company's total expenses (which stood at Rs 482 crore). 

The steep rise in costs extended beyond marketing. Cost of materials rose 63% to Rs 116 crore, employee benefit expenses nearly doubled to Rs 45.4 crore, and transportation costs increased 57% to Rs 36.9 crore. Consequently, Oziva's EBITDA margin stood at a negative 3.6%. On a unit level, the startup spent Rs 1.04 to earn a single rupee of operating revenue in FY26.

Notably, months after the close of FY26 (in February), Hindustan Unilever officially acquired the remaining 49% stake in Oziva for Rs 824 crore, converting it into a wholly owned subsidiary. HUL had previously acquired a 51% stake in December 2022. The latest transaction valued Oziva at around Rs 1,682 crore.`,
  },
  {
    id: "k12-techno-services-fresh-esops-20-mn",
    title: "Exclusive: K12 Techno Services Grants Fresh ESOPs Worth $20 Mn",
    date: "25-09-2026",
    category: "EdTech / Startups",
    image: "/images/business-insights/k12-techno-esops.jpg",
    excerpt: "Education services company K12 Techno Services has granted fresh employee stock options worth around Rs 193 crore to its employees, taking its total ESOP pool to $88 million.",
    readTime: "2 min read",
    featured: false,
    content: `Education services firm K12 Techno Services, renowned for operating the popular Orchids International school chain, has significantly expanded its employee wealth-creation program by granting over Rs 190 crore (approximately $20.1 million) worth of fresh Employee Stock Options (ESOPs) under its ESOP Scheme 2026.

According to regulatory filings, the company’s board passed a special resolution to grant 6,16,902 ESOPs at an exercise price of Rs 3,122.68 per option. With this massive new grant, the total value of K12 Techno's ESOP pool has swelled to approximately Rs 838 crore ($88 million).

Founded in 2010, the Bengaluru-based company provides a comprehensive suite of academic, technology, and administrative solutions to schools. While its flagship business remains Orchids The International School, it currently partners with more than 900 schools across India.

The company has been making significant waves in the EdTech and education services sector recently. In July 2026, Vitruvian Partners acquired a nearly 16% stake in K12 Techno Services for roughly Rs 1,159 crore. The transaction, which included both fresh capital and a secondary share purchase (providing a partial exit for Peak XV Partners), valued the company between Rs 7,100 to Rs 7,250 crore. Other major backers include Kedaara Capital, Navneet Learning, Sofina Ventures, Kenro Capital, and Venturi Partners. 

Financially, K12 Techno is on a strong trajectory. The company reported a significant jump in operating income to Rs 523.1 crore in FY26 (up from Rs 391.9 crore in FY25), while sharply narrowing its losses from Rs 57.7 crore to Rs 24.9 crore.`,
  },
  {
    id: "rps-ventures-sells-stake-meesho-900-cr",
    title: "RPS Ventures Sells 0.83% Stake in Meesho for Rs 900 Cr Through Block Deals",
    date: "24-09-2026",
    category: "E-commerce / Finance",
    image: "/images/business-insights/meesho-block-deal.png",
    excerpt: "RPS Ventures offloaded 3.86 crore shares in Meesho for around Rs 900 crore through multiple block deals on the BSE, capitalizing on massive demand from global and domestic institutions.",
    readTime: "2 min read",
    featured: false,
    content: `RPS Ventures, an early investor in e-commerce giant Meesho, has successfully offloaded 3.86 crore shares for approximately Rs 900 crore through multiple massive block deals on the BSE.

According to stock exchange data, RPS Ventures (a fund founded by former SoftBank Vision Fund managing partner Kabir Misra) sold the shares at Rs 233 per share, representing roughly a 0.83% stake in the Bengaluru-based company. Following the transaction, RPS Ventures' holding is estimated to have decreased from 1.12% to around 0.29%.

The secondary transaction saw massive demand from a mix of premier domestic and foreign institutional investors. The Government of Singapore emerged as the absolute largest buyer, acquiring 1.32 crore shares worth approximately Rs 307.5 crore. This was closely followed by Mirae Asset Mutual Fund, which purchased 77.21 lakh shares worth Rs 179.9 crore. Other notable buyers included Societe Generale, BNP Paribas, Fidelity, Citigroup Global Markets, and Morgan Stanley.

This latest move is part of a massive ongoing secondary sell-off by Meesho's early investors taking some chips off the table. Earlier this month, SoftBank sold a 1.73% stake for Rs 1,650.4 crore, while Peak XV Partners, Elevation Capital, and Y Combinator also offloaded major stakes in August.

Financially, Meesho is displaying exceptional momentum. The platform reported a massive 48% year-on-year growth in operating revenue to Rs 3,713 crore in Q1 FY27, while successfully narrowing its net loss by 54% to Rs 133 crore. Following these massive block deals, Meesho's total market capitalization stood at Rs 1,09,341 crore.`,
  },
  {
    id: "ema-enterprise-ai-raises-77m-series-b",
    title: "Enterprise AI Startup Ema Raises $77 Mn in Series B Led by Creaegis",
    date: "24-09-2026",
    category: "Artificial Intelligence",
    image: "/images/business-insights/ema-series-b.jpg",
    excerpt: "Ema, an enterprise AI startup founded by former Google and Coinbase executive Surojit Chatterjee, has raised $77 million in a Series B round.",
    readTime: "2 min read",
    featured: false,
    content: `Enterprise AI startup Ema has officially raised $77 million in a highly anticipated Series B funding round led by Creaegis. The round also saw participation from heavy-hitting existing investors, including Accel, S32, Prosus Ventures, Hitachi Ventures, and Wipro Ventures.

Founded just in 2023 by former Google and Coinbase executive Surojit Chatterjee, Ema is building "AI employees" specifically designed for enterprise functions like human resources, information technology, and finance. According to the company, these AI employees are already deployed across some of the world’s largest organizations, handling millions of complex workflows daily.

This massive new injection of capital brings Ema's total funding to an impressive $140 million. Just earlier this year, in March 2024, the startup had raised a $25 million initial funding round.

The fresh capital will be aggressively deployed to expand Ema's go-to-market operations, accelerate adoption among large global enterprises, and scale its AI platform to cover even more business functions. Chatterjee noted that the company is built on the core thesis that AI agents will fundamentally change how enterprises use software—by actually performing complex tasks rather than simply enabling human employees to perform them.`,
  },
  {
    id: "cardekho-parent-converts-public-company-ipo",
    title: "Exclusive: CarDekho Parent to Convert into Public Company Ahead of IPO",
    date: "22-09-2026",
    category: "IPO / AutoTech",
    image: "/images/business-insights/cardekho-ipo.jpg",
    excerpt: "CarDekho Group is officially converting its parent entity, Girnar Software, into a public company as it gears up for a highly anticipated Rs 3,000 crore IPO.",
    readTime: "2 min read",
    featured: false,
    content: `Jaipur-based CarDekho Group—the automotive powerhouse behind platforms like CarDekho, InsuranceDekho, BikeDekho, and Rupyy—is officially paving the way for its initial public offering (IPO). 

According to regulatory filings, the company's board has passed a special resolution to convert its parent entity from a private limited company (Girnar Software Private Limited) to a public limited company (Girnar Software Limited)—a standard procedural move that directly precedes a public market listing.

Founded in 2008 by Amit Jain and Anurag Jain, the group has evolved into a massive ecosystem spanning auto classifieds, used-car retail, financing, insurance, and mobility. 

Market reports indicate that CarDekho is planning to raise a colossal Rs 3,000 crore through its upcoming IPO (comprising both a fresh issue and an OFS), targeting a valuation in the range of Rs 13,000 to Rs 15,000 crore. The startup has reportedly appointed major bankers including Axis Bank, IIFL, Goldman Sachs, and Nomura to manage the issue.

The group's financials are robust. In its latest available filings (FY25), CarDekho Group's consolidated operating revenue grew 24% YoY to Rs 2,795 crore. Furthermore, its rapidly expanding fleet management business, Carrum (launched in 2024 in partnership with Uber), has deployed over 3,000 vehicles and is operating at an annualized revenue run rate of Rs 300 crore.`,
  },
  {
    id: "auxilo-fy26-revenue-profit-education-nbfc",
    title: "Auxilo Reports Rs 676 Cr Revenue and Rs 117 Cr Profit in FY26",
    date: "22-09-2026",
    category: "EdTech / Finance",
    image: "/images/business-insights/auxilo-fy26.jpg",
    excerpt: "Education-focused NBFC Auxilo reported a 28% YoY growth in FY26, bringing revenue to Rs 676 crore while maintaining stable profitability.",
    readTime: "2 min read",
    featured: false,
    content: `Mumbai-based education-focused NBFC Auxilo has continued its impressive growth momentum, reporting a 28% year-on-year increase in its operating revenue for the fiscal year ended March 2026. After crossing the Rs 500 crore mark in FY25, Auxilo’s revenue reached Rs 676 crore in FY26.

Despite a significant jump in finance and employee costs, the company’s net profit remained largely stable at Rs 117 crore (compared to Rs 112 crore in FY25).

Auxilo specializes in providing education loans to students pursuing higher studies in India and abroad, covering tuition fees, travel, and pre-visa expenses. Unsurprisingly, interest income remained the core engine of the business, generating Rs 610 crore in FY26 (a 28% increase). 

The company's primary expenditures lay in finance costs, which rose 36% to Rs 384.7 crore. Employee benefit expenses also surged 47% to Rs 82.5 crore, reflecting its continued aggressive expansion.

Auxilo, which competes with players like Avanse Financial and Grayquest, has raised over $200 million to date from prominent backers like Tata Capital, ICICI Bank, and Balrampur Chini Mills.`,
  },
  {
    id: "moneyview-ipo-price-band-rs-1092-cr",
    title: "Moneyview Fixes IPO Price Band at Rs 32-34; Eyes Rs 1,092 Cr",
    date: "21-09-2026",
    category: "IPO / FinTech",
    image: "/images/business-insights/moneyview-ipo.png",
    excerpt: "Digital lending platform Moneyview has set its IPO price band, targeting a valuation of nearly Rs 6,000 crore.",
    readTime: "2 min read",
    featured: false,
    content: `Accel and Tiger Global-backed digital lending platform Moneyview has officially fixed the price band for its highly anticipated IPO at Rs 32-34 per share. At the upper end of this band, the company will command an implied market capitalization of nearly Rs 6,000 crore (Rs 5,985 crore).

The IPO is set to open for public subscription on September 24 and close on September 28, with the anchor book opening a day prior. Moneyview is aiming to raise Rs 1,091.6 crore through the issue, which comprises a fresh issue of Rs 750 crore and an Offer For Sale (OFS) of up to 10.04 crore shares.

This finalized structure comes shortly after the startup decided to halve the size of its fresh issue (originally proposed at Rs 1,500 crore in its draft papers). Existing heavy-hitting investors like Accel (which holds the largest stake at 21.89%) and Tiger Global (13.79%), along with founders Puneet Agarwal and Sanjay Aggarwal, will be participating in the OFS.

From the fresh proceeds, Moneyview plans to deploy Rs 325 crore to support loan disbursals under default loss guarantee arrangements, while Rs 250 crore will be injected into its lending subsidiary, Whizdm Finance, to strengthen its capital base.

Financially, Moneyview is entering the public markets from a position of strength. The company reported a 43.3% year-on-year jump in FY26 revenue to Rs 3,351.2 crore, and a profit of Rs 242.7 crore. Growth accelerated further in Q1 FY27, with revenue jumping 50.2% and profit surging a massive 158.8% to Rs 173.8 crore.`,
  },
  {
    id: "disha-curelink-raises-series-a-general-catalyst",
    title: "Disha (Formerly Curelink) Raises Series A Led by General Catalyst",
    date: "21-09-2026",
    category: "HealthTech / Startups",
    image: "/images/business-insights/disha-series-a.png",
    excerpt: "AI-powered health coaching platform Disha has raised Rs 43.88 crore in a Series A round led by General Catalyst.",
    readTime: "2 min read",
    featured: false,
    content: `Disha (formerly known as Curelink), an AI-powered health coaching platform providing personalized diet, fitness, and chronic-care support, has raised Rs 43.88 crore in its Series A funding round. 

The round was led by major global venture firm General Catalyst, which contributed Rs 38.20 crore, alongside participation from existing backer Elevation Capital. This new injection of capital elevates Disha's post-money valuation by 52%, taking it from Rs 190 crore in its previous round to an estimated Rs 288 crore.

The platform is designed to provide 24/7 coaching in Hindi, English, and Hinglish across 15 different chronic conditions. It has scaled impressively, currently claiming over 70 lakh sign-ups, 3 lakh active users, and processing over 1.4 crore messages. 

According to regulatory filings, Disha plans to utilize the fresh capital to further develop and enhance its proprietary AI models and technology infrastructure. It also plans to expand business operations and strengthen its capital base.

Following this allotment, General Catalyst holds a 13.33% stake, while Elevation Capital holds 9.96%. Founders Aman Singla and Divyansh Jain retain the largest stakes at 31.10% each. Prominent angel investors on the cap table include Paytm's Vijay Shekhar Sharma and ShareChat's Ankush Sachdeva. 

Financially, Disha doubled its revenue to Rs 4.91 crore in FY25, while simultaneously narrowing its losses by 22.5% to Rs 4.45 crore.`,
  },
  {
    id: "curefoods-fy26-revenue-loss-cloud-kitchen",
    title: "Curefoods Reports Rs 916 Cr Revenue and Rs 192 Cr Loss in FY26",
    date: "19-09-2026",
    category: "FoodTech / Startups",
    image: "/images/business-insights/curefoods-fy26.jpg",
    excerpt: "Cloud kitchen company Curefoods saw its revenue grow 23% to Rs 916 crore in FY26, but the growth came with a wider net loss of Rs 192 crore.",
    readTime: "2 min read",
    featured: false,
    content: `Ankit Nagori-led cloud kitchen startup Curefoods saw its operating revenue jump 23% to Rs 916 crore in FY26, up from Rs 745.8 crore in FY25. However, this topline growth came alongside a wider net loss of Rs 192.2 crore (up 13% from Rs 170 crore in the previous fiscal year).

Curefoods operates a multi-brand portfolio including EatFit, Sharief Bhai Biryani, CakeZone, Nomad Pizza, and Frozen Bottle, managing 281 cloud kitchens, 99 kiosks, and 122 restaurants. 

While its overall net loss widened, largely due to higher depreciation and finance costs, the company did see improvements on the operating front. Curefoods narrowed its EBITDA loss to around Rs 69.3 crore (from Rs 86 crore in FY25) and improved its EBITDA margin to negative 7.6%. Unit economics also slightly improved, with the company spending Rs 1.23 to earn a rupee of operating revenue, compared with Rs 1.27 in FY25.

Notably, the company recently put its Rs 800 crore IPO plans on hold amid volatile market conditions, making its path to sustainable profitability a key focus for investors moving forward.`,
  },
  {
    id: "weekly-funding-report-sep-14-19-2026",
    title: "Weekly Funding Report: Indian Startups Raise $61.8M [Sep 14 - Sep 19]",
    date: "19-09-2026",
    category: "Funding / Startups",
    image: "/images/business-insights/funding-sep14-19.png",
    excerpt: "Indian startups raised $61.8 million across 17 deals this week, marking a sharp 82% drop compared to the previous week's funding volume.",
    readTime: "2 min read",
    featured: false,
    content: `Startup funding in India experienced a sharp pullback this week (Sep 14 - Sep 19), with 17 Indian startups raising a collective $61.8 million across one growth-stage deal, 14 early-stage deals, and two undisclosed rounds. This represents a steep 82% drop from the $356.8 million raised across 23 deals in the previous week.

The single growth-stage deal accounted for the bulk of the week's capital: Bengaluru-based AI interactive content startup Flam secured a massive $40 million Series B round led by QED Investors, with high-profile participation from Shah Rukh Khan and existing investors.

Early-stage deals brought in $21.8 million across 14 transactions, led by deeptech and semiconductor investments. Notable early-stage rounds included AI-native semiconductor verification startup VerifAIX ($5 million) and beauty quick-commerce startup Firi ($3 million). E-commerce remained the most active sector in terms of deal volume, recording eight transactions. 

Geographically, Bengaluru reclaimed the top spot with seven deals, followed closely by Delhi-NCR with six. The week also witnessed 15 key executive appointments and one M&A deal, with Unstop acquiring talent assessment platform PerspectAI.`,
  },
  {
    id: "rebel-foods-fy26-revenue-losses-narrow",
    title: "Rebel Foods Reports Rs 1,952 Cr Revenue in FY26, Losses Narrow 16%",
    date: "18-09-2026",
    category: "FoodTech / Startups",
    image: "/images/business-insights/rebel-foods.jpg",
    excerpt: "Cloud kitchen company Rebel Foods improved its financial performance in FY26 as revenue growth accelerated to Rs 1,952 crore and losses narrowed 16%.",
    readTime: "2 min read",
    featured: false,
    content: `Cloud kitchen giant Rebel Foods significantly improved its financial performance in FY26, with revenue growth accelerating and net losses narrowing by 16%.

According to its consolidated financial statements filed with the Registrar of Companies (RoC), Rebel Foods' operating revenue rose 21% year-on-year, growing to Rs 1,951.6 crore in FY26 from Rs 1,617.4 crore in FY25. Revenue from the sale of goods, generated through its massive portfolio of cloud kitchen brands like Faasos, Behrouz Biryani, The Good Bowl, LunchBox, and Oven Story Pizza, contributed nearly 97% of its operating revenue.

India remained the company's largest market, contributing 85.5% of its operating revenue, though international revenue showed impressive growth, surging 39% to Rs 283.8 crore.

On the expenditure front, cost of materials remained the largest expense (accounting for 35% of total expenditure). However, because revenue grew faster than its overall expenses, the company successfully reduced its net loss to Rs 281.8 crore from Rs 336.6 crore in FY25. The company's EBITDA margin also improved to a negative 5.4%. 

On a unit economic level, Rebel Foods spent Rs 1.16 to earn one rupee of operating revenue, an improvement from Rs 1.23 in the previous fiscal year.`,
  },
  {
    id: "nse-raises-6746cr-anchor-investors-ipo",
    title: "NSE Raises Rs 6,746 Cr from Anchor Investors Ahead of Blockbuster IPO",
    date: "18-09-2026",
    category: "IPO / Finance",
    image: "/images/business-insights/nse-ipo.jpg",
    excerpt: "The National Stock Exchange (NSE) has mopped up Rs 6,746 crore from massive anchor investors including LIC and ADIA ahead of its highly anticipated IPO.",
    readTime: "2 min read",
    featured: false,
    content: `The National Stock Exchange (NSE) has successfully raised Rs 6,746 crore from a massive lineup of anchor investors ahead of its highly anticipated initial public offering (IPO), which officially opened for public subscription today.

The exchange allotted 3.78 crore equity shares to 189 anchor investors at Rs 1,785 per share—the upper end of its IPO price band. The anchor book saw massive participation from both domestic and global institutional titans. LIC emerged as the largest single anchor investor, picking up shares worth around Rs 400 crore. Other major global participants included Norway's Government Pension Fund Global, Abu Dhabi Investment Authority (ADIA), GIC Singapore, and Fidelity.

Overall, Foreign Portfolio Investors (FPIs) accounted for nearly 43% of the anchor book (investing Rs 2,883 crore), while domestic investors contributed 53% (Rs 3,588 crore). 

Demand was completely off the charts. The anchor book reportedly attracted bids worth nearly Rs 1.2 lakh crore—approximately 20 times the amount actually allocated to anchor investors.

NSE has set a price band of Rs 1,700-1,785 per share for the IPO. The issue is entirely an Offer For Sale (OFS), meaning existing shareholders will liquidate their holdings, and the exchange itself will not receive fresh capital. The NSE is looking to raise a staggering total of Rs 22,569 crore through this IPO, cementing it as one of India's largest public issues in history.`,
  },
  {
    id: "rentomojo-ipo-debut-premium",
    title: "RentoMojo Makes Stock Market Debut at 19% Premium",
    date: "17-09-2026",
    category: "IPO / Retail",
    image: "/images/business-insights/rentomojo-ipo.png",
    excerpt: "Furniture and appliance rental platform RentoMojo had a stellar public market debut, listing at a nearly 19% premium following heavy investor demand.",
    readTime: "2 min read",
    featured: false,
    content: `Furniture and appliance rental platform RentoMojo made its highly anticipated stock market debut on Thursday, September 17, with its shares listing at a nearly 19% premium over the IPO issue price.

The company's shares opened at Rs 482.45 on the NSE (a 19.42% premium over the issue price of Rs 404) and Rs 480 on the BSE. This massive listing pop comes on the heels of phenomenal investor demand for RentoMojo's Rs 1,256 crore IPO, which was subscribed a staggering 72.87 times overall. The Qualified Institutional Buyers (QIBs) portion alone received bids worth around 177.3 times the shares on offer.

The IPO issue comprised a fresh issue of Rs 150 crore and a massive offer for sale (OFS) worth around Rs 1,106 crore, providing significant liquidity for early backers. Several early RentoMojo investors are set to generate astronomical returns, with some expected to clock up to 152X returns on their OFS.

The Bengaluru-based company is India's first furniture rental platform to hit the public markets. On the financial front, RentoMojo has displayed exceptional growth leading up to its IPO—revenue from operations grew 45.5% year-on-year to Rs 387 crore in FY26, while its profit after tax jumped a massive 142% to Rs 104.2 crore. 

Following its debut, RentoMojo's total market capitalization stood at Rs 5,250 crore.`,
  },
  {
    id: "yulu-series-c-funding-breakup",
    title: "Inside Yulu’s Series C: Funding Breakup, Valuation, and Cap Table",
    date: "17-09-2026",
    category: "Mobility / Startups",
    image: "/images/business-insights/yulu-series-c.png",
    excerpt: "Electric mobility-as-a-service platform Yulu raised $93 million in a mix of debt and equity to quadruple its active EV fleet.",
    readTime: "2 min read",
    featured: false,
    content: `Electric mobility-as-a-service (MaaS) platform Yulu recently secured a massive $93 million in its Series C round, utilizing a strategic mix of debt and equity financing.

According to the latest regulatory filings, the round comprised $63 million in equity led by GEF Capital Partners, alongside participation from One Planet Partners, and an additional $30 million in debt. GEF Capital Partners led the equity portion with an investment of Rs 456 crore, while One Planet Partners infused the remaining Rs 91 crore.

Yulu plans to deploy this fresh capital war chest to massively scale its operations. The company aims to quadruple its active fleet to a staggering 200,000 electric vehicles over the next two years, expand into new urban mobility use cases, and fortify its financials ahead of potential public market listing plans. 

Following the latest allotment, Yulu’s post-money valuation stands at an estimated $180–$200 million. GEF Capital Partners now holds a commanding 31.29% stake in Yulu, followed by automotive giants Magna International Inc. at 14.38% and Bajaj Auto at 12.38%. Yulu's co-founders collectively retain a healthy 22.25% stake in the company.

Financially, Yulu has shown impressive scale. In its latest available FY25 filings, the company's operating revenue jumped 98% to Rs 237.4 Crore, while simultaneously narrowing its net loss by 12%.`,
  },
  {
    id: "phonepe-crosses-11bn-upi-transactions-august",
    title: "PhonePe Crosses 11 Bn Monthly UPI Transactions; G-Pay Nears 8 Bn",
    date: "16-09-2026",
    category: "FinTech",
    image: "/images/business-insights/upi-august.png",
    excerpt: "PhonePe and Google Pay continue their absolute dominance over the UPI ecosystem, commanding nearly 78% of the total transaction volume in August.",
    readTime: "3 min read",
    featured: false,
    content: `PhonePe has crossed a massive milestone, recording 11.19 billion monthly Unified Payments Interface (UPI) transactions in August, according to the latest data released by the National Payments Corporation of India (NPCI). 

The Walmart-backed platform accounted for an incredible 45.64% of total UPI transaction volume and processed transactions worth Rs 14.26 lakh crore (holding a 47.82% share of the total UPI transaction value).

Google Pay maintained a strong hold on the second spot with 7.91 billion UPI transactions, processing Rs 10.07 lakh crore in value. Paytm remained the third-largest UPI player with 1.97 billion transactions, accounting for 8.03% of UPI transaction volume.

The data reveals a stark duopoly in the Indian digital payments space. Together, PhonePe and Google Pay accounted for 77.90% of the total UPI transaction volume and 81.60% of the transaction value in August. When factoring in Paytm, the top three players controlled nearly 86% of all UPI volume.

Other notable players included Navi, which retained fourth place with over 1 billion transactions, and Flipkart-backed super.money, which recorded 421.87 million transactions.

Crucially, the upcoming MDR framework (effective October 15) could open a significant revenue stream for these massive UPI apps. Select P2M transactions above Rs 2,000 will attract a 0.4% MDR (capped at Rs 300), which will be shared among participants across the UPI ecosystem.`,
  },
  {
    id: "bluestone-appoints-cardekho-ceo-amit-jain",
    title: "BlueStone Appoints CarDekho CEO Amit Jain as Non-Executive Independent Director",
    date: "16-09-2026",
    category: "Retail / Appointments",
    image: "/images/business-insights/bluestone-amit-jain.png",
    excerpt: "Jewellery retailer BlueStone has appointed Amit Jain, co-founder and CEO of CarDekho Group, to its board ahead of its continued nationwide expansion.",
    readTime: "2 min read",
    featured: false,
    content: `Jewellery retailer BlueStone has officially appointed Amit Jain, co-founder and CEO of CarDekho Group, as a Non-Executive Non-Independent Director on its board, effective September 14, 2026. The appointment was ratified at the company's 15th Annual General Meeting (AGM) and sees Jain replacing Sameer Dileep Nath, who recently retired by rotation.

Founded in 2011, BlueStone has steadily expanded its footprint across India. Positioning itself as India's second-largest digital-first omnichannel jewelry brand, it added 12 new physical stores during Q1 FY27, bringing its total network to 352 stores across 139 cities. Impressively, nearly half of its stores are located in Tier II and Tier III markets, reflecting strong regional demand.

Financially, BlueStone is showing strong momentum. In Q1 FY27, the company's operating revenue surged 49% year-on-year to Rs 737 Crore. More importantly, the company swung to profitability, recording a net profit of Rs 6 Crore compared to a loss of Rs 35 Crore in the same quarter the previous year.

BlueStone continues to aggressively compete in India's highly lucrative organized jewelry market against heavyweights like CaratLane, Tanishq, Kalyan Jewellers, and Senco Gold.`,
  },
  {
    id: "govt-no-charges-upi-rupay-2000",
    title: "Govt Specifies No Charges on UPI, RuPay Debit Card Payments Up to Rs 2,000",
    date: "15-09-2026",
    category: "FinTech / Policy",
    image: "/images/business-insights/upi-rupay.png",
    excerpt: "The Finance Ministry has officially notified that banks and payment providers cannot impose charges on UPI and RuPay transactions up to Rs 2,000.",
    readTime: "2 min read",
    featured: false,
    content: `The Indian government has officially specified that banks and payment system providers cannot impose any charges on Unified Payments Interface (UPI) transactions of up to Rs 2,000 or on payments made using RuPay-powered debit cards. 

In a notification issued on Monday, the Finance Ministry stated that “no bank or system provider shall impose, whether directly or indirectly, any charge” on individuals making or receiving electronic payments through these specified modes. Both UPI and RuPay are managed by the National Payments Corporation of India (NPCI).

Crucially, for UPI transactions above Rs 2,000, the notification does not specify a no-charge provision. This strategic omission leaves the door open for a Merchant Discount Rate (MDR) to potentially be introduced on higher-value UPI transactions in the future.

This notification follows the Taxation and Other Laws (Amendment) Act, 2026, passed in August, which amended the Payment and Settlement Systems Act to empower the Centre to specify charge-free electronic payment modes. The amendment had sparked intense discussions around a possible MDR framework for UPI. The government previously clarified that any proposed MDR would be strictly limited to certain merchant transactions, ensuring that person-to-person (P2P) UPI payments will continue to remain completely free for everyday users.`,
  },
  {
    id: "flam-ai-raises-40mn-series-b",
    title: "AI Interactive Content Startup Flam Raises $40 Mn Led by QED Investors",
    date: "15-09-2026",
    category: "Artificial Intelligence",
    image: "/images/business-insights/flam-ai.png",
    excerpt: "Bengaluru-based AI startup Flam raises $40 million in Series B to scale its interactive 3D content and AI Visual Agents globally.",
    readTime: "2 min read",
    featured: false,
    content: `Bengaluru-based AI interactive content company Flam has raised $40 million in its Series B funding round. The round was led by QED Investors, with participation from Claypond Capital, Martin Chavez, Olivier Pomel, Venky Harinarayan, and Bollywood actor Shah Rukh Khan, alongside existing investors RTP Global and Dovetail.

Founded in 2021 by Shourya Agarwal, Malhar Patil, and Amit Gaiki, Flam develops AI-powered interactive content for enterprises. The company's technology is used across marketing, product visualization, learning and development, and customer support. Flam claims to have onboarded more than 100 enterprise customers globally over the past six quarters, including massive names like Google, Reliance, and Hyundai.

The fresh capital will be deployed to expand R&D across its AI models, broaden its product suite, and scale enterprise sales globally. Flam currently holds over 15 patents for its specialized AI and 3D rendering technologies.

The company offers impressive core formats, including 'Flicks' (interactive videos that dynamically switch elements without buffering), 'Airboards' (high-fidelity 3D content streamed directly through a camera interface in 300 milliseconds without an app), and 'Visual Agents' (human-like avatars built on a 26-billion-parameter LLM designed to conduct conversations and take agentic actions in under two seconds).`,
  },
  {
    id: "kissht-onemi-eyes-fresh-fundraise-post-ipo",
    title: "Kissht Parent OnEMI Eyes Fresh Fundraise Months After Rs 926 Cr IPO",
    date: "14-09-2026",
    category: "FinTech",
    image: "/images/business-insights/kissht.png",
    excerpt: "Just four months after a successful Rs 926 crore IPO, digital lending platform Kissht is already considering another major fundraise.",
    readTime: "2 min read",
    featured: false,
    content: `OnEMI Technology Solutions, the parent company of the prominent digital lending platform Kissht, is actively considering another fundraise—just four months after making a highly successful stock market debut in May. 

The company's board is scheduled to meet on September 17 to officially evaluate raising funds through equity shares, warrants, convertible instruments, or other eligible securities. The proposed fundraise could be executed through a preferential issue or private placement, subject to regulatory and shareholder approvals. While the exact size of the proposed fundraise was not immediately disclosed, it signals aggressive expansion plans.

This development follows OnEMI's massive Rs 926 crore initial public offering earlier this year, which comprised a fresh issue of Rs 850 crore. 

Financially, Kissht continues to demonstrate strong growth. The company's operating revenue surged 45% year-on-year to Rs 670 crore in Q1 FY27, while profit rose 58% to Rs 95 crore. Crucially, its assets under management (AUM) increased by 61% YoY to reach Rs 8,001 crore. Following its listing, the stock has surged over 72%, giving the company an impressive market capitalization of Rs 5,830 crore.`,
  },
  {
    id: "furnishka-pre-series-a-physicswallah",
    title: "Exclusive: PhysicsWallah Founders, Udaan’s Sujeet Kumar to Back Furnishka’s Fresh Fundraise",
    date: "14-09-2026",
    category: "Startups / Retail",
    image: "/images/business-insights/furnishka.jpg",
    excerpt: "Omnichannel furniture startup Furnishka is raising Rs 26.8 crore in an extended pre-Series A round, backed by PhysicsWallah and Udaan founders.",
    readTime: "2 min read",
    featured: false,
    content: `Furniture startup Furnishka is raising Rs 26.8 crore in an extended pre-Series A round, drawing investment from several high-profile founders in the Indian ecosystem. According to regulatory filings, investors include PhysicsWallah founders Alakh Pandey and Prateek Boob, alongside Udaan co-founder Sujeet Kumar.

The Bengaluru-based company has issued preference shares at an issue price of Rs 84,157 per share. The round saw participation from a mix of institutional and angel investors, including Beenext Asia, Bhaarath Sang, Onyx InVen, and prominent individuals like Amit Jain and Manish Dugar. 

Based on the issue price, Furnishka's post-money valuation is estimated at around Rs 230 crore. This latest capital injection brings the startup's total funds raised to Rs 70 crore. The company had previously raised Rs 27 crore in October 2024 in a round led by IndiaQuotient.

Founded in 2023 by Ganesh Pawar, Furnishka operates an omnichannel furniture retail business, combining direct online sales with large-format offline stores. The company focuses heavily on supply-chain efficiencies and customization across living room, dining room, and bedroom categories.`,
  },
  {
    id: "flipkart-minutes-4x-growth-150-cities",
    title: "Flipkart Minutes Clocks 4X Growth in Two Years, Expands to 150+ Cities",
    date: "11-09-2026",
    category: "Quick Commerce",
    image: "/images/business-insights/flipkart-minutes.png",
    excerpt: "Flipkart's quick commerce platform, Flipkart Minutes, has expanded to nearly 1,200 micro-fulfillment centers and is seeing massive traction in Tier-II cities.",
    readTime: "2 min read",
    featured: false,
    content: `Flipkart's quick commerce platform, Flipkart Minutes, has officially completed two years of operations, reporting a staggering 4X year-on-year growth. Since its launch in August 2024, the platform has aggressively expanded to nearly 1,200 micro-fulfillment centers across more than 150 cities in India.

The platform is boasting impressive retention metrics, noting that around 60% of its customers return to shop on Flipkart Minutes. While metros drive significant volume, the platform's real breakout success has been in Tier-II and smaller cities, where its customer base has exploded by nearly 25X year-on-year. Cities like Ambala, Bhagalpur, Durgapur, Roorkee, and Salem are showing massive demand for products beyond basic daily essentials, including Korean noodles, premium skincare, and ready-to-eat meals.

Gen Z has also emerged as a massive growth engine for the platform. This demographic's customer base increased nearly 5X year-on-year over the past 12 months, accounting for more than 45% of orders across beauty, electronics, gaming, wearables, and health products.

Kunal Gupta, Senior VP and Head of Flipkart Minutes, noted that the platform has rapidly evolved beyond daily groceries. Gourmet and specialty grocery segments have grown 8X, while men's grooming and pet food have surged. Highlighting the scale of quick commerce, the platform's largest single order to date was worth Rs 6 lakh, comprising five premium smartphones.`,
  },
  {
    id: "popo-global-pizza-bakery-raises-532cr",
    title: "The Pizza Bakery Operator Popo Global Raises Rs 532 Cr from Artal Asia",
    date: "11-09-2026",
    category: "F&B / Restaurants",
    image: "/images/business-insights/pizza-bakery.png",
    excerpt: "Bengaluru-based restaurant company Popo Global, the operator behind The Pizza Bakery and Paris Panini, has raised Rs 532 crore to aggressively expand its company-owned outlets.",
    readTime: "2 min read",
    featured: false,
    content: `Bengaluru-based restaurant company Popo Global, which operates popular F&B brands The Pizza Bakery, Paris Panini, and Smash Guys, has successfully raised Rs 532 crore (roughly $56 million) from investment firm Artal Asia. 

The company plans to deploy the fresh capital to aggressively expand its restaurant footprint across India and scale its diverse portfolio of food and beverage brands. Unlike many competitors that rely heavily on a franchise-led model, Popo Global deliberately operates its restaurants directly. This strategy allows the founders to retain tight control over quality, customer experience, and operations across all outlets.

Founded by brothers Abhijit Gupta and Nikhil Gupta, Popo Global started its journey with The Pizza Bakery in Bengaluru in 2017. Following its success, the company expanded its brand presence by incubating and acquiring Paris Panini and Smash Guys, building a strong portfolio of company-owned outlets across the casual dining and quick-service restaurant segments.

The company has maintained strong financial discipline alongside its growth. Popo Global reported impressive revenue of around Rs 175 crore in FY25 and remained profitable during the year. This massive capital infusion from Artal Asia will serve as the war chest for the company's next phase of nationwide expansion.`,
  },
  {
    id: "swish-10-min-food-delivery-24mn",
    title: "10-Minute Food Delivery Startup Swish Raises $24 Mn Led by Bertelsmann",
    date: "10-09-2026",
    category: "FoodTech",
    image: "/images/business-insights/swish-delivery.jpg",
    excerpt: "Quick food delivery startup Swish has raised $24 million led by Bertelsmann India Investments to expand its 10-minute delivery model and cloud kitchen network.",
    readTime: "2 min read",
    featured: false,
    content: `Quick food delivery startup Swish has successfully raised $24 million in a fresh funding round led by Bertelsmann India Investments (BII). The round also saw participation from existing investors Accel, Bain Capital Ventures, and Hara Global.

Founded by Aniket Shah, Ujjwal Sukheja, and Saran S, Swish operates a specialized network of neighborhood cloud kitchens that prepare and deliver fresh food within just 10 minutes. 

The startup currently operates across Bengaluru, Gurugram, Noida, Delhi, and Ghaziabad. According to the company, monthly orders have officially crossed 1 million, with order volume tripling since March 2026. Its menu has aggressively expanded to over 250 SKUs spanning 20 food categories, with lunch and dinner now accounting for a larger share of orders than late-night snacks.

The fresh capital will be deployed to expand Swish's dense kitchen network, strengthen its supply chain infrastructure, and aggressively enter more cities. The company has set an ambitious target of operating more than 1,000 kitchens over the next five years. Swish currently claims that over 80% of its orders are delivered within 15 minutes. 

With this round, Swish's post-money valuation sits at an estimated $175 million. The 10-minute food delivery segment is rapidly heating up in India, with Swish competing directly against new hyper-fast offerings like Blinkit's Bistro, Zepto Cafe, and Swiggy's Bolt.`,
  },
  {
    id: "mesa-school-series-a-100cr",
    title: "Mesa School Set to Raise Rs 100 Cr in Series A; Co-Founder May Sell 2.9% Stake",
    date: "10-09-2026",
    category: "EdTech",
    image: "/images/business-insights/mesa-school.jpg",
    excerpt: "New-age business school Mesa is set to raise Rs 100 crore in Series A funding, combining equity and venture debt to expand its startup leadership and AI programs.",
    readTime: "2 min read",
    featured: false,
    content: `Bengaluru-based new-age business school Mesa School of Business is set to raise around Rs 100 crore in a Series A funding round. 

According to sources, the round is structured with approximately Rs 84 crore coming in equity and the remaining Rs 16 crore arriving through venture debt. Alongside the primary fundraise, co-founder Varun Limaye is reportedly looking to sell around a 2.9% stake for approximately Rs 3 crore in a secondary transaction to existing investors looking to increase their ownership.

Founded by Ankit Kumar and Varun Limaye, Mesa had previously raised around Rs 34 crore ($4 million) in a Seed round in April 2023 led by Elevation Capital. That round saw backing from major founders, including CRED's Kunal Shah, Meesho's Vidit Aatrey, and Urban Company's Abhiraj Bhal.

The proposed Series A comes as Mesa aggressively expands its curriculum offerings across startup leadership, entrepreneurship, product management, and AI. The company currently runs three distinct programs catering to different learner segments, including fresh graduates and MBA candidates. Over the past year, Mesa has recorded roughly 2.5X growth in annual revenue and student enrollments.

Mesa operates in the rapidly emerging new-age business education segment in India, directly competing with platforms like Masters' Union, Altera Institute, and Scaler, which combine traditional business education with heavy exposure to technology, product building, and the startup ecosystem.`,
  },
  {
    id: "consumer-fintech-bet-better-capital",
    title: "The Consumer Fintech Bet: Why India Was Never One Market",
    date: "09-09-2026",
    category: "Venture Capital",
    image: "/images/business-insights/consumer-fintech.jpg",
    excerpt: "Better Capital unpacks its consumer fintech thesis, explaining why the massive Indian market must be treated as a collection of hyper-specific micro-segments.",
    readTime: "3 min read",
    featured: false,
    content: `In the third installment of his investment reflection series, Better Capital's Vaibhav Domkundwar explores the core thesis that guided their bets in the consumer fintech space: India is not a single, homogeneous market. 

When discussing the Indian consumer, there's often a tendency to treat the population as a monolith of hundreds of millions. Better Capital's approach was the exact opposite. They view India as a collection of distinctly different consumer segments—each tens of millions strong—with vastly different behaviors, incomes, and aspirations. 

A gig worker's financial needs differ drastically from a young salaried professional, an NRI, or a crypto investor. Consequently, Better Capital reasoned that the financial experiences built for these users should not look the same. This philosophy led to targeted investments in highly specialized platforms. They backed Wint Wealth for retail fixed-income investors, Gullak for modern gold savings, Mudrex for crypto enthusiasts, and SBNRI specifically for the unique regulatory and repatriation needs of non-resident Indians. 

Now, with the advent of AI, Domkundwar argues this personalization can go even further. Their latest investment, Smooth Money, acts as an AI-powered personal financial companion for Gen Z, adapting to their specific lifestyles rather than forcing them into traditional saving frameworks. Moving forward, the true winners in Indian fintech will be those who abandon the "one-size-fits-all" approach and build hyper-specific, AI-driven experiences for distinct consumer segments.`,
  },
  {
    id: "kuku-fm-ipo-ai-team",
    title: "Kuku to Build 1,000-Member AI Team Ahead of Rs 3,500 Cr IPO",
    date: "09-09-2026",
    category: "Media & Entertainment",
    image: "/images/business-insights/kuku-ai.jpg",
    excerpt: "Audio platform Kuku FM is building a massive AI-led content production unit in Mumbai to scale its microdrama business globally and slash production costs ahead of a planned $1.8 billion IPO.",
    readTime: "2 min read",
    featured: false,
    content: `Kuku Technologies, the parent company of the popular vernacular audio platform Kuku FM, is undertaking a massive expansion of its artificial intelligence capabilities as it prepares for the public markets. 

The company is currently building a 1,000-member AI-led content production unit in Mumbai. The primary goal of this new division is to aggressively scale its microdrama business globally. Kuku has already hired nearly 200 people for this unit and expects to reach the 1,000-employee mark by the end of the current financial year. The team includes writers, filmmakers, and AI engineers working collaboratively—writers develop stories, filmmakers manage visual direction, and engineers build AI systems to ensure narrative continuity.

This strategic pivot towards AI-native content generation comes as Kuku has confidentially filed draft IPO papers with SEBI. The company is aiming for a massive public issue of up to Rs 3,500 crore, targeting a valuation of around $1.8 billion.

The economic rationale behind the AI push is compelling. Kuku expects its AI-native production to drastically cut microdrama creation costs to 30-50% of what it currently costs in China (where the microdrama trend originated). Production could cost under $100 per minute. Furthermore, AI tools allow a single creator to produce around 20 minutes of usable video daily, a massive leap from the one-minute output of traditional shoots.`,
  },
  {
    id: "fintech-infrastructure-bet-better-capital",
    title: "The Fintech Infrastructure Bet: Why the Real Opportunity Was Underneath",
    date: "08-09-2026",
    category: "Venture Capital",
    image: "/images/business-insights/fintech-infra.jpg",
    excerpt: "Better Capital's Vaibhav Domkundwar explores how the true value in India's fintech boom lies in the infrastructure layer powering new consumer experiences.",
    readTime: "2 min read",
    featured: false,
    content: `Following their early bets on consumer-facing neobanks, early-stage fund Better Capital quickly realized that the real structural opportunity in Indian fintech lay one layer deeper: the infrastructure. 

If India was going to build a new generation of financial services for hundreds of millions of smartphone-connected users, someone had to solve the massive underlying complexity. How do fintechs connect with banks? How are products issued and managed? How is regulatory compliance seamlessly integrated?

Whether it was neobanking, new-age credit cards, app-based lending, or wealth management, there was almost always a sophisticated infrastructure layer making the product possible. This thesis has played out incredibly well for Better Capital, with investments in companies like M2P (powering some of the largest fintech experiences globally), Upswing (enabling embedded fixed deposits and bonds), and Hyperface (building deeply integrated credit card experiences for brands).

The last seven years have reinforced a simple truth in financial services: the more regulated and operationally complex the product, the more valuable the underlying infrastructure becomes. Furthermore, infrastructure built to handle the intense scale and complexity of the Indian market is increasingly proving that it can successfully travel and scale globally.`,
  },
  {
    id: "blissclub-series-b-cap-table",
    title: "Blissclub Founder’s Stake Slips Below 40% After Series B; Meesho’s Vidit Aatrey Holds 6.94%",
    date: "08-09-2026",
    category: "D2C Brands",
    image: "/images/business-insights/blissclub.jpg",
    excerpt: "D2C athleisure brand Blissclub recently raised Rs 160 crore in a Series B round led by Singularity AMC, pushing its valuation to around Rs 860 crore.",
    readTime: "2 min read",
    featured: false,
    content: `D2C athleisure brand BlissClub recently raised Rs 160 crore ($16.8 million) in a Series B round led by Singularity AMC. The funding comes amid continued investor interest in India's D2C apparel and sportswear space. 

According to regulatory filings, BlissClub's board approved the issuance of 69,247 Series B CCPS at an issue price of Rs 24,503.3 per share. Singularity AMC emerged as the largest investor with an investment of Rs 70 crore, followed closely by Meesho CEO Vidit Aatrey with Rs 50 crore. Existing investors Elevation Capital and Eight Roads Ventures also participated.

The fresh capital has pushed BlissClub's valuation up 62% to an estimated Rs 860 crore ($91 million), up from Rs 532 crore during its Series A round. However, following the latest allotment, the founders' combined stake has fallen below 40%. Co-founder Minu Margeret remains the largest shareholder with a 37.03% stake. Elevation Capital holds a 22.19% stake, Eight Roads Ventures at 14.24%, Singularity AMC at 8.14%, and Vidit Aatrey at 6.94%.

Founded in 2020, BlissClub started with technical activewear for Indian women and has aggressively expanded into an omnichannel business with over 40 retail stores and a newly launched menswear line. The fresh capital will be heavily deployed to scale its offline retail presence and expand into new product categories.`,
  },
  {
    id: "herspace-secures-40mn",
    title: "HerSpace Secures $40 Mn from Existing Investor Gray Matters Capital",
    date: "07-09-2026",
    category: "PropTech",
    image: "/images/business-insights/herspace.jpg",
    excerpt: "Workforce accommodation startup HerSpace has secured a $40 million commitment to aggressively expand its affordable employee housing across key manufacturing hubs.",
    readTime: "2 min read",
    featured: false,
    content: `Bengaluru-based workforce accommodation startup HerSpace Manufacturing has secured a massive fresh capital commitment of $40 million from existing investor Gray Matters Capital (GMC). 

This latest injection takes the total capital committed by GMC to $50 million. The capital will be deployed aggressively over the next 30 months through a strategic mix of debt, quasi-equity, and equity. 

Founded in 2023 by Bob Pattillo and Puneeth Thimmegowda, HerSpace provides critically needed leased accommodation for industrial workers. The startup funds, designs, builds, and operates highly compliant workforce housing facilities. The company will use the fresh funds to expand its affordable employee housing offerings across major manufacturing hubs, including Greater Bengaluru, Hosur, Chennai, and Andhra Pradesh. 

HerSpace currently has more than 950 modular beds delivered and fully operational, with over 10,000 beds currently in the pipeline. This massive expansion comes at a crucial time; a recent NITI Aayog report highlighted that inadequate housing near industrial hubs is a major constraint for worker migration, retention, and overall productivity, particularly for women workers in the rapidly growing manufacturing sector.`,
  },
  {
    id: "neobank-bet-better-capital",
    title: "The Neobank Bet: What Backing Digital Banks in India Actually Taught Us",
    date: "07-09-2026",
    category: "Venture Capital",
    image: "/images/business-insights/neobanks.jpg",
    excerpt: "Better Capital reflects on their early bets on Indian neobanks, the massive structural constraints of banking licenses, and how Slice finally broke the ceiling.",
    readTime: "3 min read",
    featured: false,
    content: `A core part of how early-stage investors operate is identifying a microtrend early, building conviction, and backing multiple companies before the trend becomes obvious. For Better Capital, the very first microtrend they bet on was Indian neobanks.

Back in 2018/19, "neobank" wasn't even a recognized term in India. However, the foundational ingredients were finally in place: a smartphone-first, data-connected, and UPI-led population was ready for a genuinely modern banking experience. A wave of startups began building tailored solutions—neobanks for Gen Z, NRIs, and SMBs. 

While consumer adoption was incredibly strong, the next several years revealed a massive structural constraint: you cannot easily get a banking license in India. Without a license, delivering a true full-stack customer experience was nearly impossible. Neobanks had to depend entirely on traditional bank partnerships, which caused severe delays across product launches and hampered their ability to control the core experience.

The path to the ultimate vision kept hitting the same ceiling, until Slice finally broke through. By aggressively acquiring a bank and becoming a full-stack neobank, Slice unlocked the vision the ecosystem had held onto for years. Today, Slice is one of the top credit card issuers in the country, posting a PAT of around Rs 46 crore in Q1 FY27—proving that identifying a shift early and staying patient can completely redefine a category.`,
  },
  {
    id: "ultrahuman-raises-70mn",
    title: "Ultrahuman Raises $70 Mn from Qualcomm, Alpha Wave, and Nexus",
    date: "04-09-2026",
    category: "HealthTech",
    image: "/images/business-insights/ultrahuman.jpg",
    excerpt: "Wearable tech startup Ultrahuman has raised $70 million in a new funding round led by Qualcomm Ventures to evolve into a human-computer interface company.",
    readTime: "2 min read",
    featured: false,
    content: `Wearable tech startup Ultrahuman has raised $70 million in a fresh funding round led by Qualcomm Ventures, with participation from Labcorp, Alpha Wave, Blume Ventures, Nexus Venture Partners, and Alteria. 

Following this new investment, the Bengaluru-based company's post-money valuation has reached an estimated $363 million, marking a massive 65% jump from its previous Series B valuation. Ultrahuman said it will use the capital for extensive product development across sensing, AI, miniaturised electronics, and health algorithms. 

Ultrahuman plans to radically evolve from a simple wearable health company into a comprehensive human-computer interface company built around data from the human body. Its platform combines data from the Ultrahuman Ring, continuous glucose monitoring, Ultrahuman Home, and the Jade AI system. 

The company is experiencing staggering financial growth. Ultrahuman reported Rs 565 crore in revenue and a Rs 73 crore profit after tax in FY25. The company had projected revenue of around Rs 1,000 crore for FY26 as it aggressively expands its footprint in international markets.`,
  },
  {
    id: "rentomojo-ipo-4200cr",
    title: "Rentomojo Files RHP for Rs 1,256 Cr IPO; Targets Rs 4,200 Cr Valuation",
    date: "04-09-2026",
    category: "Startups",
    image: "/images/business-insights/rentomojo.png",
    excerpt: "Accel-backed furniture and appliance rental platform Rentomojo has filed its Red Herring Prospectus (RHP) for an IPO targeting a Rs 4,200 crore valuation.",
    readTime: "2 min read",
    featured: false,
    content: `Rentomojo, the Accel-backed furniture and appliance rental platform, has officially filed its Red Herring Prospectus (RHP) for its initial public offering (IPO). 

The Bengaluru-based company is looking to raise around Rs 1,255.6 crore through the IPO, which will comprise a fresh issue of Rs 150 crore and an offer-for-sale (OFS) of around 2.73 crore shares worth Rs 1,105.6 crore. The company has fixed a price band of Rs 384-404 per share, valuing Rentomojo at around Rs 4,200 crore at the upper end. 

Existing investors, including Accel India, Edelweiss, IDG Ventures India, ValueQuest, Madison India, and founder Geetansh Bamania, will sell shares through the OFS. Rentomojo plans to use the fresh issue proceeds primarily to strengthen its balance sheet, including Rs 70 crore towards debt repayment. 

Financially, Rentomojo has continued to grow while remaining profitable. Its revenue from operations rose 45.5% year-on-year to Rs 387 crore in FY26, compared with Rs 266 crore in FY25. Profit after tax jumped a massive 142% to Rs 104.2 crore from Rs 43.1 crore in the previous fiscal.`,
  },
  {
    id: "comet-sneakers-raises-99cr",
    title: "Sneaker Brand Comet Raising Rs 99 Cr at 3X Valuation Premium",
    date: "02-09-2026",
    category: "D2C Brands",
    image: "/images/business-insights/comet-sneakers.png",
    excerpt: "Bengaluru-based lifestyle sneaker brand Comet is raising Rs 98.75 crore in a round led by Verlinvest, pushing its valuation to roughly Rs 535 crore.",
    readTime: "2 min read",
    featured: false,
    content: `The competition in India's new-age sneaker market is heating up rapidly. Bengaluru-based lifestyle footwear brand Comet is set to raise Rs 98.75 crore ($10.2 million) in a fresh funding round led by new investor Verlinvest. 

The round also sees participation from existing backers, including Elevation Capital and Nexus Venture Partners. The Belgium-based private equity firm Verlinvest will lead the round with an investment of Rs 61.73 crore. 

This new funding comes at a massive premium. As per estimates, Comet's valuation will jump 3.2X to around Rs 535 crore ($56 million), up from its post-money valuation of Rs 167 crore following its Series A round in 2024. 

Founded in 2023 by Utkarsh Gupta and Dishant Daryani, Comet focuses on India-inspired, fashion-forward sneaker designs and operates primarily through its own direct-to-consumer platform. Following this allotment, Elevation Capital and Nexus Ventures will each hold 19.72% in the company, while Verlinvest will hold 9.48%.`,
  },
  {
    id: "investors-cash-out-277bn-tech-stocks",
    title: "Investors Cash Out $2.77 Bn from Indian Tech Stocks in August",
    date: "02-09-2026",
    category: "Venture Capital",
    image: "/images/business-insights/tech-stocks-cashout.png",
    excerpt: "Indian new-age companies saw massive secondary market activity in August, with early investors cashing out $2.77 billion across major tech stocks.",
    readTime: "3 min read",
    featured: false,
    content: `Indian new-age tech companies witnessed substantial secondary market activity in August, with 17 block and bulk deals worth Rs 26,337 crore ($2.77 billion) taking place across 12 companies. 

The deals were largely driven by early-stage investors and promoters booking profits and offloading their holdings, while mutual funds, insurers, and global institutional investors stepped in as key buyers. 

Lenskart saw the largest share of the activity at Rs 7,445 crore across three deals, with SoftBank alone selling shares worth Rs 2,888 crore. Overall, institutional investors have offloaded around $1.5 billion in Lenskart shares over the last few months. 

Paytm followed closely with transactions worth nearly Rs 4,986 crore, as early backers like SAIF Partners, Elevation Capital, and Vijay Shekhar Sharma-backed Resilient Asset Management offloaded significant stakes. Groww also saw two large exits worth Rs 3,649 crore from Y Combinator and Ribbit Capital, while Meesho and Eternal witnessed exits worth Rs 2,919 crore and Rs 3,265 crore respectively.

This flurry of deals points to rising liquidity in India's listed startup ecosystem, allowing early backers to finally monetize their holdings while institutional demand remains strong enough to absorb the massive exits.`,
  },
  {
    id: "kepler-aerospace-raises-8mn",
    title: "Spacetech Startup Kepler Aerospace Raises $8 Mn in Seed Round",
    date: "01-09-2026",
    category: "SpaceTech",
    image: "/images/business-insights/kepler-aerospace.png",
    excerpt: "Space infrastructure company Kepler Aerospace raised $8 million in seed funding led by Blue Ashva Capital to develop next-generation space-based intelligence.",
    readTime: "2 min read",
    featured: false,
    content: `Space infrastructure and mission operations company Kepler Aerospace has raised $8 million in a seed funding round led by Blue Ashva Capital, with participation from Finvolve India Accelerator. 

Founded in 2018 by Navneet Singh and Kiran Sharma, Kepler Aerospace builds scalable space and ground systems for strategic, defence, and commercial missions. Its capabilities span satellite avionics, subsystems, ground infrastructure, and space-based intelligence. 

The Bengaluru-based startup will use the fresh capital to develop and deploy next-generation space-based persistent Intelligence, Surveillance, and Reconnaissance (ISR) capabilities. A key goal is to reduce intelligence latency from months to minutes through persistent ISR systems and integrated mission infrastructure. 

Kepler Aerospace aims to address the growing demand for low-latency intelligence from space. The company has already secured two IDEX prime contracts (supported by $4 million in grants) to provide swarming ISR constellations to India's defence space ecosystem. Through a network of more than 70 ground stations, Kepler provides satellite communication, tracking, telemetry, and mission operations capabilities.`,
  },
  {
    id: "insurancedekho-renewbuy-merger",
    title: "InsuranceDekho and RenewBuy Officially Announce Merger",
    date: "01-09-2026",
    category: "InsurTech",
    image: "/images/business-insights/insurancedekho-merger.png",
    excerpt: "Gurugram-based insurtech startups InsuranceDekho and RenewBuy have officially merged to create a unified insurance distribution platform.",
    readTime: "2 min read",
    featured: false,
    content: `Gurugram-based insurtech startups InsuranceDekho and RenewBuy have officially announced their merger to create a unified insurance distribution platform with a pan-India presence. 

The combined entity will operate under the InsuranceDekho brand, with InsuranceDekho founder and CEO Ankit Agrawal leading the business. The merger strategically brings together InsuranceDekho's strong presence across northern and western India with RenewBuy's established network in the southern markets.

The unified platform will offer motor, health, life, and commercial insurance products from multiple insurers. The company plans to integrate the technology platforms of both firms and aggressively deploy AI across partner onboarding, product recommendations, and insurance advisory services. 

In FY26, the merged entity generated more than Rs 6,600 crore in insurance premiums through its POSP network. It boasts over 6 lakh digital partners and reaches 98.57% of India's pin codes. Looking ahead, InsuranceDekho is preparing to file its DRHP by the end of September, targeting an IPO by March 2027 with a Rs 2,500-3,000 crore issue at an estimated valuation of around Rs 9,500 crore.`,
  },
  {
    id: "good-flippin-burgers-raises-rs55cr",
    title: "Good Flippin' Burgers to Raise Fresh Capital at Rs 480 Cr Valuation",
    date: "31-08-2026",
    category: "Food & Beverage",
    image: "/images/business-insights/good-flippin-burgers.jpg",
    excerpt: "Quick-service burger chain Good Flippin' Burgers is set to raise Rs 55 crore from Delhi-based S.R. Foundation at a valuation of around Rs 481 crore.",
    readTime: "2 min read",
    featured: false,
    content: `Quick-service burger chain Good Flippin' Burgers is set to raise fresh funding after a gap of two and a half years, with Delhi-based S.R. Foundation investing Rs 55 crore at a 20% valuation premium. 

The company's board has passed a special resolution to issue 58,668 Compulsorily Convertible Preference Shares. Managed by corporate trustee Rajiv Kumar Gupta, S.R. Foundation operates as a back-end investment vehicle linked to the DS Group promoter network.

As per estimates, the Mumbai-based company's valuation will rise to around Rs 481 crore in this Series B round, up from Rs 400 crore during its extended Series A round in April 2024. Launched in Mumbai in 2019, the seven-year-old firm now operates 67 outlets across major Indian cities including Mumbai, Delhi NCR, Pune, Bengaluru, Hyderabad, and Chennai. 

The QSR chain plans to use the fresh capital for growth, expansion, and general corporate purposes as it competes with VC-backed homegrown chains such as Burger Singh and Biggies Burger.`,
  },
  {
    id: "healthians-profitable-fy26",
    title: "Healthians Turns Profitable in FY26; Revenue Jumps 37%",
    date: "31-08-2026",
    category: "HealthTech",
    image: "/images/business-insights/healthians.jpg",
    excerpt: "Diagnostics and wellness testing platform Healthians turned profitable for the first time in FY26, with operating revenue growing 35.7% to Rs 357 crore.",
    readTime: "2 min read",
    featured: false,
    content: `Diagnostics and wellness testing platform Healthians turned profitable for the first time in the fiscal year ending March 2026, while continuing to aggressively scale its business. 

The Gurugram-based company's revenue from operations grew 35.7% year-on-year to Rs 357 crore in FY26, up from Rs 263 crore in FY25. Diagnostics remained its biggest revenue driver, contributing 99% of the operating revenue. 

On the cost front, employee benefits remained the company's largest expense, accounting for 36.8% of total expenditure (Rs 134 crore). However, with revenue growing faster than expenses, Healthians posted a net profit of Rs 5.4 crore in FY26, compared to a loss of Rs 4.77 crore in FY25. 

The financial turnaround comes amid a leadership transition at Healthians, with founder Deepak Sahni stepping away from all formal executive responsibilities earlier this year. The company continues to compete in a highly competitive market against diagnostic players like Orange Health, Redcliffe Labs, and Dr Lal PathLabs.`,
  },
  {
    id: "indian-startup-funding-aug-24-29",
    title: "Indian Startups Raise $218.69 Mn in Weekly Funding (Aug 24 - Aug 29)",
    date: "29-08-2026",
    category: "Venture Capital",
    image: "/images/business-insights/weekly-funding-aug-29.png",
    excerpt: "This week, 24 Indian startups raised $218.69 million across 2 growth-stage deals and 22 early-stage deals, driven by aerospace and AI.",
    readTime: "3 min read",
    featured: false,
    content: `This week, 24 Indian startups raised a total of $218.69 million, an increase from the $198.33 million raised in the previous week. The funding was spread across 2 growth-stage deals and 22 early-stage deals.

**Growth-Stage Highlights:**
Growth-stage startups raised $68 million. Bengaluru-based coffee chain Third Wave Coffee secured Rs 408 crore ($43 million) led by WestBridge Capital. Meanwhile, electric motorcycle maker Matter secured $25 million in growth equity from existing investors.

**Early-Stage Highlights:**
Early-stage startups accounted for $150.69 million across 22 deals. Bengaluru-based aerospace startup Airbound led the pack with a massive $37 million Series A round led by Greenoaks. Agentic AI startup Runable raised $21 million in a Series A round co-led by Susquehanna Venture Capital and Nexus Venture Partners.

**Sector and City Trends:**
Bengaluru continued to dominate the funding charts with 12 startup deals, followed by Delhi-NCR with 6. Segment-wise, AI startups led the week with five deals, followed by e-commerce.

In other major news, Ribbit Capital sold around Rs 2,217 crore worth of shares in Groww's parent company through bulk deals, and Lightspeed exited PhysicsWallah with a Rs 550 crore block deal.`,
  },
  {
    id: "aakash-revenue-flat-fy26",
    title: "Aakash Revenue Stays Flat at Rs 2,041 Cr in FY26; EBITDA Plunges 65%",
    date: "29-08-2026",
    category: "EdTech",
    image: "/images/business-insights/aakash-revenue.png",
    excerpt: "Aakash Educational Services delivered strong academic results, but its operating revenue remained flat at Rs 2,041 Cr, while EBITDA plunged 65% in FY26.",
    readTime: "2 min read",
    featured: false,
    content: `Aakash Educational Services (AESL) delivered strong academic results in FY26, with students securing top ranks in JEE Advanced and NEET. However, this performance did not translate into meaningful financial growth.

The test-prep company's operating revenue remained largely flat at Rs 2,041 crore in FY26, compared to Rs 2,032 crore in FY25. Aakash derives almost all of its operating revenue (around 96%) from its core coaching business.

Despite the stable revenue, Aakash's operating profitability weakened sharply. EBITDA plunged 65% to Rs 15.3 crore in FY26 from Rs 43.3 crore in the previous fiscal year, dragging its EBITDA margin down to just 0.75%. Overall, the firm reported a net loss of Rs 186.5 crore for the fiscal.

Employee benefit expenses, Aakash's largest cost head, declined slightly to Rs 1,300 crore, while franchise service fees surged 66% to Rs 91 crore.

This financial performance comes as Aakash remains at the center of Byju's ongoing ownership dispute. Byju's acquired the test-prep chain for around $1 billion in 2021, but its stake has since been diluted, with Manipal Health emerging as the largest shareholder.`,
  },
  {
    id: "trucksup-raises-8-2mn-growth-round",
    title: "Logistics Platform TrucksUp Raises $8.2 Mn in Growth Round",
    date: "27-08-2026",
    category: "Logistics Tech",
    image: "/images/business-insights/trucksup.png",
    excerpt: "AI-driven digital freight marketplace TrucksUp has secured $8.2 million in fresh funding at a $42.3 million valuation to scale its tech and fleet solutions.",
    readTime: "2 min read",
    featured: false,
    content: `Logistics platform TrucksUp has raised $8.2 million in a funding round at a post-money valuation of $42.3 million. The round saw participation from institutional investors and family offices, alongside co-founders Sarthak Shah Elwadhi and Aviraj Singh Chadha. 

Founded in 2022, TrucksUp is an AI-driven digital freight marketplace and logistics platform designed to bridge the demand-supply gap in India’s traditional trucking ecosystem. The platform directly connects truck owners, fleet operators, and drivers with businesses requiring freight movement.

The startup uses AI-enabled algorithms to match available trucks with verified loads in real time, reducing reverse-loading wait times. It also offers a single dashboard for real-time GPS tracking, document management, and shipment monitoring, along with FASTag solutions, smart fuel programs, and vehicle financing options. 

The fresh funds will be used to scale its technology and fleet solutions. The funding comes amid growing investor interest in AI-led logistics and freight tech in India.`,
  },
  {
    id: "ribbit-capital-sells-2217cr-stake-groww",
    title: "Ribbit Capital Sells Rs 2,217 Cr Stake in Groww; Shares Fall 3%",
    date: "27-08-2026",
    category: "FinTech",
    image: "/images/business-insights/groww-stake.jpg",
    excerpt: "Ribbit Capital has sold shares worth around Rs 2,217 crore in Groww’s parent company through bulk deals, marking its second major sell-down this year.",
    readTime: "2 min read",
    featured: false,
    content: `US-based venture capital firm Ribbit Capital has sold shares worth around Rs 2,217 crore in Groww’s parent company, Billionbrains Garage Ventures, through bulk deals. 

Ribbit Capital sold over 11.31 crore shares at an average price of roughly Rs 196 apiece. The total block and bulk transactions in Groww were larger, with around 12.74 crore shares worth nearly Rs 2,500 crore changing hands. Groww shares fell more than 3% following the news.

This is Ribbit’s second major sell-down in Groww this year, having previously sold over Rs 2,500 crore worth of shares in May alongside Y Combinator and Peak XV Partners. Y Combinator has also been steadily reducing its stake. 

Despite investor exits, Groww continues to report strong financial growth. Its parent company posted Rs 1,501 crore revenue in Q1 FY27, up 66% year-on-year, while profit after tax rose 94% to Rs 735 crore.`,
  },
  {
    id: "flipkart-minutes-overtakes-swiggy-instamart",
    title: "Flipkart Minutes Overtakes Swiggy Instamart in Top 10 Cities' Dark Stores",
    date: "26-08-2026",
    category: "Quick Commerce",
    image: "/images/business-insights/flipkart-minutes.png",
    excerpt: "Flipkart Minutes now operates 627 dark stores across India's top 10 cities, surpassing Swiggy Instamart, according to a recent CLSA report.",
    readTime: "2 min read",
    featured: false,
    content: `Flipkart Minutes has officially overtaken Swiggy Instamart in the number of dark stores across India's top 10 cities, marking a significant shift in the quick-commerce landscape. 

According to a CLSA report, Flipkart Minutes had 627 dark stores as of August 2026, compared to 615 for Swiggy Instamart. Flipkart has also surpassed Instamart in overall pincode coverage across these key markets. 

Blinkit continues to lead the market overall with 969 dark stores, followed by Zepto (828), Flipkart Minutes (627), Swiggy Instamart (615), and BigBasket (497). Together, these top five players operate 3,536 dark stores in major markets like Bengaluru, Delhi, and Hyderabad. 

Blinkit accounts for roughly 30% of all dark stores in these top 10 cities and over 34% nationally. Meanwhile, Flipkart Minutes is aggressively expanding beyond metros, increasing its presence in Tier III cities by 42 times over the past year to test new demand.`,
  },
  {
    id: "boat-profit-jumps-84cr-fy26",
    title: "boAt Profit Jumps 38% to Rs 84 Cr in FY26",
    date: "26-08-2026",
    category: "Consumer Tech",
    image: "/images/business-insights/boat.png",
    excerpt: "Consumer electronics brand boAt reported a 38% increase in profit after tax to Rs 84.5 Cr in FY26, despite a slight decline in operating revenue.",
    readTime: "2 min read",
    featured: false,
    content: `Consumer electronics brand boAt reported a 38% year-on-year increase in profit after tax (PAT) to Rs 84.5 Cr in FY26, up from Rs 61.1 Cr in FY25. Profit before tax also grew 53% to Rs 114.3 Cr. 

However, the company's revenue from operations declined 4.6% YoY to Rs 2,931 Cr. This marks the third consecutive year of revenue decline since peaking at Rs 3,373 Cr in FY23. Despite this, boAt improved its return on capital employed (ROCE) to 15.2% and ended the year with Rs 397 Cr in cash reserves and zero bank debt. 

At the segment level, boAt's wearables business impressively turned profitable, shifting from a Rs 54 crore loss in FY25 to a Rs 7 Cr profit in FY26. Audio remains the core business, while newer categories like charging solutions and gaming also saw profits rise. 

The company is gearing up for its IPO, having recently filed an updated DRHP to raise Rs 1,500 crore.`,
  },
  {
    id: "sanlayan-technologies-revenue-125cr-fy26",
    title: "Sanlayan Technologies Turns Profitable as Revenue Jumps 5.6X to Rs 125 Cr",
    date: "25-08-2026",
    category: "Defense Tech",
    image: "/images/business-insights/sanlayan.png",
    excerpt: "Aerospace and defence startup Sanlayan Technologies saw a sharp 5.6X jump in revenue in FY26, turning profitable with Rs 25 crore in net profit.",
    readTime: "3 min read",
    featured: false,
    content: `Aerospace and defence startup Sanlayan Technologies saw a sharp jump in its revenue in FY26, while turning profitable during the year. The company's operating revenue grew 5.6X year-on-year to Rs 125 crore in FY26 from Rs 22 crore in FY25. 

Founded in 2023 by former Zetwerk employees Abhijit Kothawale, Rohan Gala, and Rahul Vamsidhar, Sanlayan develops electronic systems for the aerospace and defence sectors, including radar, electronic warfare, and avionics. Its customer base includes HAL, BEL, DRDO, the Indian Armed Forces, and private defence system integrators. 

Sanlayan ended FY26 with a Rs 286 crore order backlog and a confirmed pipeline of over Rs 2,000 crore. The company recently secured a Rs 70+ crore production order for the Uttam AESA Radar programme. 

The sharp growth in revenue helped the company turn profitable, posting a profit of Rs 25 crore in FY26 against a loss of Rs 4 crore in FY25. On a unit economics basis, Sanlayan spent Rs 0.83 to generate every rupee of operating revenue in FY26. 

The company is also expanding its manufacturing footprint, opening a 20,000 sq ft facility in Bengaluru's Electronic City. Backed by Jungle Ventures, Sanlayan was valued at Rs 567 crore during its $22 million funding round last year.`,
  },
  {
    id: "lead-group-revenue-387cr-fy26",
    title: "Edtech Unicorn LEAD Group Posts Rs 387 Cr Revenue in FY26; Losses Narrow 20%",
    date: "25-08-2026",
    category: "EdTech",
    image: "/images/business-insights/lead-group.png",
    excerpt: "After flat revenue in FY25, edtech unicorn LEAD Group returned to double-digit growth in FY26, with operating revenue rising 10% to Rs 387 crore.",
    readTime: "2 min read",
    featured: false,
    content: `After flat revenue in FY25, edtech unicorn LEAD Group returned to double-digit growth in FY26, with operating revenue rising 10%. The company also improved its operating EBITDA, which jumped sevenfold, while cutting its losses by 20% year-on-year. 

The company's operating revenue grew to Rs 386.6 crore in the fiscal year ended March 2026 from Rs 351.5 crore in FY25. Founded in 2012 by Sumeet Mehta and Smita Deorah, LEAD provides integrated curriculum and technology solutions, including books, smart classes, teacher training, and ERPs. The company currently has a presence across more than 9,000 schools in over 400 towns, reaching nearly 41 lakh students.

Revenue from products such as books and teaching aids accounted for over 71% of the company's operating income at Rs 275.4 crore. For the edtech firm, employee benefit expenses remained the largest cost head at Rs 131.2 crore. 

Growth in its core business, coupled with controlled operating expenditure, helped LEAD narrow its overall losses to Rs 34.5 crore in FY26 from Rs 43.3 crore in FY25. The firm attributed the growth to the larger role of AI-led solutions for students and teachers. LEAD has raised over $180 million to date, backed heavily by WestBridge Capital.`,
  },
  {
    id: "third-wave-coffee-raises-408cr-westbridge",
    title: "Third Wave Coffee Raises Rs 408 Cr Led by WestBridge",
    date: "24-08-2026",
    category: "Food & Beverage",
    image: "/images/business-insights/third-wave.png",
    excerpt: "Coffee chain Third Wave Coffee secured Rs 408 crore in a new funding round led by WestBridge Capital, pushing its valuation to roughly Rs 2,000 crore.",
    readTime: "2 min read",
    featured: false,
    content: `Bengaluru-based coffee chain Third Wave Coffee has raised Rs 408 crore ($43 million) in a funding round led by existing investor WestBridge Capital. The round also saw participation from Creaegis and other angel investors. 

The new funding will support expansion in existing markets, increase presence in high-potential cities, and accelerate its Third Rush Desserts segment. The latest round values Third Wave Coffee at around Rs 2,000 crore ($210 million), compared to Rs 1,200 crore ($150 million) during its previous funding round. The company plans to enter nine new cities in the coming months, including Ludhiana, Jalandhar, Amritsar, and Lucknow, while deepening its tier II and tier III presence.

Founded in 2017 by Sushant Goel, Ayush Bathwal, and Anirudh Sharma, Third Wave Coffee operates cafes and sells products like coffee beans and cold brew bags across major cities. WestBridge has backed the company since its Series A round and led its $21 million Series B round in 2022, while Creaegis led its $35 million Series C round in 2023.

In FY25, Third Wave Coffee's operating revenue stood at Rs 285 crore, while its net loss narrowed to Rs 94 crore. The company has yet to file its FY26 financials.`,
  },
  {
    id: "battery-smart-raises-19-5mn-430mn-val",
    title: "Battery Smart Raises $19.5 Mn at $430 Mn Valuation",
    date: "24-08-2026",
    category: "CleanTech",
    image: "/images/business-insights/battery-smart.png",
    excerpt: "EV battery-swapping startup Battery Smart raised $19.5 million in its Series C funding round led by Rising Tide Ventures.",
    readTime: "2 min read",
    featured: false,
    content: `EV battery-swapping startup Battery Smart has raised Rs 185.5 crore ($19.50 million) in its Series C funding round led by existing investors Rising Tide Ventures, with participation from Ecosystem Integrity Fund and Blume Ventures.

The board approved the allotment of 34,094 Series C CCPS to raise the amount. Rising Tide Ventures led the round with Rs 112 crore, followed by Ecosystem Integrity Fund (Rs 49 crore) and Blume Ventures (Rs 25 crore). Post-money, the company is valued at around Rs 4,075 crore ($430 million). 

The proceeds will be used to support business expansion, capital expenditure, and working capital requirements. Founded in 2020, Battery Smart operates a battery-swapping network for electric two- and three-wheelers. Its battery-as-a-service (BaaS) model allows users, particularly gig economy drivers, to swap batteries instead of bearing the high upfront cost of battery ownership. 

The company has raised over $211 million to date, backed by investors like Tiger Global. Financially, its revenue surged 43.8% to Rs 358 crore in FY26 from Rs 249 crore in FY25, while losses declined by 12.8% to Rs 23.55 crore.`,
  },
  {
    id: "atomberg-files-drhp-450cr-ipo",
    title: "Atomberg Files DRHP for Rs 450 Cr Fresh Issue",
    date: "21-08-2026",
    category: "Consumer Tech",
    image: "/images/business-insights/atomberg.webp",
    excerpt: "Consumer appliance startup Atomberg has filed its DRHP for an IPO featuring a Rs 450 crore fresh issue and an OFS for existing investors.",
    readTime: "2 min read",
    featured: false,
    content: `Consumer appliance startup Atomberg Technologies has filed its draft red herring prospectus (DRHP) with SEBI for its initial public offering (IPO). The proposed IPO comprises a fresh issue of equity shares worth up to Rs 450 crore and an offer for sale (OFS) of up to 7.65 crore shares.

Major investors, including A91 Partners, Temasek-backed V-Sciences Investments, and Jungle Ventures, will offload partial stakes in the OFS. A91 Partners will sell the largest chunk of 3.77 crore shares. 

Atomberg plans to use Rs 90 crore from the fresh issue to repay borrowings, Rs 150 crore for brand awareness and performance marketing, and Rs 100 crore for research and development. 

Founded by Manoj Meena in 2012, with Sibabrata Das joining as co-founder in 2013, Atomberg makes premium consumer appliances like ceiling fans, mixer grinders, water purifiers, and smart locks. The company is a dominant player in the premium fans segment, commanding a 46.08% market share by cumulative sales value in FY26. 

Financially, Atomberg reported a robust 34.8% year-on-year growth in operating revenue to Rs 1,293.77 crore in FY26, up from Rs 959.51 crore in FY25. However, its adjusted EBITDA declined to Rs 37.12 crore, and the restated loss stood at Rs 148.88 crore.`,
  },
  {
    id: "cashfree-revenue-967cr-fy26",
    title: "Cashfree Reports Rs 967 Cr Revenue in FY26, Losses Narrow 23%",
    date: "21-08-2026",
    category: "FinTech",
    image: "/images/business-insights/cashfree.png",
    excerpt: "Cashfree Payments staged a comeback in FY26, with operating scale rising 51% to Rs 967 crore, while its losses narrowed by 23% to Rs 119 crore.",
    readTime: "2 min read",
    featured: false,
    content: `Following a flat scale in FY25, payments infrastructure and intelligence company Cashfree Payments staged a strong comeback in FY26. The company's operating scale rose 51% year-on-year to nearly Rs 1,000 crore, while its losses narrowed by 23%. 

According to its consolidated financial statements, Cashfree's revenue from operations surged to Rs 967 crore in FY26 from Rs 640 crore in FY25. Payment gateway commissions remained the primary revenue driver, jumping 85% to Rs 890 crore. Payout commissions added Rs 69 crore, while cross-border payments contributed another Rs 8 crore. 

Founded in 2015 by Akash Sinha and Reeju Datta, Cashfree helps businesses collect online payments, make payouts, and streamline KYC. The company holds all three RBI payments licences: PA-PG, PA-CB, and PPI. It processes up to 12,000 transactions per second and handles over $80 billion in annual volume.

Payment gateway processing costs were the largest expense, accounting for 64% of total expenses at Rs 698 crore. Overall expenditure rose 37% to Rs 1,091 crore. Despite this, tighter control over other operating expenses helped narrow the net loss to Rs 119 crore in FY26, down from Rs 154 crore in FY25. 

The Y Combinator-backed company's EBITDA stood at Rs 90.5 crore. Cashfree has raised $95 million to date from investors like Y Combinator, Smilegate Investments, and State Bank of India.`,
  },
  {
    id: "orange-health-posts-139cr-revenue-2026",
    title: "Y Combinator-Backed Orange Health Posts Rs 139 Cr Revenue in FY26",
    date: "20-08-2026",
    category: "HealthTech",
    image: "/images/business-insights/orange-health.png",
    excerpt: "Diagnostics and healthcare platform Orange Health saw its revenue surge to Rs 138.6 crore in FY26, as the company prepares to raise a fresh $30 million.",
    readTime: "2 min read",
    featured: false,
    content: `Diagnostics and healthcare platform Orange Health is raising $30 million in fresh funding, with the impact of the capital infusion likely to reflect in its FY27 annual results. 

According to its financial statements filed with the Registrar of Companies (RoC), the Bengaluru-based startup's revenue from operations surged 65% year-on-year to Rs 138.6 crore in the fiscal year ended March 2026, up from Rs 84 crore in FY25. However, losses widened to nearly Rs 100 crore as the company expanded across tier I cities.

Founded in 2020 by Dhruv Gupta and Tarun Bhambra, Orange Health Labs is a full-stack diagnostics platform offering on-demand testing and at-home sample collection for routine diagnostics. Beyond D2C services, Orange Health has onboarded over 2,000 clinics on its platform to enable faster diagnosis and clinical decision-making. The company claims to have added over 60 company-owned collection centres in the past year.

Employee benefits was the largest cost for the firm, rising over 43% to Rs 72.2 crore. Materials used for testing and diagnostics also increased 40% to Rs 42.9 crore. The Bertelsmann India-backed company's loss before tax increased 11% year-on-year to Rs 97 crore, with overall expenses increasing 36% to Rs 240.3 crore.

Meanwhile, the company's EBITDA loss stood at Rs 92.4 crore. However, the firm claims to have achieved 20% EBITDA profitability in Bengaluru. Prior to its upcoming $30 million round, Orange Health Labs had raised nearly $50 million in funding.`,
  },
  {
    id: "peeko-raises-7mn-series-a-2026",
    title: "Babycare Quick Commerce Platform Peeko Raises Over $7 Mn Led by Chiratae",
    date: "20-08-2026",
    category: "Quick Commerce",
    image: "/images/business-insights/peeko.png",
    excerpt: "Peeko, a babycare quick commerce platform delivering essentials within 60 minutes, raised Rs 67.4 crore (over $7 million) in a Series A funding round.",
    readTime: "2 min read",
    featured: false,
    content: `Peeko, a babycare quick commerce platform that delivers baby and kids-care essentials within 60 minutes, has raised Rs 67.4 crore (over $7 million) in a Series A funding round led by Chiratae Ventures. The round also saw participation from existing investor Stellaris Venture Partners and angel investors. 

Prior to this, the Bengaluru-based startup had secured $3.2 million in a funding round led by Stellaris Venture Partners in August last year. The proceeds will be used to invest in technology aimed at building a broader "parenting partner" proposition alongside its commerce business. 

Founded last year by Chetan Sharma, Abhijit Gairola, and Vivek Khetan, Peeko operates a vertical quick commerce platform focused on baby and kids-care essentials. The platform offers apparel, diapers, toys, and baby food, along with try-and-buy and instant return options. 

Peeko claims it has grown nearly two-fold every quarter over the past six months, with more than one lakh parents shopping on the platform since its launch. The startup currently operates three dark stores in Bengaluru, covering around 55% of the city, and plans to expand to six stores by the end of 2026 before entering two more cities next year.

The platform has expanded its assortment from around 6,000 SKUs at launch to 27,000-30,000 SKUs. Its average order value stands at around Rs 1,000, with apparel, toys, and baby gear accounting for a significant share of its business.`,
  },
  {
    id: "shiprocket-stellar-ipo-debut-2026",
    title: "Shiprocket Makes Stellar Debut, Shares List 35% Above IPO Price",
    date: "19-08-2026",
    category: "Logistics",
    image: "/images/business-insights/shiprocket-ipo.png",
    excerpt: "E-commerce logistics platform Shiprocket made a strong debut on the stock exchanges, with its shares listing at a 35% premium over its issue price.",
    readTime: "2 min read",
    featured: false,
    content: `E-commerce shipping and logistics platform Shiprocket made a strong debut on the stock exchanges on Wednesday, August 19, with its shares listing at Rs 131 on the NSE, a 35% premium over its issue price of Rs 97. 

The company's shares were listed at Rs 131 on the NSE and Rs 130 on the BSE, giving investors a solid listing gain on the first day of trading. Shiprocket had fixed the price band for its IPO at Rs 92-97 per share. The Rs 1,617 crore public issue was open for subscription between August 12 and August 14 and saw strong demand across investor categories, being subscribed 99 times by the end of the bidding period. 

Qualified institutional buyers (QIBs) led the demand, subscribing to their reserved portion 123 times. The non-institutional investor (NII) quota was subscribed 89 times, while the retail portion saw 46 times subscription. 

The strong debut comes as Indian startups continue to test investor appetite in the public markets. Shiprocket joins a growing list of new-age companies tapping the IPO route to raise capital and provide an exit opportunity to existing investors. 

The Gurugram-based company provides shipping, logistics, and ecommerce enablement services to online sellers and businesses. It is backed by investors including Temasek and Eternal. Shiprocket reported a 24% year-on-year increase in operating revenue to Rs 2,024 crore in FY26, though its net loss widened 6.8% to Rs 79 crore during the year.`,
  },
  {
    id: "yc-sells-groww-stake-1435cr-2026",
    title: "Y Combinator Sells Another Rs 1,435 Cr Stake in Groww",
    date: "19-08-2026",
    category: "FinTech",
    image: "/images/business-insights/groww-yc.png",
    excerpt: "US-based startup accelerator Y Combinator has reduced its stake in Groww, selling nearly 1.2% in the fintech company for Rs 1,435 crore through an open-market transaction.",
    readTime: "2 min read",
    featured: false,
    content: `US-based startup accelerator Y Combinator has once again reduced its stake in Groww, selling nearly 1.2% in the fintech company's parent, Billionbrains Garage Ventures, for Rs 1,435 crore through an open-market transaction. 

According to BSE bulk deal data, Y Combinator, through its affiliate YC Holdings II LLC, sold 7.47 crore shares at an average price of Rs 192.16 per share. Following the sale, YC Holdings II's stake in Groww has fallen to 7.44% from 8.63%. The buyers involved in the transaction were not disclosed. 

This is Y Combinator's second major stake sale in Groww this year. In May, the accelerator sold a 1.45% stake for Rs 1,642 crore through an open-market transaction, joining early investors like Peak XV Partners and Ribbit Capital in a collective 4.7% stake sale worth Rs 5,352 crore. 

The latest sale comes at a time when Groww continues to report strong financial growth. The Bengaluru-based fintech posted a 94% year-on-year jump in net profit to Rs 735 crore in Q1 FY27, compared with Rs 378 crore in the year-ago period. Its consolidated revenue from operations also rose 66% year-on-year to Rs 1,501 crore during the quarter. 

Groww's share is currently trading at Rs 194.8 per share with a total market capitalization of Rs 1,22,209 crore.`,
  },
  {
    id: "rezolv-12-5-mn-series-a-2026",
    title: "Norwest Leads $12.5 Mn Series A Round in AI Lending Tech Platform Rezolv",
    date: "18-08-2026",
    category: "FinTech",
    image: "/images/business-insights/rezolv.png",
    excerpt: "AI-native lending technology platform Rezolv has raised $12.5 million in a Series A round led by Norwest to strengthen its core AI capabilities across sales, risk, and collections.",
    readTime: "2 min read",
    featured: false,
    content: `Rezolv, an AI-native lending technology platform for financial services, has raised **$12.5 million** in a Series A funding round led by Norwest, with participation from Vertex Ventures Southeast Asia and India, and existing investor 3one4 Capital. Prior to this, the Mumbai-based firm raised $3.5 million in a seed round led by 3one4 Capital in March last year.

The company will deploy the fresh capital to strengthen its core AI capabilities across the lending suite, including sales, risk, underwriting, and collections.

Co-founded in October 2024 by Karan Mehta and Sonali Jindal (former co-founders of digital lending startup Kissht), Rezolv enables lenders to automate, streamline, and optimize their lending workflows. The platform leverages advanced analytics, automation, and digital engagement to drive efficiencies while improving customer experience, from welcome calling and pre-delinquency to write-offs.

Rezolv primarily serves banks and NBFCs through a debt-collection platform powered by AI. Since its inception, the startup has partnered with over 22 banks and NBFCs, including AU Small Finance Bank, ICICI Bank, Poonawalla Fincorp, Bajaj Auto Credit, and Five-Star Business Finance. 

Currently, Rezolv powers 6.5 million minutes of borrower conversations every month, enabling pan-India collections across more than 12 million loan accounts. The company claims its platform has helped improve bounce and resolution rates by 35%.`,
  },
  {
    id: "wispr-flow-280-mn-series-b-2026",
    title: "Wispr Flow Raises $280 Mn at $2 Bn Valuation",
    date: "18-08-2026",
    category: "Voice AI",
    image: "/images/business-insights/wispr-flow.png",
    excerpt: "San Francisco-based voice AI startup Wispr Flow has raised $280 million in a Series B round, nearly tripling its valuation to $2 billion in less than a year.",
    readTime: "2 min read",
    featured: false,
    content: `San Francisco-based voice AI startup Wispr Flow has raised $280 million in a Series B funding round led by Menlo Ventures. The round saw participation from existing investors including Notable Capital, NEA, Neo Ventures, and 8VC, as well as new investors like Acrew, Forerunner, Goodwater, and Peak XV. 

The round valued the company at **$2 billion**, nearly a threefold increase from its $700 million valuation when it raised $25 million less than a year ago. The fresh funding takes Wispr Flow's total capital raised to $361 million.

Founded by Tanay Kothari, Wispr Flow develops AI-powered speech-to-text software that allows users to write and perform workplace tasks using voice. The company's platform is currently used by more than 10,000 businesses. The new capital will be used to expand its product and speech AI capabilities. 

Wispr Flow has also introduced Canto, its proprietary speech recognition model designed to improve accuracy in difficult environments. The company is actively expanding beyond voice dictation into areas such as meeting notes and other workplace applications. Notably, India is the second-largest market for Wispr Flow in terms of both users and paying subscribers.`,
  },
  {
    id: "physicswallah-q1-fy27-results",
    title: "PhysicsWallah Revenue Rises 24% to Rs 1,054 Cr in Q1 FY27; Loss Drops 31%",
    date: "17-08-2026",
    category: "EdTech",
    image: "/images/business-insights/physicswallah-founder.jpg",
    excerpt: "Edtech unicorn PhysicsWallah reported a 24.4% year-on-year increase in revenue from operations to Rs 1,054 crore, while managing to narrow its net loss by 30.7%.",
    readTime: "2 min read",
    featured: false,
    content: `Edtech company PhysicsWallah reported a solid start to the financial year, with a **24.4% year-on-year increase** in revenue from operations in Q1 FY27, while successfully narrowing its losses by 30.7% during the quarter.

PhysicsWallah's revenue from operations increased to **Rs 1,054 crore** in Q1 FY27 from Rs 847 crore in Q1 FY26. The company's online business contributed Rs 549 crore, up 33.3% year-on-year. Offline revenue also grew 14.5% to Rs 490 crore. Including other income, total income stood at Rs 1,162 crore.

On the expense side, employee benefits remained the largest cost component at Rs 528 crore, up 15.8% year-on-year. Overall expenditure rose 18.3% to Rs 1,247 crore.

Due to strong revenue growth outpacing the rise in expenses, PhysicsWallah's net loss decreased to **Rs 88 crore** in Q1 FY27, down from Rs 127 crore in Q1 FY26. 

Recently, PhysicsWallah also approved a Rs 71.8 crore investment in UPSC coaching platform Sarrthi IAS, raising its stake from 40% to 51% and making it a subsidiary. The acquisition is expected to strengthen its presence in the UPSC and civil services examination preparation segment as it expands beyond its core K12 and test preparation business.`,
  },
  {
    id: "easemytrip-q1-fy27-results",
    title: "EaseMyTrip Posts Rs 135 Cr Revenue and Rs 11.7 Cr Loss in Q1 FY27",
    date: "17-08-2026",
    category: "Travel Tech",
    image: "/images/business-insights/easemytrip-founder.jpg",
    excerpt: "EaseMyTrip's operating revenue grew 18.5% year-on-year, but increased service and operating costs pushed the online travel aggregator into a net loss of Rs 11.7 crore for the quarter.",
    readTime: "2 min read",
    featured: false,
    content: `Online travel aggregator (OTA) platform EaseMyTrip announced its financial results for Q1 FY27. The company's operating revenue grew **18.5% year-on-year** to Rs 134.7 crore, up from Rs 113.7 crore in Q1 FY26. However, the company slipped into the red, reporting a net loss of Rs 11.7 crore.

Hotel packages emerged as the largest revenue contributor, accounting for over 50% of operating revenue. Revenue from the segment more than doubled to Rs 67.6 crore, compared to Rs 32.5 crore in Q1 FY26. Hotel room night bookings also rose 95.4% YoY to 6.47 lakh, averaging around 7,000 bookings per day. Air ticketing revenue, on the other hand, declined 4% YoY to Rs 54.7 crore.

Including other services and non-operating income, EaseMyTrip's total income rose to Rs 141.2 crore. 

On the expense side, the company's total expenses rose 30% year-on-year to Rs 152.6 crore in Q1 FY27. Service cost remained the largest expense at Rs 39.2 crore, more than doubling from the year-ago period. Advertisement and sales promotion expenses also increased significantly to Rs 18.5 crore. 

The rise in service costs and other operating expenses, coupled with slower revenue growth than the increase in expenses, pushed EaseMyTrip into a net loss for the quarter, compared to a profit of Rs 44 lakh in the same quarter last year.`,
  },
  {
    id: "bank-of-america-acquires-stake-jio-credit-2026",
    title: "Bank of America to Acquire 50% Stake in Jio Credit",
    date: "14-08-2026",
    category: "Financial Services",
    image: "/images/business-insights/jio-bofa.jpg",
    excerpt: "Bank of America and Jio Financial Services have announced a strategic joint venture, with the US bank set to acquire up to a 49.9% stake in Jio Credit Limited.",
    readTime: "3 min read",
    featured: false,
    content: `Bank of America and Jio Financial Services announced a strategic joint venture on August 12, 2026, under which Bank of America will acquire up to a **49.9% stake** in Jio Credit Limited, the lending subsidiary of Jio Financial Services. 

The deal is valued at approximately **₹18,268 crore** (roughly USD 1.9 billion). Under the structure of the agreement, Bank of America will initially acquire a 26.5% equity stake through a preferential allotment of shares and warrants, with the option to increase this to 49.9% upon the exercise of warrants.

The joint venture aims to combine Jio Financial Services' massive digital reach and local market knowledge with Bank of America’s global expertise in financial services, risk management, and technology. This powerful alliance is designed to accelerate credit access across India and introduce innovative lending products to a rapidly growing consumer base.

Jio Credit will maintain equal board representation from both companies, and its existing management team will continue to lead its strategy and operations. The transaction is subject to customary regulatory and statutory approvals, but it already marks one of the most significant foreign direct investments in India's booming financial sector this year.`,
  },
  {
    id: "astrotalk-becomes-unicorn-esop-buyback-2026",
    title: "Astrotalk Becomes Unicorn at USD 1 Bn Valuation Through ESOP Buyback",
    date: "14-08-2026",
    category: "Spiritual Tech",
    image: "/images/business-insights/astrotalk.jpg",
    excerpt: "Spiritual-tech platform Astrotalk has officially achieved unicorn status, reaching a USD 1 billion valuation through an ESOP buyback funded entirely from its own profits.",
    readTime: "3 min read",
    featured: false,
    content: `Spiritual-tech platform **Astrotalk** officially achieved unicorn status on August 12, 2026, reaching a massive **USD 1 billion** valuation. 

What makes this milestone remarkable is the method of valuation. Unlike most startups that reach unicorn status through a fresh venture capital funding round, Astrotalk achieved it through an **ESOP (Employee Stock Ownership Plan) buyback**. Even more impressively, the buyback was funded entirely through the company's own business profits rather than external capital.

More than 100 employees participated in the buyback, allowing them to liquidate a portion of their vested shares while remaining stakeholders in the company. This rare and elegant path to unicorn status rewards employees and validates the company's profitability without diluting equity through new venture capital.

Astrotalk has demonstrated stellar financial performance to back up its new valuation, reporting **₹1,176 crore in operating revenue** and **₹250 crore in net profit** for FY25. Its annualized revenue run rate has now surpassed ₹2,500 crore.

Founded in 2017 by Puneet Gupta and Anmol Jain, the Noida-based platform has successfully transitioned from an online astrology consultation marketplace into a broader spiritual-tech and e-commerce business via the Astrotalk Store. As the spiritual tech market continues to expand globally, Astrotalk is proving that sustainable, profitable growth is a viable alternative to the traditional growth-at-all-costs startup model.`,
  },
  {
    id: "porter-fy26-revenue-4x-profit-2026",
    title: "Porter Posts ₹6,650 Cr Revenue in FY26; Profits Jump 4X",
    date: "12-08-2026",
    category: "Logistics",
    image: "/images/business-insights/porter-logistics.jpg",
    excerpt: "Bengaluru-based intra-city logistics firm Porter has seen its operating revenue cross ₹6,650 crore, while net profits surged more than fourfold to ₹229 crore in FY26.",
    readTime: "3 min read",
    featured: false,
    content: `**Porter** has managed to keep its growth engine running even as competition heats up in India's intra-city logistics market, with Uber, Rapido and Delhivery expanding into the two-wheeler parcel delivery segment. After turning profitable for the first time in FY25, the Bengaluru-based firm's profit surged more than fourfold in the fiscal year ended March 2026. 

Its revenue also more than doubled over the past two fiscals, rising from ₹2,734 crore in FY24 to over ₹6,600 crore in FY26. Porter's revenue from operations increased **54.4% year-on-year to ₹6,650 crore in FY26** from ₹4,306 crore in FY25, according to its consolidated financial statements.

Porter operates a full-stack logistics platform that helps businesses optimise their last-mile delivery operations. Goods transportation services contributed 99% of its operating revenue, while the remaining revenue came from platform fees and other operating activities. The company primarily serves micro, small and medium enterprises (MSMEs) and has expanded its presence to more than 20 cities across India.

The growth in scale, coupled with better cost management, helped Porter increase its net profit more than fourfold to **₹229 crore in FY26** from ₹55 crore in FY25. Its return on capital employed (ROCE) improved to 16.7%. As of March 2026, the company had total current assets of ₹1,052 crore, including ₹526 crore in cash and bank balances.

Porter has raised more than $332 million to date, including a $200 million Series F round in May 2025, led by Kedaara Capital and Wellington Management. For Porter, the challenge now is less about proving that the market exists and more about defending its position as larger players step into the segment.`,
  },
  {
    id: "yulu-series-c-gef-capital-93m-2026",
    title: "Yulu Raises $93 Mn in Series C Round Led by GEF Capital",
    date: "12-08-2026",
    category: "Electric Mobility",
    image: "/images/business-insights/yulu-funding.jpg",
    excerpt: "Electric mobility-as-a-service (MaaS) platform Yulu has raised $93 million to quadruple its active fleet to 200,000 EVs and expand into new urban mobility segments.",
    readTime: "3 min read",
    featured: false,
    content: `Electric mobility-as-a-service (MaaS) platform **Yulu** has raised **$93 million** in a Series C funding round through a combination of $63 million in equity led by GEF Capital Partners and $30 million in debt. The Bengaluru-based company had previously raised $19.25 million from existing investors Magna and Bajaj Auto in February 2024. 

Yulu plans to use the fresh capital to quadruple its active fleet to **200,000 electric vehicles** over the next two years, expand into new urban mobility use cases and support its plans for a potential public market listing. The company currently operates across 12 primary metros and eight franchise-operated regional markets.

Founded in 2017 by Amit Gupta, Anuj Tewari, RK Misra, and Naveen Dachuri, Yulu operates a technology-enabled fleet of electric two-wheelers for urban mobility and last-mile delivery. Its fleet is currently around 50,000 vehicles, covering 2.5 million zero-emission kilometres and facilitating more than 750,000 doorstep deliveries every day. The company claims its vehicles support more than 15% of quick-commerce deliveries across India's top four metropolitan centres.

Yulu nearly doubled its operating revenue to **₹237.4 crore in FY25**, while its net loss declined 12% to ₹126 crore. The company has since reported positive EBITDA from April 2025 and said its revenue grew sevenfold between FY23 and FY26.

The MaaS segment spans last-mile delivery, employee transportation, urban commuting, EV rentals and fleet electrification. Startups in the space use software, fleet management and charging infrastructure to improve vehicle utilisation and reduce operating costs. Yulu also plans to enter adjacent intra-city mobility segments with Yulu Express, a full-sized, high-payload electric scooter designed for ecommerce logistics.`,
  },
  {
    id: "aum-ventures-innovation-fund-ii-2026",
    title: "Aum Ventures Announces First Close of ₹750 Crore India Innovation Fund II",
    date: "11-08-2026",
    category: "Venture Capital",
    image: "/images/business-insights/aum-ventures.jpg",
    excerpt:
      "Early-stage VC firm Aum Ventures has announced the first close of its ₹750 crore India Innovation Fund II, focusing on IP-led deep-tech startups across space tech, AI, and semiconductors.",
    readTime: "3 min read",
    featured: false,
    content: `Early-stage venture capital firm **Aum Ventures** has announced the first close of its **India Innovation Fund II at ₹225 crore**. The fund has a target corpus of **₹750 crore (approximately $80 million)** and will invest in early-stage startups building IP-led technology companies from India for global markets.

According to the Mumbai-based VC firm, the first close attracted participation from both existing and new investors, with more than 65% of commitments coming from international limited partners across the US, the Middle East, and other global markets. The investor base includes family offices, entrepreneurs, and strategic investors.

The new fund will focus on sectors such as **space tech, AI, semiconductors, aerospace, defence tech, robotics, energy transition, and advanced manufacturing**. It will primarily invest at the pre-seed and seed stages, with initial investments typically ranging from **$750,000 to $2 million**. The fund will also reserve capital for follow-on investments through Series A and Series B rounds, aiming to back 25–30 companies over its lifecycle.

Aum Ventures was an early institutional investor in **Skyroot Aerospace**, which became India's first space-tech unicorn and recently launched its Vikram-1 rocket. Fund II builds on the firm's first fund, launched in 2023, which has recorded a gross MOIC of 2.23x and a gross IRR of 53% so far. Aum Ventures' portfolio includes Skyroot Aerospace, Azimuth AI, Cosmoserve Space, Sanyark Space, Sully.ai, and Latentai.`,
  },
  {
    id: "lightspeed-discovered-materials-seed-9mn-2026",
    title: "Lightspeed India Leads $9 Million Seed Round in Deep-Tech Startup Discovered Materials",
    date: "11-08-2026",
    category: "Deep Tech",
    image: "/images/business-insights/discovered-materials.jpg",
    excerpt:
      "Deep-tech startup Discovered Materials has raised $9 million in a seed round led by Lightspeed India Partners to scale its AI research agents for semiconductor thermal management.",
    readTime: "3 min read",
    featured: false,
    content: `Deep-tech startup **Discovered Materials** has raised **$9 million (₹85 crore)** in a seed funding round led by **Lightspeed India Partners**, with participation from Y Combinator, Peak XV Partners, and global angel investors including Paul Graham, Gokul Rajaram, and Thariq Shihipar. The fresh funds will be used to expand its team, laboratory, and scale its autonomous AI research agents.

Founded by **Advaith Sridhar** and **Akash Ramdas**, Discovered Materials is an AI-driven deep-tech startup focused on thermal dissipation challenges in AI chips, which can generate more than 140W/cm². The company is developing thermally conductive dielectric materials for 3D chip packaging.

The startup operates cloud-based autonomous AI agents that run thousands of virtual material hypotheses daily, using custom model harnesses incorporating frontier AI models. The AI-generated material candidates are then evaluated through physics simulations to assess their stability, dielectric constants, and thermal properties. The company has also launched the **Material Discovery Bench** to evaluate how frontier AI systems perform on real-world semiconductor material challenges.

Discovered Materials plans to patent promising candidates and license the resulting thermal management technologies to global chipmakers. According to the company, its AI systems have already developed new thermal materials in three months with performance comparable to products that traditionally took years to develop.`,
  },
  {
    id: "nazara-preferential-issue-new-ceo-2026",
    title: "Nazara Hands Its New CEO a 4.67% Stake in a ₹733 Crore Bet on Fresh Leadership",
    date: "06-08-2026",
    category: "Gaming & Media",
    image: "/images/business-insights/nazara-preferential-issue.png",
    excerpt:
      "Gaming major Nazara has approved a ₹733.5 crore preferential share issue that will make incoming CEO Raymond Stauffer a significant shareholder — days after a weak quarter and a founder-led leadership handover.",
    readTime: "3 min read",
    featured: false,
    content: `Gaming and media company **Nazara Technologies** has approved a **preferential issue of equity shares worth up to ₹733.5 crore**, in a move that ties its next chapter of leadership directly to the company's cap table. The proposal still awaits shareholder and regulatory approvals.

The board cleared the issuance of up to **2,39,70,676 equity shares at ₹306 apiece** (including a ₹304 premium) to **six identified investors** on a preferential basis. The names point to an international cohort: **Raymond Albaladejo Stauffer, Marc Sylvester Schutze, Maxime Loppin, Alexandre Paul Jean Noirot Cosson, Alexander Osou and Hugo Rémy Gaston Blavin.** Together, the six will hold a **5.87% stake** in Nazara after the issue.

The standout is Stauffer himself. Appointed Nazara's **chief executive officer earlier this week** and set to take charge from **September 1**, he will receive the lion's share — **1,90,67,969 shares**, giving him a **4.67% stake** in the company. It is a deliberate alignment of interests: the incoming chief executive is being asked to buy into the business he is about to run, not merely draw a salary from it.

The timing is pointed. The fundraise lands just three days after Nazara reported a **soft start to FY27.** Operating revenue fell **14%** year-on-year to **₹429 crore** in the June quarter (from ₹499 crore), and the company slipped to a **net loss of ₹82 crore**, reversing a ₹51 crore profit a year earlier. The red ink was weighed down by ₹62 crore in its share of losses from associates and a ₹22 crore impairment charge — the kind of quarter that often precedes a leadership reset.

That reset is already underway. Founder **Nitish Mittersain** has stepped down as CEO and will continue as **managing director**, turning his focus to long-term strategy and strategic partnerships, while Stauffer takes the operational reins. For a company that pioneered listed gaming in India, the combination of a founder moving to a strategy role, a new CEO with real skin in the game, and fresh capital signals an attempt to steady the ship and reset expectations after a rocky quarter.`,
  },
  {
    id: "homerun-series-a-plus-nexus-2026",
    title: "The Startup Delivering Cement and Plywood to Your Doorstep in 60 Minutes Raises $12 Million",
    date: "06-08-2026",
    category: "Quick Commerce",
    image: "/images/business-insights/homerun-series-a.png",
    excerpt:
      "Bengaluru's HomeRun is applying the quick-commerce playbook to an unglamorous corner of the economy — construction materials — and has raised a $12 million Series A+ led by Nexus Venture Partners to expand.",
    readTime: "3 min read",
    featured: false,
    content: `Quick commerce has conquered groceries, medicines and meals. **HomeRun**, a Bengaluru-based startup, is betting the same ten-minutes-to-your-door logic can work for something far heavier: **cement, plywood, wires and paint.** The company has raised **$12 million** in a **Series A+** round led by **Nexus Venture Partners** to widen that bet.

The round also drew existing backers — **Sorin Investments, Titan Capital, Sparrow Capital, and Consumer Collective by Atrium** — and follows a **$6.6 million** raise earlier this year, a sign of how quickly investor appetite for the category is building. HomeRun plans to use the fresh capital to enter new markets while strengthening its supply chain, technology and product range.

Founded by **Pukhraj Grewal**, HomeRun delivers construction and interior materials to contractors and homeowners **within 60 minutes**, with a catalogue spanning cement, plywood, wires, paints, hardware and other building supplies. It is a deceptively hard problem: unlike a packet of snacks, building materials are bulky, heavy and ordered in unpredictable combinations, which makes fast, reliable fulfilment a genuine operational feat rather than a marketing promise.

The early traction suggests the model resonates. HomeRun says it has fulfilled **more than 100,000 orders** and grown **8x** over the past year, all while operating out of a single city, Bengaluru, and deepening its core product categories rather than sprawling thin. Grewal is no first-timer in the space either — before HomeRun he co-founded the interior-contracting startup **Tornado** and the construction-labour marketplace **Project Hero**, giving him an unusually close view of the messy, fragmented world of Indian construction.

He is not alone in spotting the opportunity. The rapid-delivery-of-building-materials category is heating up: just last week, fellow Bengaluru startup **Fixxly** raised $5.5 million from Accel, Fireside Ventures and Lightspeed, while HomeRun also competes with retailers and players such as IBO and Material Depot. For Nexus Venture Partners — which closed its eighth fund at $700 million to back Indian and US startups across AI, enterprise software, consumer and fintech — the deal is a bet that the next big quick-commerce winner may be found not in the kitchen, but on the construction site.`,
  },
  {
    id: "adiabatic-indigenous-battery-deeptech-2026",
    title: "The Pune Startup Building India's Own Batteries for Robots, Drones and Defence",
    date: "05-08-2026",
    category: "Deep Tech",
    image: "/images/business-insights/adiabatic-battery-tech.png",
    excerpt:
      "Adiabatic Technologies designs its lithium-ion packs, chargers and battery brains in-house — and has already put more than 20,000 of them into robots, drones, defence systems and farm machines across India.",
    readTime: "3 min read",
    featured: false,
    content: `Most of the batteries powering India's robots, drones and defence hardware are still built on imported cells and off-the-shelf electronics. A Pune-based deep-tech startup, **Adiabatic Technologies**, is trying to change that by designing the entire battery system — cell selection, pack architecture, thermal management and its own **Battery Management System (BMS)** — under one roof.

Founded in 2022 by **Darshan Meher**, Adiabatic makes custom lithium-ion battery packs, smart chargers and proprietary BMS units for OEMs in high-reliability industries — the kind of applications where a battery failure is not a nuisance but a mission risk. Its systems are engineered for high discharge performance, fast charging, intelligent monitoring and thermal safety, the qualities that matter when a pack is sitting inside a drone, an autonomous mobile robot or a piece of defence equipment.

The traction is already on the ground rather than on a pitch deck: the company says it has deployed **more than 20,000 battery systems** across **25-plus OEMs**, spanning robotics, defence, drones, agriculture equipment, electric vehicles and solar energy. That breadth is the point — by controlling the design end to end, Adiabatic can tune a pack to the punishing, specialised needs of each sector instead of forcing a generic battery to fit.

The startup now plans to sharpen its focus on specialised platforms for **robotics, autonomous mobile robots (AMRs), industrial automation and unmanned aerial systems**, where reliability and performance are non-negotiable. It intends to scale in-house manufacturing capacity to **100 MWh a year**, backed by a recent seed round co-led by Malpani Ventures and Avinya Ventures, and is building out its engineering team to match.

In a market where energy storage is increasingly strategic — for factories, farms and the armed forces alike — Adiabatic's bet is that the country's next generation of machines will run better on batteries designed in India, for India's own conditions. It competes with a growing pack of domestic energy startups including EMO Energy, Neuron Energy and Inverted Energy.`,
  },
  {
    id: "earthre-inrisk-ai-reinsurance-giftcity-2026",
    title: "India Gets Its First Home-Grown Reinsurer — Powered by Satellites and AI",
    date: "05-08-2026",
    category: "Climate Tech",
    image: "/images/business-insights/inrisk-earthre-climate-ai.png",
    excerpt:
      "InRisk Labs has won the first reinsurer licence at GIFT City's international finance hub for its subsidiary EarthRe — an AI-native platform that prices climate and catastrophe risk using satellite, geospatial and claims data.",
    readTime: "3 min read",
    featured: false,
    content: `As floods, cyclones and crop failures grow costlier and harder to predict, India has taken a notable step toward pricing that risk with its own technology. **InRisk Labs**, a technology-led risk and reinsurance platform, has crossed a regulatory milestone: its subsidiary **EarthRe Insurance IFSC Limited** has become the **first incorporated reinsurer** to receive a licence from the International Financial Services Centres Authority (IFSCA) at **GIFT City**.

The licence marks the company's shift from a pure insurtech platform into an integrated reinsurance group with its own licensed, risk-bearing balance sheet. InRisk Labs will keep building the technology, data and risk-intelligence layer, while EarthRe underwrites the actual reinsurance business — the financial backstop that insurers themselves lean on when disaster strikes.

What makes the effort a genuine tech story is the engine underneath it. EarthRe's platform fuses **climate, geospatial, satellite, exposure and claims data** to sharpen underwriting, pricing, portfolio construction and capital allocation — an "AI-native" approach to a business that has traditionally run on historical tables and human judgment. It is built for **non-life reinsurance** across natural catastrophe, climate risk, property, crop and specialty lines, and plans to offer treaty, facultative, structured and **parametric** products — the kind that pay out automatically when, say, rainfall or wind speed crosses a defined threshold.

The ambition is explicitly national. "India will be the most consequential insurance market over the next two decades. To drive sustainable growth, we must build indigenous capacity and tailored solutions built by India, for India," said Malay Kumar Poddar, CEO of EarthRe. A fresh Series A co-led by Bessemer Venture Partners and Northpoint Capital will fund the underwriting, actuarial, catastrophe-modelling and AI capabilities needed to scale.

For a country that has long depended on global reinsurers to absorb its biggest shocks, a home-grown platform that reads risk through satellites and machine learning — and designs cover for the Global South — is as much an infrastructure bet as a financial one.`,
  },
  {
    id: "alibaba-qwen-max-open-weights-2026",
    title: "Alibaba Gives Away Its Most Powerful AI Model Yet — Free to Download, and Built to Run Inside Its Rivals' Tools",
    date: "05-08-2026",
    category: "Artificial Intelligence",
    image: "/images/business-insights/alibaba-qwen-max.jpg",
    excerpt:
      "Alibaba's new Qwen3.8-Max is the first Max-class model it will release with open weights — a 2.4-trillion-parameter system that comes close to Claude and ChatGPT and ships ready to run inside its rivals' own coding tools.",
    readTime: "3 min read",
    featured: false,
    content: `Alibaba has released **Qwen3.8-Max**, calling it the most capable model it has ever built — and, in a first for the company, it is giving it away. The weights land on **Hugging Face** and **ModelScope** next week, the first time Alibaba has open-sourced a model at its top "Max" tier, after years of keeping that class of system locked behind a paid API.

The scale is enormous. Qwen3.8-Max carries **2.4 trillion parameters** in total, with about **95 billion switched on** for any given query. Parameters are simply the dials a model can turn; the trick here is that only a fraction light up at once. The effect is like a vast library where just the relevant shelf illuminates for each question — which means small businesses and research labs with capable hardware can now run a state-of-the-art model without paying for a full datacenter.

Rather than the usual benchmark-chasing pitch, Alibaba leaned on **endurance**. The company says the model spent 16 days building a coding tool entirely on its own — 265 commits, 127 pull requests and 151 issues with no human touching the keyboard. It spent five days reproducing a research paper it had never seen the code for, then beat that paper's own results by 2.7 points. And in a 24-hour machine-learning contest, it finished ahead of 458 of 526 human teams.

**Built to live inside a rival's tools.** Perhaps the most striking part is the packaging. Qwen3.8-Max ships with setup instructions for **Claude Code** and **Codex** — the coding assistants made by Anthropic and OpenAI — and its API speaks both companies' protocols. Most of Alibaba's own coding benchmarks were run inside Claude Code.

Those benchmarks are candid about where the model stands. Across 31 text tests on Alibaba's own scorecard, **Anthropic's Fable 5** takes 15 first-place spots, **OpenAI's GPT-5.6 Sol** takes nine, and Qwen takes seven; on the 12 coding tests, Qwen wins exactly one. The counterweight is price — Qwen is far cheaper to run, costing roughly **30% of what Fable 5 charges**, so even if it needs more iterations to reach an answer, the total bill can come out lower. And on multimodal work — documents, video, spatial reasoning — the ranking inverts, with Qwen leading most of that table.

The giveaway marks a sharp strategic U-turn. As recently as April, Alibaba had shut down the free tier of Qwen Code and drifted toward closed, paid models after a round of leadership departures. That door is now open again, and the timing is deliberate. Chinese open-weight models have gone from under 2% of tokens on OpenRouter in late 2024 to roughly **61% by mid-2026**, and Qwen has overtaken Meta's Llama as the most self-hosted model in the world.

The backdrop is geopolitical as much as commercial. Washington restricted Fable 5 and Mythos 5 under export controls in June, and Beijing is reportedly weighing limits of its own on Chinese models heading overseas. Alibaba, in short, is losing on paper and winning on distribution — and when the thing you can download for free comes this close, second place starts to look like a very comfortable seat.`,
  },
  {
    id: "profound-ai-rep-seed-2026",
    title: "Ex-Swiggy and Zomato Leaders Launch Profound, an AI Startup That Gives Every Professional Their Own Agent",
    date: "04-08-2026",
    category: "Artificial Intelligence",
    image: "/images/business-insights/profound-ai-rep.jpg",
    excerpt:
      "Bengaluru-based Profound has raised $1.5 million to build an AI 'representative' for every professional — starting with a voice conversation and backed by the founders of Swiggy, Zomato and Razorpay.",
    readTime: "3 min read",
    featured: false,
    content: `A new Bengaluru-based startup wants to give every working professional the kind of representation that until now was reserved for actors and athletes. **Profound**, founded by former product and technology leaders **Anuj Rathi** and **Prashant Parashar**, has launched an AI-powered platform for professional networking and hiring, and raised **$1.5 million** in a seed round to build it out.

The founders bring an unusually deep operating pedigree, with experience spanning **Swiggy, Zomato, Cleartrip, Flipkart, Ola and Walmart Labs** — and the cap table reflects it. The round drew a roll-call of India's consumer-tech elite as angels: Swiggy CEO **Sriharsha Majety**, Swiggy cofounder **Nandan Reddy**, former Zomato cofounder **Pankaj Chaddah**, Razorpay CEO **Harshil Mathur**, WhatsApp's global head **Kunal Shah**, and OfBusiness cofounder **Bhuvan Gupta**, alongside venture firms **Stellaris Venture Partners** and **3one4 Capital**.

The idea at the centre of the product is the **"AI Rep."** Each professional's representative begins with a voice conversation, learning their experience, expertise, working style and career goals. From there, the platform recommends opportunities and quietly makes professional introductions on the user's behalf — the digital equivalent of an agent working the room while you get on with your job. "Just as actors have agents and athletes have managers, Profound gives each professional their own AI Rep," said cofounder and CEO Anuj Rathi.

The same logic runs in reverse for employers. Hiring managers can create AI representatives for specific roles or teams, capturing what they actually need through a voice conversation rather than a static job description — a bet that the messy, human parts of hiring are better expressed in speech than in bullet points.

Profound plans to use the fresh capital to expand its engineering and product teams, sharpen its AI capabilities, and develop the matching-and-introductions engine that sits at its core. It has opened **early access** for a first cohort of users, with a wider beta planned later this year and an ambition to onboard **one million professionals** globally before it fully opens the doors.`,
  },
  {
    id: "leap-india-ipo-august-2026",
    title: "KKR-Backed LEAP India Files RHP for ₹2,480 Crore IPO; Issue Opens August 7",
    date: "03-08-2026",
    category: "IPO & Markets",
    image: "/images/business-insights/leap-india-ipo.png",
    excerpt:
      "Logistics firm LEAP India has filed its RHP for a ₹2,480 crore IPO opening August 7, with a ₹480 crore fresh issue and a ₹2,000 crore KKR-led offer for sale.",
    readTime: "3 min read",
    featured: false,
    content: `Logistics solutions firm LEAP India has filed its red herring prospectus (RHP) with SEBI for a ₹2,480 crore initial public offering, set to open on August 7 and close on August 11 (with the anchor book on August 6). The price band is fixed at ₹151–₹159 per share.

The company, which received SEBI's approval in December, has bumped up its fresh issue to ₹480 crore (from ₹400 crore proposed in its draft filing), with the remaining ₹2,000 crore coming as an offer for sale. The OFS is led by KKR-backed promoter entity Vertical Holdings II Pte. Ltd., selling shares worth ₹1,998.6 crore, alongside a smaller ₹13.8 crore sale by another KKR-linked entity.

Founded in 2013, LEAP India provides pallet pooling, container pooling, and related material-handling solutions, counting leading FMCG, pharma, and e-commerce players among its clients. Of the fresh-issue proceeds, ₹360 crore will go toward repaying certain borrowings, with the rest for general corporate purposes. JM Financial, Avendus Capital, IIFL Capital, and UBS Securities are the book-running lead managers.

As of the RHP, KKR's Vertical Holdings II is the largest shareholder at 73.78%, followed by founder Sunu Mathew with 21.07%; Sixth Sense Ventures, First Bridge Fund, and Madhurima International hold small stakes.

The listing comes on the back of strong numbers: for FY26, LEAP India grew operating revenue 57% year-on-year to ₹730 crore (from ₹466 crore), while profit jumped more than 70% to ₹63 crore.`,
  },
  {
    id: "matel-series-b-uc-impower",
    title: "Matel Raises ₹130 Crore Series B to Scale India-Made EV Powertrains",
    date: "03-08-2026",
    category: "EV & Mobility",
    image: "/images/business-insights/matel-series-b.png",
    excerpt:
      "Pune-based Matel Motion & Energy Solutions has raised ₹130 crore in a Series B led by UC Impower to expand manufacturing and R&D for its EV motors and powertrains.",
    readTime: "3 min read",
    featured: false,
    content: `Pune-based Matel Motion & Energy Solutions has raised ₹130 crore (around $15 million) in a Series B round led by UC Impower. The round also drew Catamaran as a new investor, with existing backer Transition VC participating again — a sharp step up from the $4 million Series A it raised in May 2024.

The startup plans to use the fresh capital to expand manufacturing capacity, deepen research and development, accelerate product development, hire across engineering and production, and support international expansion.

Founded in 2017 by Sunil Patel and Netaji Patro, Matel designs and manufactures motors, motor controllers, and integrated powertrains for automotive and industrial use. Its solutions span the full spectrum of electric vehicles — two-, three-, and four-wheelers, buses, and off-road vehicles — as well as pumping, cooling, and other industrial systems. It began mass production of its powertrains in April 2024 after securing validation and certification from multiple EV OEMs.

On the technology front, Matel has developed magnet-free motor technology and offers IE5 industrial motors, with an even more efficient IE6 motor in development. It currently supplies OEMs across the two-wheeler, three-wheeler, and industrial segments.

The founders bring deep pedigree: CEO Sunil Patel previously led the Chetak EV development programme at Bajaj Auto's R&D division, while co-founder Netaji Patro has held R&D roles at Maruti Suzuki and Bajaj Auto — experience that anchors Matel's bet on building core EV components in India.`,
  },
  {
    id: "snabbit-115000-daily-jobs-q1-fy27",
    title: "Snabbit Crosses 115,000 Daily Jobs as Burn Per Job Falls Below Rs 250",
    date: "02-08-2026",
    category: "Quick Commerce",
    image: "/images/business-insights/snabbit-daily-jobs.png",
    excerpt:
      "Quick home-services startup Snabbit has crossed 115,000 fulfilled jobs in a single day and sharpened its unit economics in Q1 FY27, with burn per job dropping below Rs 250.",
    readTime: "3 min read",
    featured: false,
    content: `Quick home-services startup Snabbit has crossed 115,000 fulfilled jobs in a single day, alongside a notable improvement in its unit economics during the first quarter of FY27.

The company completed roughly 4 million jobs in its core househelp category during Q1 FY27, while consolidated Net Order Value (NOV) — after customer discounts — crossed Rs 130. Crucially, burn per job fell by more than Rs 100 quarter-on-quarter to below Rs 250, and Snabbit maintained that its growth has not been driven mainly by aggressive discounting.

The scale-up has been rapid: Snabbit went from around 400 daily jobs to more than 115,000 a day in under two years, having crossed 50,000 daily jobs and one million monthly jobs earlier this year. It now operates across 10 cities — including Mumbai, Delhi, Pune, Gurgaon, Noida, and Hyderabad — spanning over 150 micromarkets, with early traction in newer categories like Home Cooks and Salon at Home.

Founder and CEO Aayush Agarwal said mature micromarkets now complete more than 2,500 jobs a day, with several residential communities generating over 500 daily jobs, and expects consolidated NOV to improve another 15–20% in the coming months. The platform says it enables more than 100,000 daily earning opportunities for its network of 25,000-plus "Experts."

The milestone comes months after Snabbit raised $56 million in a Series D round (taking total funding to $112 million) — and amid intensifying competition. Rival Urban Company's InstaHelp also crossed 100,000 delivered orders in a single day, and per a recent report completed about 1.9 million orders in July versus Snabbit's 1.85 million, while Pronto crossed 1.25 million bookings.`,
  },
  {
    id: "upi-record-july-2026",
    title: "UPI Hits All-Time High of 23.66 Billion Transactions in July",
    date: "01-08-2026",
    category: "Fintech & Payments",
    image: "/images/business-insights/upi-july-2026-record.png",
    excerpt:
      "UPI processed a record 23.66 billion transactions worth Rs 29.88 lakh crore in July 2026, its highest-ever monthly volume, per NPCI data.",
    readTime: "3 min read",
    featured: false,
    content: `India's Unified Payments Interface (UPI) has set a new record, clocking its highest-ever monthly volume in July 2026 with 23.66 billion transactions worth Rs 29.88 lakh crore, according to data from the National Payments Corporation of India (NPCI).

The July figure surpassed the previous volume record of 23.20 billion transactions set in May. Transaction value stayed just shy of its all-time high of Rs 29.90 lakh crore, also recorded in May. On a daily basis, UPI handled 763 million transactions, with average daily value of Rs 96,383 crore.

Growth continued month-on-month and year-on-year: volume rose 4.1% over June (from 22.72 billion) and value climbed 3.3% (from Rs 28.92 lakh crore), while on an annual basis volume grew 22% and value 19%. UPI had first crossed the 23 billion monthly mark only in May.

Among apps, PhonePe (backed by Walmart) retained its lead as of June with 10.48 billion transactions, followed by Google Pay and Paytm; notably, WhatsApp overtook CRED in monthly volume. NPCI is yet to release app-wise data for July.

UPI's global footprint also keeps widening. Following the Maldives' recent launch of a real-time payment corridor with India, UPI merchant payments are now live in 10 international markets — Bhutan, Singapore, the UAE, France, Mauritius, Sri Lanka, Nepal, Qatar, Cambodia, and the Maldives — with Greece connected for peer-to-peer transfers and remittance linkages live in Singapore and Nepal.`,
  },
  {
    id: "unbloc-yuvraj-singh-founding-team",
    title: "Yuvraj Singh Joins Healthians Founder's Stealth Health Venture UN:BLOC",
    date: "03-08-2026",
    category: "Health Tech",
    image: "/images/business-insights/unbloc-yuvraj-singh.png",
    excerpt:
      "Cricketer Yuvraj Singh has joined UN:BLOC — serial entrepreneur Deepak Sahni's new, still-stealth healthcare startup — as an investor and founding-team member, reuniting the duo behind Healthians.",
    readTime: "3 min read",
    featured: false,
    content: `Cricketer Yuvraj Singh has joined UN:BLOC, the new healthcare venture from serial entrepreneur Deepak Sahni, as both an investor and a member of its founding team — the second company the two have built together.

The partnership is a familiar one. Yuvraj was among the earliest backers of Sahni's previous company, Healthians, which grew into one of India's largest at-home diagnostics networks. This time, he's in from the very beginning.

For now, UN:BLOC is deliberately quiet. Headquartered in Gurugram and still in stealth mode, the company has yet to unveil its product or business model. It says it wants to tackle longstanding problems in healthcare by focusing on areas that have received relatively little attention. Sahni is in early conversations with a close circle from healthcare, business, and other sectors — some of whom are expected to take part in a pre-launch funding round in the coming weeks.

The move also reflects a broader shift in Indian sport: over the past decade, cricketers have gone from brand ambassadors to active startup investors. More than 20 current and former players have backed ventures across fintech, healthtech, D2C, fitness, gaming, EVs, and sports technology. Virat Kohli has built one of the largest startup portfolios among Indian athletes; Yuvraj invests through his YouWeCan Ventures; and, more recently, MS Dhoni, Jasprit Bumrah, and Hardik Pandya backed gaming startup LightFury Games.`,
  },
  {
    id: "vault-virat-kohli-investors",
    title: "Virat Kohli and Brother Vikas Join \"Vault by Virat Kohli\" as Strategic Investors",
    date: "31-07-2026",
    category: "Business & Lifestyle",
    image: "/images/business-insights/vault-virat-kohli.png",
    excerpt: "Premium fitness chain Vault by Virat Kohli has brought cricketer Virat Kohli and his brother Vikas on board as strategic investors, deepening the star's involvement as the brand plans a nationwide expansion.",
    readTime: "3 min read",
    featured: false,
    content: `Premium franchise-led fitness chain Vault by Virat Kohli has formally onboarded cricketer and entrepreneur Virat Kohli and his brother Vikas Kohli as strategic investors, cementing the family's role in the brand that carries his name. The move takes Virat beyond being the face of the chain into an active ownership role, and the backing will fund the company's next phase of national expansion through its franchise-partner model.

Founded in 2023 by Mukesh Gogia, Vault is positioned as a premium fitness and wellness destination — blending strength and functional training, structured programmes, and dedicated recovery facilities. It has partnered with global equipment and recovery names like Matrix, Torque USA, and Precor, with Hyperice powering its recovery rooms.

The Delhi-based brand already operates across Tier I and Tier II cities including Delhi NCR, Bengaluru, Gorakhpur, and Hyderabad, and now wants to push into Tier III markets, betting on rising demand for organised, premium fitness infrastructure.

For India's startup scene, the tie-up is another example of a marquee athlete moving from brand ambassador to genuine business builder — lending both capital and credibility to a homegrown consumer brand.`,
  },
  {
    id: "phonepe-pulsepro-launch",
    title: "PhonePe Launches PulsePro, Turning Payments Data into Market Intelligence",
    date: "31-07-2026",
    category: "Fintech & Innovation",
    image: "/images/business-insights/phonepe-pulsepro.png",
    excerpt: "PhonePe has launched PulsePro, an enterprise intelligence platform that turns anonymised transaction data from its vast payments network into near-real-time market insights for businesses.",
    readTime: "3 min read",
    featured: false,
    content: `PhonePe has launched PulsePro, an enterprise intelligence platform that converts aggregated, anonymised transaction data from its payments network into actionable market insights — a notable step in monetising data as a product.

PulsePro lets businesses analyse consumer spending trends, category performance, and local market dynamics to guide expansion, distribution, site selection, and category growth. PhonePe pitches it as a near-real-time alternative to slow, survey-based market research, covering more than 200 store categories and over 100 market signals down to district and postal-code level — including hyperlocal quick-commerce penetration.

The platform draws on PhonePe's enormous footprint: over 700 million registered users, more than 50 million merchants, and 99% of India's postal codes. It extends PhonePe Pulse, the free public data platform launched in 2021, with PulsePro positioned as a paid, advanced enterprise tier.

Some quirky insights PhonePe surfaced from the data: Chakan in Pune has the most OTT users nationwide, Maharashtra leads in pet-related spending, and Marathahalli in Bengaluru records the most late-night orders in the country. "Businesses today don't just need more data, they need better intelligence," said Karthik Raghupathy, Head of Strategy at PhonePe.`,
  },
  {
    id: "made-in-bharat-space-chips",
    title: "India to Power Its Rockets with Home-Grown \"Made in Bharat\" Space Chips",
    date: "30-07-2026",
    category: "Tech & Innovation",
    image: "/images/business-insights/made-in-bharat-space-chips.png",
    excerpt: "India will begin using domestically developed semiconductor chips in its space launch vehicles, marking a major step toward self-reliance in one of the hardest areas of deep tech.",
    readTime: "3 min read",
    featured: false,
    content: `India is set to take a significant leap in deep-tech self-reliance. On July 27, 2026, Union Minister Ashwini Vaishnaw announced that domestically developed semiconductor chips will soon power Indian space launch vehicles — a milestone that reduces the country's dependence on imported electronics for its most critical missions. The announcement followed a meeting with Skyroot Aerospace, after its Vikram-1 became India's first privately developed orbital-class rocket to successfully reach orbit.

Space is one of the most brutal environments for electronics. Chips that guide navigation, flight control, onboard computers, and communication must survive violent launch vibrations, extreme temperatures, intense radiation, and the vacuum of space — conditions that would destroy ordinary processors. Designing reliable space-grade chips takes years of specialised research, which is why so few countries can do it.

At the heart of India's push is VIKRAM3201, a 32-bit indigenous microprocessor jointly developed by the Semi-Conductor Laboratory (SCL) and the Vikram Sarabhai Space Centre (VSSC). Unveiled at Semicon India 2025, it was space-validated aboard the POEM-4 module on the PSLV-C60 mission. It builds on the 16-bit Vikram1601, which has flown on ISRO vehicles since 2009, and is joined by newer processors like KALPANA3201 and IRIS — a RISC-V controller co-developed by IIT Madras and ISRO on the open-source SHAKTI architecture.

The effort reflects a rare collaboration across ISRO, SCL, VSSC, IIT Madras, and private players like Skyroot — combining research, academia, and industry. As India's launch cadence and satellite ambitions grow, these home-grown chips are expected to become the quiet backbone of its next generation of rockets and spacecraft.`,
  },
  {
    id: "instamart-nandita-sinha-ceo",
    title: "Instamart Names Former Myntra CEO Nandita Sinha as CEO; Amitesh Jha Resigns",
    date: "30-07-2026",
    category: "Quick Commerce",
    image: "/images/business-insights/instamart-nandita-sinha.png",
    excerpt: "Swiggy's quick commerce arm Instamart has appointed former Myntra CEO Nandita Sinha as its chief executive, effective August 3, as Amitesh Jha steps down.",
    readTime: "3 min read",
    featured: false,
    content: `Swiggy's quick commerce arm Instamart has appointed former Myntra CEO Nandita Sinha as its Chief Executive Officer, effective August 3. She succeeds Amitesh Jha, who has resigned to pursue other opportunities; Jha had joined Instamart as CEO in August 2024 after leaving Flipkart.

Swiggy said Jha tendered his resignation on July 28 and will step out of the company's senior management from August 3. Group CEO Sriharsha Majety credited him with leading Instamart through a key phase of expansion — including the launch of Noice and improvements in contribution margins — while welcoming Sinha's "vision, customer obsession and operational rigor."

Sinha arrives with more than two decades across consumer internet, e-commerce, and FMCG. At Myntra, she led the platform through market-share gains and EBITDA profitability, and has previously held leadership roles at Flipkart, Britannia, and Hindustan Unilever. At Instamart, she will focus on expanding assortment, improving profitability, strengthening customer experience, and driving operational excellence.

The change marks the third senior-level exit at Instamart in recent months, following the departures of COO Ankit Jain and CBO Hari Kumar. Jain has since joined listed retailer Nykaa to lead its quick commerce vertical, Nykaa Now.`,
  },
  {
    id: "table-space-350mn-ipo",
    title: "Table Space to File Draft Papers for $350 Million IPO Next Month: Report",
    date: "28-07-2026",
    category: "IPO & Markets",
    image: "/images/business-insights/table-space-ipo.png",
    excerpt: "Managed workspace provider Table Space is reportedly set to file its DRHP with SEBI next month for a public issue of up to $350 million, combining a ₹1,000 crore fresh issue with an offer for sale.",
    readTime: "3 min read",
    featured: false,
    content: `Managed office solutions provider Table Space is reportedly preparing to file its draft red herring prospectus (DRHP) with SEBI next month for a public issue worth up to $350 million.

According to a Bloomberg report, the company is looking to raise up to $350 million (about ₹3,353 crore), through a mix of fresh equity shares worth around ₹1,000 crore and an offer for sale by existing shareholders. Responding to Inc42's queries, a Table Space spokesperson declined to comment on "market speculation or media reports." The company had earlier raised $300 million in equity from global private equity firm Hillhouse Capital in 2022.

Founded in 2017 by the late Amit Banerji and Karan Chopra — and now led by Chopra and Kunal Mehra as co-CEOs — Table Space provides managed workspaces for large enterprises and global capability centres (GCCs), offering customised offices, ready-to-move suites, and workplace management services. It currently manages over 11 million sq ft across 80-plus centres in nine Indian cities, serving more than 425 enterprise clients.

Financially, the company's operating revenue jumped 51% to ₹1,360 crore in FY25, from ₹908 crore in FY24, though it reported a net loss of ₹1,561 crore (versus an ₹11 crore profit the previous year), largely due to exceptional items.

The plans come amid strong investor interest in India's flexible workspace sector, with peers such as Awfis, Smartworks, WeWork India, and IndiQube having gone public in recent years.`,
  },
  {
    id: "pine-labs-q1-fy27-results",
    title: "Pine Labs Reports ₹737 Crore Revenue in Q1 FY27 as Profit Jumps Over 4x",
    date: "28-07-2026",
    category: "Fintech",
    image: "/images/business-insights/pine-labs-q1.png",
    excerpt: "Fintech major Pine Labs posted ₹737 crore in Q1 FY27 revenue, up 20% year-on-year, while net profit jumped fourfold to ₹20 crore.",
    readTime: "3 min read",
    featured: false,
    content: `Fintech major Pine Labs has reported a strong start to the fiscal year ending March 2027, with operating revenue growing 20% year-on-year and profit jumping fourfold.

Revenue from operations rose to ₹737 crore in Q1 FY27, up from ₹616 crore a year earlier. The digital infrastructure and transaction platform was the largest contributor at ₹499 crore (up 14.9%), while the issuing and acquiring platform grew 31% to ₹238 crore. Including non-operating income, total income reached ₹766 crore.

Crucially, revenue grew faster than costs. Total expenditure rose 10.6% to ₹728 crore, even as employee-benefit expenses — the company's biggest cost — actually fell 7.9% to ₹268 crore. The result: net profit surged to ₹20 crore, up from ₹5 crore in the same quarter last year. On a unit level, Pine Labs spent ₹0.99 to earn every rupee of operating revenue, an improvement from ₹1.07 a year ago.

The Bengaluru-based company's shares traded around ₹151 during the day, giving it a market capitalisation of roughly ₹17,188 crore.`,
  },
  {
    id: "snitch-acquires-berrylush",
    title: "Snitch Acquires Berrylush to Enter Women's Fashion",
    date: "28-07-2026",
    category: "Consumer & Brands",
    image: "/images/business-insights/snitch-berrylush.png",
    excerpt: "D2C fashion brand Snitch has acquired women's label Berrylush, marking its first major expansion beyond menswear as it builds a broader portfolio of fashion brands.",
    readTime: "3 min read",
    featured: false,
    content: `D2C fashion brand Snitch has acquired women's fashion label Berrylush, marking its entry into the women's apparel segment as it expands beyond its menswear roots. Financial details of the transaction were not disclosed.

Berrylush will continue to operate under its own brand while tapping Snitch's capabilities across product development, technology, supply chain, marketing, and omnichannel retail. Snitch will work with Berrylush co-founder Anusha Chandrashekar and her team to accelerate product innovation and expand the brand's presence.

"Entering women's fashion has always been part of our long-term vision. Instead of starting from zero, we saw an opportunity to build on Berrylush's strong foundation," said Siddharth Dungarwal, founder and CEO of Snitch.

The deal comes a little over a year after Snitch raised $40 million in a Series B round led by 360 ONE Asset, taking its total funding past $53 million. The company's revenue grew 81% to ₹900 crore in FY26, from ₹498 crore a year earlier — and the Berrylush acquisition marks its first step toward building a multi-brand fashion house.`,
  },
  {
    id: "apollo-eplane-electric-air-ambulance",
    title: "Apollo & The ePlane Company Join Forces for India's First Electric Air Ambulance",
    date: "28-07-2026",
    category: "Health Tech & Mobility",
    image: "/images/business-insights/apollo-eplane-air-ambulance.png",
    excerpt: "Apollo Hospitals and The ePlane Company have signed an MoU to bring electric air ambulances and medical delivery drones into India's emergency healthcare system.",
    readTime: "3 min read",
    featured: false,
    content: `In a landmark move for Indian healthcare, Apollo Hospitals and The ePlane Company have signed a Memorandum of Understanding (MoU) to introduce electric air ambulances and medical delivery drones into the country's emergency care system. The MoU was signed in Chennai and announced at the Farnborough International Airshow in the UK on July 23.

Under the partnership, Apollo Hospitals will evaluate ePlane's e200X electric vertical take-off and landing (eVTOL) aircraft for uses including inter-hospital patient transfers, trauma response, cardiac and stroke emergencies, and organ transportation. The aircraft is designed to move patients up to seven times faster than road transport — cutting the delays caused by traffic congestion and long distances that so often prove fatal in emergencies.

The collaboration will also explore medical delivery drones developed by Amber Wings, a subsidiary of The ePlane Company, to transport critical materials such as blood products, organs, vaccines, medicines, and diagnostic samples between facilities.

The ePlane Company recently unveiled the first full-scale prototype of its e200X, designated PT-01, which has entered ground testing ahead of planned certification flight tests in 2027, with commercial operations targeted from 2028. If realised, the tie-up could make emergency air mobility a practical reality for Indian patients — a significant step for the country's healthcare and deep-tech ambitions.`,
  },
  {
    id: "bombay-shaving-company-fy26-results",
    title: "Bombay Shaving Company Revenue Jumps to ₹635 Crore, Nears Break-Even",
    date: "28-07-2026",
    category: "Consumer & Brands",
    image: "/images/business-insights/bombay-shaving-company.png",
    excerpt: "Bombay Shaving Company's parent more than doubled revenue to ₹635 crore in FY26 and posted its first-ever positive adjusted EBITDA, signalling the grooming brand is closing in on profitability ahead of a planned IPO.",
    readTime: "3 min read",
    featured: false,
    content: `Visage Lines Personal Care, the parent of Bombay Shaving Company, has reported a 2.4x jump in operating revenue for FY26, alongside its first-ever positive adjusted EBITDA of ₹2 crore — a sign the grooming brand is finally converting scale into sustainable economics.

Revenue from operations surged 139% to ₹635 crore in FY26, up from ₹266 crore a year earlier. The company's core personal care products — its flagship men's grooming brand Bombay Shaving Company and women's care brand Bombae — contributed over 91% of that, at ₹581 crore. A services arm, 100Days, and interest income took total revenue to ₹641 crore.

Higher sales came with heavy investment: material costs rose 2.8x to ₹370 crore, while advertising and promotion climbed 55% to ₹158 crore. Even so, the Gurugram-based company narrowed its net loss sharply — down 85% to ₹9 crore, from ₹58 crore in FY25.

The company last raised ₹136 crore (around $15.3 million) in November 2025, in a round led by Sixth Sense Ventures with participation from founder Shantanu Deshpande and former cricketer Rahul Dravid, as it gears up for a potential IPO.`,
  },
  {
    id: "flipkart-food-delivery-push",
    title: "Flipkart Pushes Deeper Into Food Delivery",
    date: "27-07-2026",
    category: "E-commerce",
    image: "/images/business-insights/flipkart-food-delivery.jpeg",
    excerpt: "Flipkart's 'digital mall' strategy is extending into food delivery, adding a new vertical to compete with Swiggy, Zomato, and Rapido as it aims to become a one-stop consumer destination.",
    readTime: "3 min read",
    featured: false,
    content: `Flipkart's expansion beyond e-commerce continued this week as reports on July 26 detailed the company's "digital mall" strategy extending into food delivery, adding a new vertical to compete with established players like Swiggy, Zomato, and Rapido.

This follows Flipkart's confirmation days earlier that it would formally enter the food delivery space, signaling a broader ambition to transform its platform into a one-stop consumer destination spanning shopping, quick commerce, and now dining.

The move intensifies competition across India's already crowded online food and delivery ecosystem as major players jockey for a share of daily consumer spending.`,
  },
  {
    id: "meesho-q1-fy27-results",
    title: "Meesho Hits ₹3,713 Crore in Q1 Revenue and Cuts Losses by 54% as Path to Profit Sharpens",
    date: "24-07-2026",
    category: "E-commerce",
    image: "/images/business-insights/meesho-q1.png",
    excerpt: "Meesho reported Q1 FY27 revenue of ₹3,713 crore while narrowing its net loss by 54%, signalling the SoftBank-backed social commerce giant is closing in on profitability.",
    readTime: "3 min read",
    featured: false,
    content: `Meesho's latest numbers tell a simple story: the company is getting much closer to making money. In Q1 FY27, the social commerce platform posted ₹3,713 crore in revenue, roughly flat from a year ago, but its net loss shrank by 54%. For a SoftBank-backed business that has spent years chasing scale, that is the more important figure.

What has kept Meesho going is a customer that most of its rivals barely reach — the first-time online shopper in Tier 2, 3, and 4 towns, hunting for the lowest possible price. That reseller-driven, ultra-low-cost model has held up well even as quick commerce and premium e-commerce fought over the metros, because Meesho is simply playing a different game.

Most of the improvement came from the unglamorous work of running the business better: cheaper fulfilment, stronger supplier terms, and less money spent on marketing for every order placed. Put together, it has Meesho on track to potentially turn profitable in FY27 — a first for India's social commerce space.

An IPO is widely expected in 2027, and on its recent $2.1 billion valuation, this quarter only strengthens the argument that Meesho is one of the few e-commerce names in India that genuinely matters outside Flipkart and Amazon.`,
  },
  {
    id: "blinkit-spoilage-q1-fy27",
    title: "Blinkit Lost ₹308 Crore to Spoiled Goods in One Quarter — Nearly 3x Its Own EBITDA",
    date: "23-07-2026",
    category: "Quick Commerce",
    image: "/images/business-insights/blinkit-spoilage.jpeg",
    excerpt: "Blinkit lost around ₹308 crore to expired inventory, damage, transit loss, and theft in Q1 FY27 — nearly three times its quarterly adjusted EBITDA — as its inventory-led model amplifies risk.",
    readTime: "3 min read",
    featured: false,
    content: `Blinkit, India's dominant quick-commerce platform and now the largest revenue contributor for its parent Eternal, disclosed a striking operational challenge in its Q1 FY27 results: it lost approximately ₹308 crore — roughly 1.8% of its net order value — to expired inventory, damaged goods, items lost during transit, and theft. That figure is nearly three times Blinkit's quarterly adjusted EBITDA of ₹102 crore.

The disclosure comes as Blinkit has transitioned from a marketplace model to an inventory-led model, meaning it now buys and holds goods directly rather than connecting buyers and sellers. The shift has supercharged revenue — up 553% year-on-year to ₹15,664 crore — but has also amplified inventory risk.

Blinkit added 200 dark stores in the quarter, taking its network to 2,443 stores.

The spoilage figure will be a central point of scrutiny for investors tracking the company's path to sustainable profitability.`,
  },
  {
    id: "india-d2c-beyond-roas-playbook",
    title: "India's D2C Founders Are Abandoning the ROAS Playbook and Rethinking Growth",
    date: "22-07-2026",
    category: "Consumer & Brands",
    image: "/images/business-insights/d2c-roas-playbook.jpeg",
    excerpt: "India's direct-to-consumer brands are shifting away from ROAS obsession toward brand equity, owned channels, and repeat-customer economics as paid-acquisition costs climb.",
    readTime: "3 min read",
    featured: false,
    content: `A widely discussed Inc42 analysis argues that India's direct-to-consumer brands are entering a fundamental strategic reset — moving away from ROAS (Return on Ad Spend) obsession and toward brand equity, owned channels, and repeat-customer economics.

Rising performance marketing costs on Meta and Google, combined with investor pressure for profitability, have made pure paid-acquisition strategies unsustainable. Smarter D2C founders are now investing in WhatsApp, creator communities, newsletters, and offline touchpoints.

Brands such as BlueStone, Mamaearth, and SUGAR Cosmetics have already made this shift — and hit sequential quarterly profitability as a result.

The broader signal: the next generation of Indian D2C winners will be built on community and trust, not just performance ad budgets.`,
  },
  {
    id: "bharatpe-sg-finserve-succesship-paperless-credit",
    title: "BharatPe, SG Finserve and Succesship Join Forces to Bring Paperless Credit to India's Merchants",
    date: "21-07-2026",
    category: "Fintech & Lending",
    image: "/images/business-insights/bharatpe-sg-finserve.jpeg",
    excerpt: "SG Finserve has partnered with BharatPe Money and Succesship Technologies to launch a fully digital, paperless credit solution for India's merchants and MSMEs.",
    readTime: "3 min read",
    featured: false,
    content: `NBFC SG Finserve has partnered with BharatPe Money — the lending arm of payments unicorn BharatPe — and fintech infrastructure firm Succesship Technologies to launch a fully digital, paperless credit solution for India's merchants and MSMEs.

Built in compliance with RBI's Digital Lending Guidelines, the product offers faster loan approvals, minimal documentation, and seamless onboarding, targeting the large pool of small business owners who lack access to formal credit.

The collaboration connects SG Finserve's lending capital, BharatPe's merchant network of millions, and Succesship's technology infrastructure.

The partnership reflects a growing playbook in Indian fintech — stacking complementary capabilities across NBFCs, payment platforms, and B2B infrastructure players to serve the underbanked MSME segment at scale, rather than building end-to-end in-house.`,
  },
  {
    id: "physicswallah-acquires-sarrthi-ias",
    title: "PhysicsWallah Acquires UPSC Platform Sarrthi IAS, Expanding Deeper Into Competitive Exam Prep",
    date: "20-07-2026",
    category: "Edtech & M&A",
    image: "/images/business-insights/physicswallah-sarrthi-ias.jpeg",
    excerpt: "Edtech unicorn PhysicsWallah has acquired UPSC prep platform Sarrthi IAS, gaining a direct foothold in one of India's most competitive exam markets.",
    readTime: "3 min read",
    featured: false,
    content: `Edtech unicorn PhysicsWallah has acquired Sarrthi IAS, a dedicated UPSC civil services exam preparation platform, adding another brand to its rapidly growing stable of exam-prep products beyond its engineering and medical coaching roots.

The deal gives PhysicsWallah a direct foothold in the UPSC segment, one of India's most competitive and emotionally charged education markets, with hundreds of thousands of aspirants enrolling annually. PW has been on an acquisition spree as it diversifies from its flagship JEE and NEET content into competitive government job preparation, skill development, and K–12 tutoring.

Sarrthi IAS brings an established community of civil services aspirants, curated content, and experienced faculty.

The acquisition reflects a broader trend of edtech platforms consolidating niche players to build end-to-end learning ecosystems that cover a student from school through every major competitive exam they may sit in their lifetime.`,
  },
  {
    id: "india-first-hydrogen-train",
    title: "India Launches Its First Hydrogen-Powered Train",
    date: "15-07-2026",
    category: "Energy & Infrastructure",
    image: "/images/business-insights/hydrogen-train.jpg",
    excerpt: "India has launched its first hydrogen-powered train, a milestone in its green mobility journey that emits only water vapor and heat instead of greenhouse gases.",
    readTime: "3 min read",
    featured: false,
    content: `India has taken a major step toward sustainable transportation with the launch of its first hydrogen-powered train, marking a significant milestone in the country's green mobility journey. Developed under Indian Railways' broader decarbonization strategy, the train uses hydrogen fuel cells to generate electricity, emitting only water vapor and heat instead of harmful greenhouse gases.

Hydrogen-powered trains offer a cleaner alternative to diesel locomotives, particularly on non-electrified rail routes where full electrification may not be immediately feasible. This initiative aligns with India's commitment to achieving net-zero emissions by 2070 while strengthening energy security through cleaner technologies.

Beyond reducing carbon emissions, the project is expected to accelerate innovation in hydrogen production, fuel infrastructure, and advanced railway engineering.

As India continues investing in sustainable transport, hydrogen-powered railways could become a key pillar of the nation's future mobility ecosystem, reinforcing its ambition to emerge as a global leader in clean energy and green infrastructure.`,
  },
  {
    id: "india-uk-ceta-enters-force",
    title: "India–UK CETA Enters Into Force, Granting Duty-Free Access Across 99% of Tariff Lines",
    date: "15-07-2026",
    category: "Trade & Policy",
    image: "/images/business-insights/india-uk-ceta.jpeg",
    excerpt: "The India–UK Comprehensive Economic and Trade Agreement came into force on July 15, 2026, eliminating UK tariffs on 99% of Indian exports — India's most ambitious trade deal with a G7 nation.",
    readTime: "3 min read",
    featured: false,
    content: `The India–UK Comprehensive Economic and Trade Agreement (CETA), along with its companion Double Contribution Convention (DCC), officially came into force on July 15, 2026. Concluded after 14 rounds of negotiations and signed in London in July 2025, it is India's most ambitious trade deal with a G7 nation.

The UK immediately eliminates tariffs on 99% of Indian exports — removing duties of up to 70% on processed foods, 21.5% on marine products, 12% on textiles, and 8% on pharmaceuticals.

The DCC simultaneously exempts Indian professionals on temporary UK assignments from paying social security contributions for up to five years, covering over 75,000 workers across IT, engineering, healthcare, and finance.

Commerce Secretary Rajesh Agrawal described it as a "gold standard" agreement spanning 30 chapters — including digital trade, government procurement, and professional mobility — and a defining step toward Viksit Bharat 2047.`,
  },
  {
    id: "made-in-india-chocolate-brands",
    title: "Made in India: Homegrown Chocolate Brands Redefining Premium",
    date: "09-07-2026",
    category: "Consumer & Brands",
    image: "/images/business-insights/made-in-india-chocolates.jpeg",
    excerpt: "A new generation of Indian chocolatiers is combining locally sourced cacao, artisanal craft, and world-class packaging to turn homegrown chocolate into a global contender.",
    readTime: "3 min read",
    featured: false,
    content: `India's chocolate industry is quietly undergoing a remarkable transformation. While global brands have long dominated store shelves, a new generation of Indian chocolatiers is redefining what premium chocolate means — combining locally sourced cacao, artisanal craftsmanship, innovative flavours, and world-class packaging. From bean-to-bar makers working directly with farmers to luxury gifting brands crafting handmade bonbons and pralines, Indian chocolate is no longer just an alternative; it is becoming a global contender.

Entisi — Founded by entrepreneur Nikki Thakker, Entisi has built a reputation for elegant, handcrafted chocolates designed for celebrations and premium gifting. Its collection spans bonbons, pralines, dragées, bars, and curated hampers, from dark and milk chocolate to sugar-free and dietary-specific options — reflecting how Indian premium chocolate is evolving in taste, presentation, and gifting culture.

Bombay Sweet Shop — Blending India's traditional mithai heritage with modern confectionery, Bombay Sweet Shop reinvents classics like laddoos and barfis while also offering chocolate products, festive assortments, and contemporary gift boxes. It represents a new wave of Indian brands successfully merging nostalgia with innovation.

Jakobi Chocolatier — Based in Kochi, Jakobi crafts artisanal chocolates including truffles, bonbons, filled bars, and signature slabs, with seasonal collections and sugar-free options. Its focus on quality and presentation showcases India's growing expertise in handcrafted chocolate making.

Naviluna — Originating from Mysuru, Naviluna works closely with cacao farmers across Karnataka and Kerala to produce chocolate from organically grown Indian cacao. Its low-heat processing helps preserve the bean's natural flavour, resulting in distinctive dark and milk chocolate bars, and highlights India's growing bean-to-bar movement.

India is emerging as one of the most exciting destinations for premium chocolate thanks to high-quality Indian-grown cacao, direct partnerships with local farmers, flavours inspired by Indian ingredients, premium gifting-focused packaging, and rising global recognition for artisanal craftsmanship. As consumer preferences shift toward authenticity, sustainability, and locally made premium products, Indian chocolatiers are proving they can compete with the best in the world — and supporting them means backing Indian entrepreneurs, farmers, designers, and artisans building a stronger food and luxury ecosystem.`,
  },
  {
    id: "world-bank-rooftop-solar-surya-ghar",
    title: "World Bank to Mobilise $4.2 Billion for India's Rooftop Solar Drive",
    date: "09-07-2026",
    category: "Energy & Climate",
    image: "/images/business-insights/world-bank-rooftop-solar.jpeg",
    excerpt: "The World Bank is set to mobilise $4.2 billion in private financing, plus an $890 million direct package, to accelerate rooftop solar adoption under India's PM Surya Ghar scheme.",
    readTime: "3 min read",
    featured: false,
    content: `The World Bank is set to mobilise USD 4.2 billion in private financing, alongside an USD 890 million direct package, to accelerate rooftop solar adoption under India's PM Surya Ghar scheme. The initiative is a cornerstone of India's clean energy push, bringing solar power directly to millions of households nationwide.

The move comes as India navigates a delicate balancing act between energy security, industrial growth, and climate commitments, particularly amid volatile global energy markets driven by ongoing geopolitical tensions.

Separately, Gujarat unveiled its Data Centre Policy 2026–29, targeting hyperscale data centre and AI infrastructure investments to support the state's vision of a USD 3.5 trillion economy by 2047.

Together, these developments reflect a broader national strategy in which energy transition and digital infrastructure are being pursued in tandem as twin pillars of India's long-term economic ambition.`,
  },
  {
    id: "tripura-business-conclave-2026-mous",
    title: "Tripura Signs 43 MoUs Worth ₹10,000 Crore at Business Conclave 2026",
    date: "09-07-2026",
    category: "Economy & Investment",
    image: "/images/business-insights/tripura-business-conclave.png",
    excerpt: "Tripura signed 43 MoUs worth over ₹10,000 crore at the Destination Tripura Business Conclave 2026, a landmark haul for a state that has long struggled to attract large-scale private capital.",
    readTime: "3 min read",
    featured: false,
    content: `India's northeastern states have long been viewed as laggards in attracting industrial investment, but Tripura is making a pointed statement to the contrary. The state signed 43 MoUs worth over ₹10,000 crore at the Destination Tripura Business Conclave 2026 — a significant haul for a region that has historically struggled to draw large-scale private capital.

The conclave signals a broader push by northeastern states to leverage their strategic location bordering Bangladesh, Myanmar, and the wider Southeast Asian corridor as India deepens its Act East policy. Sectors including infrastructure, tourism, agro-processing, and renewable energy featured prominently among the investment commitments.

The development aligns with the central government's increasing focus on unlocking the economic potential of India's northeast as a gateway to ASEAN markets, with improved connectivity and logistics investment laying the groundwork for a new chapter in regional industrial growth.`,
  },
  {
    id: "cci-approves-upgrad-unacademy-acquisition",
    title: "CCI Clears upGrad's Acquisition of Unacademy — at a Fraction of Its Old Value",
    date: "07-07-2026",
    category: "Edtech & M&A",
    image: "/images/business-insights/upgrad-unacademy.png",
    excerpt: "India's competition regulator has approved upGrad's acquisition of Unacademy, valuing the edtech rival at around ₹2,055 crore — a steep fall from its $3.4 billion pandemic-era peak.",
    readTime: "3 min read",
    featured: false,
    content: `India's competition regulator cleared the way on July 7 for edtech platform upGrad to acquire rival Unacademy, marking one of the biggest deals in Indian online education history.

The transaction values Unacademy at roughly ₹2,055 crore ($218 million) — a dramatic fall from the $3.4 billion valuation it commanded at the height of the pandemic-era edtech boom in 2021, when investors were pouring money into online learning at an unprecedented pace. The deal is structured as an all-share transaction, meaning Unacademy shareholders will receive upGrad stock rather than cash.

For upGrad, led by entrepreneur Ronnie Screwvala, the acquisition is a strategic expansion into test preparation and K-12 learning — segments it previously had little presence in — and is expected to add around ₹500 crore to its annual revenue.

The timing is telling: upGrad only recently turned profitable after years of losses, and Unacademy has been restructuring since its post-pandemic slowdown. India's edtech sector, once defined by sky-high valuations and aggressive growth, is now consolidating around survival and scale.`,
  },
  {
    id: "india-uk-trade-pact-july-15",
    title: "India–UK Trade Pact Set to Take Effect July 15",
    date: "07-07-2026",
    category: "Trade & Policy",
    image: "/images/business-insights/india-uk-trade-pact.png",
    excerpt: "The finance ministry has notified rules of origin under the India–UK trade pact, clearing the way for the agreement to come into force from July 15.",
    readTime: "3 min read",
    featured: false,
    content: `The finance ministry has notified the rules for determining the origin of goods under the India–UK trade pact, clearing the way for the agreement to take effect from July 15. The deal has been long in the making — years of negotiations that repeatedly stalled over differences on tariffs, worker mobility, and Scotch whisky duties. Its imminent rollout marks a significant moment in India's trade diplomacy.

India's free trade agreements with the UK and the EU are expected to boost toy exports through zero-duty market access, supported by fresh investments, expanding manufacturing capacity, and favourable government policies. Beyond toys, sectors such as pharmaceuticals, textiles, and IT services stand to gain considerably.

Commerce Minister Piyush Goyal has said the Trade and Technology Council dialogue will complement the recently concluded India–EU free trade agreement, while India aims to seal a Canada FTA within six months — signalling an ambitious run of trade-deal activity on the horizon.`,
  },
  {
    id: "fizzy-goblet-kareena-kapoor-investment",
    title: "Fizzy Goblet Draws Strategic Investment from Kareena Kapoor Khan, Eyes Rs 100 Crore Run Rate",
    date: "07-07-2026",
    category: "Retail & Investment",
    image: "/images/business-insights/fizzy-goblet-kareena.png",
    excerpt: "Homegrown footwear brand Fizzy Goblet has secured a strategic investment from actor Kareena Kapoor Khan as it targets an annual revenue run rate of over Rs 100 crore.",
    readTime: "3 min read",
    featured: false,
    content: `Homegrown footwear and accessories label Fizzy Goblet has announced a strategic investment from actor Kareena Kapoor Khan, deepening a bond that started when she began wearing the brand organically in 2014 and later became its brand ambassador in 2022.

The move takes Kapoor Khan beyond endorsements into an active business role — she will now weigh in on design selection and support brand-building efforts across India and international markets.

Founded more than 12 years ago by Laksheeta Govil with a modest initial investment of just Rs 1 lakh, Fizzy Goblet built its name around traditional Indian footwear such as juttis and kolhapuris. The brand ran as a bootstrapped venture before raising institutional capital from Accel. It currently operates at an annual revenue run rate of around Rs 60 crore and is aiming to cross Rs 100 crore in the coming year.

Notably, the company says its growth has been driven entirely through its own channels — every sale flows through its website and company-owned stores, with no reliance on marketplaces or franchise partners. Its retail footprint has grown from four stores in 2022 to 16 company-owned outlets today.

"Our vision is to make Fizzy Goblet the first globally recognised Indian footwear and accessories brand. Having Kareena on board as a strategic partner is the first major step on that journey," said founder Laksheeta Govil. Kapoor Khan added that her conviction in what Govil is building "has only grown," noting the brand has "always been part of my wardrobe."`,
  },
  {
    id: "cultfit-drhp-ipo-filing",
    title: "Cult.fit Files for IPO with SEBI, Eyeing Rs 950 Crore Fresh Issue",
    date: "07-07-2026",
    category: "IPO & Markets",
    image: "/images/business-insights/cultfit-ipo.png",
    excerpt: "Fitness platform Cult.fit has filed its draft papers with SEBI for an IPO combining a Rs 950 crore fresh issue with a 17.86 crore share offer for sale by existing backers.",
    readTime: "3 min read",
    featured: false,
    content: `Fitness and wellness company Cult.fit has taken a decisive step towards the public markets, submitting its draft red herring prospectus (DRHP) to the Securities and Exchange Board of India for a proposed initial public offering.

The offering pairs a fresh issue of shares worth up to Rs 950 crore with an offer for sale of as many as 17.86 crore shares from existing investors. The company has also flagged a possible pre-IPO placement of up to Rs 190 crore, which would trim the fresh issue by an equivalent amount. The final deal size will crystallise once the price band is set.

Among the selling shareholders, Temasek-backed MacRitchie Investments is set to be the largest, parting with up to 2.47 crore shares. Others trimming their stakes include Fitness First Luxembourg, IDG Ventures India, Tata Digital, Chiratae Trust, Accel entities, Kalaari Capital and Schroders Capital, alongside co-founder Mukesh Bansal, who plans to offload up to 1.6 crore shares.

Cult.fit intends to channel roughly Rs 217.5 crore of the proceeds into lease and rental costs for its existing centres, Rs 120 crore towards paring down debt, and Rs 75 crore into marketing and brand building, with the balance earmarked for general corporate use. Ahead of the filing, the company shored up its board with independent directors Kalpana Morparia, Arun M Kumar, Indu Bhushan and Pragya Misra to satisfy governance norms.

Founded in 2016 by Mukesh Bansal and Ankit Nagori, Cult.fit now runs more than 700 fitness centres nationwide alongside its Cultsport and Carefit arms. The company has drawn over $714 million across 16 funding rounds and was last valued near Rs 12,600 crore (about $1.5 billion). For FY26, it posted revenue of Rs 1,720 crore while narrowing its net loss by 48% to Rs 252 crore. Axis Capital, Goldman Sachs (India), Jefferies India and JM Financial are steering the issue as lead managers.`,
  },
  {
    id: "ai-for-good-global-commission-indian-leaders",
    title: "Ambani, Sunil Mittal and Lakshmi Mittal Named Founding Members of AI for Good Global Commission",
    date: "07-07-2026",
    category: "Tech & AI Policy",
    image: "/images/business-insights/ai-for-good-commission.jpeg",
    excerpt: "Mukesh Ambani, Sunil Bharti Mittal, and Lakshmi N. Mittal have been named founding members of the ITU's newly launched 44-member AI for Good Global Commission.",
    readTime: "3 min read",
    featured: false,
    content: `Three of India's most prominent business leaders — Mukesh Ambani, chairman of Reliance Industries; Sunil Bharti Mittal, founder and chairman of Bharti Enterprises; and Lakshmi N. Mittal, executive chairman of ArcelorMittal — have been named founding members of the newly launched AI for Good Global Commission.

Established under the International Telecommunication Union (ITU), the 44-member body is co-chaired by Rwanda's President Paul Kagame and Salesforce CEO Marc Benioff, with ITU Secretary-General Doreen Bogdan-Martin as vice-chair. The commission brings together heads of state, industry CEOs, and UN agency leaders — including Nvidia's Jensen Huang, Amazon's Andy Jassy, and Microsoft's Brad Smith — to forge practical, responsible AI pathways that strengthen trust, expand access, and ensure developing nations are not left behind.

Its inaugural meeting opens today at the ITU's AI for Good Global Summit 2026 in Geneva, running alongside the first UN-mandated Global Dialogue on AI Governance.`,
  },
  {
    id: "world-bank-1-5-bn-job-creation-india",
    title: "World Bank Approves $1.5 Bn to Accelerate Private-Sector Job Creation in India",
    date: "07-07-2026",
    category: "Economy & Policy",
    image: "/images/business-insights/world-bank-job-creation.png",
    excerpt: "The World Bank has approved $1.5 billion in Development Policy Financing to back structural reforms aimed at generating private-sector-led employment for 11 million young Indians.",
    readTime: "3 min read",
    featured: false,
    content: `The World Bank has approved $1.5 billion in Development Policy Financing to support a sweeping programme of structural reforms in India aimed at generating private-sector-led employment. The Boosting Job Creation initiative is designed to create opportunities for 11 million young Indians expected to enter the labour market over the next two decades.

The package backs reforms in tax simplification, trade integration, and regulatory improvements, while actively targeting a reduction in barriers to entrepreneurship and a significant increase in female labour force participation. The financing complements India's broader Viksit Bharat 2047 vision.

Separately, UPI — India's flagship digital payments rail — now operates in nine countries, including Singapore, UAE, France, Qatar, and Cambodia, following the successful launch of a real-time peer-to-peer cross-border remittance link with Nepal's National Payments Interface, operational since June 6, 2026, eliminating the need for physical currency exchange.`,
  },
  {
    id: "india-japan-summit-billions-commitments",
    title: "India–Japan Summit Draws Billions in Commitments",
    date: "06-07-2026",
    category: "Trade & Diplomacy",
    image: "/images/business-insights/india-japan-summit.png",
    excerpt: "The 16th India–Japan Annual Summit delivered a first-ever defence co-development project, a Joint Statement on AI, and over $10 billion in fresh Japanese investment commitments, deepening the two countries' strategic partnership.",
    readTime: "3 min read",
    featured: false,
    content: `The 16th India–Japan Annual Summit delivered a first-ever defence co-development project, a Joint Statement on AI, and over $10 billion in fresh Japanese investment commitments, marking a substantive deepening of the two countries' strategic partnership.

More than 150 Japanese firms committed $12.5 billion in investment in India, spanning infrastructure, semiconductors, clean energy, and advanced manufacturing. Trade between the two countries has crossed $27.5 billion, with both governments aiming to further increase commerce by improving market access and promoting local currency trade.

Artificial Intelligence has emerged as a new pillar of the partnership, with both countries expanding collaboration in AI research, digital infrastructure, cybersecurity, and trusted technologies.

India and Japan are also working together to secure reliable supplies of critical minerals like lithium, cobalt, and rare earth elements, vital for electric vehicles and clean energy.`,
  },
  {
    id: "tata-electronics-overtakes-foxconn-iphone-exports",
    title: "Tata Electronics Overtakes Foxconn in iPhone Exports from India",
    date: "06-07-2026",
    category: "Manufacturing & Electronics",
    image: "/images/business-insights/tata-iphone-exports.jpeg",
    excerpt: "Despite being a late entrant, Tata Electronics has overtaken Foxconn to grab a larger share of iPhones exported from India, assembling $26.3 billion worth against Foxconn's $25.6 billion over the FY22–FY26 PLI period.",
    readTime: "3 min read",
    featured: false,
    content: `Despite being a late entrant, Tata Electronics has overtaken Taiwanese electronics manufacturing giant Foxconn to grab a larger share of assembling iPhones exported from India during the five-year PLI scheme period between FY22 and FY26. iPhones assembled by Tata Electronics for export were pegged at $26.3 billion, compared to Foxconn's $25.6 billion.

Most of these iPhones are exported to the US and Europe. Tata Electronics has also doubled its authorised share capital to ₹20,000 crore, signalling that more funds could be injected by the parent company.

The milestone firmly establishes India as a serious global electronics manufacturing hub. Beyond smartphones, Tata Electronics is making a big push into semiconductors, investing around $14 billion to build a chip fabrication plant in Gujarat and a chip assembly and testing unit in Assam.`,
  },
  {
    id: "upi-22-billion-transactions-june-2026",
    title: "India's UPI Crosses 22 Billion Transactions in June 2026",
    date: "02-07-2026",
    category: "Fintech & Payments",
    image: "/images/business-insights/upi-22-billion.png",
    excerpt: "India's UPI recorded a 23% rise in volumes, crossing 22 billion transactions in June 2026, cementing its position as a global leader in real-time digital payments.",
    readTime: "3 min read",
    featured: false,
    content: `India's UPI ecosystem recorded a 23% rise in transaction volumes, crossing 22 billion transactions in June 2026, continuing its robust growth trajectory.

The milestone cements India's position as a global leader in real-time digital payments. International adoption of UPI has also been expanding steadily, with several countries integrating the platform for cross-border remittances and retail transactions.

The strong numbers reflect India's deepening digital payments infrastructure and its growing influence in global fintech innovation. The government has been actively promoting UPI adoption through bilateral agreements, and its reach now spans markets across Southeast Asia, the Middle East, and parts of Europe.

With the National Payments Corporation of India pushing for further global rollout, UPI is increasingly being seen as a viable alternative to card-based international payment networks.`,
  },
  {
    id: "mahindra-june-record-sales",
    title: "Mahindra & Mahindra Posts Record 37% Sales Jump in June",
    date: "02-07-2026",
    category: "Auto & Sales",
    image: "/images/business-insights/mahindra-record-sales.jpg",
    excerpt: "Mahindra & Mahindra's sales surged 37% in June on strong UV and CV demand, capping a record FY26 boosted by late-2025 GST rate cuts.",
    readTime: "3 min read",
    featured: false,
    content: `Mahindra & Mahindra's sales surged 37% in June, with strong performance across its UV (utility vehicle) and CV (commercial vehicle) segments. The momentum follows a standout FY26 for the automaker.

M&M recorded its highest-ever annual sales in both SUVs — reaching 6.6 lakh units, up 20% — and light commercial vehicles at 2.89 lakh units, up 13%.

The surge has been largely driven by GST rate cuts that took effect in late 2025, which boosted consumer demand across the sector. The resilience in demand shows that lower prices have continued to outweigh concerns around geopolitical uncertainty.

However, analysts caution that demand may moderate in FY27 as CAFE 3 norms, price hikes, and new powertrain introductions could pressure affordability going forward.`,
  },
  {
    id: "sun-pharma-organon-acquisition",
    title: "Sun Pharma's $11.75 Billion Organon Acquisition — India's Biggest Pharma Deal",
    date: "02-07-2026",
    category: "Pharma & M&A",
    image: "/images/business-insights/sun-pharma-organon.jpeg",
    excerpt: "Sun Pharma agrees to acquire New Jersey-based Organon in an all-cash deal worth $11.75 billion — one of the largest outbound acquisitions by an Indian pharma firm.",
    readTime: "3 min read",
    featured: false,
    content: `Indian pharmaceutical giant Sun Pharma announced it has entered into an agreement to acquire New Jersey-headquartered Organon in an all-cash deal valued at $11.75 billion — one of the largest outbound acquisitions by an Indian pharmaceutical firm.

The acquisition will lift Sun Pharma's revenues to $12.4 billion, ranking it among the top 25 global pharmaceutical companies. Organon, which was spun off from Merck in 2021, specializes in women's health and biosimilars.

The transaction is expected to close in early 2027, subject to regulatory approvals and Organon shareholder approval.

The deal catapults Sun Pharma into biosimilars and diversifies it beyond generics into high-value specialty medicines across 140 countries — a landmark moment for India's pharmaceutical industry on the global stage.`,
  },
  {
    id: "india-sovereign-ai-governance-hurdles",
    title: "India's Sovereign AI Push Faces Governance Hurdles",
    date: "01-07-2026",
    category: "Tech & AI Policy",
    image: "/images/business-insights/india-sovereign-ai-governance.png",
    excerpt: "As India races to build sovereign AI, governance is emerging as its biggest challenge — with deepfakes, accountability gaps, and rising public-sector AI use testing policymakers' balance of innovation and trust.",
    readTime: "3 min read",
    featured: false,
    content: `As India accelerates its push to build sovereign AI capabilities, governance is emerging as its biggest challenge. Rising concerns around deepfakes, accountability, and growing public-sector use of AI are prompting policymakers to balance innovation with trust.

Debates are intensifying over whether India's AI compute infrastructure — bolstered by subsidised GPU programmes — is sufficient to close the capability gap with global leaders.

Experts warn that without robust regulatory frameworks, the rapid deployment of AI across government services and financial systems could outpace oversight, raising the stakes for policymakers as they race to scale India's AI ambitions responsibly.`,
  },
  {
    id: "hdfc-bank-rajiv-kumar-chairman-puneet-sharma-cfo",
    title: "HDFC Bank Strengthens Leadership with Rajiv Kumar as Chairman-Designate, Puneet Sharma as CFO",
    date: "01-07-2026",
    category: "Banking & Leadership",
    image: "/images/business-insights/hdfc-bank-leadership.jpg",
    excerpt: "HDFC Bank draws investor attention after appointing former Finance Secretary Rajiv Kumar as Chairman-designate and Puneet Sharma as CFO, moves analysts say strengthen the bank ahead of a growth phase.",
    readTime: "3 min read",
    featured: false,
    content: `HDFC Bank is drawing renewed investor attention following the appointment of former Finance Secretary Rajiv Kumar as Chairman-designate and Puneet Sharma as Chief Financial Officer.

Analysts say the leadership changes strengthen the bank's governance and financial oversight at a pivotal moment, as HDFC Bank enters what many expect to be a robust growth phase.

The optimism is underpinned by accelerating credit growth and easing net interest margin pressures, both of which are expected to support stronger earnings momentum for India's largest private-sector lender in the coming quarters.`,
  },
  {
    id: "titan-reinvention-lifestyle-powerhouse",
    title: "Titan's Reinvention: From Watchmaker to Lifestyle Powerhouse",
    date: "01-07-2026",
    category: "Retail & Lifestyle",
    image: "/images/business-insights/titan-reinvention-lifestyle-powerhouse.jpg",
    excerpt: "Titan crossed Rs 50,000 crore in revenue in FY25 after nearly 40 years — then added the next Rs 25,000 crore in just one year, as it expands into eyecare, fragrances, sarees, and global markets.",
    readTime: "3 min read",
    featured: false,
    content: `Titan Company, the modest 1984 joint venture between Tata Industries and the Tamil Nadu Industrial Development Corporation, has grown into the second-most valued Tata Group company after TCS, with a market capitalisation of Rs 3.6 lakh crore.

In FY25, Titan crossed Rs 50,000 crore in revenue — a milestone that took nearly 40 years to reach. It then added the next Rs 25,000 crore in just one year, in FY26, a sign of how sharply the company's growth curve has steepened.

The company is now pushing beyond its core watches and jewellery business into lifestyle adjacencies including eyecare, fragrances, and sarees, alongside a growing international footprint — most notably its 2025 acquisition of Dubai-based jewellery chain Damas.

Managing Director Ajoy Chawla describes the firm as "restless and responsible," a philosophy driven by constant product and retail innovation as Titan reinvents itself from a watchmaker into a diversified lifestyle powerhouse.`,
  },
  {
    id: "bharti-airtel-africa-stake-share-swap",
    title: "Bharti Airtel Boosts Africa Stake via Share Swap",
    date: "30-06-2026",
    category: "Telecom & M&A",
    image: "/images/business-insights/bharti-airtel-africa-stake.jpg",
    excerpt: "Bharti Airtel acquired a 16.3% stake in Airtel Africa from ICIL via a cashless ₹28,200 crore share swap, lifting its effective holding to roughly 79%.",
    readTime: "3 min read",
    featured: false,
    content: `Bharti Airtel acquired a 16.3% stake in Airtel Africa from ICIL through a cashless ₹28,200 crore share-swap deal, lifting its effective holding in the UK-listed Africa unit to roughly 79%. The move strengthens Airtel's control over its fast-growing African operations without requiring fresh cash outlay, reflecting the telecom major's continued push to consolidate its international portfolio.

This comes at a time when India's telecom sector itself is showing strong momentum, with industry-wide revenue rising steadily on the back of robust data consumption and subscriber growth.

Analysts view the swap as a strategic long-term bet on Africa's expanding telecom and digital services market, where Airtel has been investing heavily in network infrastructure and mobile money services.`,
  },
  {
    id: "india-ev-sector-sales-surge-may-2026",
    title: "India's EV Sector Sees Sharp Sales Surge",
    date: "30-06-2026",
    category: "EV & Mobility",
    image: "/images/business-insights/india-ev-sales-surge-2026.jpg",
    excerpt: "India's auto retail registrations rose 5.5% YoY in May 2026, led by a 41.2% jump in EV sales as fuel prices spiked and adoption accelerated.",
    readTime: "3 min read",
    featured: false,
    content: `India's domestic automobile retail registrations surged 5.5% year-on-year in May 2026, driven significantly by a robust 41.2% jump in electric vehicle sales. A steep surge in conventional petroleum fuel prices drove a sharp spike in electric vehicle penetration across India during May, accelerating consumer adoption.

Supporting this momentum, Bengaluru-based EV maker Simple Energy raised ₹250 crore in debt and equity, led by Thyrocare founder Velumani's family office, to scale production from 3,000 to 15,000 scooters monthly and expand stores from 80 to 250, targeting an FY28 IPO.

The move reflects strong investor confidence in India's electric two-wheeler segment, one of the fastest-growing pockets of the country's mobility transition.`,
  },
  {
    id: "rbi-holds-repo-rate-525-markets-rally",
    title: "RBI Holds Repo Rate at 5.25%, Markets Rally",
    date: "29-06-2026",
    category: "RBI & Markets",
    image: "/images/business-insights/india-stock-market-fourth-largest.jpg",
    excerpt: "Sensex and Nifty traded higher after the RBI kept the repo rate unchanged at 5.25%, retained a neutral stance, and announced measures to boost capital inflows.",
    readTime: "3 min read",
    featured: false,
    content: `Sensex and Nifty traded higher after the Reserve Bank of India kept the repo rate unchanged at 5.25%, retained a neutral policy stance, and announced measures to boost capital inflows.

The RBI also announced steps to improve foreign participation in Indian markets, including a higher investment limit in equities for Non-Resident Indians (NRIs) and Overseas Citizens of India (OCIs), along with an expansion of government securities available under the Fully Accessible Route (FAR).

Rate-sensitive sectors such as banking, financial services, and real estate outperformed following the policy announcement, while IT and metal stocks remained under pressure.`,
  },
  {
    id: "india-energy-storage-market-expansion-2032",
    title: "India's Energy Storage Market Set for Major Expansion",
    date: "29-06-2026",
    category: "Energy & Sustainability",
    image: "/images/business-insights/india-energy-storage-market-2032.jpg",
    excerpt: "India's C&I energy storage market is expected to scale to 22–31 GWh by 2032, driven by rising tariffs, renewable integration, and a push toward energy resilience.",
    readTime: "3 min read",
    featured: false,
    content: `India's commercial and industrial (C&I) energy storage market is expected to scale rapidly to 22–31 GWh by 2032, supported by rising energy tariffs, renewable energy integration, cost optimisation needs, and a shift toward energy resilience and decarbonisation.

This growth signals increasing corporate adoption of battery and storage solutions as India pushes toward its clean energy targets. The expansion is also being driven by government policy incentives for domestic manufacturing and renewable infrastructure.

Analysts expect the storage sector to attract significant private investment over the next five years, making it one of the fastest-growing segments within India's broader energy transition landscape.`,
  },
  {
    id: "meta-reliance-ai-data-centre-jamnagar",
    title: "Meta & Reliance to Build India's First AI-Enabled Data Centre in Jamnagar",
    date: "25-06-2026",
    category: "Tech & AI",
    image: "/images/business-insights/meta-reliance-data-centre.jpg",
    excerpt: "Meta and Reliance will build a 168-MW AI-enabled data centre in Jamnagar, Gujarat — powered by renewable energy and cooled using desalinated seawater.",
    readTime: "3 min read",
    featured: false,
    content: `Meta has struck a partnership with Reliance Industries to build a 168-megawatt AI-enabled data centre in Jamnagar, Gujarat — its first major built-to-suit AI infrastructure deal in India.

Under the agreement, Reliance will take end-to-end responsibility for development, while Meta will lease capacity from the facility. The data centre will be powered by renewable energy and cooled using desalinated seawater, with Meta covering all associated energy and water costs.

In a related announcement, Meta signed deals with two Indian clean energy firms — CleanMax and Fourth Partner Energy — totalling close to 1 gigawatt of new capacity across Rajasthan, Karnataka, Tamil Nadu, Maharashtra, and Uttar Pradesh.

The deal builds on a long-standing partnership between the companies that traces back to Meta's $5.7 billion investment in Jio Platforms in 2020, and a $100 million joint venture formed in 2025 to develop Llama-based enterprise AI solutions for Indian businesses. The Jamnagar facility is expected to be operational within two years.`,
  },
  {
    id: "india-us-trade-talks-july-deadline",
    title: "India-US Trade Talks Conclude Without Final Deal, July Deadline Looms",
    date: "24-06-2026",
    category: "Trade & Policy",
    image: "/images/business-insights/india-us-trade-talks.jpg",
    excerpt: "India and the US wrapped two days of talks in New Delhi but left key issues unresolved, with a temporary 10% US tariff regime set to expire on July 24.",
    readTime: "3 min read",
    featured: false,
    content: `India and the United States wrapped up two days of high-level trade talks in New Delhi on June 24, but left critical issues unresolved ahead of a pivotal deadline. Commerce and Industry Minister Piyush Goyal and visiting US Trade Representative Jamieson Greer discussed market access, digital trade, and non-tariff barriers but gave no indication that all differences had been bridged.

Both sides are racing to finalise an interim arrangement before the expiration of a temporary 10% US tariff regime on July 24 — a deadline that has added urgency to negotiations. The talks follow the Modi-Trump bilateral on the G7 sidelines in France on June 17.

India has proposed eliminating or reducing tariffs on all US industrial goods and a wide range of agricultural products, while also expressing intentions to purchase $500 billion worth of US goods — including energy, aircraft, and technology products — over the next five years. Both sides described "substantial progress" but stopped short of declaring a breakthrough.`,
  },
  {
    id: "bharatiya-vyapar-mahotsav-2026",
    title: "India Gears Up for Bharatiya Vyapar Mahotsav 2026",
    date: "24-06-2026",
    category: "Trade & MSME",
    image: "/images/business-insights/bharatiya-vyapar-mahotsav-2026.jpg",
    excerpt: "India's largest Make-in-India multi-sectoral business expo runs 12–15 August 2026 at Bharat Mandapam, with 2,000+ exhibitors and over 10 lakh visitors expected.",
    readTime: "3 min read",
    featured: true,
    content: `India's most ambitious trade exposition is set to take centre stage this Independence Day season. The Bharatiya Vyapar Mahotsav (BVM) 2026, billed as the country's largest Make-in-India multi-sectoral business expo, will be held from 12 to 15 August 2026 at Bharat Mandapam, Pragati Maidan, New Delhi.

Organised jointly by the Confederation of All India Traders (CAIT) and the India Trade Promotion Organisation (ITPO) under a landmark MoU, the event carries the theme "Made in India, Made for India, Made for the World" — an echo of Prime Minister Narendra Modi's vision of Atmanirbhar Bharat and Vocal for Local.

The four-day expo is expected to host over 2,000 exhibitors spanning sectors including MSMEs, agriculture, textiles, electronics, handicrafts, startups, and digital commerce. Organisers anticipate more than 10 lakh visitors, 2 lakh business delegates, and 5,000 international participants — making it one of India's largest commercial gatherings to date.

Union Commerce Minister Piyush Goyal, who launched the BVM portal in May, called the event a milestone for domestic trade, noting that India's exports have already reached $863 billion this year, nearly 5% higher than the previous year — with a national target of $1 trillion in sight.

Registrations are currently open across four categories — Exhibitor, Business Delegate, Speaker, and Visitor — at bharatiyavyaparmahotsav.com.`,
  },
  {
    id: "india-overtakes-japan-stock-market",
    title: "India Overtakes Japan to Become World's Fourth Largest Stock Market",
    date: "24-06-2026",
    category: "IPO & Markets",
    image: "/images/business-insights/india-stock-market-fourth-largest.jpg",
    excerpt: "India crosses the $5.5 trillion milestone in June 2026, overtaking Japan to become the world's fourth largest stock market as the Sensex tops 85,000.",
    readTime: "3 min read",
    featured: false,
    content: `India has officially overtaken Japan to become the world's fourth largest stock market by market capitalization, crossing the $5.5 trillion milestone in June 2026. The BSE Sensex crossed the 85,000 mark this month, driven by strong foreign institutional investor inflows, robust corporate earnings, and growing retail investor participation. India now trails only the United States, China, and the United Kingdom in total market cap.

The surge has been fueled by outperformance in sectors including capital goods, defence, infrastructure, and financial services. Systematic Investment Plan contributions hit an all-time high of ₹26,000 crore in May 2026, reflecting deep-rooted domestic confidence in equity markets.

Market analysts at Goldman Sachs and Morgan Stanley have both upgraded India's equity outlook to "Overweight," projecting further upside driven by a young demographic, rising middle-class consumption, and continued government capital expenditure in infrastructure and manufacturing.`,
  },
  {
    id: "tata-semiconductor-gujarat-expansion",
    title: "Tata Group Eyes $2 Billion Semiconductor Expansion in Gujarat",
    date: "24-06-2026",
    category: "Manufacturing",
    image: "/images/business-insights/tata-semiconductor-gujarat.jpg",
    excerpt: "Tata Group plans an additional $2 billion in its Dholera chip plant, boosting capacity by nearly 60% and creating an estimated 8,000 direct jobs by 2027.",
    readTime: "3 min read",
    featured: false,
    content: `The Tata Group is set to invest an additional $2 billion in expanding its semiconductor manufacturing facility in Dholera, Gujarat, as part of India's ambitious push to become a global chipmaking hub. The expansion, expected to be operational by 2027, will increase the plant's production capacity by nearly 60% and create an estimated 8,000 direct jobs.

This move comes on the back of strong government support under the India Semiconductor Mission, which has already committed over ₹76,000 crore in incentives to attract global chipmakers. Tata Electronics, which partnered with Taiwan's Powerchip Semiconductor Manufacturing Corporation for the original facility, is in advanced talks with two more global technology firms for technology transfer agreements.

Industry experts believe India's semiconductor ambitions could position the country as a credible alternative to China and Taiwan in the global supply chain, especially as Western nations aggressively diversify chip sourcing.`,
  },
  {
    id: "india-startup-funding-2026",
    title: "India's Startup Funding Slows in 2026, But Quality Deals Hold Strong",
    date: "23-06-2026",
    category: "Funding",
    image: "/images/business-insights/meta-cred.jpg",
    excerpt: "Indian startups raised $8.44 billion across 831 rounds in H1 2026 — a 14.7% drop — as investors turn more selective, prioritising quality deals over volume.",
    readTime: "3 min read",
    content: `India's startup ecosystem is going through a careful phase in 2026. While money is still flowing in, investors are being far more selective about where they put it.

Indian startups raised $8.44 billion across 831 equity funding rounds between January and June 2026 — a 14.7% drop compared to the same period last year, when $9.9 billion was raised across over 1,480 rounds. Despite the dip in volume, individual deals remain significant. The first week of June alone saw startups raise nearly $187 million, led by FirstClub's $55 million Series B round backed by Peak XV Partners and Sofina. On the policy front, the government launched Startup India Fund of Funds 2.0 with a ₹10,000 crore corpus, aimed at channelling more capital into early-stage startups through regulated investment funds.

The mood in India's startup world is shifting — from chasing growth to building real businesses. Investors are tightening their standards, but the ecosystem remains one of the most active in the world.`,
  },
  {
    id: "meta-cred-investment",
    title: "Meta Invests $900 Million in CRED, Taps Kunal Shah to Lead WhatsApp",
    date: "22-06-2026",
    category: "Deals & Fintech",
    image: "/images/business-insights/startup-funding-2026.jpg",
    excerpt: "Meta leads a $900 million round in CRED for a ~20% stake at a $4.5 billion valuation, and appoints founder Kunal Shah as the new global CEO of WhatsApp.",
    readTime: "3 min read",
    featured: false,
    content: `In a landmark deal reshaping India's tech landscape, Meta has led a $900 million financing round in Indian fintech giant CRED, structured through a combination of primary and secondary share purchases, making Meta a minority investor in the company.

The investment gives Meta a roughly 20% stake in CRED, valuing it at $4.5 billion post-money. This marks a recovery from CRED's peak valuation of $6.4 billion in 2022, which had since dipped to $3.6 billion in May 2025.

As part of the deal, CRED founder Kunal Shah has been appointed global CEO of WhatsApp, marking one of the biggest leadership changes in the platform's history. Shah will step down as CRED's chief executive while retaining his personal shareholding, with Miten Sampat taking over as interim CEO.

Shah's fintech background has fuelled speculation that Meta may deepen financial services and commerce integrations within WhatsApp in the years ahead.`,
  },
  {
    id: "jio-platforms-ipo",
    title: "Jio Files for India's Largest-Ever IPO Valued at ₹13 Lakh Crore",
    date: "22-06-2026",
    category: "IPO & Markets",
    image: "/images/business-insights/jio-ipo.jpeg",
    excerpt: "Reliance Industries officially sets the stage for India's biggest stock market debut, filing draft papers for a 100% fresh issue of Jio Platforms valued at ₹12–13 lakh crore.",
    readTime: "3 min read",
    featured: false,
    content: `Reliance Industries has officially set the stage for India's biggest stock market debut. At its 49th Annual General Meeting (AGM), chairman Mukesh Ambani confirmed that the board approved the draft papers for the Jio Platforms IPO, with the filing submitted to the Securities and Exchange Board of India (SEBI) on June 19.

Jio Platforms, Reliance's telecom and digital arm with over 527 million subscribers and a 43% revenue market share, is structured as a 100% fresh issue — meaning all proceeds go to the company, not existing shareholders. Analysts at Elara Capital have valued the entity at ₹12–13 lakh crore, with an expected fundraise of ₹35,000–52,000 crore. Akash Ambani, appointed Managing Director in May, will lead the listed entity alongside siblings Isha and Anant, marking a generational transition at Reliance.

With the SEBI review underway, the public issue is expected later in 2026. The Jio IPO is widely seen as both a market milestone and a defining chapter in India's digital economy story.`,
  },
  {
    id: "india-uk-trade",
    title: "India-UK trade pact kicks in July 15 — Scotch whisky, cars, and Indian textiles set for tariff cuts",
    date: "22-06-2026",
    category: "Economy & Trade",
    image: "/images/business-insights/india-uk-trade.png",
    excerpt: "The India-UK Comprehensive Economic and Trade Agreement will come into force on July 15, 2026, ushering in sweeping tariff reductions and expanded market access for both countries. While Scotch whisky and British automobiles will benefit from lower Indian duties, Indian exporters in textiles, footwear, marine products, and engineering goods gain duty-free access to the UK market, paving the way for stronger bilateral trade and economic cooperation.",
    readTime: "3 min read",
    content: `After years of negotiations and a signing in July 2025, the India-UK Comprehensive Economic and Trade Agreement will formally come into force on July 15, 2026 — making it India's first bilateral trade deal with a Western nation.



Indian whisky tariffs on British Scotch drop from 150% to 75% on day one, falling further to 40% over ten years. UK automobile tariffs fall from 100% to 10% under a quota. In return, India gains duty-free access on 99% of its exports to the UK from day one, with sectors like textiles, footwear, marine products, and engineering goods set to benefit immediately. The deal is projected to boost bilateral trade by £25.5 billion annually in the long run.



Experts caution that Indian exporters must upgrade product standards to meet UK regulatory norms to fully capitalise on the new terms. The government has been urged to run domestic outreach programmes for industry.`,
  },
  {
    id: "fable-5-ai",
    title: "US Restricts Anthropic's Mythos 5 and Fable 5 AI Models Over Jailbreak Concerns",
    date: "18-06-2026",
    category: "Technology — AI Policy & Export Controls",
    image: "/images/business-insights/fable-5-ai.png",
    excerpt: "Anthropic shut down its Fable 5 and Mythos 5 models worldwide after a US export directive cited a jailbreak-related security concern, a move it's complying with but disputing.",
    readTime: "4 min read",
    featured: false,
    content: `Anthropic stunned the tech world this week, hitting a $965 billion valuation that pushed it past rival OpenAI—remarkable, given OpenAI's six-year head start and the fact that Anthropic was founded by its former employees.

Strong numbers help explain the rise: revenue is projected to reach $10.9 billion this quarter, more than double the last, likely making it Anthropic's first profitable quarter.

However, the deeper driver is one word: trust.

It started internally. In 2020, a group of OpenAI staff, including CEO Dario Amodei, left over the belief that AI needs safety and alignment, not just scaling. That reputation now draws top talent—AI luminary Andrej Karpathy recently joined.

Public trust grew after a clash with the Pentagon, which cut ties over surveillance and weapons concerns. Rather than hurt Anthropic, the stand boosted its image as principled, contrasting with OpenAI's "sellout" reputation.

Users trust it too—many find Claude more accurate, balanced, and willing to push back than ChatGPT.

Investors, meanwhile, back Anthropic's clear enterprise-first path to profit, proven by tools like Claude Code.

The AI race is young, but whoever earns the most trust may win.

For now, Anthropic leads.`,
  },
  {
    id: "second-time-founder-prolearn",
    title: "Ex-Vedantu Leader Raises Rs 30 Crore to Build an AI-Native Learning Platform",
    date: "19-06-2026",
    category: "Edtech",
    image: "/images/business-insights/second-time-founder-prolearn.png",
    excerpt: "Second-time founder Ravneet Singh has raised Rs 30 crore in pre-seed funding for ProLearn, an AI-native platform aiming to replace one-size-fits-all video lectures with adaptive, personalised learning.",
    readTime: "2 min read",
    content: `Experience counts in entrepreneurship, and ProLearn is a case in point. Former Vedantu technology leader Ravneet Singh has raised Rs 30 crore in a pre-seed round for his new venture, an AI-native learning platform aiming to reimagine online education.

At the heart of ProLearn is an AI-powered learning companion designed to deliver personalised, interactive, and adaptive learning experiences — moving beyond one-size-fits-all video lectures toward education that responds to each individual student. The fresh capital will fuel product and engineering development, strengthen the platform's AI and reasoning infrastructure, expand curriculum-aligned content, and support hiring ahead of its public launch.

What makes the story compelling is the founder's pedigree. Having previously helped build technology at one of India's best-known edtech companies, Singh represents a growing wave of experienced operators taking another swing at hard problems with sharper insight and stronger networks. As AI reshapes how knowledge is delivered, seasoned founders like Singh are well placed to build the next generation of learning tools — and to do so with the wisdom of having been there before.`,
  },
  {
    id: "bigbasket-hari-menon",
    title: "Bigbasket Co-Founder Hari Menon Steps Down as CEO, Amazon Veteran Amit Nanda Takes Over",
    date: "18-06-2026",
    category: "Funding",
    image: "/images/business-insights/bigbasket-hari-menon.png",
    excerpt: "Business — Corporate Leadership / Retail & E-commerce",
    readTime: "3 min read",
    content: `BENGALURU — Bigbasket co-founder Hari Menon has stepped down as CEO of the Tata Group-backed grocery and quick-commerce company, handing the reins to former Amazon India executive Amit Nanda. The move marks the end of an era for one of India's earliest online grocery pioneers, coming as the sector races to shorten delivery times.

Menon will step back from daily operations but stay on the board alongside fellow co-founder Vipul Parekh, mentoring the leadership team.

Nanda, who spent 11 years at Amazon India—most recently leading Selling Partner Services—brings deep experience in ecommerce, technology, and consumer businesses. He earlier worked at Hindustan Unilever and Citibank.

"I am incredibly excited to join Bigbasket and build upon the phenomenal trust it has established with millions of consumers," Nanda said, noting that pairing Bigbasket's customer-first values with the Tata legacy creates a strong foundation.

Founded in 2011, Bigbasket helped popularise online grocery shopping in India and became central to Tata Digital after the group's 2021 majority acquisition. It now serves over 25 million customers across 60-plus cities through more than 900 dark stores.

Menon praised Nanda's track record, while Tata Digital CEO Sajith Sivanandan said his experience suits the company's expansion goals.`,
  },
  {
    id: "biodimension-8-crore",
    title: "Biodimension Raises ₹8 Crore to Transform Life Sciences",
    date: "15-06-2026",
    category: "Life Sciences",
    image: "/images/business-insights/biodimension.png",
    excerpt: "The Pune-based biotech startup will use the fresh capital to scale its 3D bioprinting platform and accelerate tissue-engineering research.",
    readTime: "4 min read",
    content: `Life sciences firm Biodimension, headquartered out of Bengaluru, has raised ₹8 crore in a fundraising round co-led by IAN Angel Fund and including other investors like Campus Angels Network, Dr. Sampath Srisailam, and angel investor Aaryan Baid. These funds will be utilized in product development, expanding laboratories, reinforcing its research and business teams, and commercializing its products in India and overseas.

Manojkumar S., Ranjith Kumar Velusamy, and Pradeep Arunachalam are the founders of this company that focuses on providing human tissue and organoid models, which could act as an alternative to animal testing. Biodimension's solutions provide assistance to pharmaceuticals, biotech, and cosmetics companies to make their research and safety assessments easier.

Currently, Biodimension has formed strategic collaborations with pharmaceutical companies, biotechs, research institutions, and contract research organizations both in India and Singapore. Moving forward, this company intends to ramp up their oncology research capability, scale their Bioassay-as-a-Service offering, and enter international markets, especially Southeast Asia.`,
  },
  {
    id: "deeptech-series-b",
    title: "Bengaluru Deeptech Startup Closes $40M Series B",
    date: "14-06-2026",
    category: "Funding",
    image: "/images/business-insights/deeptech.png",
    excerpt: "The round will fund global expansion and a new AI research lab in Bengaluru.",
    readTime: "3 min read",
    content: `Bangalore-based fashion-tech startup NeuroPixel.AI recently stated that it is discontinuing its services after five years of developing AI-powered products for the fashion industry. Launched in 2020 by co-founders Arvind Venugopal Nair and Amritendu Mukherjee, the company offered a suite of technologies that helped fashion companies develop virtual models, automate their product catalogs, and provide virtual try-on experiences without the expensive process of photo shoots.

NeuroPixel.AI managed to attract the interest of retail and e-commerce companies as well as investors such as Flipkart Ventures. However, with technology leaders like Google, Meta, and Alibaba developing advanced generative AI, the challenge for this small startup increased.

As explained by CEO and founder Arvind Venugopal Nair, besides difficulties in obtaining timely payments from the company's largest client, other factors such as lack of funds and limited market presence hindered the growth of NeuroPixel.AI. The company maintains its own unique set of AI technologies that can produce top quality products for less, but it has decided to end its service business while looking into other ways to make money off its technology stack.`,
  },
  {
    id: "indian-deep-tech-innotrek-uk",
    title: "Indian Deep-Tech Goes Global: Nasscom's InnoTrek UK 2026 Opens Doors in London",
    date: undefined,
    category: "Emerging Tech",
    image: "/images/business-insights/indian-deep-tech-innotrek-uk.png",
    excerpt: "Nasscom's InnoTrek UK 2026 connects Indian deep-tech startups with UK investors, enterprises, and policymakers—marking a decisive shift toward global ambitions",
    readTime: "4 min read",
    featured: false,
    content: `The firm has also announced plans of making investments worth ₹75,000 crores in its oil-to-chemicals (O2C) division, besides boosting its green energy efforts. It is expected that such an investment will be used to increase the efficiency of their refining and petrochemical production operations, thus improving the firm's international competitiveness.

On the other hand, Reliance's ambition is to have a manufacturing capacity for solar modules worth 20 GW within the next five years from its Giga complex in Jamnagar, Gujarat. The proposed facility would target solar modules, battery storage, fuel cells, and green hydrogen manufacturing operations as part of the country's efforts to boost renewable energy production.

According to Chairman Mukesh Ambani, it was imperative to address present-day needs while at the same time looking at future needs. As much as O2C continues being the largest source of revenues for the company, Reliance is heavily investing in renewable energy products.

Industry experts regard such efforts as steps towards diversifying Reliance's energy sources.`,
  },
  {
    id: "green-hydrogen-push",
    title: "Reliance Commits ₹75,000 Cr to Green Hydrogen Push",
    date: "18-06-2026",
    category: "Energy",
    image: "/images/business-insights/hydrogen.png",
    excerpt: "The investment is part of a broader plan to make clean energy cost-competitive within the decade.",
    readTime: "5 min read",
    content: `India's deep-tech ambitions took a decisive international turn this June as industry body Nasscom launched InnoTrek UK 2026, a flagship global market-access programme. From June 8 to 12, a carefully selected cohort of Indian deep-tech startups travelled to the United Kingdom for an intensive week of market insights, investor access, and business development opportunities, with several engagements timed around London Tech Week.

The initiative is more than a networking trip. It is designed to strengthen India–UK technology collaboration and help promising Indian startups build globally competitive businesses, connecting founders directly with investors, enterprises, and policymakers in one of the world's most mature innovation ecosystems.

For a generation of founders building in artificial intelligence, semiconductors, and other frontier fields, programmes like InnoTrek signal a shift in mindset: Indian startups are no longer content to serve only the domestic market. They are positioning themselves as global players from day one. As cross-border partnerships deepen, such missions could prove pivotal in turning India's deep-tech promise into worldwide commercial success.`,
  },
  {
    id: "masters-union-demo-day-2026",
    title: "India's Youngest Founders Cash In at Masters' Union Demo Day 2026",
    date: "18-06-2026",
    category: "Education & Entrepreneurship",
    image: "/images/business-insights/masters-union-demo-day-2026.png",
    excerpt: "At Masters' Union's Demo Day 2026, eighteen student startups raised Rs 4 crore across AI, fintech, mobility, and more—proof that company-building is starting before graduation.",
    readTime: "4 min read",
    content: `Entrepreneurial energy was on full display at Masters' Union's Demo Day 2026 in Gurugram, where eighteen student-led startups secured a combined Rs 4 crore in funding commitments. Remarkably, much of the backing was announced within an hour of the founders' pitches — a testament to both investor confidence and the quality of ideas on show.

The funded ventures spanned an impressively broad range of sectors, including artificial intelligence, fintech, enterprise technology, consumer brands, mobility, hospitality, and edtech. The breadth reflects a generation of young founders unafraid to tackle problems across the economy.

These companies emerged from Masters' Union's year-long Venture Initiation Programme, which has now supported more than eighty student startups. Rather than treating entrepreneurship as a post-graduation pursuit, the programme builds company-creation directly into the student experience.

The story is an encouraging one for India's startup pipeline. When students can validate ideas, build early traction, and attract real capital before they even graduate, the result is a deeper, faster-moving talent pool feeding the wider innovation ecosystem.`,
  },
];

// Look up a single article by id across ALL three tabs (used by the
// full-page article view so every article opens correctly).
export const getBusinessInsightById = (id: string): BusinessInsight | undefined =>
  businessinsights.find((a) => a.id === id) ??
  businesslegacy.find((a) => a.id === id) ??
  businessstartups.find((a) => a.id === id);
