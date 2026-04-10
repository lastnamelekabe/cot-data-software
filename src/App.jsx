/**
 * COT Data Software
 * - Dropdown selectors per category
 * - Toggle button: Sample Data ↔ Live Data
 * - Sample data always available offline
 * - Live data fetched from CFTC via corsproxy.io
 */

import { useState, useEffect, useRef } from "react";

// ─── Sample data ──────────────────────────────────────────────────────────────
const SAMPLE = {
  eur: [
    { report_date_as_yyyy_mm_dd: "2026-04-01", noncommercial_positions_long_all: "183421", noncommercial_positions_short_all: "98732",  change_in_noncommercial_long_all: "4312",  change_in_noncommercial_short_all: "-1820", pct_of_oi_noncommercial_long_all: "42.3", pct_of_oi_noncommercial_short_all: "22.8", open_interest_all: "433210" },
    { report_date_as_yyyy_mm_dd: "2026-03-25", noncommercial_positions_long_all: "179109", noncommercial_positions_short_all: "100552", change_in_noncommercial_long_all: "2100",  change_in_noncommercial_short_all: "3400",  pct_of_oi_noncommercial_long_all: "41.5", pct_of_oi_noncommercial_short_all: "23.3", open_interest_all: "430900" },
    { report_date_as_yyyy_mm_dd: "2026-03-18", noncommercial_positions_long_all: "177009", noncommercial_positions_short_all: "97152",  change_in_noncommercial_long_all: "-890",  change_in_noncommercial_short_all: "1230",  pct_of_oi_noncommercial_long_all: "41.1", pct_of_oi_noncommercial_short_all: "22.5", open_interest_all: "430100" },
    { report_date_as_yyyy_mm_dd: "2026-03-11", noncommercial_positions_long_all: "177899", noncommercial_positions_short_all: "95922",  change_in_noncommercial_long_all: "5600",  change_in_noncommercial_short_all: "-2100", pct_of_oi_noncommercial_long_all: "41.8", pct_of_oi_noncommercial_short_all: "22.6", open_interest_all: "425200" },
    { report_date_as_yyyy_mm_dd: "2026-03-04", noncommercial_positions_long_all: "172299", noncommercial_positions_short_all: "98022",  change_in_noncommercial_long_all: "3200",  change_in_noncommercial_short_all: "4500",  pct_of_oi_noncommercial_long_all: "40.9", pct_of_oi_noncommercial_short_all: "23.3", open_interest_all: "420900" },
    { report_date_as_yyyy_mm_dd: "2026-02-25", noncommercial_positions_long_all: "169099", noncommercial_positions_short_all: "93522",  change_in_noncommercial_long_all: "-1500", change_in_noncommercial_short_all: "-3200", pct_of_oi_noncommercial_long_all: "40.2", pct_of_oi_noncommercial_short_all: "22.2", open_interest_all: "420300" },
    { report_date_as_yyyy_mm_dd: "2026-02-18", noncommercial_positions_long_all: "170599", noncommercial_positions_short_all: "96722",  change_in_noncommercial_long_all: "2800",  change_in_noncommercial_short_all: "1900",  pct_of_oi_noncommercial_long_all: "40.5", pct_of_oi_noncommercial_short_all: "23.0", open_interest_all: "421000" },
    { report_date_as_yyyy_mm_dd: "2026-02-11", noncommercial_positions_long_all: "167799", noncommercial_positions_short_all: "94822",  change_in_noncommercial_long_all: "-600",  change_in_noncommercial_short_all: "2300",  pct_of_oi_noncommercial_long_all: "40.0", pct_of_oi_noncommercial_short_all: "22.6", open_interest_all: "419500" },
  ],
  gbp: [
    { report_date_as_yyyy_mm_dd: "2026-04-01", noncommercial_positions_long_all: "72341",  noncommercial_positions_short_all: "41203",  change_in_noncommercial_long_all: "1820",  change_in_noncommercial_short_all: "-900",  pct_of_oi_noncommercial_long_all: "38.5", pct_of_oi_noncommercial_short_all: "21.9", open_interest_all: "187900" },
    { report_date_as_yyyy_mm_dd: "2026-03-25", noncommercial_positions_long_all: "70521",  noncommercial_positions_short_all: "42103",  change_in_noncommercial_long_all: "-300",  change_in_noncommercial_short_all: "1200",  pct_of_oi_noncommercial_long_all: "37.8", pct_of_oi_noncommercial_short_all: "22.6", open_interest_all: "186400" },
    { report_date_as_yyyy_mm_dd: "2026-03-18", noncommercial_positions_long_all: "70821",  noncommercial_positions_short_all: "40903",  change_in_noncommercial_long_all: "2100",  change_in_noncommercial_short_all: "-500",  pct_of_oi_noncommercial_long_all: "38.1", pct_of_oi_noncommercial_short_all: "22.0", open_interest_all: "185900" },
    { report_date_as_yyyy_mm_dd: "2026-03-11", noncommercial_positions_long_all: "68721",  noncommercial_positions_short_all: "41403",  change_in_noncommercial_long_all: "900",   change_in_noncommercial_short_all: "2300",  pct_of_oi_noncommercial_long_all: "37.2", pct_of_oi_noncommercial_short_all: "22.4", open_interest_all: "184700" },
    { report_date_as_yyyy_mm_dd: "2026-03-04", noncommercial_positions_long_all: "67821",  noncommercial_positions_short_all: "39103",  change_in_noncommercial_long_all: "-1200", change_in_noncommercial_short_all: "-2100", pct_of_oi_noncommercial_long_all: "36.9", pct_of_oi_noncommercial_short_all: "21.3", open_interest_all: "183800" },
  ],
  jpy: [
    { report_date_as_yyyy_mm_dd: "2026-04-01", noncommercial_positions_long_all: "54312",  noncommercial_positions_short_all: "112043", change_in_noncommercial_long_all: "3100",  change_in_noncommercial_short_all: "-4200", pct_of_oi_noncommercial_long_all: "22.1", pct_of_oi_noncommercial_short_all: "45.6", open_interest_all: "245600" },
    { report_date_as_yyyy_mm_dd: "2026-03-25", noncommercial_positions_long_all: "51212",  noncommercial_positions_short_all: "116243", change_in_noncommercial_long_all: "-1800", change_in_noncommercial_short_all: "5100",  pct_of_oi_noncommercial_long_all: "21.0", pct_of_oi_noncommercial_short_all: "47.6", open_interest_all: "244200" },
    { report_date_as_yyyy_mm_dd: "2026-03-18", noncommercial_positions_long_all: "53012",  noncommercial_positions_short_all: "111143", change_in_noncommercial_long_all: "2200",  change_in_noncommercial_short_all: "-3400", pct_of_oi_noncommercial_long_all: "21.8", pct_of_oi_noncommercial_short_all: "45.7", open_interest_all: "243100" },
    { report_date_as_yyyy_mm_dd: "2026-03-11", noncommercial_positions_long_all: "49812",  noncommercial_positions_short_all: "114543", change_in_noncommercial_long_all: "-900",  change_in_noncommercial_short_all: "3400",  pct_of_oi_noncommercial_long_all: "20.5", pct_of_oi_noncommercial_short_all: "47.1", open_interest_all: "242800" },
  ],
  gold: [
    { report_date_as_yyyy_mm_dd: "2026-04-01", noncommercial_positions_long_all: "243512", noncommercial_positions_short_all: "62341",  change_in_noncommercial_long_all: "8900",  change_in_noncommercial_short_all: "-3200", pct_of_oi_noncommercial_long_all: "51.2", pct_of_oi_noncommercial_short_all: "13.1", open_interest_all: "475300" },
    { report_date_as_yyyy_mm_dd: "2026-03-25", noncommercial_positions_long_all: "234612", noncommercial_positions_short_all: "65541",  change_in_noncommercial_long_all: "12300", change_in_noncommercial_short_all: "1800",  pct_of_oi_noncommercial_long_all: "50.1", pct_of_oi_noncommercial_short_all: "14.0", open_interest_all: "468200" },
    { report_date_as_yyyy_mm_dd: "2026-03-18", noncommercial_positions_long_all: "222312", noncommercial_positions_short_all: "63741",  change_in_noncommercial_long_all: "5400",  change_in_noncommercial_short_all: "-1100", pct_of_oi_noncommercial_long_all: "48.9", pct_of_oi_noncommercial_short_all: "14.0", open_interest_all: "454700" },
    { report_date_as_yyyy_mm_dd: "2026-03-11", noncommercial_positions_long_all: "216912", noncommercial_positions_short_all: "64841",  change_in_noncommercial_long_all: "7800",  change_in_noncommercial_short_all: "2900",  pct_of_oi_noncommercial_long_all: "48.1", pct_of_oi_noncommercial_short_all: "14.4", open_interest_all: "451100" },
    { report_date_as_yyyy_mm_dd: "2026-03-04", noncommercial_positions_long_all: "209112", noncommercial_positions_short_all: "61941",  change_in_noncommercial_long_all: "6300",  change_in_noncommercial_short_all: "-800",  pct_of_oi_noncommercial_long_all: "47.5", pct_of_oi_noncommercial_short_all: "14.1", open_interest_all: "440200" },
  ],
  wti: [
    { report_date_as_yyyy_mm_dd: "2026-04-01", noncommercial_positions_long_all: "312441", noncommercial_positions_short_all: "98123",  change_in_noncommercial_long_all: "-5600", change_in_noncommercial_short_all: "3200",  pct_of_oi_noncommercial_long_all: "44.1", pct_of_oi_noncommercial_short_all: "13.9", open_interest_all: "708200" },
    { report_date_as_yyyy_mm_dd: "2026-03-25", noncommercial_positions_long_all: "318041", noncommercial_positions_short_all: "94923",  change_in_noncommercial_long_all: "7200",  change_in_noncommercial_short_all: "-1800", pct_of_oi_noncommercial_long_all: "44.9", pct_of_oi_noncommercial_short_all: "13.4", open_interest_all: "708400" },
    { report_date_as_yyyy_mm_dd: "2026-03-18", noncommercial_positions_long_all: "310841", noncommercial_positions_short_all: "96723",  change_in_noncommercial_long_all: "4100",  change_in_noncommercial_short_all: "2400",  pct_of_oi_noncommercial_long_all: "44.0", pct_of_oi_noncommercial_short_all: "13.7", open_interest_all: "707100" },
  ],
  es: [
    { report_date_as_yyyy_mm_dd: "2026-04-01", noncommercial_positions_long_all: "521334", noncommercial_positions_short_all: "312441", change_in_noncommercial_long_all: "12300", change_in_noncommercial_short_all: "-8900", pct_of_oi_noncommercial_long_all: "38.2", pct_of_oi_noncommercial_short_all: "22.9", open_interest_all: "1364200" },
    { report_date_as_yyyy_mm_dd: "2026-03-25", noncommercial_positions_long_all: "509034", noncommercial_positions_short_all: "321341", change_in_noncommercial_long_all: "-3400", change_in_noncommercial_short_all: "9100",  pct_of_oi_noncommercial_long_all: "37.5", pct_of_oi_noncommercial_short_all: "23.7", open_interest_all: "1356700" },
    { report_date_as_yyyy_mm_dd: "2026-03-18", noncommercial_positions_long_all: "512434", noncommercial_positions_short_all: "312241", change_in_noncommercial_long_all: "6700",  change_in_noncommercial_short_all: "-4200", pct_of_oi_noncommercial_long_all: "37.8", pct_of_oi_noncommercial_short_all: "23.0", open_interest_all: "1355100" },
  ],
};

