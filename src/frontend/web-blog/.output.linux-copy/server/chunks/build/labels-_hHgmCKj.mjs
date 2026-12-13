import { A as useSiteTimeZone, f as useState, h as useRuntimeConfig, i as useAdminApi, e as currentTranslate, a3 as __commonJSMin, $ as $fetch } from '../virtual/entry.mjs';
import { b as apiConflictKind } from './apiError-ow5lDKtu.mjs';
import { watch, onScopeDispose } from 'vue';
import { useNow } from '@vueuse/core';

var require_dates = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  function isDate(value) {
    if (typeof value !== "string" || !/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = /* @__PURE__ */ new Date(value + "T00:00:00.000Z");
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  }
  function todayDate(timeZone = "UTC", now = /* @__PURE__ */ new Date()) {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(now);
  }
  function daysInMonth(year, month) {
    if (month === 2) return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 29 : 28;
    return [
      4,
      6,
      9,
      11
    ].includes(month) ? 30 : 31;
  }
  function addMonths(date, months, anchorDay = Number(date.slice(8, 10))) {
    if (!isDate(date) || !Number.isInteger(months) || !Number.isInteger(anchorDay) || anchorDay < 1 || anchorDay > 31) throw new RangeError("\u8BA1\u8D39\u65E5\u671F\u6216\u951A\u70B9\u65E0\u6548");
    const index = Number(date.slice(0, 4)) * 12 + Number(date.slice(5, 7)) - 1 + months;
    const year = Math.floor(index / 12), month = index % 12 + 1;
    if (year < 1 || year > 9999) throw new RangeError("\u8BA1\u8D39\u65E5\u671F\u8D85\u51FA\u8303\u56F4");
    return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(Math.min(anchorDay, daysInMonth(year, month))).padStart(2, "0")}`;
  }
  function addDays(date, days) {
    if (!isDate(date) || !Number.isInteger(days)) throw new RangeError("\u65E5\u671F\u65E0\u6548");
    const value = /* @__PURE__ */ new Date(date + "T00:00:00.000Z");
    value.setUTCDate(value.getUTCDate() + days);
    const result = value.toISOString().slice(0, 10);
    if (!isDate(result)) throw new RangeError("\u65E5\u671F\u8D85\u51FA\u8303\u56F4");
    return result;
  }
  function monthIndex(date) {
    return Number(date.slice(0, 4)) * 12 + Number(date.slice(5, 7)) - 1;
  }
  module.exports = {
    isDate,
    todayDate,
    daysInMonth,
    addMonths,
    addDays,
    monthIndex
  };
}));
var require_pauses = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var { isDate } = require_dates();
  var MAX_PAUSED_PERIODS = 50;
  function validatePausedPeriods(periods, startDate = null) {
    if (periods == null) return [];
    if (!Array.isArray(periods) || periods.length > MAX_PAUSED_PERIODS) throw new RangeError("\u6682\u505C\u533A\u95F4\u65E0\u6548");
    let previous = null;
    return periods.map((period, index) => {
      if (!period || typeof period !== "object" || Array.isArray(period)) throw new RangeError("\u6682\u505C\u533A\u95F4\u65E0\u6548");
      if (Object.keys(period).some((key) => key !== "from" && key !== "to")) throw new RangeError("\u6682\u505C\u533A\u95F4\u65E0\u6548");
      const { from, to = null } = period;
      if (!isDate(from) || to !== null && (!isDate(to) || to <= from)) throw new RangeError("\u6682\u505C\u533A\u95F4\u65E0\u6548");
      if (startDate && from < startDate) throw new RangeError("\u6682\u505C\u4E0D\u80FD\u65E9\u4E8E\u8BA2\u9605\u5F00\u59CB\u65E5\u671F");
      if (previous && (previous.to === null || previous.to > from)) throw new RangeError("\u6682\u505C\u533A\u95F4\u987A\u5E8F\u6216\u91CD\u53E0\u65E0\u6548");
      if (to === null && index !== periods.length - 1) throw new RangeError("\u6682\u505C\u533A\u95F4\u987A\u5E8F\u6216\u91CD\u53E0\u65E0\u6548");
      previous = {
        from,
        to
      };
      return previous;
    });
  }
  function isPausedOn(item, date) {
    return (Array.isArray(item.pausedPeriods) ? item.pausedPeriods : []).some((period) => period.from <= date && (period.to == null || date < period.to));
  }
  function hasOpenPause(item) {
    const periods = Array.isArray(item.pausedPeriods) ? item.pausedPeriods : [];
    return periods.length > 0 && periods.at(-1).to == null;
  }
  module.exports = {
    MAX_PAUSED_PERIODS,
    validatePausedPeriods,
    isPausedOn,
    hasOpenPause
  };
}));
var require_schedule = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var { addDays, addMonths, monthIndex } = require_dates();
  var { hasOpenPause, isPausedOn } = require_pauses();
  var CYCLE_MONTHS = Object.freeze({
    monthly: 1,
    quarterly: 3,
    semiannual: 6,
    yearly: 12,
    biennial: 24,
    triennial: 36
  });
  function cycleMonths(cycle) {
    return Object.hasOwn(CYCLE_MONTHS, cycle) ? CYCLE_MONTHS[cycle] : null;
  }
  function anchorDay(item, anchor, months) {
    if (item.startDate && item.subscriptionStatus !== "trial") {
      const distance = monthIndex(anchor) - monthIndex(item.startDate);
      if (distance >= 0 && distance % months === 0 && addMonths(item.startDate, distance) === anchor) return Number(item.startDate.slice(8, 10));
    }
    return Number(anchor.slice(8, 10));
  }
  function datesBetween(anchor, months, day, from, to, { allowBefore = false, limit = 16 } = {}) {
    let index = Math.floor((monthIndex(from) - monthIndex(anchor)) / months) - 1;
    if (!allowBefore) index = Math.max(0, index);
    const result = [];
    for (let guard = 0; guard < limit + 2 && result.length < limit; guard++, index++) {
      const date = addMonths(anchor, index * months, day);
      if (date >= to) break;
      if (date >= from) result.push(date);
    }
    return result;
  }
  function futureAnchor(item) {
    if (item.subscriptionStatus === "trial") return item.trialEndDate || null;
    if (item.subscriptionStatus === "active") return item.nextBillingDate || item.startDate || null;
    return null;
  }
  function upcomingDates(item, today, end, limit = 16) {
    const months = cycleMonths(item.billingCycle), anchor = futureAnchor(item);
    if (!months || !anchor) return [];
    const from = item.startDate && item.startDate > today ? item.startDate : today;
    const stop = item.endDate && item.endDate < end ? item.endDate : end;
    return datesBetween(anchor, months, anchorDay(item, anchor, months), from, stop, { limit: limit * 4 }).filter((date) => !isPausedOn(item, date)).slice(0, limit);
  }
  function nextChargeDate(item, today) {
    const months = cycleMonths(item.billingCycle);
    if (!months) return null;
    return upcomingDates(item, today, addMonths(today, months * 2), 1)[0] ?? null;
  }
  function scheduleDates(item, today, months = 12) {
    return upcomingDates(item, today, addMonths(today, months), 60);
  }
  function isOverdue(item, today) {
    return item.subscriptionStatus === "active" && !!cycleMonths(item.billingCycle) && !!item.nextBillingDate && item.nextBillingDate < today && (!item.endDate || item.nextBillingDate < item.endDate);
  }
  function advanceBilling(item) {
    const months = cycleMonths(item.billingCycle);
    if (!months || !item.nextBillingDate) return null;
    return addMonths(item.nextBillingDate, months, anchorDay(item, item.nextBillingDate, months));
  }
  function chargeUntil(item, today) {
    const tomorrow = addDays(today, 1);
    let until = item.endDate || null;
    if (!until && (["active", "trial"].includes(item.subscriptionStatus) || hasOpenPause(item))) until = tomorrow;
    if (!until) until = item.nextBillingDate || null;
    if (!until) return null;
    return until < tomorrow ? until : tomorrow;
  }
  module.exports = {
    CYCLE_MONTHS,
    cycleMonths,
    anchorDay,
    datesBetween,
    upcomingDates,
    nextChargeDate,
    scheduleDates,
    isOverdue,
    advanceBilling,
    chargeUntil
  };
}));
var require_spending = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var { cycleMonths, datesBetween, chargeUntil } = require_schedule();
  var { isPausedOn } = require_pauses();
  var CHARGE_LIMIT = 2400;
  function segments(item) {
    const history = Array.isArray(item.priceHistory) && item.priceHistory.length ? item.priceHistory : [item];
    return history.map((entry, index) => ({
      from: index === 0 ? null : entry.effectiveAt.slice(0, 10),
      to: index + 1 < history.length ? history[index + 1].effectiveAt.slice(0, 10) : null,
      amount: entry.amount,
      currency: entry.currency,
      billingCycle: entry.billingCycle
    }));
  }
  function charges(item, today) {
    const first = item.trialEndDate || item.startDate || null;
    if (item.subscriptionStatus === "trial" && (!first || first > today)) return [];
    if (!first) {
      if (cycleMonths(item.billingCycle) || item.subscriptionStatus === "trial") return null;
      return [{
        date: null,
        amount: item.amount,
        currency: item.currency
      }];
    }
    const until = chargeUntil(item, today);
    if (!until) return null;
    const result = [];
    let previousRecurring = false;
    for (const segment of segments(item)) {
      const from = segment.from && segment.from > first ? segment.from : first;
      const to = segment.to && segment.to < until ? segment.to : until;
      const months = cycleMonths(segment.billingCycle);
      if (from < to) {
        const dates = months ? datesBetween(first, months, Number(first.slice(8, 10)), from, to, { limit: CHARGE_LIMIT }) : from === first || previousRecurring ? [from] : [];
        for (const date of dates) if (!isPausedOn(item, date)) result.push({
          date,
          amount: segment.amount,
          currency: segment.currency
        });
      }
      previousRecurring = !!months;
    }
    return result;
  }
  function priceChanges(item) {
    const history = Array.isArray(item.priceHistory) ? item.priceHistory : [];
    const result = [];
    for (let index = 1; index < history.length; index++) {
      const before = history[index - 1], after = history[index];
      if (before.currency !== after.currency || before.billingCycle !== after.billingCycle) continue;
      if (before.amount === after.amount) continue;
      result.push({
        id: item.id,
        name: item.name,
        date: after.effectiveAt.slice(0, 10),
        currency: after.currency,
        billingCycle: after.billingCycle,
        fromAmount: before.amount,
        toAmount: after.amount,
        ...after.reason ? { reason: after.reason } : {}
      });
    }
    return result;
  }
  function spendingSummary(records, today) {
    const buckets = /* @__PURE__ */ new Map();
    const bucket = (currency) => {
      if (!buckets.has(currency)) buckets.set(currency, {
        currency,
        amount: 0n,
        unknownCount: 0,
        years: /* @__PURE__ */ new Map()
      });
      return buckets.get(currency);
    };
    for (const item of records) {
      const list = charges(item, today);
      if (list === null) {
        bucket(item.currency).unknownCount++;
        continue;
      }
      for (const charge of list) {
        const target = bucket(charge.currency);
        target.amount += BigInt(charge.amount);
        if (!charge.date) continue;
        const year = Number(charge.date.slice(0, 4));
        target.years.set(year, (target.years.get(year) ?? 0n) + BigInt(charge.amount));
      }
    }
    return buckets;
  }
  module.exports = {
    charges,
    priceChanges,
    spendingSummary
  };
}));
var require_rates = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var RATE_SCALE = 10n ** 8n;
  var RATE_PATTERN = /^(?:0|[1-9]\d{0,6})(?:\.\d{1,8})?$/;
  function parseRate(input) {
    if (typeof input !== "string" || !RATE_PATTERN.test(input)) throw new RangeError("\u6C47\u7387\u683C\u5F0F\u65E0\u6548");
    const [whole, fraction = ""] = input.split(".");
    const scaled = BigInt(whole) * RATE_SCALE + BigInt(fraction.padEnd(8, "0"));
    if (scaled <= 0n) throw new RangeError("\u6C47\u7387\u5FC5\u987B\u5927\u4E8E 0");
    return scaled;
  }
  function validateRates(value, digits) {
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new RangeError("\u6C47\u7387\u914D\u7F6E\u65E0\u6548");
    if (!Object.hasOwn(digits, value.base)) throw new RangeError("\u57FA\u51C6\u5E01\u79CD\u65E0\u6548");
    const rates = value.rates;
    if (!rates || typeof rates !== "object" || Array.isArray(rates)) throw new RangeError("\u6C47\u7387\u914D\u7F6E\u65E0\u6548");
    const normalized = {};
    for (const [currency, rate] of Object.entries(rates)) {
      if (!Object.hasOwn(digits, currency) || currency === value.base) throw new RangeError("\u6C47\u7387\u5E01\u79CD\u65E0\u6548");
      parseRate(rate);
      normalized[currency] = rate;
    }
    return {
      base: value.base,
      rates: normalized
    };
  }
  function convertAmount(amount, currency, config, digits) {
    if (!config) return null;
    if (currency === config.base) return amount;
    const rate = config.rates?.[currency];
    if (!rate) return null;
    const numerator = BigInt(amount) * parseRate(rate) * 10n ** BigInt(digits[config.base]);
    const denominator = 10n ** BigInt(digits[currency]) * RATE_SCALE;
    const value = (numerator * 2n + denominator) / (denominator * 2n);
    if (value > BigInt(Number.MAX_SAFE_INTEGER)) throw new RangeError("\u6298\u5408\u91D1\u989D\u8D85\u51FA\u5B89\u5168\u8303\u56F4");
    return Number(value);
  }
  module.exports = {
    parseRate,
    validateRates,
    convertAmount
  };
}));
var require_subscription_domain = /* @__PURE__ */ __commonJSMin(((exports) => {
  var { isDate, todayDate, addMonths, addDays, monthIndex } = require_dates();
  var schedule = require_schedule();
  var { charges, priceChanges, spendingSummary } = require_spending();
  var rates = require_rates();
  var pauses = require_pauses();
  var CURRENCY_DIGITS = Object.freeze({
    CNY: 2,
    USD: 2,
    EUR: 2,
    GBP: 2,
    JPY: 0,
    HKD: 2,
    TWD: 2
  });
  var CURRENCIES = Object.freeze(Object.keys(CURRENCY_DIGITS));
  var SUBSCRIPTION_CATEGORIES = Object.freeze([
    "development",
    "cloud",
    "entertainment",
    "productivity",
    "ai",
    "communication",
    "education",
    "design",
    "other"
  ]);
  var BILLING_CYCLES = Object.freeze([
    "monthly",
    "quarterly",
    "semiannual",
    "yearly",
    "biennial",
    "triennial",
    "lifetime",
    "one-time"
  ]);
  var SUBSCRIPTION_STATUSES = Object.freeze([
    "active",
    "paused",
    "cancelled",
    "trial",
    "expired"
  ]);
  var PUBLICATION_STATUSES = Object.freeze([
    "draft",
    "published",
    "withdrawn"
  ]);
  var MAX_AMOUNT = 2147483647;
  function currencyDigits(currency) {
    if (!Object.hasOwn(CURRENCY_DIGITS, currency)) throw new RangeError("\u4E0D\u652F\u6301\u7684\u5E01\u79CD");
    return CURRENCY_DIGITS[currency];
  }
  function validAmount(amount, maximum = MAX_AMOUNT) {
    if (!Number.isSafeInteger(amount) || amount < 0 || amount > maximum) throw new RangeError("\u91D1\u989D\u5FC5\u987B\u662F\u8303\u56F4\u5185\u7684\u975E\u8D1F\u6574\u6570\u6700\u5C0F\u5355\u4F4D");
  }
  function parseAmount(input, currency) {
    const digits = currencyDigits(currency);
    if (typeof input !== "string" || input.length > 32) throw new RangeError("\u8BF7\u8F93\u5165\u6709\u6548\u91D1\u989D");
    const value = input.trim();
    if (!(digits ? /^\d+(?:\.\d+)?$/ : /^\d+$/).test(value)) throw new RangeError("\u8BF7\u8F93\u5165\u6709\u6548\u91D1\u989D");
    const [integer, fraction = ""] = value.split(".");
    if (fraction.length > digits) throw new RangeError(`\u8BE5\u5E01\u79CD\u6700\u591A\u652F\u6301 ${digits} \u4F4D\u5C0F\u6570`);
    const amount = BigInt(integer) * 10n ** BigInt(digits) + BigInt(fraction.padEnd(digits, "0") || "0");
    if (amount > BigInt(MAX_AMOUNT)) throw new RangeError("\u91D1\u989D\u8D85\u51FA\u8303\u56F4");
    return Number(amount);
  }
  function amountInput(amount, currency) {
    const digits = currencyDigits(currency);
    validAmount(amount, Number.MAX_SAFE_INTEGER);
    const raw = String(amount).padStart(digits + 1, "0");
    return digits ? `${raw.slice(0, -digits)}.${raw.slice(-digits)}` : raw;
  }
  function formatAmount(amount, currency) {
    const [whole, fraction] = amountInput(amount, currency).split(".");
    return `${currency} ${whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${fraction === void 0 ? "" : "." + fraction}`;
  }
  function validatePricing(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new RangeError("\u4EF7\u683C\u4FE1\u606F\u65E0\u6548");
    validAmount(value.amount);
    currencyDigits(value.currency);
    if (!BILLING_CYCLES.includes(value.billingCycle)) throw new RangeError("\u8BA1\u8D39\u5468\u671F\u65E0\u6548");
  }
  function samePricing(a, b) {
    return a.amount === b.amount && a.currency === b.currency && a.billingCycle === b.billingCycle;
  }
  function isTimestamp(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)) return false;
    const parsed = new Date(value);
    return Number.isFinite(parsed.getTime()) && parsed.toISOString() === value && isDate(value.slice(0, 10));
  }
  function validatePriceHistory(history, current, referenceTime = (/* @__PURE__ */ new Date()).toISOString()) {
    if (!isTimestamp(referenceTime)) throw new RangeError("\u4EF7\u683C\u5386\u53F2\u6838\u5BF9\u65F6\u95F4\u65E0\u6548");
    if (!Array.isArray(history) || !history.length || history.length > 1e4) throw new RangeError("\u4EF7\u683C\u5386\u53F2\u5FC5\u987B\u5305\u542B\u521D\u59CB\u4EF7\u683C\u4E14\u4E0D\u80FD\u8D85\u8FC7 10000 \u6761");
    const ids = /* @__PURE__ */ new Set(), keys = [
      "id",
      "effectiveAt",
      "recordedAt",
      "amount",
      "currency",
      "billingCycle",
      "reason"
    ];
    let previous;
    const entries = history.map((entry) => {
      validatePricing(entry);
      if (Object.keys(entry).some((key) => !keys.includes(key))) throw new RangeError("\u4EF7\u683C\u5386\u53F2\u5305\u542B\u672A\u77E5\u5B57\u6BB5");
      if (typeof entry.id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(entry.id) || ids.has(entry.id.toLowerCase())) throw new RangeError("\u4EF7\u683C\u4E8B\u4EF6\u6807\u8BC6\u65E0\u6548\u6216\u91CD\u590D");
      if (!isTimestamp(entry.effectiveAt) || !isTimestamp(entry.recordedAt) || entry.effectiveAt > entry.recordedAt || entry.recordedAt > referenceTime) throw new RangeError("\u4EF7\u683C\u4E8B\u4EF6\u65F6\u95F4\u65E0\u6548");
      if (previous && (entry.effectiveAt < previous.effectiveAt || entry.recordedAt < previous.recordedAt || samePricing(previous, entry))) throw new RangeError("\u4EF7\u683C\u5386\u53F2\u987A\u5E8F\u6216\u4EF7\u683C\u53D8\u5316\u65E0\u6548");
      if (entry.reason !== void 0 && (typeof entry.reason !== "string" || !entry.reason.trim() || entry.reason.length > 500)) throw new RangeError("\u4EF7\u683C\u53D8\u66F4\u539F\u56E0\u65E0\u6548");
      ids.add(entry.id.toLowerCase());
      previous = entry;
      return { ...entry };
    });
    if (current) {
      validatePricing(current);
      if (!samePricing(entries.at(-1), current)) throw new RangeError("\u5F53\u524D\u4EF7\u683C\u4E0E\u672B\u6B21\u4EF7\u683C\u5386\u53F2\u4E0D\u4E00\u81F4");
    }
    return entries;
  }
  function appendPriceHistory(history, next, options) {
    validatePricing(next);
    const prior = history.length ? validatePriceHistory(history) : [];
    if (prior.length && samePricing(prior.at(-1), next)) return prior;
    const reason = options.reason?.trim();
    return validatePriceHistory([...prior, {
      id: options.id,
      effectiveAt: options.effectiveAt ?? options.recordedAt,
      recordedAt: options.recordedAt,
      amount: next.amount,
      currency: next.currency,
      billingCycle: next.billingCycle,
      ...reason ? { reason } : {}
    }], next);
  }
  function safeNumber(value) {
    if (value > BigInt(Number.MAX_SAFE_INTEGER)) throw new RangeError("\u7EDF\u8BA1\u91D1\u989D\u8D85\u51FA\u5B89\u5168\u8303\u56F4");
    return Number(value);
  }
  var ANNUAL_SCALE = 72n;
  function annualScaled(item) {
    return BigInt(item.amount) * 12n * ANNUAL_SCALE / BigInt(schedule.cycleMonths(item.billingCycle));
  }
  var roundScaled = (value, scale) => (value + scale / 2n) / scale;
  function validateRecord(item) {
    validatePricing(item);
    if (!SUBSCRIPTION_CATEGORIES.includes(item.category) || !SUBSCRIPTION_STATUSES.includes(item.subscriptionStatus)) throw new RangeError("\u8BA2\u9605\u5206\u7C7B\u6216\u72B6\u6001\u65E0\u6548");
    for (const key of [
      "startDate",
      "nextBillingDate",
      "trialEndDate",
      "endDate"
    ]) if (item[key] != null && !isDate(item[key])) throw new RangeError("\u8BA2\u9605\u65E5\u671F\u65E0\u6548");
    if (item.startDate && item.nextBillingDate && item.nextBillingDate < item.startDate) throw new RangeError("\u4E0B\u6B21\u6263\u8D39\u4E0D\u80FD\u65E9\u4E8E\u8BA2\u9605\u5F00\u59CB\u65E5\u671F");
    if (item.startDate && item.trialEndDate && item.trialEndDate < item.startDate) throw new RangeError("\u8BD5\u7528\u5230\u671F\u4E0D\u80FD\u65E9\u4E8E\u8BA2\u9605\u5F00\u59CB\u65E5\u671F");
    if (item.startDate && item.endDate && item.endDate < item.startDate) throw new RangeError("\u7ED3\u675F\u65E5\u671F\u4E0D\u80FD\u65E9\u4E8E\u8BA2\u9605\u5F00\u59CB\u65E5\u671F");
    pauses.validatePausedPeriods(item.pausedPeriods, item.startDate);
  }
  function createBucket(currency, firstMonth) {
    return {
      currency,
      count: 0,
      activeCount: 0,
      recurringCount: 0,
      annual: 0n,
      oneTime: 0n,
      categories: /* @__PURE__ */ new Map(),
      forecast: Array.from({ length: 12 }, (_, index) => ({
        month: addMonths(firstMonth, index).slice(0, 7),
        amount: 0n
      })),
      upcoming: []
    };
  }
  function isBudgeted(item, today) {
    return item.subscriptionStatus === "active" && (!item.startDate || item.startDate <= today) && (!item.endDate || item.endDate > today);
  }
  function addRecord(bucket, item, today, firstMonth, end, rollForward) {
    bucket.count++;
    if (!bucket.categories.has(item.category)) bucket.categories.set(item.category, {
      category: item.category,
      count: 0,
      annual: 0n
    });
    const category = bucket.categories.get(item.category);
    category.count++;
    const active = isBudgeted(item, today);
    if (active) bucket.activeCount++;
    if (active && schedule.cycleMonths(item.billingCycle)) {
      bucket.recurringCount++;
      const annual = annualScaled(item);
      bucket.annual += annual;
      category.annual += annual;
    }
    if (!schedule.cycleMonths(item.billingCycle)) bucket.oneTime += BigInt(item.amount);
    const dates = schedule.upcomingDates(item, today, end);
    for (const date2 of dates) bucket.forecast[monthIndex(date2) - monthIndex(firstMonth)].amount += BigInt(item.amount);
    const overdue = !rollForward && schedule.isOverdue(item, today);
    const date = overdue ? item.nextBillingDate : dates[0];
    if (date) bucket.upcoming.push({
      id: item.id,
      name: item.name,
      date,
      amount: item.amount,
      currency: item.currency,
      overdue,
      trial: item.subscriptionStatus === "trial"
    });
    return active;
  }
  function bucketResult(bucket) {
    return {
      currency: bucket.currency,
      count: bucket.count,
      activeCount: bucket.activeCount,
      recurringCount: bucket.recurringCount,
      annualAmount: safeNumber(roundScaled(bucket.annual, ANNUAL_SCALE)),
      monthlyAmount: safeNumber(roundScaled(bucket.annual, ANNUAL_SCALE * 12n)),
      oneTimeAmount: safeNumber(bucket.oneTime),
      categories: [...bucket.categories.values()].map((category) => ({
        category: category.category,
        count: category.count,
        annualAmount: safeNumber(roundScaled(category.annual, ANNUAL_SCALE))
      })),
      forecast: bucket.forecast.map((point) => ({
        month: point.month,
        amount: safeNumber(point.amount)
      })),
      upcoming: bucket.upcoming.sort((a, b) => a.date.localeCompare(b.date) || String(a.id).localeCompare(String(b.id)))
    };
  }
  function spendingResult(records, today) {
    const buckets = spendingSummary(records, today);
    return CURRENCIES.filter((currency) => buckets.has(currency)).map((currency) => {
      const bucket = buckets.get(currency);
      return {
        currency,
        amount: safeNumber(bucket.amount),
        unknownCount: bucket.unknownCount,
        years: [...bucket.years.entries()].sort(([a], [b]) => a - b).map(([year, amount]) => ({
          year,
          amount: safeNumber(amount)
        }))
      };
    });
  }
  function statistics(records, today = todayDate(), options = {}) {
    if (!isDate(today)) throw new RangeError("\u7EDF\u8BA1\u65E5\u671F\u65E0\u6548");
    const firstMonth = today.slice(0, 7) + "-01", end = addMonths(firstMonth, 12);
    const result = {
      asOf: today,
      total: records.length,
      activeCount: 0,
      recurringCount: 0,
      categoryCount: 0
    };
    const categories = /* @__PURE__ */ new Set(), buckets = /* @__PURE__ */ new Map();
    for (const item of records) {
      validateRecord(item);
      categories.add(item.category);
      if (!buckets.has(item.currency)) buckets.set(item.currency, createBucket(item.currency, firstMonth));
      const active = addRecord(buckets.get(item.currency), item, today, firstMonth, end, !!options.rollForward);
      if (active) result.activeCount++;
      if (active && schedule.cycleMonths(item.billingCycle)) result.recurringCount++;
    }
    result.categoryCount = categories.size;
    result.currencies = CURRENCIES.filter((currency) => buckets.has(currency)).map((c) => bucketResult(buckets.get(c)));
    result.spending = spendingResult(records, today);
    result.priceChanges = records.flatMap((item) => priceChanges(item)).sort((a, b) => b.date.localeCompare(a.date) || String(a.id).localeCompare(String(b.id)));
    return result;
  }
  function convertAmount(amount, currency, config) {
    return rates.convertAmount(amount, currency, config, CURRENCY_DIGITS);
  }
  exports.CURRENCIES = CURRENCIES;
  exports.SUBSCRIPTION_CATEGORIES = SUBSCRIPTION_CATEGORIES;
  exports.BILLING_CYCLES = BILLING_CYCLES;
  exports.SUBSCRIPTION_STATUSES = SUBSCRIPTION_STATUSES;
  exports.PUBLICATION_STATUSES = PUBLICATION_STATUSES;
  exports.CYCLE_MONTHS = schedule.CYCLE_MONTHS;
  exports.isDate = isDate;
  exports.todayDate = todayDate;
  exports.parseAmount = parseAmount;
  exports.amountInput = amountInput;
  exports.formatAmount = formatAmount;
  exports.validatePricing = validatePricing;
  exports.validatePriceHistory = validatePriceHistory;
  exports.appendPriceHistory = appendPriceHistory;
  exports.statistics = statistics;
  exports.nextChargeDate = schedule.nextChargeDate;
  exports.scheduleDates = schedule.scheduleDates;
  exports.isOverdue = schedule.isOverdue;
  exports.advanceBilling = schedule.advanceBilling;
  exports.charges = charges;
  exports.parseRate = rates.parseRate;
  exports.convertAmount = convertAmount;
  exports.MAX_PAUSED_PERIODS = pauses.MAX_PAUSED_PERIODS;
  exports.validatePausedPeriods = pauses.validatePausedPeriods;
  exports.isPausedOn = pauses.isPausedOn;
}));
var import_subscription_domain = require_subscription_domain();
function useSubscriptionToday() {
  const timeZone = useSiteTimeZone();
  const today = useState("subscriptions-today", () => (0, import_subscription_domain.todayDate)(timeZone.value));
  const { now, resume, pause } = useNow({
    controls: true,
    interval: 1e3,
    immediate: false
  });
  watch(now, (value) => {
    today.value = (0, import_subscription_domain.todayDate)(timeZone.value, value);
  });
  onScopeDispose(() => {
    pause();
  });
  return today;
}
function useSubscriptionRepository() {
  const base = String(useRuntimeConfig().public.apiBaseUrl).replace(/\/$/, ""), admin = useAdminApi(), t = currentTranslate();
  function failure(value) {
    const cause = value, statusCode = cause?.statusCode ?? cause?.status;
    const message = !statusCode || statusCode >= 500 ? t("misc.subscription.repository.unavailable") : typeof cause.data?.message === "string" ? cause.data.message : statusCode === 404 ? t("misc.subscription.repository.notFound") : cause instanceof Error ? cause.message : t("misc.subscription.repository.incomplete");
    const conflictKind = statusCode === 409 ? apiConflictKind(value) : void 0;
    return Object.assign(new Error(message, { cause: value }), {
      statusCode,
      conflictKind
    });
  }
  async function read(path, query, signal) {
    try {
      const result = await $fetch(base + path, {
        query: query ? { ...query } : void 0,
        signal,
        timeout: 1e4,
        retry: 0
      });
      if (result.code !== 0) throw new Error(t("misc.subscription.repository.readIncomplete"));
      return result.data;
    } catch (cause) {
      throw failure(cause);
    }
  }
  async function manage(path, options) {
    try {
      return await admin(path, options);
    } catch (cause) {
      throw failure(cause);
    }
  }
  return {
    list: (query, signal) => read("/subscriptions", query, signal),
    stats: (query, signal) => read("/subscriptions/stats", query, signal),
    detail: (id, signal) => read(`/subscriptions/${id}`, void 0, signal),
    settings: (signal) => read("/subscriptions/settings", void 0, signal),
    adminSettings: () => manage("/admin/subscriptions/settings"),
    saveSettings: (body) => manage("/admin/subscriptions/settings", {
      method: "PATCH",
      body
    }),
    rotateCalendar: () => manage("/admin/subscriptions/calendar-token", { method: "POST" }),
    disableCalendar: () => manage("/admin/subscriptions/calendar-token", { method: "DELETE" }),
    adminList: (query) => manage("/admin/subscriptions", { query: { ...query } }),
    adminDetail: (id) => manage(`/admin/subscriptions/${id}`),
    submission: (requestId) => manage(`/admin/subscriptions/submissions/${requestId}`),
    save: (body, requestId, id, revision) => id ? manage(`/admin/subscriptions/${id}`, {
      method: "PATCH",
      body: {
        ...body,
        revision
      }
    }) : manage("/admin/subscriptions", {
      method: "POST",
      body: {
        ...body,
        requestId
      }
    }),
    update: (id, body, revision) => manage(`/admin/subscriptions/${id}`, {
      method: "PATCH",
      body: {
        ...body,
        revision
      }
    }),
    remove: (id, revision) => manage(`/admin/subscriptions/${id}`, {
      method: "DELETE",
      query: { revision }
    }),
    sort: (items) => manage("/admin/subscriptions/sort", {
      method: "PATCH",
      body: { items }
    }),
    favicon: (url) => manage("/admin/subscriptions/fetch-favicon", {
      method: "POST",
      body: { url }
    })
  };
}
var categoryOptions = import_subscription_domain.SUBSCRIPTION_CATEGORIES;
var cycleOptions = import_subscription_domain.BILLING_CYCLES;
var stateOptions = import_subscription_domain.SUBSCRIPTION_STATUSES;
var publicationOptions = import_subscription_domain.PUBLICATION_STATUSES;
var currencyOptions = import_subscription_domain.CURRENCIES;
var isOneOf = (options, value) => typeof value === "string" && options.includes(value);
var rateConfig = (settings) => settings?.baseCurrency ? {
  base: settings.baseCurrency,
  rates: settings.rates
} : null;
function subscriptionQuery(query) {
  const page = Number(query.page);
  return {
    q: typeof query.q === "string" ? query.q.trim().slice(0, 200) || void 0 : void 0,
    category: isOneOf(categoryOptions, query.category) ? query.category : void 0,
    currency: isOneOf(currencyOptions, query.currency) ? query.currency : void 0,
    subscriptionStatus: isOneOf(stateOptions, query.subscriptionStatus) ? query.subscriptionStatus : void 0,
    sort: ["amount-asc", "amount-desc"].includes(String(query.sort)) ? query.sort : "manual",
    page: Number.isInteger(page) && page > 0 && page <= 1e4 ? page : 1,
    pageSize: 12
  };
}
function publicSubscriptionQuery(query) {
  const parsed = subscriptionQuery(query);
  return {
    ...parsed,
    currency: parsed.currency ?? "USD"
  };
}
function filterSubscriptions(items, query) {
  const keyword = query.q?.toLocaleLowerCase("zh-CN");
  return items.filter((item) => (!query.category || item.category === query.category) && (!query.currency || item.currency === query.currency) && (!query.subscriptionStatus || item.subscriptionStatus === query.subscriptionStatus) && (!keyword || `${item.name} ${item.description} ${item.platform ?? ""}`.toLocaleLowerCase("zh-CN").includes(keyword))).sort((a, b) => {
    const group = a.currency.localeCompare(b.currency);
    if (group) return group;
    if (query.sort === "amount-asc") return a.amount - b.amount;
    if (query.sort === "amount-desc") return b.amount - a.amount;
    return 0;
  });
}
var cycleKey = (cycle) => cycle === "one-time" ? "oneTime" : cycle;
var categoryLabel = (category, t) => t(`misc.subscription.category.${category}`);
var cycleLabel = (cycle, t) => t(`misc.subscription.cycle.${cycleKey(cycle)}`);
var cycleSuffix = (cycle, t) => t(`misc.subscription.cycleSuffix.${cycleKey(cycle)}`);
var stateLabel = (state, t) => t(`misc.subscription.state.${state}`);
var publicationLabel = (status, t) => t(`misc.subscription.publication.${status}`);
var DOMAIN_ERRORS = {
  \u8BA1\u8D39\u65E5\u671F\u6216\u951A\u70B9\u65E0\u6548: "billingAnchorInvalid",
  \u8BA1\u8D39\u65E5\u671F\u8D85\u51FA\u8303\u56F4: "billingDateOutOfRange",
  \u4E0D\u652F\u6301\u7684\u5E01\u79CD: "currencyUnsupported",
  \u91D1\u989D\u5FC5\u987B\u662F\u8303\u56F4\u5185\u7684\u975E\u8D1F\u6574\u6570\u6700\u5C0F\u5355\u4F4D: "amountUnitInvalid",
  \u8BF7\u8F93\u5165\u6709\u6548\u91D1\u989D: "amountInvalid",
  \u91D1\u989D\u8D85\u51FA\u8303\u56F4: "amountOutOfRange",
  \u4EF7\u683C\u4FE1\u606F\u65E0\u6548: "pricingInvalid",
  \u8BA1\u8D39\u5468\u671F\u65E0\u6548: "cycleInvalid",
  \u4EF7\u683C\u5386\u53F2\u6838\u5BF9\u65F6\u95F4\u65E0\u6548: "historyReferenceInvalid",
  "\u4EF7\u683C\u5386\u53F2\u5FC5\u987B\u5305\u542B\u521D\u59CB\u4EF7\u683C\u4E14\u4E0D\u80FD\u8D85\u8FC7 10000 \u6761": "historyLength",
  \u4EF7\u683C\u5386\u53F2\u5305\u542B\u672A\u77E5\u5B57\u6BB5: "historyUnknownField",
  \u4EF7\u683C\u4E8B\u4EF6\u6807\u8BC6\u65E0\u6548\u6216\u91CD\u590D: "historyIdInvalid",
  \u4EF7\u683C\u4E8B\u4EF6\u65F6\u95F4\u65E0\u6548: "historyTimeInvalid",
  \u4EF7\u683C\u5386\u53F2\u987A\u5E8F\u6216\u4EF7\u683C\u53D8\u5316\u65E0\u6548: "historyOrderInvalid",
  \u4EF7\u683C\u53D8\u66F4\u539F\u56E0\u65E0\u6548: "historyReasonInvalid",
  \u5F53\u524D\u4EF7\u683C\u4E0E\u672B\u6B21\u4EF7\u683C\u5386\u53F2\u4E0D\u4E00\u81F4: "historyMismatch",
  \u7EDF\u8BA1\u91D1\u989D\u8D85\u51FA\u5B89\u5168\u8303\u56F4: "statsOverflow",
  \u7EDF\u8BA1\u65E5\u671F\u65E0\u6548: "statsDateInvalid",
  \u8BA2\u9605\u5206\u7C7B\u6216\u72B6\u6001\u65E0\u6548: "categoryOrStatusInvalid",
  \u8BA2\u9605\u65E5\u671F\u65E0\u6548: "dateInvalid",
  \u4E0B\u6B21\u6263\u8D39\u4E0D\u80FD\u65E9\u4E8E\u8BA2\u9605\u5F00\u59CB\u65E5\u671F: "nextBeforeStart",
  \u8BD5\u7528\u5230\u671F\u4E0D\u80FD\u65E9\u4E8E\u8BA2\u9605\u5F00\u59CB\u65E5\u671F: "trialEndBeforeStart",
  \u7ED3\u675F\u65E5\u671F\u4E0D\u80FD\u65E9\u4E8E\u8BA2\u9605\u5F00\u59CB\u65E5\u671F: "endBeforeStart",
  \u65E5\u671F\u65E0\u6548: "dateInvalid",
  \u65E5\u671F\u8D85\u51FA\u8303\u56F4: "billingDateOutOfRange",
  \u6C47\u7387\u683C\u5F0F\u65E0\u6548: "ratesInvalid",
  "\u6C47\u7387\u5FC5\u987B\u5927\u4E8E 0": "ratesInvalid",
  \u6C47\u7387\u914D\u7F6E\u65E0\u6548: "ratesInvalid",
  \u57FA\u51C6\u5E01\u79CD\u65E0\u6548: "ratesInvalid",
  \u6C47\u7387\u5E01\u79CD\u65E0\u6548: "ratesInvalid",
  \u6298\u5408\u91D1\u989D\u8D85\u51FA\u5B89\u5168\u8303\u56F4: "statsOverflow",
  \u6682\u505C\u533A\u95F4\u65E0\u6548: "pausesInvalid",
  \u6682\u505C\u4E0D\u80FD\u65E9\u4E8E\u8BA2\u9605\u5F00\u59CB\u65E5\u671F: "pausesInvalid",
  \u6682\u505C\u533A\u95F4\u987A\u5E8F\u6216\u91CD\u53E0\u65E0\u6548: "pausesInvalid"
};
function subscriptionErrorMessage(cause, t) {
  if (!(cause instanceof Error)) return null;
  const key = DOMAIN_ERRORS[cause.message];
  if (key) return t(`misc.subscription.domain.${key}`);
  const digits = /^该币种最多支持 (\d+) 位小数$/.exec(cause.message)?.[1];
  if (digits !== void 0) return t("misc.subscription.domain.fractionDigits", { digits });
  return cause.message;
}

export { useSubscriptionRepository as a, subscriptionErrorMessage as b, currencyOptions as c, rateConfig as d, categoryLabel as e, filterSubscriptions as f, stateLabel as g, cycleSuffix as h, isOneOf as i, categoryOptions as j, stateOptions as k, cycleLabel as l, cycleOptions as m, publicationLabel as n, publicationOptions as o, publicSubscriptionQuery as p, require_subscription_domain as r, subscriptionQuery as s, useSubscriptionToday as u };
//# sourceMappingURL=labels-_hHgmCKj.mjs.map
