const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/zip-DBRRXidi.js","assets/browser-BaRPrbpp.js"])))=>i.map(i=>d[i]);
import{Cn as e,Dn as t,Dt as n,Er as r,Mt as i,Or as a,Sr as o,_r as s,gn as c,vn as l,yn as u}from"./index-BErohtAe.js";import{t as d}from"./marked.esm-DZuKEnV3.js";import{t as f}from"./TableView-DEixGP4h.js";import{D as p,p as m}from"./copy-BF7kOObT.js";import{t as h}from"./Term-CRr9EW9m.js";import{r as g,t as _}from"./csv-DGDPkxPO.js";import{t as v}from"./download-H2Jrk7JF.js";import{n as y}from"./title-CO9k8asT.js";import{C as ee,I as b,o as x}from"./sectorManifest-wbMVWGle.js";import{$t as S,D as C,L as w,Mn as T,O as E,Pn as te,Qn as D,Vn as O,Xn as ne,_i as k,a as A,cr as re,di as j,ii as M,in as N,mi as P,ni as F,oi as I,ui as ie,vt as ae,wn as L}from"./kit-Btq4fVml.js";import{i as R,n as z,o as B}from"./SectorDataProvider-bnz0_kQX.js";import{c as V,o as H,s as U}from"./policy-KqjWo3H5.js";var W=a(r(),1),G=`## What the Sector pages show\r
\r
The Sector pages show the measured data that the country rankings start from: who produces,\r
holds, trades, invests in and regulates each energy technology, along six supply-chain stages:\r
extraction (mining and fuels), refining (processed materials), components (parts), assembly (finished\r
equipment), deployment (installation and use) and recovery (recycling). Eleven technologies at six\r
stages make 66 sectors; Semiconductors are shown as well at their three trade stages (refining,\r
components and assembly), outside the headline set. Every number is shown in its source's own unit and\r
year, with the source, the coverage and the caveats beside it. Apart from the "What each country should do"\r
sections, which show the country strategy's recommendation at fixed thresholds, nothing\r
here is an index, a weight or a score, and nothing moves with the Perspective dials of the Country\r
profile.\r
\r
## Reading the colours\r
\r
Maps, tiles and heat tables use one three-colour scale: **orange** for the lower values, **white** for\r
the middle one (the median of the values shown), **blue** for the higher values. Colours follow the\r
rank among the values on screen, so a map of a very uneven measure still shows the differences between\r
the middle economies instead of painting almost everything one shade. For a measure that can be below\r
zero (a net balance, net trade, a change), white is zero: orange below, blue above. Hatching means there\r
is no value to colour; hover or open the table for the reason. Groups of economies keep their own\r
colours everywhere: China, the coalition core, the coalition partners and the rest of the world.\r
\r
The Country profiles rank and weigh; the Sector pages show the measured data those rankings start from.\r
\r
## Shares, world totals and concentration\r
\r
All shares, ranks and concentration statistics are computed within one measure, one source and one\r
year. Values from different sources or years are never added or compared on one axis.\r
\r
* **Share of world.** An economy's value divided by the world total of that measure. The world total\r
  comes from the source when it reports one (Energy Institute world rows, USGS world totals, the IEA's\r
  totals, the Red Book), or is the sum of every economy when the data cover them all (the reconciled\r
  Comtrade matrix, the Clean Investment Monitor). When a source lists only some economies, the share is\r
  called "of the economies listed by" that source, never a world share.\r
* **Not attributed.** The part of the world total that the source does not assign to a named economy\r
  (its "Rest of world" or "Other"). It is drawn as a hatched band and labelled.\r
* **Largest holder and top three.** The share of the largest holder, and the combined share of the\r
  three largest.\r
* **Concentration index (HHI).** The Herfindahl-Hirschman index: take each holder's share of the world\r
  total, square it and add up the squares. If one economy held everything, the index would be 1; ten\r
  equal holders give 0.10 and four give 0.25, so lower means more spread out. When more than 5% of the\r
  total is not attributed, the residual cannot be split, so the index is a lower bound and is written\r
  "at least" (for example "≥ 0.21").\r
* **Effective number.** One divided by the concentration index: the number of equal-sized holders\r
  that would give the same concentration. An index of 0.25 behaves like four equal holders, however many\r
  small ones there are.\r
* **Coalition share.** The combined share of the coalition's {members_n} members: {core_n} core members\r
  and {partner_n} partners. China, the coalition core, the coalition partners and the rest of the world\r
  always keep the same colours.\r
\r
Concentration is described, not graded: no thresholds are drawn on the charts and no colour means\r
"good" or "bad". The explainer on each Trade section quotes the thresholds competition authorities use\r
for mergers (for example "highly concentrated" above 0.18 in the 2023 US merger guidelines) as a\r
yardstick only: they were written for firms competing in one market, not for trade between whole\r
economies.\r
\r
## The EU as one bloc\r
\r
By default, the 27 EU members are shown as countries, as the sources report them. With "EU as one\r
bloc" switched on, the members become one row, "European Union (27)", counted in the coalition core:\r
\r
* additive measures (trade, investment, production, reserves, capacity, policy counts) are summed over\r
  the members;\r
* trade first removes the flows between EU members, using the bilateral data, so EU exports are the\r
  members' exports to non-members;\r
* when a source reports its own EU figure (the Energy Institute, the IEA's manufacturing entities, the\r
  Climate Action Tracker, the IEA policy database), that figure is used as reported;\r
* ratios, prices, wages, interest rates and technology readiness are not defined for the bloc and stay\r
  per member.\r
\r
{eu_outside_sentence}\r
\r
## Trade\r
\r
Every trade number on screen comes from one reconciled matrix of bilateral UN Comtrade flows: what the\r
importer declared (cost, insurance and freight), or, where the importer did not declare, what the\r
exporter reported multiplied by 1.06 (a "mirror" flow). Totals, shares, rankings, flows and the EU\r
bloc all sum this one matrix, so the cards on a page agree to the dollar.\r
\r
* **Technology attribution.** Each technology's trade is the trade of a basket of six-digit HS codes.\r
  Some codes belong to more than one technology, so trade is never added across technologies.\r
* **The other basis.** The country indices rank the exporters' own reports (free on board), which leave\r
  out economies that do not report and Hong Kong's re-exports. The reconciliation table below compares\r
  the two bases for every technology. Revealed comparative advantage is the one exporter-reported\r
  measure shown here, and it is labelled so.\r
* **Re-export hubs.** Hong Kong and Macao stay in the matrix, tagged "re-export hub"; importers record\r
  the country of origin, so their share there is small.\r
* **Baskets.** Each six-digit code sits at the stage of what it physically is: refined battery\r
  chemicals, polysilicon and electrical steel are refining, cells and blades components, modules and\r
  turbines assembly. Electric Grid's material baskets are copper and aluminium (ores at extraction,\r
  refined metal at refining); HS 851762 (communication equipment) is outside its manufacturing\r
  baskets. Excluded codes are listed with each technology's baskets.\r
* **Material baskets (2026-10 review).** Electric Vehicles, Solar, Wind, Nuclear and Semiconductors\r
  have material baskets: the battery minerals and magnet rare earths as ores and concentrates\r
  (Electric Vehicles, extraction) and as compounds and metals (refining), silicon metal (Solar,\r
  refining), rare-earth ore (Wind, extraction) and compounds and metals (refining), uranium ores\r
  (Nuclear, extraction) and natural uranium compounds (refining), and gallium, germanium and indium\r
  (Semiconductors, refining). Each profile states what its basket holds and leaves out.\r
* **Sub-components.** A basket is built from groups of codes, such as cells and modules in solar.\r
  Every Trade section can be viewed by sub-component: the exporter, net-trade and 2020-2024 cards and\r
  the ranking then show one group, on the same reconciled basis, so a sector's sub-components add up to\r
  its total. Bilateral flows stay whole-basket. A code shared with another sector counts in both, so\r
  sub-components are never added across sectors.\r
* **Export feasibility.** From the Harvard Atlas of Economic Complexity (2023): how much of the\r
  know-how a sector's products need an economy already shows in what it exports well (the Atlas's\r
  "relatedness", 1 minus its product-space "distance", averaged over the sector's four-digit headings).\r
  0 means none of the related capabilities are in place, 1 means all of them. It is a different source\r
  and year from the Comtrade matrix, so it has its own card; it describes capabilities, not costs,\r
  demand or policy, and it is not a forecast.\r
\r
## Cross-border manufacturing projects\r
\r
The components and assembly pages of Solar, Wind, Batteries and Electric Vehicles also show the\r
Cleantech Manufacturing FDI Dataset (CM-FDI) of the Net Zero Industrial Policy Lab, Johns Hopkins\r
University (P. Bandara and the Net Zero Industrial Policy Lab, edition 2026.10.05, licensed under\r
CC BY 4.0): one record per cross-border greenfield or expansion project, announced 1996-2026, with its\r
parent company, the economy where the parent is headquartered, the destination, the status and a\r
source link per field. A project makes parts and finished equipment alike, so both stages show the same\r
projects, and every sum counts a project once.\r
\r
* **What is counted.** Projects, and the capital a project announced where it is disclosed. An\r
  undisclosed amount reads "not disclosed"; it is never counted as 0, and every sum says how many\r
  projects it covers. A joint venture counts wholly under its listed parent in these counts.\r
* **Parent groups.** Investors are coloured by where the parent is headquartered: China (Hong Kong and\r
  Macao included), the coalition core, the coalition partners and the rest of the world.\r
* **Two bases.** "All" projects, or those "used by the indices": the manufacturing projects that are\r
  announced, under construction, completed or operational, without cancelled, paused or closed ones\r
  (the projects the partnership indices read). The share of a destination's projects\r
  with Chinese parents is shown as a raw share, not as the index component built from it.\r
* **Not a country total.** Domestic investment is not in CM-FDI.\r
\r
## Sector emissions\r
\r
The Climate section of each sector and the Policy & climate section of each Country profile show\r
Climate TRACE's estimates of direct emissions (tonnes of CO2-equivalent on a 100-year basis,\r
2021 to the latest complete year; Climate TRACE, climatetrace.org, CC BY 4.0).\r
\r
* **Mapped, with a match quality.** Climate TRACE reports subsectors (coal mining, oil and gas\r
  production, aluminium, electricity generation, ...), not technologies. Each sector says how well its\r
  subsectors match: *direct* (the subsector is the sector's own activity, as coal mining for Coal\r
  extraction), *partial* (it also covers other activity, or only part of the sector's: oil and gas\r
  production is one subsector; coal-fired power is part of coal use), *proxy* (a related activity shown\r
  for scale, not the sector's own emissions) or *none*. Sectors with no match show the technology's IPCC\r
  lifecycle intensity (grams of CO2e per kWh over a plant's life) instead, which is a property of the\r
  technology, not the sector's emissions.\r
* **Direct emissions only.** The electricity a smelter or factory buys is counted in power, not in its\r
  own sector.\r
* **Power by fuel** sums the plants Climate TRACE tracks, grouped by the first fuel each lists, so it is\r
  below a country's total for power.\r
* **Intensity** is the tracked assets' emissions over their activity (t CO2e per MWh, per tonne of\r
  steel, ...), counting only the assets that report an activity.\r
* **Materials as context.** Steel and aluminium are shown beside the manufacturing sectors whose products\r
  are made of them, labelled as context and never counted as those sectors' emissions.\r
* **Carried-forward years.** Where Climate TRACE's latest year repeats the year before (some mining\r
  subsectors in 2025), the section says so: the change is not a measured change.\r
\r
## Climate pathways (IEA scenarios)\r
\r
The Climate section of each sector also shows where the International Energy Agency's scenarios lead\r
for the World, and the Policy & climate section of each Country profile one line of world context. These\r
are **IEA scenario projections, not observed data and not forecasts**, and every figure says so.\r
\r
* **Source and licence.** IEA (2025), World Energy Outlook 2025 free dataset (World), CC BY-NC-SA 4.0\r
  (non-commercial use; adapted data shared under the same licence):\r
  the IEA's estimates for 2010, 2023 and 2024 and three scenarios for 2035, 2040 and 2050. *Stated\r
  Policies* reflects the policies in place and those announced with concrete detail; *Current Policies*\r
  only those already in force; *Net Zero Emissions by 2050* is the IEA's normative pathway to net zero\r
  energy-sector CO2 by 2050. The dataset has no 2030 values; lines join the published years.\r
* **World in the sectors, regions in the Country profiles.** The Sector pages use the World totals. The\r
  Country profiles use the same edition's Regions file (below); its regions have no Net Zero scenario.\r
* **Mapped, with a match quality.** Each sector shows the WEO series for its own activity (installed\r
  solar, wind, nuclear, geothermal and battery storage capacity; coal, oil and gas supply and use;\r
  coal-, gas- and oil-fired electricity), the demand it serves (the factories of the components and\r
  assembly stages and the minerals of extraction and refining: the deployment of the technology they\r
  supply) and emissions trajectories as context (the CO2\r
  intensity of electricity; CO2 from iron and steel, aluminium and chemicals beside the sectors made of\r
  them). *Direct*, *partial* and *proxy* mean what they mean for the emissions above. The free dataset\r
  has no EV stock, electrolyser capacity or grid length, so electricity used in transport stands in for\r
  the EV fleet, low-emissions hydrogen production (which also counts hydrogen from fossil fuels with\r
  carbon capture) for electrolysers, and electricity generation for the grid: each is labelled a proxy.\r
* **Mineral demand by scenario.** For the mineral sectors (extraction and refining), the IEA Critical Minerals Dataset 2026\r
  (CC BY 4.0) gives demand from the sector's technologies in the Current Policies, Stated Policies and\r
  High Demand scenarios, summed over the technologies named. That dataset has **no Net Zero scenario**,\r
  so mineral demand on the Net Zero pathway is not shown.\r
* **Vintage.** The pathways are checked against the previous edition (World Energy Outlook 2024) on the\r
  years both publish; the check is reported in the build, and only the 2025 edition is shown.\r
\r
## Climate sources (fossil CO2, transition indicators, regional pathways, investment)\r
\r
Added 2026-10-17. Each is cited wherever its figures are shown.\r
\r
* **Fossil CO2 by economy.** Global Carbon Project, Global Carbon Budget 2025 (Friedlingstein et al.,\r
  2025, *Earth System Science Data*, https://doi.org/10.5194/essd-2025-659); the publisher's terms make\r
  use conditional on that citation. *Territorial* emissions are the fossil CO2 emitted inside the economy\r
  (fossil fuels, cement, flaring; international aviation and shipping excluded). *Consumption-based*\r
  emissions (after Peters, Davis and Andrew, 2012, *Biogeosciences* 9) add the CO2 emitted abroad to make\r
  what it imports and subtract the CO2 in what it exports; the GCP publishes *transfers* as territorial\r
  minus consumption-based, so a net importer of embodied CO2 has negative transfers. Values in tonnes of\r
  carbon are converted to CO2 with the publisher's factor 3.664. From 1990; consumption-based to 2023.\r
* **World fossil CO2 by fuel.** The same budget's fossil emissions by fuel (coal, oil, gas, cement,\r
  flaring), shown beside the coal, oil and gas sectors as context: every use of the fuel, never the\r
  sector's own emissions.\r
* **Transition indicators.** Energy Institute, Statistical Review of World Energy 2025, Country\r
  Transition Tracker: energy-related greenhouse gas emissions, fossil fuel consumption, renewables' share\r
  of energy consumption, the power generation mix, the carbon intensity of energy and of GDP, and energy\r
  per person, for 79 economies (31 for the power mix). Each is shown against the *median economy*, the\r
  middle of the economies the tracker lists, not a world average. The low-carbon share of power adds the\r
  wind, solar, hydro, other renewables and nuclear shares.\r
* **Regional pathways.** IEA (2025), World Energy Outlook 2025 free dataset, Regions (CC BY-NC-SA 4.0):\r
  the IEA's estimates for 2010, 2023 and 2024 and the Stated Policies and Current Policies scenarios for\r
  2035 and 2050. Each Country profile names the region it shows: the economy's own (United States, Japan,\r
  China, India, Brazil, Russia), the European Union for its members, Southeast Asia for its members, the\r
  broader region whose IEA definition names the economy, or, for economies the IEA counts as "other", the\r
  region of their UN sub-region. A regional pathway is the region's, not the economy's. The IEA publishes\r
  its Net Zero scenario for the World only; the World line stays beside it as context. IEA scenario\r
  projections, not observed data.\r
* **2030 milestones.** IEA (2021), Net Zero by 2050, Annex A (CC BY-NC-SA 3.0 IGO): the 2021 roadmap's\r
  World values for 2030, shown beside the 2025 pathways of the same quantity and labelled as an older\r
  edition (the IEA has updated the scenario since). Where the 2021 row is narrower (unabated coal and gas\r
  only, passenger cars without vans, combustion CO2 only), the table marks it.\r
* **Energy investment.** IEA (2026), World Energy Investment 2026 (CC BY 4.0): investment by sector for the\r
  World, Advanced economies, China, emerging market and developing economies (excluding China) and seven\r
  regions, 2015-2026, in billions of 2025 US dollars at market exchange rates; 2026 values are IEA\r
  estimates. Each sector shows the investment in its own activity (solar, wind, nuclear, battery storage,\r
  electricity networks, coal, oil and gas supply, fossil power) or in the deployment it supplies, with\r
  the match quality: geothermal sits inside "other renewables" and the IEA's end-use transport spending\r
  (mostly electric vehicles) stands in for EVs, each labelled a proxy.\r
* **Not shown: manufacturing emissions per value added.** The IEA Energy and Emissions per Value Added\r
  database was staged, but its terms require the IEA's permission for any external dissemination, so the\r
  manufacturing sectors (components and assembly) do not show it and say why.\r
\r
## Money\r
\r
Comtrade trade is in current US dollars. Clean Investment Monitor investment is in billions of 2024\r
US dollars. CM-FDI capital is in millions of US dollars as announced (nominal). Nominal and real values\r
are never put on one chart or in one ratio.\r
\r
## Value states\r
\r
| State | Meaning |\r
|---|---|\r
| Observed | the source reports a value |\r
| Reported zero | the source reports 0 |\r
| Not reported separately | the value sits inside the source's "Rest of world"; it is not a zero. One exception: where no source reports an economy's production of a fuel separately (EI's "Other", no EIA value), production is assumed to be 0, so its net balance is minus its consumption and its self-sufficiency 0%. Those values are drawn like any other, marked † "Production not reported separately; assumed 0" |\r
| Listed without a figure | the source lists the economy but withholds the number, or reports it as under 1%; for a CM-FDI project, capital "not disclosed" |\r
| Mirror | built from partners' declarations |\r
| Estimate | flagged by the source (the Clean Investment Monitor's 2025 includes an estimated fourth quarter) |\r
| Base year zero | growth is not defined |\r
| Not covered | the economy is outside the source's coverage |\r
| Regional value | the value belongs to a region or entity, not to the country |\r
| Old | the latest observation is older than the measure allows |\r
\r
Maps hatch the states without a value; tables and tooltips say each state in words, and the "Source\r
note" column of every table carries the fact's own notes (an assumed-zero production, an EIA value).\r
\r
## What this module does not show, and why\r
\r
* **Index, weight and score values.** Rankings and weights belong to the Country profiles. Each measure's\r
  notes say which index it feeds, without showing the index. The one exception is what each\r
  country should do, a recommendation at fixed thresholds, shown in its own section.\r
* **Totals across technologies.** Trade baskets overlap, so a sum would count some goods twice.\r
* **The same figure twice.** Where a source reports one figure for manufacturing as a whole\r
  (manufacturing investment, the IEA's manufacturing shares, development aid), the components and\r
  assembly pages both show it, each with a note naming the other; headline sums count it once.\r
* **Regional or world values as country values.** World prices, IEA regions and entities, and\r
  technology readiness are shown at their own level and never ranked as if they were national.\r
* **Two trade bases on one page.** The matrix is shown; the exporter-reported basis appears only in the\r
  reconciliation table.\r
* **Area-integrated solar and wind potential as a ranking.** It ranks land area; it appears only in a\r
  scatter against resource quality.\r
* **Zero-fills as zeros.** Values a source does not report separately are marked as such; the one\r
  assumed zero (production no source reports, in the net balance) is drawn as a value and labelled.\r
* **Growth from zero or tiny bases.** Shown as "new" or "n/a".\r
* **Mixed units.** Manufacturing capacity is never summed across products; the six Energy Institute\r
  fuels are not shown as an energy mix.\r
* **Unverified units.** Where a unit could not be confirmed (the geothermal cost currency, the wind\r
  threshold, some commodity prices), the unit is labelled "unit to confirm".\r
* **Licensed data.** Raw BloombergNEF values are never shown; some indicators (deployment cost position, demand inputs, overcapacity premium) are derived in part from licensed BNEF data. BCG data are licensed and not part of the public explorer.\r
* **Perspective dials.** The Country profile's dials do not apply here: measured data do not move with priorities.\r
`,K={obs:`observed`,zero:`reported zero`,nsr:`not reported separately (inside the source residual)`,nq:`listed without a figure (withheld, or under 1% / not reported)`,mirror:`from partners' declarations (exporter report x1.06)`,est:`estimate flagged by the source (CIM 2025 includes estimated Q4)`,na_growth:`base year zero (growth not defined)`},q=`Licensed data (BNEF, BCG) are not part of the public explorer.`;function J(e,t=e.vars){return t.map(t=>({var_id:t.id,theme:t.theme,family:t.family,label:t.label,unit:t.unit.long||t.unit.short,data_year:t.data_year,level:t.native_level,item_axis:t.item_axis,additive:t.agg,world_basis:t.world_basis,source:t.source.short,licence:t.licence,phase:t.phase,provenance:t.prov,caveats:e.caveatTexts(t).join(` | `)}))}function Y(e,t){let n=t?new Set(t):null;return[...e.sources.values()].filter(e=>!n||n.has(e.id)).map(e=>({id:e.id,short:e.short,citation:e.citation,publisher:e.publisher,edition:e.edition,url:V(e.url),licence:e.licence,accessed:e.accessed,attribution:e.attribution,transform:e.transform,issues:e.issues}))}function X(e){let t=[];for(let n of e.items)for(let r of x){let i=e.coverage.get(`${n.idx}|${r}`);i&&t.push({item:n.slug,item_axis:n.axis,family:r,status:i.status,n_economies:i.n_geo,reason:i.reason,sources:i.sources.map(t=>e.sources.get(t)?.short??t).join(`; `)})}return t}function oe(e,t,n,r=[]){let i=[...e.sources.values()].map(e=>`  - ${e.short}${e.edition?` (${e.edition})`:``}: ${e.citation}${e.licence===`attribution`&&e.attribution?` Attribution: ${e.attribution}`:``}`);return[`Allied Industrial Base Explorer: Sectors, all sector data`,`From: ${n}`,`Sector data bundle: ${t?.bundle_id??`unknown`} (export ${t?.created??`unknown`}${t?.git_commit?`, git ${t.git_commit.slice(0,10)}`:``})`,``,`Measured values in each source’s own units and years. No index, weight or score values.`,`One CSV per measure family; columns: iso3c, economy, group, tier, eu_member, var_id, measure, item, year, value, unit, status, share_of_world, world_basis, rank, source, licence, note. NA is empty.`,`note: the fact’s own notes, e.g. "Production not reported separately; assumed 0" (a net balance or self-sufficiency with status nsr and a value: the production no source reports separately counts as 0) or "EIA International Energy Statistics, 2024".`,`dictionary.csv: every measure (unit, data year, level, source, licence, caveats). sources.csv: every source. coverage.csv: items x families.`,...r,``,`Status codes:`,...Object.entries(K).map(([e,t])=>`  ${e}: ${t}`),``,`Sources and licences (attribution required where stated):`,...i,``,q,``].join(`\r
`)}function se(e,t,n){let r=new Map,i=(t,n,i,a)=>{let o=e.items[n]??null,s=r.get(t.family);s||r.set(t.family,s=[]);let c=a.world(t.idx,n,i);for(let r of a.rows(t.idx,n,i)){let n=e.geos[r.geo]??null;s.push({geo:n&&n.kind!==`residual`?n:null,economy:n&&n.kind===`residual`?n.name:void 0,v:t,item:o,year:r.obs_year??i,value:Number.isFinite(r.value)?r.value:null,status:r.status,share:c&&Number.isFinite(r.value)&&c.value>0?r.value/c.value:null,note:re(e,t.id,r)})}};for(let r of e.vars){for(let e of t.itemsOf(r.idx))for(let n of t.yearsOf(r.idx,e))i(r,e,n,t);if(n)for(let e of n.itemsOf(r.idx))for(let a of n.yearsOf(r.idx,e))t.has(r.idx,e,a)||i(r,e,a,n)}let a={};for(let[t,n]of r)n.length&&(a[`${t}.csv`]=D(e,n));return a}var ce=`cm-fdi-projects.csv: every cross-border clean-tech manufacturing project of the Cleantech Manufacturing FDI dataset (CM-FDI) as published, one row per project (CC BY 4.0; changes: project counts and sums of disclosed capital elsewhere in this explorer were computed by the Explorer's authors; no record altered).`;function le(e,t,n,r,i,a=null){return{...se(e,n,r),...a?.files??{},"dictionary.csv":_(J(e)),"sources.csv":_(Y(e)),"coverage.csv":_(X(e)),"README.txt":oe(e,t,i,a?.readme??[])}}function ue(e,t,n){let r=U(n);return _(H(t).map(t=>({id:t.id,iso3c:e.geos[t.geo]?.code??null,jurisdiction:e.geos[t.geo]?.name??null,level:t.jurisdiction,title:r.get(t.id)?.title??null,url:V(r.get(t.id)?.url),year:t.year,status:t.status,type:t.type,tech_tags:t.tags.join(`|`),stage_tags:t.stages.join(`|`),tag_source:t.tech_src,cross_cutting:t.cross_cutting,source:`IEA Policies and Measures`,licence:`attribution`})))}function de(e,t){let n=e.varById.get(`trade.flow`),r=[];for(let i of ne(t))for(let a of[2020,2024]){let o=O(t,i,a),s=o.reduce((e,t)=>e+t.v,0);for(let t of[...o].sort((e,t)=>t.v-e.v))r.push({exporter:e.geos[t.e]?.code,exporter_name:e.geos[t.e]?.name,importer:e.geos[t.i]?.code,importer_name:e.geos[t.i]?.name,var_id:`trade.flow`,item:e.items[i]?.slug,year:a,value:t.v,unit:`USD`,status:t.s===`mirror`?`mirror`:`obs`,share_of_world:s>0?t.v/s:null,source:n?.source.short??`UN Comtrade`,licence:n?.licence??`open`})}return _(r)}var Z=t();function Q(e){let t=e.countries.filter(e=>e.group===`core`).length,n=e.countries.filter(e=>e.group===`partner`).length,r=e.euOutsideCoalition,i=r.length?`${r.join(`, `)} ${r.length===1?`is an EU member`:`are EU members`} outside the coalition tiers; in bloc mode ${r.length===1?`its values count`:`their values count`} in the core.`:``,a=G.replace(/\{members_n\}/g,String(t+n)).replace(/\{core_n\}/g,String(t)).replace(/\{partner_n\}/g,String(n)).replace(/\{eu_outside_sentence\}/g,i);return d.parse(a,{async:!1,gfm:!0})}function fe(){let e=z(),t=(0,W.useMemo)(()=>J(e),[e]);return(0,Z.jsx)(A,{title:`Every measure: unit, years, source and caveats`,vars:e.vars.slice(0,1).map(e=>({var:e.id})),caption:{sub:`${e.vars.length} measures in this data build: label, unit, data year, level, how it adds up, source, licence and caveats.`,badge:null,caveats:[],coverage:null,spanNote:null},csv:()=>({name:`sector-dictionary`,text:_(t)}),summary:`${t.length} measures.`,children:(0,Z.jsx)(f,{rows:e.vars,caption:`Variable dictionary`,search:!0,pageSize:20,rowKey:e=>e.id,cols:[{id:`l`,header:`Measure`,value:e=>e.label,minWidth:200},{id:`id`,header:`Id`,value:e=>e.id},{id:`u`,header:`Unit`,value:e=>e.unit.long||e.unit.short},{id:`y`,header:`Data year`,value:e=>e.data_year},{id:`lv`,header:`Level`,value:e=>e.native_level},{id:`a`,header:`Adds up`,value:e=>e.agg===`sum`?`sum`:e.agg===`ratio`?`ratio of sums`:`no`},{id:`s`,header:`Source`,value:e=>e.source.short},{id:`lc`,header:`Licence`,value:e=>e.licence},{id:`p`,header:`Phase`,value:e=>e.phase},{id:`c`,header:`Caveats`,value:t=>e.caveatTexts(t).join(` · `)||null,minWidth:240}]})})}function pe(){let e=z(),t=[...e.sources.values()];return(0,Z.jsx)(A,{title:`Every source: edition, licence and attribution`,vars:e.vars.slice(0,1).map(e=>({var:e.id})),caption:{sub:`${t.length} sources, with how this export transforms each one and its known issues.`,badge:null,caveats:[],coverage:null,spanNote:null},csv:()=>({name:`sector-sources`,text:_(Y(e))}),summary:`${t.length} sources.`,children:(0,Z.jsx)(f,{rows:t,caption:`Sources`,search:!0,pageSize:20,rowKey:e=>e.id,cols:[{id:`s`,header:`Source`,value:e=>e.short,minWidth:150},{id:`c`,header:`Citation`,value:e=>e.citation,minWidth:260},{id:`p`,header:`Publisher`,value:e=>e.publisher},{id:`e`,header:`Edition`,value:e=>e.edition},{id:`u`,header:`Link`,value:e=>V(e.url),cell:e=>{let t=V(e.url);return t?(0,Z.jsx)(C,{href:t,children:new URL(t).hostname}):`–`}},{id:`l`,header:`Licence`,value:e=>e.licence===`attribution`?`open, attribution`:e.licence},{id:`a`,header:`Accessed`,value:e=>e.accessed},{id:`at`,header:`Attribution`,value:e=>e.attribution,minWidth:200},{id:`t`,header:`How the export handles it`,value:e=>e.transform,minWidth:220},{id:`i`,header:`Known issues`,value:e=>e.issues,minWidth:200}]})})}var $={country:`✓`,region:`◐`,global:`○`,licensed:``,none:`—`};function me(){let e=z(),t=x.filter(t=>t!==`development`&&[...e.coverage.values()].some(e=>e.family===t)),n=e.cells,r=(0,W.useMemo)(()=>{let e=new Map;for(let t of n){let n=t.techSlug??t.slug,r=e.get(n);r||e.set(n,r={key:`tech:${n}`,label:t.tech??t.label,children:[]}),r.children.push({key:String(t.idx),label:t.stage??t.label})}return[...e.values()].flatMap(e=>e.children.map(t=>({key:t.key,label:`${e.label} — ${t.label}`})))},[n]),i=Math.max(1,...[...e.coverage.values()].map(e=>e.n_geo)),a=e.countries.filter(e=>e.group===`core`||e.group===`partner`).sort((e,t)=>e.group===t.group?e.name.localeCompare(t.name,`en`):e.group===`core`?-1:1),o=(0,W.useMemo)(()=>{let t=new Map;for(let n of e.vars)n.roster&&e.rosters.has(n.roster)&&!t.has(n.roster)&&t.set(n.roster,n.source.short);let n=[...t.entries()].map(([e,t])=>({roster:e,label:t})),r=new Set(n.map(e=>e.label).filter((e,t,n)=>n.indexOf(e)!==t));return n.map(e=>({...e,label:r.has(e.label)?`${e.label} (${e.roster.replace(/_/g,` `)})`:e.label}))},[e]),s=o.map(t=>({c:t,miss:a.filter(n=>!e.rosters.get(t.roster)?.has(n.idx))})).filter(e=>e.miss.length>0&&e.miss.length<a.length);return(0,Z.jsxs)(`div`,{className:`space-y-6`,children:[(0,Z.jsx)(A,{title:`Coverage by sector and measure family`,vars:e.vars.slice(0,1).map(e=>({var:e.id})),caption:{sub:`✓ country data · ◐ region or entity data · ○ a global value only · — not available. Shaded by the number of economies with data.`,badge:null,caveats:[],coverage:null,spanNote:null},csv:()=>({name:`sector-coverage`,text:_(X(e))}),summary:`Coverage of ${n.length} sectors across ${t.length} measure families.`,children:(0,Z.jsx)(k,{rows:r,cols:t.map(t=>({key:t,label:e.families.get(t)?.label??t})),rowHeader:`Sector`,caption:`Coverage: sectors by measure family`,domain:[0,i],cell:(t,n)=>{let r=e.coverage.get(`${t}|${n}`);return!r||r.status===`none`||r.status===`licensed`?{value:null,display:r?.status===`licensed`?`licensed`:$.none,title:r?r.status===`licensed`?`Licensed: not in this build`:p(r.reason):`No data`}:{value:r.n_geo,display:`${$[r.status]} ${r.status===`country`?r.n_geo:``}`.trim(),title:`${r.status===`country`?`${r.n_geo} economies`:r.status===`region`?`${r.n_geo} regions or entities`:`a global value`}${r.sources.length?`; ${r.sources.map(t=>e.sources.get(t)?.short??t).join(`, `)}`:``}`}}})}),(0,Z.jsx)(A,{title:`Which sources cover the coalition members`,vars:e.vars.slice(0,1).map(e=>({var:e.id})),caption:{sub:`The coalition's ${a.length} members against each source's coverage (✓ covered, — not covered).`,badge:null,caveats:[],coverage:null,spanNote:null},csv:()=>({name:`coalition-coverage`,text:_(a.map(t=>({iso3c:t.code,economy:t.name,tier:t.tier,...Object.fromEntries(o.map(n=>[n.roster,+!!e.rosters.get(n.roster)?.has(t.idx)]))})))}),notes:s.length?(0,Z.jsx)(`ul`,{className:`list-disc space-y-0.5 pl-5`,children:s.map(e=>(0,Z.jsxs)(`li`,{children:[e.c.label,` does not cover `,P(e.miss.map(e=>e.name)),`.`]},e.c.roster))}):void 0,summary:`${a.length} coalition members against ${o.length} source rosters.`,children:(0,Z.jsx)(f,{rows:a,caption:`Coalition members by source`,search:!0,pageSize:20,rowKey:e=>e.code,cols:[{id:`e`,header:`Member`,value:e=>e.name,minWidth:140},{id:`t`,header:`Tier`,value:e=>e.group===`core`?`core`:`partner`},...o.map(t=>({id:t.roster,header:t.label,value:n=>e.rosters.get(t.roster)?.has(n.idx)?`✓`:`—`,title:t.roster}))]})})]})}function he(){let e=z(),t=[...e.reconcile].sort((t,n)=>(e.items[t.item]?.sort??0)-(e.items[n.item]?.sort??0)||n.year-t.year);if(!t.length)return(0,Z.jsx)(`p`,{className:`text-sm text-paper-mute`,children:`No reconciliation rows in this build.`});let n=t.filter(e=>e.warn).length;return(0,Z.jsx)(A,{title:`Trade basis: the matrix and the exporters' reports`,vars:[{var:`trade.exports`},{var:`trade.rca`}],subExtra:(0,Z.jsx)(E,{children:`Each row compares one sector and year on two bases: the reconciled matrix this module shows (what importers declare, and partners' reports where an importer is silent) and the exporters' own reports. Close numbers mean the choice of basis does not change the story; WARN marks rows where China's share differs by more than 3 points.`}),caption:{coverage:`${t.length} sector-years; ${n} marked WARN (China's shares differ by more than 3 points).`},csv:()=>({name:`trade-basis-reconciliation`,text:_(t.map(t=>({item:e.items[t.item]?.slug,year:t.year,matrix_total_usd:t.matrix_total,reported_total_usd:t.reported_total,matrix_china_share:t.matrix_china,reported_china_share:t.reported_china,matrix_hhi:t.matrix_hhi,reported_hhi:t.reported_hhi,n_reporters:t.n_reporters,warn:t.warn})))}),notes:(0,Z.jsxs)(`p`,{children:[`The gap has three reasons: importers declare cost, insurance and freight while exporters declare free on board; economies that do not report are seen in the matrix through their partners; Hong Kong's re-exports are out of the exporter-reported basis. The country indices rank the exporter-reported `,(0,Z.jsx)(h,{id:`hhi`,children:`concentration index (HHI)`}),`.`]}),summary:`${t.length} sector-years compared; ${n} differ in China's share by more than 3 points.`,children:(0,Z.jsx)(f,{rows:t,caption:`Trade-basis reconciliation`,pageSize:30,rowKey:e=>`${e.item}|${e.year}`,cols:[{id:`c`,header:`Sector`,value:t=>e.items[t.item]?e.cellLabel(e.items[t.item]):``,minWidth:170},{id:`y`,header:`Year`,value:e=>e.year,num:!0},{id:`mt`,header:`Matrix total`,value:e=>e.matrix_total,cell:e=>j(e.matrix_total,`table`),num:!0},{id:`rt`,header:`Exporter-reported total`,value:e=>e.reported_total,cell:e=>j(e.reported_total,`table`),num:!0},{id:`mc`,header:`China (matrix)`,value:e=>e.matrix_china,cell:e=>I(e.matrix_china),num:!0},{id:`rc`,header:`China (reported)`,value:e=>e.reported_china,cell:e=>I(e.reported_china),num:!0},{id:`mh`,header:`Concentration (HHI), matrix`,value:e=>e.matrix_hhi,cell:e=>M(e.matrix_hhi),num:!0},{id:`rh`,header:`Concentration (HHI), reported`,value:e=>e.reported_hhi,cell:e=>M(e.reported_hhi),num:!0},{id:`n`,header:`Reporters`,value:e=>e.n_reporters,num:!0},{id:`w`,header:`Check`,value:e=>e.warn?`WARN`:`ok`,cell:e=>e.warn?(0,Z.jsx)(`span`,{className:`tag`,style:{borderColor:`var(--color-signal)`,color:`var(--color-paper)`},children:`WARN`}):`ok`}]})})}function ge(){let t=z(),n=B(),r=R(),a=o(),s=(r.data?.chunks??[]).filter(e=>e.name.startsWith(`sector-trade-`)).map(e=>e.name.slice(13)),[c,u]=(0,W.useState)(null),d=c&&s.includes(c)?c:s[0]??null,[f,p]=(0,W.useState)(null),[m,h]=(0,W.useState)(null),_=(e,t)=>async()=>{p(e),h(null);try{await t()}catch(e){h(e instanceof Error?e.message:String(e))}finally{p(null)}},y=e=>{let t=n.chunkBytes(e);return t?` (${ie(t)} to load)`:``},x=_(`all`,async()=>{let e=await n.load(`sector-facts`),o=r.data?.chunks.some(e=>e.name===`sector-series`)?await n.load(`sector-series`):null,s=r.data?.chunks.some(e=>e.name===`sector-fdi`)?await n.load(`sector-fdi`):null,c=s?N(s):null,l=c?{files:{"cm-fdi-projects.csv":L(t,c,c.projects)},readme:[ce]}:null,u=le(t,r.data,T(e),o?te(o):null,`${window.location.origin}${a.pathname}`,l),d=Object.fromEntries(Object.entries(u).map(([e,t])=>[e,e.endsWith(`.csv`)?g(t):t])),{zipTexts:f}=await i(async()=>{let{zipTexts:e}=await import(`./zip-DBRRXidi.js`);return{zipTexts:e}},__vite__mapDeps([0,1]));v(new Blob([f(d)],{type:`application/zip`}),`sector-data.zip`)}),C=_(`flows`,async()=>{if(!d)return;let e=await n.load(b(d));v(new Blob([g(de(t,e))],{type:`text/csv;charset=utf-8`}),`trade-flows-${d}.csv`)}),w=!!r.data?.chunks.some(e=>e.name===`sector-fdi`),E=S(t),D=_(`fdi`,async()=>{let e=await n.load(`sector-fdi`),r=N(e);v(new Blob([g(L(t,r,r.projects))],{type:`text/csv;charset=utf-8`}),`cm-fdi-projects.csv`)}),O=_(`policy`,async()=>{let e=await n.load(`sector-policy`),i=r.data?.chunks.some(e=>e.name===`sector-policy-text`)?await n.load(`sector-policy-text`):null;v(new Blob([g(ue(t,e,i))],{type:`text/csv;charset=utf-8`}),`policy-list.csv`)});return(0,Z.jsxs)(`div`,{className:`space-y-4`,children:[(0,Z.jsxs)(`ul`,{className:`grid gap-4 md:grid-cols-2 xl:grid-cols-4`,children:[(0,Z.jsxs)(`li`,{className:`card flex flex-col p-5`,children:[(0,Z.jsx)(`h3`,{className:`text-base font-medium text-paper`,children:`All sector data (.zip)`}),(0,Z.jsxs)(`p`,{className:`mt-1 flex-1 text-sm text-paper-dim`,children:[`One CSV per measure family, dictionary.csv, sources.csv, coverage.csv`,w?`, the CM-FDI projects`:``,` and a README with citations, licences, the vintage and the status codes.`,y(`sector-facts`)]}),(0,Z.jsx)(`button`,{type:`button`,className:`btn btn-ghost btn-sm mt-3 self-start`,disabled:f!==null,onClick:x,children:f===`all`?`Preparing…`:`Download all sector data`})]}),(0,Z.jsxs)(`li`,{className:`card flex flex-col p-5`,children:[(0,Z.jsx)(`h3`,{className:`text-base font-medium text-paper`,children:`Trade flows for one technology (.csv)`}),(0,Z.jsxs)(`p`,{className:`mt-1 flex-1 text-sm text-paper-dim`,children:[`Every bilateral flow of the technology's sectors, 2020 and 2024, from the reconciled matrix.`,d?y(b(d)):``]}),s.length>0?(0,Z.jsxs)(`div`,{className:`mt-3 flex flex-wrap items-end gap-2`,children:[(0,Z.jsx)(e,{label:`Technology`,value:d??``,options:s.map(e=>({value:e,label:ee[e]})),onChange:e=>u(e),className:`min-w-[10rem]`}),(0,Z.jsx)(`button`,{type:`button`,className:`btn btn-ghost btn-sm`,disabled:f!==null||!d,onClick:C,children:f===`flows`?`Preparing…`:`Download flows`})]}):(0,Z.jsx)(`p`,{className:`mt-3 text-sm text-paper-mute`,children:`No trade data in this build.`})]}),(0,Z.jsxs)(`li`,{className:`card flex flex-col p-5`,children:[(0,Z.jsx)(`h3`,{className:`text-base font-medium text-paper`,children:`Policy list (.csv)`}),(0,Z.jsxs)(`p`,{className:`mt-1 flex-1 text-sm text-paper-dim`,children:[`Every IEA Policies and Measures record with its year, status, type, technology and stage tags, title and IEA link (attribution: IEA).`,y(`sector-policy`)]}),(0,Z.jsx)(`button`,{type:`button`,className:`btn btn-ghost btn-sm mt-3 self-start`,disabled:f!==null||!r.data?.chunks.some(e=>e.name===`sector-policy`),onClick:O,children:f===`policy`?`Preparing…`:`Download the policy list`})]}),w&&(0,Z.jsxs)(`li`,{className:`card flex flex-col p-5`,children:[(0,Z.jsx)(`h3`,{className:`text-base font-medium text-paper`,children:`Factory projects (CM-FDI), every cross-border project (.csv)`}),(0,Z.jsxs)(`p`,{className:`mt-1 flex-1 text-sm text-paper-dim`,children:[`Every project of the Cleantech Manufacturing FDI Dataset`,E?.edition?` (edition ${E.edition})`:``,`: parent, headquarters, destination, status, years, capital investment (or "not disclosed"), joint venture and the source links per field. Licensed CC BY 4.0: cite as `,E?.citation??`the dataset’s site specifies`,`.`,y(`sector-fdi`)]}),(0,Z.jsx)(`button`,{type:`button`,className:`btn btn-ghost btn-sm mt-3 self-start`,disabled:f!==null,onClick:D,children:f===`fdi`?`Preparing…`:`Download the projects`})]})]}),m&&(0,Z.jsx)(l,{kind:`error`,title:`The download could not be prepared`,children:m}),(0,Z.jsx)(`p`,{className:`text-sm text-paper-mute`,children:q})]})}function _e(){let e=n(),[t,r]=(0,W.useState)(void 0);return(0,W.useEffect)(()=>{if(e.strategic)return;let t=!0,n=typeof window<`u`?window.location.origin:``;return fetch(`${n}/aib-explorer/data/manifest.json`,{cache:`no-cache`}).then(e=>e.ok?e.json():null).then(e=>{t&&r(e&&typeof e==`object`&&typeof e.bundle_id==`string`?e.bundle_id:null)}).catch(()=>t&&r(null)),()=>{t=!1}},[e.strategic]),e.strategic?e.strategic.bundle_id:t}function ve(){let e=R(),t=_e(),n=e.data;if(!n)return null;let r=n.strategic_bundle_id&&t?n.strategic_bundle_id===t:null,i=n.validation.filter(e=>e.status===`PASS`).length,a=n.validation.filter(e=>e.status===`WARN`);return(0,Z.jsxs)(`div`,{className:`grid gap-6 lg:grid-cols-2`,children:[(0,Z.jsxs)(`section`,{className:`card p-5`,"aria-labelledby":`build-card-h`,children:[(0,Z.jsx)(`h3`,{id:`build-card-h`,className:`rule-neis-sm mb-3 text-base font-medium text-paper`,children:`This data build`}),(0,Z.jsx)(c,{rows:[[`Exported`,F(n.created)],[`Git commit`,n.git_commit?n.git_commit.slice(0,10):`–`],[`Sector bundle`,n.bundle_id.slice(0,12)],[`Strategic bundle it was built against`,n.strategic_bundle_id?n.strategic_bundle_id.slice(0,12):`–`],[`Generator`,n.generator],[`Pipeline marker`,n.pipeline_marker??`–`]]}),(0,Z.jsxs)(`div`,{className:`mt-3`,children:[r===!0&&(0,Z.jsx)(`p`,{className:`text-sm text-paper-dim`,children:`✓ Built from the same pipeline run as the Strategic data.`}),r===!1&&(0,Z.jsxs)(l,{kind:`warning`,children:[`Built from a different run than the Strategic data loaded here (`,String(t).slice(0,12),`).`]}),r===null&&(0,Z.jsx)(`p`,{className:`text-sm text-paper-mute`,children:t===void 0?`Checking the Strategic data…`:`The Strategic data could not be checked.`})]})]}),(0,Z.jsxs)(`section`,{className:`card p-5`,"aria-labelledby":`valid-h`,children:[(0,Z.jsx)(`h3`,{id:`valid-h`,className:`rule-neis-sm mb-3 text-base font-medium text-paper`,children:`Validation`}),(0,Z.jsxs)(`p`,{className:`text-sm text-paper-dim`,children:[i,` checks passed`,a.length?`; ${a.length} warnings`:``,`.`]}),a.length>0&&(0,Z.jsx)(`ul`,{className:`mt-2 list-disc space-y-1 pl-5 text-sm text-paper-dim`,children:a.map(e=>(0,Z.jsxs)(`li`,{children:[(0,Z.jsx)(`span`,{className:`text-paper`,children:e.check}),` (`,e.n,`)`,e.detail?`: ${e.detail}`:``]},e.check))})]}),(0,Z.jsxs)(`section`,{className:`card p-5 lg:col-span-2`,"aria-labelledby":`inputs-h`,children:[(0,Z.jsx)(`h3`,{id:`inputs-h`,className:`rule-neis-sm mb-3 text-base font-medium text-paper`,children:`Input files`}),(0,Z.jsx)(f,{rows:n.sources,caption:`Input files`,search:!0,pageSize:15,rowKey:e=>e.path,cols:[{id:`p`,header:`Path`,value:e=>e.path,minWidth:260},{id:`m`,header:`Modified`,value:e=>e.mtime},{id:`b`,header:`Bytes`,value:e=>e.bytes,num:!0},{id:`h`,header:`MD5`,value:e=>e.md5.slice(0,12),title:`first 12 characters`}]})]})]})}function ye(){let e=z(),t=o();y(`Sources & data`,`Sector Insights`);let n=(0,W.useMemo)(()=>Q(e),[e]);return ae(t.hash,!0),(0,Z.jsxs)(`div`,{className:`space-y-10`,children:[(0,Z.jsx)(u,{eyebrow:`SECTORS · SOURCES`,title:m.title,lede:m.lede}),(0,Z.jsxs)(w,{id:`about`,title:`About the Sector pages`,children:[(0,Z.jsx)(`article`,{className:`prose-neis max-w-4xl`,dangerouslySetInnerHTML:{__html:n}}),(0,Z.jsx)(`p`,{className:`mt-4 text-sm`,children:(0,Z.jsx)(s,{className:`link`,to:`/glossary`,children:`Glossary: every term used in the three modules, in plain words →`})})]}),(0,Z.jsx)(w,{id:`dictionary`,title:`Variable dictionary`,children:(0,Z.jsx)(fe,{})}),(0,Z.jsx)(w,{id:`sources`,title:`Sources`,children:(0,Z.jsx)(pe,{})}),(0,Z.jsx)(w,{id:`coverage`,title:`Coverage`,children:(0,Z.jsx)(me,{})}),(0,Z.jsx)(w,{id:`reconciliation`,title:`Trade basis`,children:(0,Z.jsx)(he,{})}),(0,Z.jsx)(w,{id:`downloads`,title:`Downloads`,children:(0,Z.jsx)(ge,{})}),(0,Z.jsx)(w,{id:`build`,title:`Build`,children:(0,Z.jsx)(ve,{})})]})}export{Q as aboutHtml,ye as default};
//# sourceMappingURL=SourcesView-CT4dxwmW.js.map