// ─── Instruments ─────────────────────────────────────────────────────────────
const GROUPS = [
  {
    label: "Forex",
    items: [
      { id: "eur", label: "EUR/USD",   ticker: "EUR", color: "#1565C0", cftcName: "EURO FX - CHICAGO MERCANTILE EXCHANGE" },
      { id: "gbp", label: "GBP/USD",   ticker: "GBP", color: "#2E7D32", cftcName: "BRITISH POUND STERLING - CHICAGO MERCANTILE EXCHANGE" },
      { id: "jpy", label: "USD/JPY",   ticker: "JPY", color: "#6A1B9A", cftcName: "JAPANESE YEN - CHICAGO MERCANTILE EXCHANGE" },
      { id: "chf", label: "USD/CHF",   ticker: "CHF", color: "#C62828", cftcName: "SWISS FRANC - CHICAGO MERCANTILE EXCHANGE" },
      { id: "aud", label: "AUD/USD",   ticker: "AUD", color: "#00695C", cftcName: "AUSTRALIAN DOLLAR - CHICAGO MERCANTILE EXCHANGE" },
      { id: "cad", label: "USD/CAD",   ticker: "CAD", color: "#AD1457", cftcName: "CANADIAN DOLLAR - CHICAGO MERCANTILE EXCHANGE" },
      { id: "nzd", label: "NZD/USD",   ticker: "NZD", color: "#37474F", cftcName: "NEW ZEALAND DOLLAR - CHICAGO MERCANTILE EXCHANGE" },
      { id: "mxn", label: "USD/MXN",   ticker: "MXN", color: "#558B2F", cftcName: "MEXICAN PESO - CHICAGO MERCANTILE EXCHANGE" },
      { id: "brl", label: "USD/BRL",   ticker: "BRL", color: "#E65100", cftcName: "BRAZILIAN REAL - CHICAGO MERCANTILE EXCHANGE" },
      { id: "zar", label: "USD/ZAR",   ticker: "ZAR", color: "#00796B", cftcName: "SOUTH AFRICAN RAND - CHICAGO MERCANTILE EXCHANGE" },
      { id: "rub", label: "USD/RUB",   ticker: "RUB", color: "#4527A0", cftcName: "RUSSIAN RUBLE - CHICAGO MERCANTILE EXCHANGE" },
      { id: "inr", label: "USD/INR",   ticker: "INR", color: "#FF8F00", cftcName: "INDIAN RUPEE - CHICAGO MERCANTILE EXCHANGE" },
      { id: "cny", label: "USD/CNH",   ticker: "CNH", color: "#B71C1C", cftcName: "CHINESE RENMINBI - CHICAGO MERCANTILE EXCHANGE" },
      { id: "krw", label: "USD/KRW",   ticker: "KRW", color: "#0277BD", cftcName: "KOREAN WON - CHICAGO MERCANTILE EXCHANGE" },
      { id: "sek", label: "USD/SEK",   ticker: "SEK", color: "#283593", cftcName: "SWEDISH KRONA - CHICAGO MERCANTILE EXCHANGE" },
      { id: "nok", label: "USD/NOK",   ticker: "NOK", color: "#BF360C", cftcName: "NORWEGIAN KRONE - CHICAGO MERCANTILE EXCHANGE" },
      { id: "dkk", label: "USD/DKK",   ticker: "DKK", color: "#880E4F", cftcName: "DANISH KRONE - CHICAGO MERCANTILE EXCHANGE" },
      { id: "dxy", label: "USD Index", ticker: "DXY", color: "#1A237E", cftcName: "U.S. DOLLAR INDEX - ICE FUTURES U.S." },
    ],
  },
  {
    label: "Metals",
    items: [
      { id: "gold",   label: "Gold",      ticker: "XAU", color: "#C8860A", cftcName: "GOLD - COMMODITY EXCHANGE INC." },
      { id: "silver", label: "Silver",    ticker: "XAG", color: "#607D8B", cftcName: "SILVER - COMMODITY EXCHANGE INC." },
      { id: "copper", label: "Copper",    ticker: "HG",  color: "#B45309", cftcName: "COPPER-GRADE #1 - COMMODITY EXCHANGE INC." },
      { id: "plat",   label: "Platinum",  ticker: "XPT", color: "#5C6BC0", cftcName: "PLATINUM - NEW YORK MERCANTILE EXCHANGE" },
      { id: "pall",   label: "Palladium", ticker: "XPD", color: "#00838F", cftcName: "PALLADIUM - NEW YORK MERCANTILE EXCHANGE" },
    ],
  },
  {
    label: "Energy",
    items: [
      { id: "wti",    label: "Crude Oil",   ticker: "WTI",  color: "#B71C1C", cftcName: "CRUDE OIL, LIGHT SWEET - NEW YORK MERCANTILE EXCHANGE" },
      { id: "natgas", label: "Natural Gas", ticker: "NG",   color: "#1565C0", cftcName: "NATURAL GAS - NEW YORK MERCANTILE EXCHANGE" },
      { id: "heat",   label: "Heating Oil", ticker: "HO",   color: "#6D4C41", cftcName: "NO. 2 HEATING OIL - NEW YORK MERCANTILE EXCHANGE" },
      { id: "rbob",   label: "Gasoline",    ticker: "RBOB", color: "#E65100", cftcName: "RBOB GAS - NEW YORK MERCANTILE EXCHANGE" },
    ],
  },
  {
    label: "Indices",
    items: [
      { id: "es",  label: "S&P 500",    ticker: "ES",  color: "#1B5E20", cftcName: "E-MINI S&P 500 - CHICAGO MERCANTILE EXCHANGE" },
      { id: "nq",  label: "Nasdaq 100", ticker: "NQ",  color: "#006064", cftcName: "NASDAQ-100 MINI - CHICAGO MERCANTILE EXCHANGE" },
      { id: "ym",  label: "Dow Jones",  ticker: "YM",  color: "#1A237E", cftcName: "DJIA x $5 - CHICAGO BOARD OF TRADE" },
      { id: "rty", label: "Russell 2K", ticker: "RTY", color: "#BF360C", cftcName: "E-MINI RUSSELL 2000 - CHICAGO MERCANTILE EXCHANGE" },
    ],
  },
  {
    label: "Agriculture",
    items: [
      { id: "wheat",  label: "Wheat",    ticker: "ZW", color: "#F57F17", cftcName: "WHEAT - CHICAGO BOARD OF TRADE" },
      { id: "corn",   label: "Corn",     ticker: "ZC", color: "#9E6B00", cftcName: "CORN - CHICAGO BOARD OF TRADE" },
      { id: "soy",    label: "Soybeans", ticker: "ZS", color: "#558B2F", cftcName: "SOYBEANS - CHICAGO BOARD OF TRADE" },
      { id: "sugar",  label: "Sugar",    ticker: "SB", color: "#AD1457", cftcName: "SUGAR NO. 11 - ICE FUTURES U.S." },
      { id: "coffee", label: "Coffee",   ticker: "KC", color: "#4E342E", cftcName: "COFFEE C - ICE FUTURES U.S." },
      { id: "cotton", label: "Cotton",   ticker: "CT", color: "#00838F", cftcName: "COTTON NO. 2 - ICE FUTURES U.S." },
    ],
  },
];

const INST_MAP = Object.fromEntries(
  GROUPS.flatMap((g) => g.items).map((i) => [i.id, i])
);

// ─── Formatters ───────────────────────────────────────────────────────────────
const fmtNum  = (n) => { const x = Number(n); return n == null || n === "" || isNaN(x) ? "—" : x.toLocaleString("en-US"); };
const fmtPct  = (n) => { const x = Number(n); return n == null || n === "" || isNaN(x) ? "—" : x.toFixed(1) + "%"; };
const fmtDate = (d) => !d ? "—" : new Date(d).toLocaleDateString("en-ZA", { day: "2-digit", month: "short", year: "numeric" });
const fmtChg  = (n) => {
  const x = Number(n);
  if (n == null || n === "" || isNaN(x)) return { text: "—", dir: 0 };
  return { text: (x > 0 ? "+" : "") + x.toLocaleString("en-US"), dir: x > 0 ? 1 : x < 0 ? -1 : 0 };
};
const calcNet = (row) =>
  Number(row?.noncommercial_positions_long_all  ?? 0) -
  Number(row?.noncommercial_positions_short_all ?? 0);

// ─── Live fetch ───────────────────────────────────────────────────────────────
async function fetchCOT(cftcName, signal) {
  const target =
    "https://publicreporting.cftc.gov/resource/6dca-aqww.json" +
    "?$where=" + encodeURIComponent(`market_and_exchange_names = '${cftcName}'`) +
    "&$order=report_date_as_yyyy_mm_dd DESC&$limit=26";
  const res  = await fetch("https://corsproxy.io/?" + encodeURIComponent(target), { signal });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const data = await res.json();
  if (!Array.isArray(data) || !data.length) throw new Error("No records returned");
  return data;
}

// ─── UI helpers ───────────────────────────────────────────────────────────────
const CLR = { green: "#27AE60", red: "#E74C3C", gray: "#AAA" };

function Spinner({ color, size = 15 }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", border: "2px solid #E0E0E0", borderTop: `2px solid ${color}`, animation: "spin .7s linear infinite", flexShrink: 0 }} />
  );
}

function SentimentBar({ lPct, sPct }) {
  const l = Number(lPct) || 0, s = Number(sPct) || 0, t = l + s || 1;
  const lW = ((l / t) * 100).toFixed(1) + "%";
  const sW = ((s / t) * 100).toFixed(1) + "%";
  const bull = l >= s;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
      <div style={{ display: "flex", width: 70, height: 7, borderRadius: 4, overflow: "hidden", background: "#E8ECF0" }}>
        <div style={{ width: lW, background: CLR.green, transition: "width .4s" }} />
        <div style={{ width: sW, background: CLR.red,   transition: "width .4s" }} />
      </div>
      <span style={{ fontSize: 9, fontWeight: 700, color: bull ? CLR.green : CLR.red }}>{bull ? "BULL" : "BEAR"}</span>
    </div>
  );
}

function ChgCell({ value }) {
  const { text, dir } = fmtChg(value);
  const color = dir > 0 ? CLR.green : dir < 0 ? CLR.red : CLR.gray;
  return <span style={{ color }}>{dir > 0 ? "▲ " : dir < 0 ? "▼ " : ""}{text}</span>;
}

function StatCard({ label, value, chg, accent }) {
  const c = chg != null ? fmtChg(chg) : null;
  return (
    <div style={{ background: "#fff", borderRadius: 8, padding: "13px 16px", boxShadow: "0 1px 5px rgba(0,0,0,.07)", borderTop: `3px solid ${accent}`, minWidth: 136, flexShrink: 0 }}>
      <div style={{ fontSize: 11, color: "#888", fontWeight: 600, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 18, fontWeight: 800, color: accent, lineHeight: 1 }}>{value}</div>
      {c && c.text !== "—" && (
        <div style={{ fontSize: 12, marginTop: 5, color: c.dir > 0 ? CLR.green : c.dir < 0 ? CLR.red : CLR.gray }}>
          {c.dir > 0 ? "▲ " : c.dir < 0 ? "▼ " : ""}{c.text}
        </div>
      )}
    </div>
  );
}

// ─── Mode Toggle Button ───────────────────────────────────────────────────────
function ModeToggle({ mode, onToggle, fetching }) {
  const isSample = mode === "sample";
  return (
    <button
      onClick={onToggle}
      disabled={fetching}
      title={isSample ? "Switch to Live Data" : "Switch to Sample Data"}
      style={{
        display: "flex", alignItems: "center", gap: 0,
        background: "none", border: "none", cursor: fetching ? "not-allowed" : "pointer",
        padding: 0, borderRadius: 30, overflow: "hidden",
        boxShadow: "0 1px 6px rgba(0,0,0,.12)",
        opacity: fetching ? 0.6 : 1,
        transition: "opacity .2s",
      }}
    >
      {/* Sample pill */}
      <span style={{
        padding: "7px 16px", fontSize: 12, fontWeight: 700,
        background: isSample ? "#FFF3E0" : "#F0F4F8",
        color:      isSample ? "#E65100" : "#AAA",
        borderRadius: "30px 0 0 30px",
        border: isSample ? "1.5px solid #FFCC80" : "1.5px solid #E0E6ED",
        borderRight: "none",
        transition: "all .2s",
        whiteSpace: "nowrap",
      }}>
        ◌ Sample
      </span>
      {/* Divider knob */}
      <span style={{
        width: 28, height: 30,
        background: isSample ? "#FFF3E0" : "#EEF7EE",
        border: `1.5px solid ${isSample ? "#FFCC80" : "#A9DFBF"}`,
        borderLeft: "none", borderRight: "none",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 12,
        transition: "all .2s",
      }}>
        {fetching ? <Spinner color={isSample ? "#E65100" : CLR.green} size={11} /> : "⇄"}
      </span>
      {/* Live pill */}
      <span style={{
        padding: "7px 16px", fontSize: 12, fontWeight: 700,
        background: !isSample ? "#EAFAF1" : "#F0F4F8",
        color:      !isSample ? CLR.green : "#AAA",
        borderRadius: "0 30px 30px 0",
        border: !isSample ? "1.5px solid #A9DFBF" : "1.5px solid #E0E6ED",
        borderLeft: "none",
        transition: "all .2s",
        whiteSpace: "nowrap",
      }}>
        ● Live
      </span>
    </button>
  );
}

// ─── Dropdown selector ────────────────────────────────────────────────────────
function DropdownSelector({ activeId, onSelect }) {
  const inst = INST_MAP[activeId];
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
      {GROUPS.map((g) => {
        const isActive = g.items.some((i) => i.id === activeId);
        return (
          <div key={g.label} style={{ position: "relative" }}>
            <select
              value={isActive ? activeId : ""}
              onChange={(e) => e.target.value && onSelect(e.target.value)}
              style={{
                appearance: "none", WebkitAppearance: "none",
                padding: "9px 34px 9px 14px",
                border: isActive ? `2px solid ${inst.color}` : "1.5px solid #D0D8E4",
                borderRadius: 8, fontSize: 13, fontFamily: "inherit",
                fontWeight: isActive ? 700 : 400,
                color: isActive ? inst.color : "#444",
                background: isActive ? inst.color + "0E" : "#fff",
                cursor: "pointer", outline: "none", minWidth: 140,
                boxShadow: isActive ? `0 0 0 3px ${inst.color}22` : "none",
                transition: "all .15s",
              }}
            >
              <option value="" disabled>{g.label}</option>
              {g.items.map((i) => (
                <option key={i.id} value={i.id}>{i.label} ({i.ticker})</option>
              ))}
            </select>
            <span style={{ position: "absolute", right: 11, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", fontSize: 10, color: isActive ? inst.color : "#888" }}>▾</span>
          </div>
        );
      })}
    </div>
  );
}

// ─── COT Table ────────────────────────────────────────────────────────────────
function COTTable({ rows, inst }) {
  const td = (align, color, bold = false) => ({
    padding: "9px 13px", borderBottom: "1px solid #F0F4F8",
    textAlign: align, color: color || "#1A1A2E",
    fontSize: 13, whiteSpace: "nowrap", fontWeight: bold ? 700 : 400,
  });
  return (
    <div style={{ background: "#fff", borderRadius: 10, boxShadow: "0 1px 6px rgba(0,0,0,.07)", overflow: "hidden" }}>
      <div style={{ padding: "13px 18px", borderBottom: "1px solid #EEE", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: inst.color }}>
          {inst.label} · {inst.ticker} — Non-Commercial Positions
        </span>
        <span style={{ fontSize: 11, color: "#AAA" }}>Last {rows.length} Weeks</span>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#F7F9FC" }}>
              {[["Date","left"],["Longs","right"],["Shorts","right"],["Chg Longs","right"],["Chg Shorts","right"],["% Long","right"],["% Short","right"],["Net Pos","right"],["Sentiment","center"]].map(([h, a]) => (
                <th key={h} style={{ padding: "10px 13px", textAlign: a, fontSize: 11, fontWeight: 700, color: "#555", letterSpacing: "0.04em", borderBottom: "1px solid #E4EAF0", whiteSpace: "nowrap", fontFamily: "inherit" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const isNew = i === 0;
              const long  = Number(row.noncommercial_positions_long_all  ?? 0);
              const short = Number(row.noncommercial_positions_short_all ?? 0);
              const net   = long - short;
              const lPct  = Number(row.pct_of_oi_noncommercial_long_all  ?? 0);
              const sPct  = Number(row.pct_of_oi_noncommercial_short_all ?? 0);
              return (
                <tr key={row.report_date_as_yyyy_mm_dd ?? i}
                  style={{ background: isNew ? inst.color + "0D" : i % 2 === 0 ? "#fff" : "#F8FAFB", borderLeft: isNew ? `3px solid ${inst.color}` : "3px solid transparent" }}>
                  <td style={{ ...td("left"), fontWeight: isNew ? 700 : 400, color: isNew ? inst.color : "#222" }}>
                    {fmtDate(row.report_date_as_yyyy_mm_dd)}
                    {isNew && <span style={{ marginLeft: 8, fontSize: 10, fontWeight: 700, background: inst.color + "1A", color: inst.color, padding: "2px 6px", borderRadius: 4 }}>Latest</span>}
                  </td>
                  <td style={td("right", CLR.green)}>{fmtNum(row.noncommercial_positions_long_all)}</td>
                  <td style={td("right", CLR.red)}>{fmtNum(row.noncommercial_positions_short_all)}</td>
                  <td style={td("right")}><ChgCell value={row.change_in_noncommercial_long_all}  /></td>
                  <td style={td("right")}><ChgCell value={row.change_in_noncommercial_short_all} /></td>
                  <td style={td("right", CLR.green)}>{fmtPct(row.pct_of_oi_noncommercial_long_all)}</td>
                  <td style={td("right", CLR.red)}>{fmtPct(row.pct_of_oi_noncommercial_short_all)}</td>
                  <td style={{ ...td("right", net >= 0 ? CLR.green : CLR.red), fontWeight: 700 }}>
                    {(net >= 0 ? "+" : "") + net.toLocaleString("en-US")}
                  </td>
                  <td style={td("center")}><SentimentBar lPct={lPct} sPct={sPct} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div style={{ padding: "9px 18px", fontSize: 10, color: "#CCC", borderTop: "1px solid #F0F4F8", textAlign: "right" }}>
        Source: CFTC Commitments of Traders · publicreporting.cftc.gov
      </div>
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [activeId,  setActiveId]  = useState("eur");
  // "sample" | "live"
  const [mode,      setMode]      = useState("sample");
  const [liveCache, setLiveCache] = useState({});   // { [id]: { rows, fetching, error } }
  const [updatedAt, setUpdatedAt] = useState(null);
  const abortMap = useRef({});

  const inst      = INST_MAP[activeId];
  const liveEntry = liveCache[activeId] ?? { rows: [], fetching: false, error: null };

  // Displayed rows depend on mode
  const sampleRows = SAMPLE[activeId] ?? [];
  const displayRows = mode === "sample" ? sampleRows : (liveEntry.rows.length ? liveEntry.rows : sampleRows);

  // ── Fetch live data ─────────────────────────────────────────────────────────
  const fetchLive = (instrument, force = false) => {
    const ex = liveCache[instrument.id];
    if (!force && (ex?.rows?.length || ex?.fetching)) return;

    abortMap.current[instrument.id]?.abort();
    const ctrl = new AbortController();
    abortMap.current[instrument.id] = ctrl;

    setLiveCache((p) => ({ ...p, [instrument.id]: { ...p[instrument.id], fetching: true, error: null } }));

    fetchCOT(instrument.cftcName, ctrl.signal)
      .then((rows) => {
        setLiveCache((p) => ({ ...p, [instrument.id]: { rows, fetching: false, error: null } }));
        setUpdatedAt(new Date());
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setLiveCache((p) => ({
          ...p,
          [instrument.id]: { rows: p[instrument.id]?.rows ?? [], fetching: false, error: err.message },
        }));
      });
  };

  // When switching to live mode, fetch if not already loaded
  const handleToggle = () => {
    const next = mode === "sample" ? "live" : "sample";
    setMode(next);
    if (next === "live") fetchLive(inst);
  };

  // Fetch live data when instrument changes while in live mode
  useEffect(() => {
    if (mode === "live") fetchLive(inst);
  }, [activeId]); // eslint-disable-line

  const latest  = displayRows[0];
  const prev    = displayRows[1];
  const nowNet  = latest ? calcNet(latest) : null;
  const prevNet = prev   ? calcNet(prev)   : null;
  const netChg  = nowNet != null && prevNet != null ? nowNet - prevNet : null;

  const isSample  = mode === "sample";
  const fetching  = liveEntry.fetching;
  const liveReady = !!(liveEntry.rows.length);

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4F8", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", color: "#1A1A2E" }}>

      {/* ── Header ── */}
      <header style={{ background: "#fff", borderBottom: `3px solid ${inst.color}`, padding: "14px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 2px 8px rgba(0,0,0,.06)", flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
          <div style={{ width: 42, height: 42, background: inst.color + "18", border: `2px solid ${inst.color}44`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>📈</div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 800, color: "#111" }}>COT Data Software</div>
            <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>Commitment of Traders · CFTC Weekly Report</div>
          </div>
        </div>

        {/* ── Mode toggle + timestamp ── */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
          <ModeToggle mode={mode} onToggle={handleToggle} fetching={fetching} />
          <div style={{ fontSize: 10, color: "#AAA", minHeight: 14 }}>
            {fetching && "Fetching live data…"}
            {!fetching && mode === "live" && liveReady && updatedAt && `Live · Updated ${updatedAt.toLocaleTimeString()}`}
            {!fetching && mode === "live" && !liveReady && liveEntry.error && "⚠ Live fetch failed — showing sample data"}
            {!fetching && mode === "sample" && "Showing built-in sample data"}
          </div>
        </div>
      </header>

      <div style={{ padding: "22px 28px" }}>

        {/* ── Selector bar ── */}
        <div style={{ background: "#fff", borderRadius: 10, padding: "16px 20px", marginBottom: 22, boxShadow: "0 1px 5px rgba(0,0,0,.06)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <DropdownSelector activeId={activeId} onSelect={setActiveId} />
          {/* Refresh button — only shown in live mode */}
          {mode === "live" && (
            <button
              onClick={() => fetchLive(inst, true)}
              style={{ display: "flex", alignItems: "center", gap: 7, background: "none", border: `1px solid ${inst.color}66`, borderRadius: 7, cursor: "pointer", padding: "8px 16px", fontSize: 12, fontFamily: "inherit", fontWeight: 600, color: inst.color }}
            >
              {fetching && <Spinner color={inst.color} size={12} />}
              {fetching ? "Loading…" : "↻ Refresh"}
            </button>
          )}
        </div>

        {/* ── Instrument label ── */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18, flexWrap: "wrap" }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: inst.color }} />
          <span style={{ fontSize: 18, fontWeight: 800, color: inst.color }}>{inst.label}</span>
          <span style={{ fontSize: 13, color: "#888" }}>{inst.ticker}</span>
          {/* Mode badge */}
          <span style={{
            fontSize: 11, fontWeight: 700, borderRadius: 4, padding: "2px 9px",
            background: isSample ? "#FFF3E0" : "#EAFAF1",
            color:      isSample ? "#E65100" : CLR.green,
            border:     `1px solid ${isSample ? "#FFCC80" : "#A9DFBF"}`,
          }}>
            {isSample ? "Sample Data" : liveReady ? "Live Data" : "Sample Data (live loading…)"}
          </span>
        </div>

        {/* ── Stat cards ── */}
        {latest && (
          <div style={{ display: "flex", gap: 12, marginBottom: 22, overflowX: "auto", paddingBottom: 4 }}>
            <StatCard label="Non-Comm Longs"  value={fmtNum(latest.noncommercial_positions_long_all)}       chg={latest.change_in_noncommercial_long_all}  accent={CLR.green} />
            <StatCard label="Non-Comm Shorts" value={fmtNum(latest.noncommercial_positions_short_all)}      chg={latest.change_in_noncommercial_short_all} accent={CLR.red} />
            <StatCard label="Net Position"    value={(nowNet >= 0 ? "+" : "") + fmtNum(nowNet)}             chg={netChg}                                   accent={nowNet >= 0 ? CLR.green : CLR.red} />
            <StatCard label="% Long"          value={fmtPct(latest.pct_of_oi_noncommercial_long_all)}                                                      accent={CLR.green} />
            <StatCard label="% Short"         value={fmtPct(latest.pct_of_oi_noncommercial_short_all)}                                                     accent={CLR.red} />
            <StatCard label="Open Interest"   value={fmtNum(latest.open_interest_all)}                                                                      accent={inst.color} />
          </div>
        )}

        {/* ── Live loading banner ── */}
        {mode === "live" && fetching && (
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#EEF4FF", border: "1px solid #C5D5F5", borderRadius: 8, padding: "10px 16px", fontSize: 12, color: "#1565C0", marginBottom: 16 }}>
            <Spinner color="#1565C0" size={13} />
            Fetching live CFTC data for {inst.label}…
            {sampleRows.length > 0 && <span style={{ color: "#888" }}> · showing sample data while loading</span>}
          </div>
        )}

        {/* ── Live error banner ── */}
        {mode === "live" && liveEntry.error && !fetching && (
          <div style={{ background: "#FFF3E0", border: "1px solid #FFCC80", borderRadius: 8, padding: "10px 16px", fontSize: 12, color: "#E65100", marginBottom: 16 }}>
            ⚠ Live fetch failed: {liveEntry.error}. Showing sample data. Click ↻ Refresh to retry.
          </div>
        )}

        {/* ── Table ── */}
        {displayRows.length > 0
          ? <COTTable rows={displayRows} inst={inst} />
          : (
            <div style={{ background: "#fff", border: "1px solid #E0E6ED", borderRadius: 8, padding: "40px", textAlign: "center", color: "#AAA", fontSize: 13 }}>
              No data available.
            </div>
          )
        }

      </div>

      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { margin: 0; }
        @keyframes spin { to { transform: rotate(360deg); } }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #F0F4F8; }
        ::-webkit-scrollbar-thumb { background: #CBD5E0; border-radius: 3px; }
      `}</style>
    </div>
  );
}
