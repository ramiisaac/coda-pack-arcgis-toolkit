(function(f){if(typeof exports==="object"&&typeof module!=="undefined"){module.exports=f()}else if(typeof define==="function"&&define.amd){define([],f)}else{var g;if(typeof window!=="undefined"){g=window}else if(typeof global!=="undefined"){g=global}else if(typeof self!=="undefined"){g=self}else{g=this}g.exports = f()}})(function(){var define,module,exports;return (function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
(function (global,Buffer){(function (){
'use strict';
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/mersenne-twister/src/mersenne-twister.js
var require_mersenne_twister = __commonJS({
  "node_modules/mersenne-twister/src/mersenne-twister.js"(exports2, module2) {
    init_crypto_shim();
    var MersenneTwister2 = /* @__PURE__ */ __name(function(seed) {
      if (seed == void 0) {
        seed = (/* @__PURE__ */ new Date()).getTime();
      }
      this.N = 624;
      this.M = 397;
      this.MATRIX_A = 2567483615;
      this.UPPER_MASK = 2147483648;
      this.LOWER_MASK = 2147483647;
      this.mt = new Array(this.N);
      this.mti = this.N + 1;
      if (seed.constructor == Array) {
        this.init_by_array(seed, seed.length);
      } else {
        this.init_seed(seed);
      }
    }, "MersenneTwister");
    MersenneTwister2.prototype.init_seed = function(s) {
      this.mt[0] = s >>> 0;
      for (this.mti = 1; this.mti < this.N; this.mti++) {
        var s = this.mt[this.mti - 1] ^ this.mt[this.mti - 1] >>> 30;
        this.mt[this.mti] = (((s & 4294901760) >>> 16) * 1812433253 << 16) + (s & 65535) * 1812433253 + this.mti;
        this.mt[this.mti] >>>= 0;
      }
    };
    MersenneTwister2.prototype.init_by_array = function(init_key, key_length) {
      var i, j, k;
      this.init_seed(19650218);
      i = 1;
      j = 0;
      k = this.N > key_length ? this.N : key_length;
      for (; k; k--) {
        var s = this.mt[i - 1] ^ this.mt[i - 1] >>> 30;
        this.mt[i] = (this.mt[i] ^ (((s & 4294901760) >>> 16) * 1664525 << 16) + (s & 65535) * 1664525) + init_key[j] + j;
        this.mt[i] >>>= 0;
        i++;
        j++;
        if (i >= this.N) {
          this.mt[0] = this.mt[this.N - 1];
          i = 1;
        }
        if (j >= key_length)
          j = 0;
      }
      for (k = this.N - 1; k; k--) {
        var s = this.mt[i - 1] ^ this.mt[i - 1] >>> 30;
        this.mt[i] = (this.mt[i] ^ (((s & 4294901760) >>> 16) * 1566083941 << 16) + (s & 65535) * 1566083941) - i;
        this.mt[i] >>>= 0;
        i++;
        if (i >= this.N) {
          this.mt[0] = this.mt[this.N - 1];
          i = 1;
        }
      }
      this.mt[0] = 2147483648;
    };
    MersenneTwister2.prototype.random_int = function() {
      var y;
      var mag01 = new Array(0, this.MATRIX_A);
      if (this.mti >= this.N) {
        var kk;
        if (this.mti == this.N + 1)
          this.init_seed(5489);
        for (kk = 0; kk < this.N - this.M; kk++) {
          y = this.mt[kk] & this.UPPER_MASK | this.mt[kk + 1] & this.LOWER_MASK;
          this.mt[kk] = this.mt[kk + this.M] ^ y >>> 1 ^ mag01[y & 1];
        }
        for (; kk < this.N - 1; kk++) {
          y = this.mt[kk] & this.UPPER_MASK | this.mt[kk + 1] & this.LOWER_MASK;
          this.mt[kk] = this.mt[kk + (this.M - this.N)] ^ y >>> 1 ^ mag01[y & 1];
        }
        y = this.mt[this.N - 1] & this.UPPER_MASK | this.mt[0] & this.LOWER_MASK;
        this.mt[this.N - 1] = this.mt[this.M - 1] ^ y >>> 1 ^ mag01[y & 1];
        this.mti = 0;
      }
      y = this.mt[this.mti++];
      y ^= y >>> 11;
      y ^= y << 7 & 2636928640;
      y ^= y << 15 & 4022730752;
      y ^= y >>> 18;
      return y >>> 0;
    };
    MersenneTwister2.prototype.random_int31 = function() {
      return this.random_int() >>> 1;
    };
    MersenneTwister2.prototype.random_incl = function() {
      return this.random_int() * (1 / 4294967295);
    };
    MersenneTwister2.prototype.random = function() {
      return this.random_int() * (1 / 4294967296);
    };
    MersenneTwister2.prototype.random_excl = function() {
      return (this.random_int() + 0.5) * (1 / 4294967296);
    };
    MersenneTwister2.prototype.random_long = function() {
      var a = this.random_int() >>> 5, b = this.random_int() >>> 6;
      return (a * 67108864 + b) * (1 / 9007199254740992);
    };
    module2.exports = MersenneTwister2;
  }
});

// node_modules/@codahq/packs-sdk/dist/testing/injections/crypto_shim.js
function getRandomValues(abv) {
  var l = abv.length;
  while (l--) {
    abv[l] = Math.floor(randomFloat() * 256);
  }
  return abv;
}
function randomFloat() {
  return twister.random();
}
var MersenneTwister, twister, crypto;
var init_crypto_shim = __esm({
  "node_modules/@codahq/packs-sdk/dist/testing/injections/crypto_shim.js"() {
    MersenneTwister = require_mersenne_twister();
    twister = new MersenneTwister(Math.random() * Number.MAX_SAFE_INTEGER);
    __name(getRandomValues, "getRandomValues");
    __name(randomFloat, "randomFloat");
    crypto = {
      getRandomValues
    };
    if (!global.crypto?.getRandomValues) {
      global.crypto = crypto;
    }
  }
});

// node_modules/@codahq/packs-sdk/dist/types.js
var require_types = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/types.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.HttpStatusCode = exports2.SyncInterval = exports2.QuotaLimitType = exports2.FeatureSet = exports2.ReservedAuthenticationNames = exports2.TokenExchangeCredentialsLocation = exports2.PostSetupType = exports2.AuthenticationType = exports2.PackCategory = void 0;
    var PackCategory;
    (function(PackCategory2) {
      PackCategory2["CRM"] = "CRM";
      PackCategory2["Calendar"] = "Calendar";
      PackCategory2["Communication"] = "Communication";
      PackCategory2["DataStorage"] = "DataStorage";
      PackCategory2["Design"] = "Design";
      PackCategory2["Financial"] = "Financial";
      PackCategory2["Fun"] = "Fun";
      PackCategory2["Geo"] = "Geo";
      PackCategory2["IT"] = "IT";
      PackCategory2["Mathematics"] = "Mathematics";
      PackCategory2["Organization"] = "Organization";
      PackCategory2["Recruiting"] = "Recruiting";
      PackCategory2["Shopping"] = "Shopping";
      PackCategory2["Social"] = "Social";
      PackCategory2["Sports"] = "Sports";
      PackCategory2["Travel"] = "Travel";
      PackCategory2["Weather"] = "Weather";
    })(PackCategory || (exports2.PackCategory = PackCategory = {}));
    var AuthenticationType;
    (function(AuthenticationType2) {
      AuthenticationType2["None"] = "None";
      AuthenticationType2["HeaderBearerToken"] = "HeaderBearerToken";
      AuthenticationType2["CustomHeaderToken"] = "CustomHeaderToken";
      AuthenticationType2["MultiHeaderToken"] = "MultiHeaderToken";
      AuthenticationType2["QueryParamToken"] = "QueryParamToken";
      AuthenticationType2["MultiQueryParamToken"] = "MultiQueryParamToken";
      AuthenticationType2["OAuth2"] = "OAuth2";
      AuthenticationType2["OAuth2ClientCredentials"] = "OAuth2ClientCredentials";
      AuthenticationType2["WebBasic"] = "WebBasic";
      AuthenticationType2["Custom"] = "Custom";
      AuthenticationType2["AWSAccessKey"] = "AWSAccessKey";
      AuthenticationType2["AWSAssumeRole"] = "AWSAssumeRole";
      AuthenticationType2["CodaApiHeaderBearerToken"] = "CodaApiHeaderBearerToken";
      AuthenticationType2["GoogleDomainWideDelegation"] = "GoogleDomainWideDelegation";
      AuthenticationType2["GoogleServiceAccount"] = "GoogleServiceAccount";
      AuthenticationType2["Various"] = "Various";
    })(AuthenticationType || (exports2.AuthenticationType = AuthenticationType = {}));
    var PostSetupType;
    (function(PostSetupType2) {
      PostSetupType2["SetEndpoint"] = "SetEndPoint";
    })(PostSetupType || (exports2.PostSetupType = PostSetupType = {}));
    var TokenExchangeCredentialsLocation;
    (function(TokenExchangeCredentialsLocation2) {
      TokenExchangeCredentialsLocation2["Automatic"] = "Automatic";
      TokenExchangeCredentialsLocation2["Body"] = "Body";
      TokenExchangeCredentialsLocation2["AuthorizationHeader"] = "AuthorizationHeader";
    })(TokenExchangeCredentialsLocation || (exports2.TokenExchangeCredentialsLocation = TokenExchangeCredentialsLocation = {}));
    var ReservedAuthenticationNames;
    (function(ReservedAuthenticationNames2) {
      ReservedAuthenticationNames2["Default"] = "defaultUserAuthentication";
      ReservedAuthenticationNames2["System"] = "systemAuthentication";
    })(ReservedAuthenticationNames || (exports2.ReservedAuthenticationNames = ReservedAuthenticationNames = {}));
    var FeatureSet;
    (function(FeatureSet2) {
      FeatureSet2["Basic"] = "Basic";
      FeatureSet2["Pro"] = "Pro";
      FeatureSet2["Team"] = "Team";
      FeatureSet2["Enterprise"] = "Enterprise";
    })(FeatureSet || (exports2.FeatureSet = FeatureSet = {}));
    var QuotaLimitType;
    (function(QuotaLimitType2) {
      QuotaLimitType2["Action"] = "Action";
      QuotaLimitType2["Getter"] = "Getter";
      QuotaLimitType2["Sync"] = "Sync";
      QuotaLimitType2["Metadata"] = "Metadata";
    })(QuotaLimitType || (exports2.QuotaLimitType = QuotaLimitType = {}));
    var SyncInterval;
    (function(SyncInterval2) {
      SyncInterval2["Manual"] = "Manual";
      SyncInterval2["Daily"] = "Daily";
      SyncInterval2["Hourly"] = "Hourly";
      SyncInterval2["EveryTenMinutes"] = "EveryTenMinutes";
    })(SyncInterval || (exports2.SyncInterval = SyncInterval = {}));
    var HttpStatusCode;
    (function(HttpStatusCode2) {
      HttpStatusCode2[HttpStatusCode2["Ok"] = 200] = "Ok";
      HttpStatusCode2[HttpStatusCode2["Created"] = 201] = "Created";
      HttpStatusCode2[HttpStatusCode2["Accepted"] = 202] = "Accepted";
      HttpStatusCode2[HttpStatusCode2["NoContent"] = 204] = "NoContent";
      HttpStatusCode2[HttpStatusCode2["MovedPermanently"] = 301] = "MovedPermanently";
      HttpStatusCode2[HttpStatusCode2["RedirectFound"] = 302] = "RedirectFound";
      HttpStatusCode2[HttpStatusCode2["PermanentRedirect"] = 308] = "PermanentRedirect";
      HttpStatusCode2[HttpStatusCode2["BadRequest"] = 400] = "BadRequest";
      HttpStatusCode2[HttpStatusCode2["Unauthorized"] = 401] = "Unauthorized";
      HttpStatusCode2[HttpStatusCode2["PaymentRequired"] = 402] = "PaymentRequired";
      HttpStatusCode2[HttpStatusCode2["Forbidden"] = 403] = "Forbidden";
      HttpStatusCode2[HttpStatusCode2["NotFound"] = 404] = "NotFound";
      HttpStatusCode2[HttpStatusCode2["NotAcceptable"] = 406] = "NotAcceptable";
      HttpStatusCode2[HttpStatusCode2["Conflict"] = 409] = "Conflict";
      HttpStatusCode2[HttpStatusCode2["Gone"] = 410] = "Gone";
      HttpStatusCode2[HttpStatusCode2["PayloadTooLarge"] = 413] = "PayloadTooLarge";
      HttpStatusCode2[HttpStatusCode2["UnprocessableEntity"] = 422] = "UnprocessableEntity";
      HttpStatusCode2[HttpStatusCode2["Locked"] = 423] = "Locked";
      HttpStatusCode2[HttpStatusCode2["ClientClosedRequest"] = 499] = "ClientClosedRequest";
      HttpStatusCode2[HttpStatusCode2["NotImplemented"] = 501] = "NotImplemented";
      HttpStatusCode2[HttpStatusCode2["TooManyRequests"] = 429] = "TooManyRequests";
      HttpStatusCode2[HttpStatusCode2["InternalServer"] = 500] = "InternalServer";
      HttpStatusCode2[HttpStatusCode2["BadGateway"] = 502] = "BadGateway";
      HttpStatusCode2[HttpStatusCode2["ServiceUnavailable"] = 503] = "ServiceUnavailable";
    })(HttpStatusCode || (exports2.HttpStatusCode = HttpStatusCode = {}));
  }
});

// node_modules/@codahq/packs-sdk/dist/api_types.js
var require_api_types = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/api_types.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.TableRole = exports2.OptionsType = exports2.FutureLiveDates = exports2.PastLiveDates = exports2.AllPrecannedDates = exports2.PrecannedDate = exports2.FromNowDateRanges = exports2.PastLiveDateRanges = exports2.UntilNowDateRanges = exports2.PrecannedDateRange = exports2.isSyncExecutionContext = exports2.InvocationSource = exports2.InvocationErrorType = exports2.PermissionSyncMode = exports2.ValidFetchMethods = exports2.NetworkConnection = exports2.ConnectionRequirement = exports2.ParameterTypeInputMap = exports2.ParameterType = exports2.fileArray = exports2.imageArray = exports2.htmlArray = exports2.dateArray = exports2.booleanArray = exports2.numberArray = exports2.stringArray = exports2.isArrayType = exports2.Type = void 0;
    var Type;
    (function(Type2) {
      Type2[Type2["string"] = 0] = "string";
      Type2[Type2["number"] = 1] = "number";
      Type2[Type2["object"] = 2] = "object";
      Type2[Type2["boolean"] = 3] = "boolean";
      Type2[Type2["date"] = 4] = "date";
      Type2[Type2["html"] = 5] = "html";
      Type2[Type2["image"] = 6] = "image";
      Type2[Type2["file"] = 7] = "file";
      Type2[Type2["markdown"] = 8] = "markdown";
    })(Type || (exports2.Type = Type = {}));
    function isArrayType(obj) {
      return obj && obj.type === "array" && typeof obj.items === "number";
    }
    __name(isArrayType, "isArrayType");
    exports2.isArrayType = isArrayType;
    exports2.stringArray = {
      type: "array",
      items: Type.string
    };
    exports2.numberArray = {
      type: "array",
      items: Type.number
    };
    exports2.booleanArray = {
      type: "array",
      items: Type.boolean
    };
    exports2.dateArray = {
      type: "array",
      items: Type.date
    };
    exports2.htmlArray = {
      type: "array",
      items: Type.html
    };
    exports2.imageArray = {
      type: "array",
      items: Type.image
    };
    exports2.fileArray = {
      type: "array",
      items: Type.file
    };
    var ParameterType27;
    (function(ParameterType28) {
      ParameterType28["String"] = "string";
      ParameterType28["Number"] = "number";
      ParameterType28["Boolean"] = "boolean";
      ParameterType28["Date"] = "date";
      ParameterType28["Html"] = "html";
      ParameterType28["Image"] = "image";
      ParameterType28["File"] = "file";
      ParameterType28["Markdown"] = "markdown";
      ParameterType28["StringArray"] = "stringArray";
      ParameterType28["SparseStringArray"] = "sparseStringArray";
      ParameterType28["NumberArray"] = "numberArray";
      ParameterType28["SparseNumberArray"] = "sparseNumberArray";
      ParameterType28["BooleanArray"] = "booleanArray";
      ParameterType28["SparseBooleanArray"] = "sparseBooleanArray";
      ParameterType28["DateArray"] = "dateArray";
      ParameterType28["SparseDateArray"] = "sparseDateArray";
      ParameterType28["HtmlArray"] = "htmlArray`";
      ParameterType28["SparseHtmlArray"] = "sparseHtmlArray";
      ParameterType28["ImageArray"] = "imageArray";
      ParameterType28["SparseImageArray"] = "sparseImageArray";
      ParameterType28["FileArray"] = "fileArray";
      ParameterType28["SparseFileArray"] = "sparseFileArray";
      ParameterType28["MarkdownArray"] = "markdownArray`";
      ParameterType28["SparseMarkdownArray"] = "sparseMarkdownArray";
    })(ParameterType27 || (exports2.ParameterType = ParameterType27 = {}));
    exports2.ParameterTypeInputMap = {
      [ParameterType27.String]: Type.string,
      [ParameterType27.Number]: Type.number,
      [ParameterType27.Boolean]: Type.boolean,
      [ParameterType27.Date]: Type.date,
      [ParameterType27.Html]: Type.html,
      [ParameterType27.Image]: Type.image,
      [ParameterType27.File]: Type.file,
      [ParameterType27.Markdown]: Type.markdown,
      [ParameterType27.StringArray]: { type: "array", items: Type.string },
      [ParameterType27.NumberArray]: { type: "array", items: Type.number },
      [ParameterType27.BooleanArray]: { type: "array", items: Type.boolean },
      [ParameterType27.DateArray]: { type: "array", items: Type.date },
      [ParameterType27.HtmlArray]: { type: "array", items: Type.html },
      [ParameterType27.ImageArray]: { type: "array", items: Type.image },
      [ParameterType27.FileArray]: { type: "array", items: Type.file },
      [ParameterType27.MarkdownArray]: { type: "array", items: Type.markdown },
      [ParameterType27.SparseStringArray]: { type: "array", items: Type.string, allowEmpty: true },
      [ParameterType27.SparseNumberArray]: { type: "array", items: Type.number, allowEmpty: true },
      [ParameterType27.SparseBooleanArray]: { type: "array", items: Type.boolean, allowEmpty: true },
      [ParameterType27.SparseDateArray]: { type: "array", items: Type.date, allowEmpty: true },
      [ParameterType27.SparseHtmlArray]: { type: "array", items: Type.html, allowEmpty: true },
      [ParameterType27.SparseImageArray]: { type: "array", items: Type.image, allowEmpty: true },
      [ParameterType27.SparseFileArray]: { type: "array", items: Type.file, allowEmpty: true },
      [ParameterType27.SparseMarkdownArray]: { type: "array", items: Type.markdown, allowEmpty: true }
    };
    var ConnectionRequirement2;
    (function(ConnectionRequirement3) {
      ConnectionRequirement3["None"] = "none";
      ConnectionRequirement3["Optional"] = "optional";
      ConnectionRequirement3["Required"] = "required";
    })(ConnectionRequirement2 || (exports2.ConnectionRequirement = ConnectionRequirement2 = {}));
    var NetworkConnection;
    (function(NetworkConnection2) {
      NetworkConnection2["None"] = "none";
      NetworkConnection2["Optional"] = "optional";
      NetworkConnection2["Required"] = "required";
    })(NetworkConnection || (exports2.NetworkConnection = NetworkConnection = {}));
    exports2.ValidFetchMethods = ["GET", "PATCH", "POST", "PUT", "DELETE", "HEAD"];
    var PermissionSyncMode;
    (function(PermissionSyncMode2) {
      PermissionSyncMode2["Personal"] = "Personal";
      PermissionSyncMode2["PermissionAware"] = "PermissionAware";
    })(PermissionSyncMode || (exports2.PermissionSyncMode = PermissionSyncMode = {}));
    var InvocationErrorType;
    (function(InvocationErrorType2) {
      InvocationErrorType2["Timeout"] = "Timeout";
      InvocationErrorType2["ResponseTooLarge"] = "ResponseTooLarge";
      InvocationErrorType2["HttpStatusError"] = "HttpStatusError";
      InvocationErrorType2["RateLimitExceeded"] = "RateLimitExceeded";
      InvocationErrorType2["Unknown"] = "Unknown";
    })(InvocationErrorType || (exports2.InvocationErrorType = InvocationErrorType = {}));
    var InvocationSource;
    (function(InvocationSource2) {
      InvocationSource2["Brain"] = "Brain";
      InvocationSource2["Doc"] = "Doc";
      InvocationSource2["NativeIntegration"] = "NativeIntegration";
    })(InvocationSource || (exports2.InvocationSource = InvocationSource = {}));
    function isSyncExecutionContext(context) {
      return context.hasOwnProperty("sync") && context.hasOwnProperty("syncStateService");
    }
    __name(isSyncExecutionContext, "isSyncExecutionContext");
    exports2.isSyncExecutionContext = isSyncExecutionContext;
    var PrecannedDateRange;
    (function(PrecannedDateRange2) {
      PrecannedDateRange2["Yesterday"] = "yesterday";
      PrecannedDateRange2["Last7Days"] = "last_7_days";
      PrecannedDateRange2["Last30Days"] = "last_30_days";
      PrecannedDateRange2["Last90Days"] = "last_90_days";
      PrecannedDateRange2["Last180Days"] = "last_180_days";
      PrecannedDateRange2["Last365Days"] = "last_365_days";
      PrecannedDateRange2["LastWeek"] = "last_week";
      PrecannedDateRange2["LastMonth"] = "last_month";
      PrecannedDateRange2["Last3Months"] = "last_3_months";
      PrecannedDateRange2["Last6Months"] = "last_6_months";
      PrecannedDateRange2["LastYear"] = "last_year";
      PrecannedDateRange2["Today"] = "today";
      PrecannedDateRange2["ThisWeek"] = "this_week";
      PrecannedDateRange2["ThisMonth"] = "this_month";
      PrecannedDateRange2["YearToDate"] = "year_to_date";
      PrecannedDateRange2["ThisYear"] = "this_year";
      PrecannedDateRange2["Last7AndNext7Days"] = "last_7_and_next_7_days";
      PrecannedDateRange2["Last30AndNext30Days"] = "last_30_and_next_30_days";
      PrecannedDateRange2["Last90AndNext90Days"] = "last_90_and_next_90_days";
      PrecannedDateRange2["Tomorrow"] = "tomorrow";
      PrecannedDateRange2["Next7Days"] = "next_7_days";
      PrecannedDateRange2["Next30Days"] = "next_30_days";
      PrecannedDateRange2["Next90Days"] = "next_90_days";
      PrecannedDateRange2["Next180Days"] = "next_180_days";
      PrecannedDateRange2["Next365Days"] = "next_365_days";
      PrecannedDateRange2["NextWeek"] = "next_week";
      PrecannedDateRange2["NextMonth"] = "next_month";
      PrecannedDateRange2["Next3Months"] = "next_3_months";
      PrecannedDateRange2["Next6Months"] = "next_6_months";
      PrecannedDateRange2["NextYear"] = "next_year";
      PrecannedDateRange2["Everything"] = "everything";
    })(PrecannedDateRange || (exports2.PrecannedDateRange = PrecannedDateRange = {}));
    exports2.UntilNowDateRanges = [
      PrecannedDateRange.Today,
      PrecannedDateRange.Last7Days,
      PrecannedDateRange.Last30Days,
      PrecannedDateRange.Last90Days,
      PrecannedDateRange.Last180Days,
      PrecannedDateRange.Last365Days,
      PrecannedDateRange.YearToDate
    ];
    exports2.PastLiveDateRanges = [
      ...exports2.UntilNowDateRanges,
      PrecannedDateRange.Yesterday,
      PrecannedDateRange.LastWeek,
      PrecannedDateRange.LastMonth,
      PrecannedDateRange.LastYear,
      PrecannedDateRange.ThisWeek,
      PrecannedDateRange.ThisMonth,
      PrecannedDateRange.ThisYear,
      PrecannedDateRange.Everything
    ];
    exports2.FromNowDateRanges = [
      PrecannedDateRange.Today,
      PrecannedDateRange.Next7Days,
      PrecannedDateRange.Next30Days,
      PrecannedDateRange.Next90Days,
      PrecannedDateRange.Next180Days,
      PrecannedDateRange.Next365Days
    ];
    var PrecannedDate;
    (function(PrecannedDate2) {
      PrecannedDate2["Today"] = "today";
      PrecannedDate2["Yesterday"] = "yesterday";
      PrecannedDate2["Tomorrow"] = "tomorrow";
      PrecannedDate2["DaysAgo7"] = "7_days_ago";
      PrecannedDate2["DaysAgo30"] = "30_days_ago";
      PrecannedDate2["DaysAgo90"] = "90_days_ago";
      PrecannedDate2["DaysAgo180"] = "180_days_ago";
      PrecannedDate2["DaysAgo365"] = "365_days_ago";
      PrecannedDate2["DaysAhead7"] = "7_days_ahead";
      PrecannedDate2["DaysAhead30"] = "30_days_ahead";
      PrecannedDate2["DaysAhead90"] = "90_days_ahead";
      PrecannedDate2["DaysAhead180"] = "180_days_ahead";
      PrecannedDate2["DaysAhead365"] = "365_days_ahead";
    })(PrecannedDate || (exports2.PrecannedDate = PrecannedDate = {}));
    exports2.AllPrecannedDates = Object.values(PrecannedDate);
    exports2.PastLiveDates = [
      PrecannedDate.Today,
      PrecannedDate.Yesterday,
      PrecannedDate.DaysAgo7,
      PrecannedDate.DaysAgo30,
      PrecannedDate.DaysAgo90,
      PrecannedDate.DaysAgo180,
      PrecannedDate.DaysAgo365
    ];
    exports2.FutureLiveDates = [
      PrecannedDate.Today,
      PrecannedDate.Tomorrow,
      PrecannedDate.DaysAhead7,
      PrecannedDate.DaysAhead30,
      PrecannedDate.DaysAhead90,
      PrecannedDate.DaysAhead180,
      PrecannedDate.DaysAhead365
    ];
    var OptionsType;
    (function(OptionsType2) {
      OptionsType2["Dynamic"] = "__coda_dynamic__";
    })(OptionsType || (exports2.OptionsType = OptionsType = {}));
    var TableRole;
    (function(TableRole2) {
      TableRole2["Users"] = "users";
      TableRole2["GroupMembers"] = "groupMembers";
    })(TableRole || (exports2.TableRole = TableRole = {}));
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/ensure.js
var require_ensure = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/ensure.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ensureNever = exports2.assertCondition = exports2.ensureExists = exports2.ensureNonEmptyString = exports2.ensureUnreachable = void 0;
    var api_1 = require_api();
    function ensureUnreachable(value, message) {
      throw new Error(message || `Unreachable code hit with value ${String(value)}`);
    }
    __name(ensureUnreachable, "ensureUnreachable");
    exports2.ensureUnreachable = ensureUnreachable;
    function ensureNonEmptyString(value, message) {
      if (typeof value !== "string" || value.length === 0) {
        throw new (getErrorConstructor(message))(message || `Expected non-empty string for ${String(value)}`);
      }
      return value;
    }
    __name(ensureNonEmptyString, "ensureNonEmptyString");
    exports2.ensureNonEmptyString = ensureNonEmptyString;
    function ensureExists(value, message) {
      if (typeof value === "undefined" || value === null) {
        throw new (getErrorConstructor(message))(message || `Expected value for ${String(value)}`);
      }
      return value;
    }
    __name(ensureExists, "ensureExists");
    exports2.ensureExists = ensureExists;
    function getErrorConstructor(message) {
      return message ? api_1.UserVisibleError : Error;
    }
    __name(getErrorConstructor, "getErrorConstructor");
    function assertCondition(condition, message) {
      if (!condition) {
        throw new (getErrorConstructor(message))(message || "Assertion failed");
      }
    }
    __name(assertCondition, "assertCondition");
    exports2.assertCondition = assertCondition;
    function ensureNever(_) {
    }
    __name(ensureNever, "ensureNever");
    exports2.ensureNever = ensureNever;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/object_utils.js
var require_object_utils = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/object_utils.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.isPromise = exports2.deepCopy = exports2.isNil = exports2.isDefined = exports2.deepFreeze = void 0;
    function deepFreeze(obj) {
      Object.freeze(obj);
      for (const k of Object.keys(obj)) {
        const key = k;
        const value = obj[key];
        if (value !== null && (typeof value === "object" || typeof value === "function") && !Object.isFrozen(value)) {
          deepFreeze(value);
        }
      }
      return obj;
    }
    __name(deepFreeze, "deepFreeze");
    exports2.deepFreeze = deepFreeze;
    function isDefined(obj) {
      return !isNil(obj);
    }
    __name(isDefined, "isDefined");
    exports2.isDefined = isDefined;
    function isNil(obj) {
      return typeof obj === "undefined" || obj === null;
    }
    __name(isNil, "isNil");
    exports2.isNil = isNil;
    function deepCopy(obj) {
      return JSON.parse(JSON.stringify(obj));
    }
    __name(deepCopy, "deepCopy");
    exports2.deepCopy = deepCopy;
    function isPromise(obj) {
      return obj && typeof obj === "object" && "then" in obj;
    }
    __name(isPromise, "isPromise");
    exports2.isPromise = isPromise;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/migration.js
var require_migration = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/migration.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.postSetupMetadataHelper = exports2.setEndpointDefHelper = exports2.setEndpointHelper = exports2.paramDefHelper = exports2.objectSchemaHelper = void 0;
    var ensure_1 = require_ensure();
    var ensure_2 = require_ensure();
    function objectSchemaHelper(schema) {
      return new ObjectSchemaHelper(schema);
    }
    __name(objectSchemaHelper, "objectSchemaHelper");
    exports2.objectSchemaHelper = objectSchemaHelper;
    var _ObjectSchemaHelper = class _ObjectSchemaHelper {
      constructor(schema) {
        this._schema = schema;
        this._checkAgainstAllProperties(schema);
      }
      // This method doesn't do anything, but it gives developers a chance to double-check if they've forgotten
      // to update a client of ObjectSchemaHelper when they add a new property to ObjectSchemaDefinition.
      // For example, coda.makeReferenceSchemaFromObjectSchema() depends on ObjectSchemaHelper so if you
      // add a new schema option related to property options you would likely need to add it to ObjectSchemaHelper
      // and propagate it through coda.makeReferenceSchemaFromObjectSchema() also.
      _checkAgainstAllProperties(schema) {
        const {
          // Properties needed by ObjectSchemaHelper clients.
          id,
          idProperty,
          primary,
          displayProperty,
          featuredProperties,
          featured,
          identity,
          options,
          properties,
          type,
          attribution,
          codaType,
          requireForUpdates,
          // Properties not needed by ObjectSchemaHelper clients.
          includeUnknownProperties,
          titleProperty,
          linkProperty,
          subtitleProperties,
          snippetProperty,
          imageProperty,
          description,
          createdAtProperty,
          createdByProperty,
          modifiedAtProperty,
          modifiedByProperty,
          userEmailProperty,
          userIdProperty,
          groupIdProperty,
          memberGroupIdProperty,
          bodyTextProperty,
          popularityRankProperty,
          parentIdProperty,
          versionProperty,
          index,
          ...rest
        } = schema;
        (0, ensure_2.ensureNever)();
      }
      get id() {
        var _a;
        return (_a = this._schema.idProperty) !== null && _a !== void 0 ? _a : this._schema.id;
      }
      get primary() {
        var _a;
        return (_a = this._schema.displayProperty) !== null && _a !== void 0 ? _a : this._schema.primary;
      }
      get featured() {
        var _a;
        return (_a = this._schema.featuredProperties) !== null && _a !== void 0 ? _a : this._schema.featured;
      }
      get identity() {
        return this._schema.identity;
      }
      get options() {
        return this._schema.options;
      }
      get properties() {
        return this._schema.properties;
      }
      get type() {
        return this._schema.type;
      }
      get attribution() {
        var _a, _b;
        return (_a = this._schema.attribution) !== null && _a !== void 0 ? _a : (_b = this._schema.identity) === null || _b === void 0 ? void 0 : _b.attribution;
      }
      get codaType() {
        return this._schema.codaType;
      }
      get requireForUpdates() {
        return this._schema.requireForUpdates;
      }
    };
    __name(_ObjectSchemaHelper, "ObjectSchemaHelper");
    var ObjectSchemaHelper = _ObjectSchemaHelper;
    function paramDefHelper(def) {
      return new ParamDefHelper(def);
    }
    __name(paramDefHelper, "paramDefHelper");
    exports2.paramDefHelper = paramDefHelper;
    var _ParamDefHelper = class _ParamDefHelper {
      constructor(def) {
        this._def = def;
      }
      get defaultValue() {
        var _a;
        return (_a = this._def.suggestedValue) !== null && _a !== void 0 ? _a : this._def.defaultValue;
      }
    };
    __name(_ParamDefHelper, "ParamDefHelper");
    var ParamDefHelper = _ParamDefHelper;
    function setEndpointHelper(step) {
      return new SetEndpointHelper(step);
    }
    __name(setEndpointHelper, "setEndpointHelper");
    exports2.setEndpointHelper = setEndpointHelper;
    var _SetEndpointHelper = class _SetEndpointHelper {
      constructor(step) {
        this._step = step;
      }
      get getOptions() {
        var _a;
        return (0, ensure_1.ensureExists)((_a = this._step.getOptions) !== null && _a !== void 0 ? _a : this._step.getOptionsFormula);
      }
    };
    __name(_SetEndpointHelper, "SetEndpointHelper");
    var SetEndpointHelper = _SetEndpointHelper;
    function setEndpointDefHelper(step) {
      return new SetEndpointDefHelper(step);
    }
    __name(setEndpointDefHelper, "setEndpointDefHelper");
    exports2.setEndpointDefHelper = setEndpointDefHelper;
    var _SetEndpointDefHelper = class _SetEndpointDefHelper {
      constructor(step) {
        this._step = step;
      }
      get getOptions() {
        var _a;
        return (0, ensure_1.ensureExists)((_a = this._step.getOptions) !== null && _a !== void 0 ? _a : this._step.getOptionsFormula);
      }
    };
    __name(_SetEndpointDefHelper, "SetEndpointDefHelper");
    var SetEndpointDefHelper = _SetEndpointDefHelper;
    function postSetupMetadataHelper(metadata) {
      return new PostSetupMetadataHelper(metadata);
    }
    __name(postSetupMetadataHelper, "postSetupMetadataHelper");
    exports2.postSetupMetadataHelper = postSetupMetadataHelper;
    var _PostSetupMetadataHelper = class _PostSetupMetadataHelper {
      constructor(metadata) {
        this._metadata = metadata;
      }
      get getOptions() {
        var _a;
        return (0, ensure_1.ensureExists)((_a = this._metadata.getOptions) !== null && _a !== void 0 ? _a : this._metadata.getOptionsFormula);
      }
    };
    __name(_PostSetupMetadataHelper, "PostSetupMetadataHelper");
    var PostSetupMetadataHelper = _PostSetupMetadataHelper;
  }
});

// node_modules/pascalcase/index.js
var require_pascalcase = __commonJS({
  "node_modules/pascalcase/index.js"(exports2, module2) {
    init_crypto_shim();
    var titlecase = /* @__PURE__ */ __name((input) => input[0].toLocaleUpperCase() + input.slice(1), "titlecase");
    module2.exports = (value) => {
      if (value === null || value === void 0)
        return "";
      if (typeof value.toString !== "function")
        return "";
      let input = value.toString().trim();
      if (input === "")
        return "";
      if (input.length === 1)
        return input.toLocaleUpperCase();
      let match = input.match(/[a-zA-Z0-9]+/g);
      if (match) {
        return match.map((m) => titlecase(m)).join("");
      }
      return input;
    };
  }
});

// node_modules/@codahq/packs-sdk/dist/schema.js
var require_schema = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/schema.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var __importDefault = exports2 && exports2.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.throwOnDynamicSchemaWithJsOptionsFunction = exports2.withIdentity = exports2.makeReferenceSchemaFromObjectSchema = exports2.normalizeObjectSchema = exports2.normalizeSchema = exports2.normalizePropertyValuePathIntoSchemaPath = exports2.normalizeSchemaKeyPath = exports2.normalizeSchemaKey = exports2.makeObjectSchema = exports2.makeSchema = exports2.generateSchema = exports2.maybeUnwrapArraySchema = exports2.maybeSchemaOptionsValue = exports2.unwrappedSchemaSupportsOptions = exports2.isArray = exports2.isObject = exports2.makeAttributionNode = exports2.AttributionNodeType = exports2.PermissionType = exports2.PrincipalType = exports2.IndexingStrategy = exports2.PropertyLabelValueTemplate = exports2.SimpleStringHintValueTypes = exports2.DurationUnit = exports2.ImageShapeStyle = exports2.ImageCornerStyle = exports2.ImageOutline = exports2.LinkDisplayType = exports2.EmailDisplayType = exports2.ScaleIconSet = exports2.CurrencyFormat = exports2.AutocompleteHintValueTypes = exports2.ObjectHintValueTypes = exports2.BooleanHintValueTypes = exports2.NumberHintValueTypes = exports2.StringHintValueTypes = exports2.ValueHintType = exports2.ValueType = void 0;
    var ensure_1 = require_ensure();
    var object_utils_1 = require_object_utils();
    var ensure_2 = require_ensure();
    var ensure_3 = require_ensure();
    var ensure_4 = require_ensure();
    var ensure_5 = require_ensure();
    var migration_1 = require_migration();
    var pascalcase_1 = __importDefault(require_pascalcase());
    var ValueType49;
    (function(ValueType50) {
      ValueType50["Boolean"] = "boolean";
      ValueType50["Number"] = "number";
      ValueType50["String"] = "string";
      ValueType50["Array"] = "array";
      ValueType50["Object"] = "object";
    })(ValueType49 || (exports2.ValueType = ValueType49 = {}));
    var ValueHintType7;
    (function(ValueHintType8) {
      ValueHintType8["Date"] = "date";
      ValueHintType8["Time"] = "time";
      ValueHintType8["DateTime"] = "datetime";
      ValueHintType8["Duration"] = "duration";
      ValueHintType8["Email"] = "email";
      ValueHintType8["Person"] = "person";
      ValueHintType8["Percent"] = "percent";
      ValueHintType8["Currency"] = "currency";
      ValueHintType8["ImageReference"] = "image";
      ValueHintType8["ImageAttachment"] = "imageAttachment";
      ValueHintType8["Url"] = "url";
      ValueHintType8["Markdown"] = "markdown";
      ValueHintType8["Html"] = "html";
      ValueHintType8["Embed"] = "embed";
      ValueHintType8["Reference"] = "reference";
      ValueHintType8["Attachment"] = "attachment";
      ValueHintType8["Slider"] = "slider";
      ValueHintType8["Scale"] = "scale";
      ValueHintType8["ProgressBar"] = "progressBar";
      ValueHintType8["Toggle"] = "toggle";
      ValueHintType8["CodaInternalRichText"] = "codaInternalRichText";
      ValueHintType8["SelectList"] = "selectList";
    })(ValueHintType7 || (exports2.ValueHintType = ValueHintType7 = {}));
    exports2.StringHintValueTypes = [
      ValueHintType7.Attachment,
      ValueHintType7.Date,
      ValueHintType7.Time,
      ValueHintType7.DateTime,
      ValueHintType7.Duration,
      ValueHintType7.Email,
      ValueHintType7.Embed,
      ValueHintType7.Html,
      ValueHintType7.ImageReference,
      ValueHintType7.ImageAttachment,
      ValueHintType7.Markdown,
      ValueHintType7.Url,
      ValueHintType7.CodaInternalRichText,
      ValueHintType7.SelectList
    ];
    exports2.NumberHintValueTypes = [
      ValueHintType7.Date,
      ValueHintType7.Time,
      ValueHintType7.DateTime,
      ValueHintType7.Duration,
      ValueHintType7.Percent,
      ValueHintType7.Currency,
      ValueHintType7.Slider,
      ValueHintType7.ProgressBar,
      ValueHintType7.Scale
    ];
    exports2.BooleanHintValueTypes = [ValueHintType7.Toggle];
    exports2.ObjectHintValueTypes = [ValueHintType7.Person, ValueHintType7.Reference, ValueHintType7.SelectList];
    exports2.AutocompleteHintValueTypes = [ValueHintType7.SelectList, ValueHintType7.Reference];
    var CurrencyFormat;
    (function(CurrencyFormat2) {
      CurrencyFormat2["Currency"] = "currency";
      CurrencyFormat2["Accounting"] = "accounting";
      CurrencyFormat2["Financial"] = "financial";
    })(CurrencyFormat || (exports2.CurrencyFormat = CurrencyFormat = {}));
    var ScaleIconSet;
    (function(ScaleIconSet2) {
      ScaleIconSet2["Star"] = "star";
      ScaleIconSet2["Circle"] = "circle";
      ScaleIconSet2["Fire"] = "fire";
      ScaleIconSet2["Bug"] = "bug";
      ScaleIconSet2["Diamond"] = "diamond";
      ScaleIconSet2["Bell"] = "bell";
      ScaleIconSet2["ThumbsUp"] = "thumbsup";
      ScaleIconSet2["Heart"] = "heart";
      ScaleIconSet2["Chili"] = "chili";
      ScaleIconSet2["Smiley"] = "smiley";
      ScaleIconSet2["Lightning"] = "lightning";
      ScaleIconSet2["Currency"] = "currency";
      ScaleIconSet2["Coffee"] = "coffee";
      ScaleIconSet2["Person"] = "person";
      ScaleIconSet2["Battery"] = "battery";
      ScaleIconSet2["Cocktail"] = "cocktail";
      ScaleIconSet2["Cloud"] = "cloud";
      ScaleIconSet2["Sun"] = "sun";
      ScaleIconSet2["Checkmark"] = "checkmark";
      ScaleIconSet2["LightBulb"] = "lightbulb";
    })(ScaleIconSet || (exports2.ScaleIconSet = ScaleIconSet = {}));
    var EmailDisplayType;
    (function(EmailDisplayType2) {
      EmailDisplayType2["IconAndEmail"] = "iconAndEmail";
      EmailDisplayType2["IconOnly"] = "iconOnly";
      EmailDisplayType2["EmailOnly"] = "emailOnly";
    })(EmailDisplayType || (exports2.EmailDisplayType = EmailDisplayType = {}));
    var LinkDisplayType;
    (function(LinkDisplayType2) {
      LinkDisplayType2["IconOnly"] = "iconOnly";
      LinkDisplayType2["Url"] = "url";
      LinkDisplayType2["Title"] = "title";
      LinkDisplayType2["Card"] = "card";
      LinkDisplayType2["Embed"] = "embed";
    })(LinkDisplayType || (exports2.LinkDisplayType = LinkDisplayType = {}));
    var ImageOutline;
    (function(ImageOutline2) {
      ImageOutline2["Disabled"] = "disabled";
      ImageOutline2["Solid"] = "solid";
    })(ImageOutline || (exports2.ImageOutline = ImageOutline = {}));
    var ImageCornerStyle;
    (function(ImageCornerStyle2) {
      ImageCornerStyle2["Rounded"] = "rounded";
      ImageCornerStyle2["Square"] = "square";
    })(ImageCornerStyle || (exports2.ImageCornerStyle = ImageCornerStyle = {}));
    var ImageShapeStyle;
    (function(ImageShapeStyle2) {
      ImageShapeStyle2["Auto"] = "auto";
      ImageShapeStyle2["Circle"] = "circle";
    })(ImageShapeStyle || (exports2.ImageShapeStyle = ImageShapeStyle = {}));
    var DurationUnit;
    (function(DurationUnit2) {
      DurationUnit2["Days"] = "days";
      DurationUnit2["Hours"] = "hours";
      DurationUnit2["Minutes"] = "minutes";
      DurationUnit2["Seconds"] = "seconds";
    })(DurationUnit || (exports2.DurationUnit = DurationUnit = {}));
    exports2.SimpleStringHintValueTypes = [
      ValueHintType7.Attachment,
      ValueHintType7.Html,
      ValueHintType7.Markdown,
      ValueHintType7.Url,
      ValueHintType7.Email,
      ValueHintType7.CodaInternalRichText
    ];
    exports2.PropertyLabelValueTemplate = "{VALUE}";
    var IndexingStrategy;
    (function(IndexingStrategy2) {
      IndexingStrategy2["Standard"] = "standard";
      IndexingStrategy2["Raw"] = "raw";
    })(IndexingStrategy || (exports2.IndexingStrategy = IndexingStrategy = {}));
    var PrincipalType;
    (function(PrincipalType2) {
      PrincipalType2["User"] = "user";
      PrincipalType2["Group"] = "group";
      PrincipalType2["Anyone"] = "anyone";
      PrincipalType2["AllUsers"] = "allUsers";
      PrincipalType2["Domain"] = "domain";
    })(PrincipalType || (exports2.PrincipalType = PrincipalType = {}));
    var PermissionType;
    (function(PermissionType2) {
      PermissionType2["Delegated"] = "delegated";
      PermissionType2["Direct"] = "direct";
    })(PermissionType || (exports2.PermissionType = PermissionType = {}));
    var AttributionNodeType;
    (function(AttributionNodeType2) {
      AttributionNodeType2[AttributionNodeType2["Text"] = 1] = "Text";
      AttributionNodeType2[AttributionNodeType2["Link"] = 2] = "Link";
      AttributionNodeType2[AttributionNodeType2["Image"] = 3] = "Image";
    })(AttributionNodeType || (exports2.AttributionNodeType = AttributionNodeType = {}));
    function makeAttributionNode(node) {
      return node;
    }
    __name(makeAttributionNode, "makeAttributionNode");
    exports2.makeAttributionNode = makeAttributionNode;
    function isObject(val) {
      return Boolean(val && val.type === ValueType49.Object);
    }
    __name(isObject, "isObject");
    exports2.isObject = isObject;
    function isArray(val) {
      return Boolean(val && val.type === ValueType49.Array);
    }
    __name(isArray, "isArray");
    exports2.isArray = isArray;
    function unwrappedSchemaSupportsOptions(schema) {
      return Boolean(schema === null || schema === void 0 ? void 0 : schema.codaType) && [ValueHintType7.SelectList, ValueHintType7.Reference].includes(schema.codaType);
    }
    __name(unwrappedSchemaSupportsOptions, "unwrappedSchemaSupportsOptions");
    exports2.unwrappedSchemaSupportsOptions = unwrappedSchemaSupportsOptions;
    function maybeSchemaOptionsValue(schema) {
      const unwrappedSchema = maybeUnwrapArraySchema(schema);
      if (unwrappedSchemaSupportsOptions(unwrappedSchema)) {
        return unwrappedSchema.options;
      }
    }
    __name(maybeSchemaOptionsValue, "maybeSchemaOptionsValue");
    exports2.maybeSchemaOptionsValue = maybeSchemaOptionsValue;
    function maybeUnwrapArraySchema(val) {
      if (!isArray(val)) {
        return val;
      }
      if (!isArray(val.items)) {
        return val.items;
      }
    }
    __name(maybeUnwrapArraySchema, "maybeUnwrapArraySchema");
    exports2.maybeUnwrapArraySchema = maybeUnwrapArraySchema;
    function generateSchema(obj) {
      if (Array.isArray(obj)) {
        if (obj.length === 0) {
          throw new Error("Must have representative value.");
        }
        return { type: ValueType49.Array, items: generateSchema(obj[0]) };
      }
      if (typeof obj === "object") {
        const properties = {};
        if (obj === null) {
          return { type: ValueType49.String };
        }
        for (const key in obj) {
          if (obj.hasOwnProperty(key)) {
            properties[key] = generateSchema(obj[key]);
          }
        }
        return { type: ValueType49.Object, properties };
      } else if (typeof obj === "string") {
        return { type: ValueType49.String };
      } else if (typeof obj === "boolean") {
        return { type: ValueType49.Boolean };
      } else if (typeof obj === "number") {
        return { type: ValueType49.Number };
      }
      return (0, ensure_5.ensureUnreachable)(obj);
    }
    __name(generateSchema, "generateSchema");
    exports2.generateSchema = generateSchema;
    function makeSchema5(schema) {
      return schema;
    }
    __name(makeSchema5, "makeSchema");
    exports2.makeSchema = makeSchema5;
    function makeObjectSchema30(schemaDef) {
      const schema = { ...schemaDef, type: ValueType49.Object };
      for (const key of Object.keys(schema.properties)) {
        if (key !== "type") {
          const typedKey = key;
          const schemaForOptions = maybeUnwrapArraySchema(schema.properties[key]);
          const optionsValue = schemaForOptions === null || schemaForOptions === void 0 ? void 0 : schemaForOptions.options;
          const optionsFunction = typeof optionsValue === "function" ? optionsValue : void 0;
          schema.properties[typedKey] = (0, object_utils_1.deepCopy)(schema.properties[key]);
          if (optionsFunction) {
            const schemaCopyForOptions = maybeUnwrapArraySchema(schema.properties[typedKey]);
            (0, ensure_2.ensureExists)(schemaCopyForOptions, "deepCopy() broke maybeUnwrapArraySchema?...");
            schemaCopyForOptions.options = optionsFunction;
          }
        }
      }
      validateObjectSchema(schema);
      return schema;
    }
    __name(makeObjectSchema30, "makeObjectSchema");
    exports2.makeObjectSchema = makeObjectSchema30;
    function validateObjectSchema(schema) {
      if (schema.codaType === ValueHintType7.Reference) {
        const { id, identity, primary } = (0, migration_1.objectSchemaHelper)(schema);
        checkRequiredFieldInObjectSchema(id, "idProperty", schema.codaType);
        checkRequiredFieldInObjectSchema(identity, "identity", schema.codaType);
        checkRequiredFieldInObjectSchema(primary, "displayProperty", schema.codaType);
        checkSchemaPropertyIsRequired((0, ensure_2.ensureExists)(id), schema, "idProperty");
        checkSchemaPropertyIsRequired((0, ensure_2.ensureExists)(primary), schema, "displayProperty");
      }
      if (schema.codaType === ValueHintType7.Person) {
        const { id } = (0, migration_1.objectSchemaHelper)(schema);
        checkRequiredFieldInObjectSchema(id, "idProperty", schema.codaType);
        checkSchemaPropertyIsRequired((0, ensure_2.ensureExists)(id), schema, "idProperty");
      }
      for (const [_propertyKey, propertySchema] of Object.entries(schema.properties)) {
        if (propertySchema.type === ValueType49.Object) {
          validateObjectSchema(propertySchema);
        }
      }
    }
    __name(validateObjectSchema, "validateObjectSchema");
    function checkRequiredFieldInObjectSchema(field, fieldName, codaType) {
      (0, ensure_2.ensureExists)(field, `Objects with codaType "${codaType}" require a "${fieldName}" property in the schema definition.`);
    }
    __name(checkRequiredFieldInObjectSchema, "checkRequiredFieldInObjectSchema");
    function checkSchemaPropertyIsRequired(field, schema, referencedByPropertyName) {
      const { properties, codaType } = schema;
      (0, ensure_1.assertCondition)(properties[field], `${referencedByPropertyName} set to undefined field "${field}"`);
      (0, ensure_1.assertCondition)(properties[field].required, `Field "${field}" must be marked as required in schema with codaType "${codaType}".`);
    }
    __name(checkSchemaPropertyIsRequired, "checkSchemaPropertyIsRequired");
    function normalizeSchemaKey(key) {
      return (0, pascalcase_1.default)(key).replace(/:/g, "_");
    }
    __name(normalizeSchemaKey, "normalizeSchemaKey");
    exports2.normalizeSchemaKey = normalizeSchemaKey;
    function normalizeSchemaKeyPath(key, normalizedProperties) {
      if (normalizedProperties.hasOwnProperty(normalizeSchemaKey(key))) {
        return normalizeSchemaKey(key);
      }
      return key.split(".").map((val) => {
        let partToNormalize = val;
        let partToIgnoreNormalization = "";
        if (val.includes("[")) {
          partToNormalize = val.substring(0, val.indexOf("["));
          partToIgnoreNormalization = val.substring(val.indexOf("["));
        }
        return normalizeSchemaKey(partToNormalize) + partToIgnoreNormalization;
      }).join(".");
    }
    __name(normalizeSchemaKeyPath, "normalizeSchemaKeyPath");
    exports2.normalizeSchemaKeyPath = normalizeSchemaKeyPath;
    function normalizeSchemaPropertyIdentifier(key, normalizedProperties) {
      if (typeof key === "string") {
        return normalizeSchemaKeyPath(key, normalizedProperties);
      }
      const { label, property: value, placeholder, ...rest } = key;
      (0, ensure_3.ensureNever)();
      return {
        property: normalizeSchemaKeyPath(value, normalizedProperties),
        label,
        placeholder
      };
    }
    __name(normalizeSchemaPropertyIdentifier, "normalizeSchemaPropertyIdentifier");
    function normalizeIndexProperty(value, normalizedProperties) {
      if (typeof value === "object" && "strategy" in value) {
        const { property, strategy, ...rest } = value;
        (0, ensure_3.ensureNever)();
        return {
          property: normalizeSchemaPropertyIdentifier(property, normalizedProperties),
          strategy
        };
      }
      return normalizeSchemaPropertyIdentifier(value, normalizedProperties);
    }
    __name(normalizeIndexProperty, "normalizeIndexProperty");
    function normalizeIndexDefinition(index, normalizedProperties) {
      const { properties, contextProperties, popularityRankProperty, ...rest } = index;
      (0, ensure_3.ensureNever)();
      return {
        properties: properties.map((prop) => normalizeIndexProperty(prop, normalizedProperties)),
        contextProperties: contextProperties ? contextProperties.map((prop) => normalizeSchemaPropertyIdentifier(prop, normalizedProperties)) : void 0,
        popularityRankProperty: popularityRankProperty ? normalizeSchemaPropertyIdentifier(popularityRankProperty, normalizedProperties) : void 0
      };
    }
    __name(normalizeIndexDefinition, "normalizeIndexDefinition");
    function normalizePropertyValuePathIntoSchemaPath(propertyValue) {
      const normalizedValue = propertyValue.split(".").map((val) => {
        return val.replace(/\[(.*?)\]/, ".items");
      }).join(".properties.");
      return normalizedValue;
    }
    __name(normalizePropertyValuePathIntoSchemaPath, "normalizePropertyValuePathIntoSchemaPath");
    exports2.normalizePropertyValuePathIntoSchemaPath = normalizePropertyValuePathIntoSchemaPath;
    function normalizeSchema(schema) {
      if (isArray(schema)) {
        return {
          ...schema,
          type: ValueType49.Array,
          items: normalizeSchema(schema.items)
        };
      } else if (isObject(schema)) {
        return normalizeObjectSchema(schema);
      }
      return { ...schema };
    }
    __name(normalizeSchema, "normalizeSchema");
    exports2.normalizeSchema = normalizeSchema;
    function normalizeObjectSchema(schema) {
      const normalizedProperties = {};
      const {
        attribution,
        options,
        requireForUpdates,
        codaType,
        description,
        displayProperty,
        featured,
        featuredProperties,
        id,
        identity,
        idProperty,
        parentIdProperty,
        imageProperty,
        includeUnknownProperties,
        linkProperty,
        primary,
        properties,
        snippetProperty,
        subtitleProperties,
        titleProperty,
        type,
        // eslint-disable-next-line @typescript-eslint/naming-convention
        __packId,
        createdAtProperty,
        createdByProperty,
        modifiedAtProperty,
        modifiedByProperty,
        userEmailProperty,
        userIdProperty,
        groupIdProperty,
        memberGroupIdProperty,
        bodyTextProperty,
        popularityRankProperty,
        versionProperty,
        index,
        ...rest
      } = schema;
      (0, ensure_3.ensureNever)();
      for (const key of Object.keys(properties)) {
        const normalizedKey = normalizeSchemaKey(key);
        const property = properties[key];
        const { displayName, fixedId, fromKey, mutable, originalKey, required } = property;
        if (originalKey) {
          throw new Error("Original key is only for internal use.");
        }
        const normalizedPropertyAttrs = {
          displayName,
          fixedId,
          fromKey: fromKey || (normalizedKey !== key ? key : void 0),
          mutable,
          originalKey: key,
          required
        };
        normalizedProperties[normalizedKey] = Object.assign(normalizeSchema(property), normalizedPropertyAttrs);
      }
      return {
        attribution,
        options,
        requireForUpdates,
        codaType,
        description,
        displayProperty: displayProperty ? normalizeSchemaKey(displayProperty) : void 0,
        featured: featured ? featured.map(normalizeSchemaKey) : void 0,
        featuredProperties: featuredProperties ? featuredProperties.map(normalizeSchemaKey) : void 0,
        id: id ? normalizeSchemaKey(id) : void 0,
        identity,
        idProperty: idProperty ? normalizeSchemaKey(idProperty) : void 0,
        parentIdProperty: parentIdProperty ? normalizeSchemaKey(parentIdProperty) : void 0,
        imageProperty: imageProperty ? normalizeSchemaPropertyIdentifier(imageProperty, normalizedProperties) : void 0,
        includeUnknownProperties,
        linkProperty: linkProperty ? normalizeSchemaPropertyIdentifier(linkProperty, normalizedProperties) : void 0,
        primary: primary ? normalizeSchemaKey(primary) : void 0,
        properties: normalizedProperties,
        snippetProperty: snippetProperty ? normalizeSchemaPropertyIdentifier(snippetProperty, normalizedProperties) : void 0,
        subtitleProperties: subtitleProperties ? subtitleProperties.map((subProp) => normalizeSchemaPropertyIdentifier(subProp, normalizedProperties)) : void 0,
        titleProperty: titleProperty ? normalizeSchemaPropertyIdentifier(titleProperty, normalizedProperties) : void 0,
        createdAtProperty: createdAtProperty ? normalizeSchemaPropertyIdentifier(createdAtProperty, normalizedProperties) : void 0,
        createdByProperty: createdByProperty ? normalizeSchemaPropertyIdentifier(createdByProperty, normalizedProperties) : void 0,
        modifiedAtProperty: modifiedAtProperty ? normalizeSchemaPropertyIdentifier(modifiedAtProperty, normalizedProperties) : void 0,
        modifiedByProperty: modifiedByProperty ? normalizeSchemaPropertyIdentifier(modifiedByProperty, normalizedProperties) : void 0,
        userEmailProperty: userEmailProperty ? normalizeSchemaPropertyIdentifier(userEmailProperty, normalizedProperties) : void 0,
        userIdProperty: userIdProperty ? normalizeSchemaPropertyIdentifier(userIdProperty, normalizedProperties) : void 0,
        groupIdProperty: groupIdProperty ? normalizeSchemaPropertyIdentifier(groupIdProperty, normalizedProperties) : void 0,
        memberGroupIdProperty: memberGroupIdProperty ? normalizeSchemaPropertyIdentifier(memberGroupIdProperty, normalizedProperties) : void 0,
        bodyTextProperty: bodyTextProperty ? normalizeSchemaPropertyIdentifier(bodyTextProperty, normalizedProperties) : void 0,
        popularityRankProperty: popularityRankProperty ? normalizeSchemaPropertyIdentifier(popularityRankProperty, normalizedProperties) : void 0,
        versionProperty: versionProperty ? normalizeSchemaPropertyIdentifier(versionProperty, normalizedProperties) : void 0,
        index: index ? normalizeIndexDefinition(index, normalizedProperties) : void 0,
        type: ValueType49.Object
      };
    }
    __name(normalizeObjectSchema, "normalizeObjectSchema");
    exports2.normalizeObjectSchema = normalizeObjectSchema;
    function makeReferenceSchemaFromObjectSchema(schema, identityName) {
      const { type, id, primary, identity, properties, options, requireForUpdates } = (0, migration_1.objectSchemaHelper)(schema);
      const { mutable } = schema;
      (0, ensure_2.ensureExists)(identity || identityName, "Source schema must have an identity field, or you must provide an identity name for the reference.");
      const validId = (0, ensure_2.ensureExists)(id);
      const referenceProperties = { [validId]: properties[validId] };
      if (primary && primary !== id) {
        (0, ensure_2.ensureExists)(properties[primary], `Display property "${primary}" must refer to a valid property schema.`);
        referenceProperties[primary] = properties[primary];
      }
      const referenceSchema = {
        codaType: ValueHintType7.Reference,
        displayProperty: primary,
        identity: identity || { name: (0, ensure_2.ensureExists)(identityName) },
        idProperty: id,
        mutable,
        options,
        properties: referenceProperties,
        type,
        requireForUpdates
      };
      return makeObjectSchema30(referenceSchema);
    }
    __name(makeReferenceSchemaFromObjectSchema, "makeReferenceSchemaFromObjectSchema");
    exports2.makeReferenceSchemaFromObjectSchema = makeReferenceSchemaFromObjectSchema;
    function withIdentity(schema, identityName) {
      return makeObjectSchema30({
        ...(0, object_utils_1.deepCopy)(schema),
        identity: { name: (0, ensure_4.ensureNonEmptyString)(identityName) }
      });
    }
    __name(withIdentity, "withIdentity");
    exports2.withIdentity = withIdentity;
    function throwOnDynamicSchemaWithJsOptionsFunction(dynamicSchema, parentKey) {
      if (!dynamicSchema) {
        return;
      }
      if (Array.isArray(dynamicSchema)) {
        dynamicSchema.forEach((item) => throwOnDynamicSchemaWithJsOptionsFunction(item));
        return;
      }
      if (typeof dynamicSchema === "object") {
        for (const key of Object.keys(dynamicSchema)) {
          throwOnDynamicSchemaWithJsOptionsFunction(dynamicSchema[key], key);
        }
      }
      if (typeof dynamicSchema === "function" && parentKey === "options") {
        throw new Error('Sync tables with dynamic schemas must use "options: OptionsType.Dynamic" instead of "options: () => {...}');
      }
    }
    __name(throwOnDynamicSchemaWithJsOptionsFunction, "throwOnDynamicSchemaWithJsOptionsFunction");
    exports2.throwOnDynamicSchemaWithJsOptionsFunction = throwOnDynamicSchemaWithJsOptionsFunction;
  }
});

// node_modules/clone/clone.js
var require_clone = __commonJS({
  "node_modules/clone/clone.js"(exports2, module2) {
    init_crypto_shim();
    var clone = function() {
      "use strict";
      function _instanceof(obj, type) {
        return type != null && obj instanceof type;
      }
      __name(_instanceof, "_instanceof");
      var nativeMap;
      try {
        nativeMap = Map;
      } catch (_) {
        nativeMap = /* @__PURE__ */ __name(function() {
        }, "nativeMap");
      }
      var nativeSet;
      try {
        nativeSet = Set;
      } catch (_) {
        nativeSet = /* @__PURE__ */ __name(function() {
        }, "nativeSet");
      }
      var nativePromise;
      try {
        nativePromise = Promise;
      } catch (_) {
        nativePromise = /* @__PURE__ */ __name(function() {
        }, "nativePromise");
      }
      function clone2(parent, circular, depth, prototype, includeNonEnumerable) {
        if (typeof circular === "object") {
          depth = circular.depth;
          prototype = circular.prototype;
          includeNonEnumerable = circular.includeNonEnumerable;
          circular = circular.circular;
        }
        var allParents = [];
        var allChildren = [];
        var useBuffer = typeof Buffer != "undefined";
        if (typeof circular == "undefined")
          circular = true;
        if (typeof depth == "undefined")
          depth = Infinity;
        function _clone(parent2, depth2) {
          if (parent2 === null)
            return null;
          if (depth2 === 0)
            return parent2;
          var child;
          var proto;
          if (typeof parent2 != "object") {
            return parent2;
          }
          if (_instanceof(parent2, nativeMap)) {
            child = new nativeMap();
          } else if (_instanceof(parent2, nativeSet)) {
            child = new nativeSet();
          } else if (_instanceof(parent2, nativePromise)) {
            child = new nativePromise(function(resolve, reject) {
              parent2.then(function(value) {
                resolve(_clone(value, depth2 - 1));
              }, function(err) {
                reject(_clone(err, depth2 - 1));
              });
            });
          } else if (clone2.__isArray(parent2)) {
            child = [];
          } else if (clone2.__isRegExp(parent2)) {
            child = new RegExp(parent2.source, __getRegExpFlags(parent2));
            if (parent2.lastIndex)
              child.lastIndex = parent2.lastIndex;
          } else if (clone2.__isDate(parent2)) {
            child = new Date(parent2.getTime());
          } else if (useBuffer && Buffer.isBuffer(parent2)) {
            if (Buffer.allocUnsafe) {
              child = Buffer.allocUnsafe(parent2.length);
            } else {
              child = new Buffer(parent2.length);
            }
            parent2.copy(child);
            return child;
          } else if (_instanceof(parent2, Error)) {
            child = Object.create(parent2);
          } else {
            if (typeof prototype == "undefined") {
              proto = Object.getPrototypeOf(parent2);
              child = Object.create(proto);
            } else {
              child = Object.create(prototype);
              proto = prototype;
            }
          }
          if (circular) {
            var index = allParents.indexOf(parent2);
            if (index != -1) {
              return allChildren[index];
            }
            allParents.push(parent2);
            allChildren.push(child);
          }
          if (_instanceof(parent2, nativeMap)) {
            parent2.forEach(function(value, key) {
              var keyChild = _clone(key, depth2 - 1);
              var valueChild = _clone(value, depth2 - 1);
              child.set(keyChild, valueChild);
            });
          }
          if (_instanceof(parent2, nativeSet)) {
            parent2.forEach(function(value) {
              var entryChild = _clone(value, depth2 - 1);
              child.add(entryChild);
            });
          }
          for (var i in parent2) {
            var attrs;
            if (proto) {
              attrs = Object.getOwnPropertyDescriptor(proto, i);
            }
            if (attrs && attrs.set == null) {
              continue;
            }
            child[i] = _clone(parent2[i], depth2 - 1);
          }
          if (Object.getOwnPropertySymbols) {
            var symbols = Object.getOwnPropertySymbols(parent2);
            for (var i = 0; i < symbols.length; i++) {
              var symbol = symbols[i];
              var descriptor = Object.getOwnPropertyDescriptor(parent2, symbol);
              if (descriptor && !descriptor.enumerable && !includeNonEnumerable) {
                continue;
              }
              child[symbol] = _clone(parent2[symbol], depth2 - 1);
              if (!descriptor.enumerable) {
                Object.defineProperty(child, symbol, {
                  enumerable: false
                });
              }
            }
          }
          if (includeNonEnumerable) {
            var allPropertyNames = Object.getOwnPropertyNames(parent2);
            for (var i = 0; i < allPropertyNames.length; i++) {
              var propertyName = allPropertyNames[i];
              var descriptor = Object.getOwnPropertyDescriptor(parent2, propertyName);
              if (descriptor && descriptor.enumerable) {
                continue;
              }
              child[propertyName] = _clone(parent2[propertyName], depth2 - 1);
              Object.defineProperty(child, propertyName, {
                enumerable: false
              });
            }
          }
          return child;
        }
        __name(_clone, "_clone");
        return _clone(parent, depth);
      }
      __name(clone2, "clone");
      clone2.clonePrototype = /* @__PURE__ */ __name(function clonePrototype(parent) {
        if (parent === null)
          return null;
        var c = /* @__PURE__ */ __name(function() {
        }, "c");
        c.prototype = parent;
        return new c();
      }, "clonePrototype");
      function __objToStr(o) {
        return Object.prototype.toString.call(o);
      }
      __name(__objToStr, "__objToStr");
      clone2.__objToStr = __objToStr;
      function __isDate(o) {
        return typeof o === "object" && __objToStr(o) === "[object Date]";
      }
      __name(__isDate, "__isDate");
      clone2.__isDate = __isDate;
      function __isArray(o) {
        return typeof o === "object" && __objToStr(o) === "[object Array]";
      }
      __name(__isArray, "__isArray");
      clone2.__isArray = __isArray;
      function __isRegExp(o) {
        return typeof o === "object" && __objToStr(o) === "[object RegExp]";
      }
      __name(__isRegExp, "__isRegExp");
      clone2.__isRegExp = __isRegExp;
      function __getRegExpFlags(re) {
        var flags = "";
        if (re.global)
          flags += "g";
        if (re.ignoreCase)
          flags += "i";
        if (re.multiline)
          flags += "m";
        return flags;
      }
      __name(__getRegExpFlags, "__getRegExpFlags");
      clone2.__getRegExpFlags = __getRegExpFlags;
      return clone2;
    }();
    if (typeof module2 === "object" && module2.exports) {
      module2.exports = clone;
    }
  }
});

// node_modules/es-errors/type.js
var require_type = __commonJS({
  "node_modules/es-errors/type.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = TypeError;
  }
});

// node_modules/object-inspect/util.inspect.js
var require_util_inspect = __commonJS({
  "node_modules/object-inspect/util.inspect.js"(exports2, module2) {
    init_crypto_shim();
    module2.exports = require("util").inspect;
  }
});

// node_modules/object-inspect/index.js
var require_object_inspect = __commonJS({
  "node_modules/object-inspect/index.js"(exports2, module2) {
    init_crypto_shim();
    var hasMap = typeof Map === "function" && Map.prototype;
    var mapSizeDescriptor = Object.getOwnPropertyDescriptor && hasMap ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null;
    var mapSize = hasMap && mapSizeDescriptor && typeof mapSizeDescriptor.get === "function" ? mapSizeDescriptor.get : null;
    var mapForEach = hasMap && Map.prototype.forEach;
    var hasSet = typeof Set === "function" && Set.prototype;
    var setSizeDescriptor = Object.getOwnPropertyDescriptor && hasSet ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null;
    var setSize = hasSet && setSizeDescriptor && typeof setSizeDescriptor.get === "function" ? setSizeDescriptor.get : null;
    var setForEach = hasSet && Set.prototype.forEach;
    var hasWeakMap = typeof WeakMap === "function" && WeakMap.prototype;
    var weakMapHas = hasWeakMap ? WeakMap.prototype.has : null;
    var hasWeakSet = typeof WeakSet === "function" && WeakSet.prototype;
    var weakSetHas = hasWeakSet ? WeakSet.prototype.has : null;
    var hasWeakRef = typeof WeakRef === "function" && WeakRef.prototype;
    var weakRefDeref = hasWeakRef ? WeakRef.prototype.deref : null;
    var booleanValueOf = Boolean.prototype.valueOf;
    var objectToString = Object.prototype.toString;
    var functionToString = Function.prototype.toString;
    var $match = String.prototype.match;
    var $slice = String.prototype.slice;
    var $replace = String.prototype.replace;
    var $toUpperCase = String.prototype.toUpperCase;
    var $toLowerCase = String.prototype.toLowerCase;
    var $test = RegExp.prototype.test;
    var $concat = Array.prototype.concat;
    var $join = Array.prototype.join;
    var $arrSlice = Array.prototype.slice;
    var $floor = Math.floor;
    var bigIntValueOf = typeof BigInt === "function" ? BigInt.prototype.valueOf : null;
    var gOPS = Object.getOwnPropertySymbols;
    var symToString = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? Symbol.prototype.toString : null;
    var hasShammedSymbols = typeof Symbol === "function" && typeof Symbol.iterator === "object";
    var toStringTag = typeof Symbol === "function" && Symbol.toStringTag && (typeof Symbol.toStringTag === hasShammedSymbols ? "object" : "symbol") ? Symbol.toStringTag : null;
    var isEnumerable = Object.prototype.propertyIsEnumerable;
    var gPO = (typeof Reflect === "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function(O) {
      return O.__proto__;
    } : null);
    function addNumericSeparator(num, str) {
      if (num === Infinity || num === -Infinity || num !== num || num && num > -1e3 && num < 1e3 || $test.call(/e/, str)) {
        return str;
      }
      var sepRegex = /[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
      if (typeof num === "number") {
        var int = num < 0 ? -$floor(-num) : $floor(num);
        if (int !== num) {
          var intStr = String(int);
          var dec = $slice.call(str, intStr.length + 1);
          return $replace.call(intStr, sepRegex, "$&_") + "." + $replace.call($replace.call(dec, /([0-9]{3})/g, "$&_"), /_$/, "");
        }
      }
      return $replace.call(str, sepRegex, "$&_");
    }
    __name(addNumericSeparator, "addNumericSeparator");
    var utilInspect = require_util_inspect();
    var inspectCustom = utilInspect.custom;
    var inspectSymbol = isSymbol(inspectCustom) ? inspectCustom : null;
    var quotes = {
      __proto__: null,
      "double": '"',
      single: "'"
    };
    var quoteREs = {
      __proto__: null,
      "double": /(["\\])/g,
      single: /(['\\])/g
    };
    module2.exports = /* @__PURE__ */ __name(function inspect_(obj, options, depth, seen) {
      var opts = options || {};
      if (has(opts, "quoteStyle") && !has(quotes, opts.quoteStyle)) {
        throw new TypeError('option "quoteStyle" must be "single" or "double"');
      }
      if (has(opts, "maxStringLength") && (typeof opts.maxStringLength === "number" ? opts.maxStringLength < 0 && opts.maxStringLength !== Infinity : opts.maxStringLength !== null)) {
        throw new TypeError('option "maxStringLength", if provided, must be a positive integer, Infinity, or `null`');
      }
      var customInspect = has(opts, "customInspect") ? opts.customInspect : true;
      if (typeof customInspect !== "boolean" && customInspect !== "symbol") {
        throw new TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
      }
      if (has(opts, "indent") && opts.indent !== null && opts.indent !== "	" && !(parseInt(opts.indent, 10) === opts.indent && opts.indent > 0)) {
        throw new TypeError('option "indent" must be "\\t", an integer > 0, or `null`');
      }
      if (has(opts, "numericSeparator") && typeof opts.numericSeparator !== "boolean") {
        throw new TypeError('option "numericSeparator", if provided, must be `true` or `false`');
      }
      var numericSeparator = opts.numericSeparator;
      if (typeof obj === "undefined") {
        return "undefined";
      }
      if (obj === null) {
        return "null";
      }
      if (typeof obj === "boolean") {
        return obj ? "true" : "false";
      }
      if (typeof obj === "string") {
        return inspectString(obj, opts);
      }
      if (typeof obj === "number") {
        if (obj === 0) {
          return Infinity / obj > 0 ? "0" : "-0";
        }
        var str = String(obj);
        return numericSeparator ? addNumericSeparator(obj, str) : str;
      }
      if (typeof obj === "bigint") {
        var bigIntStr = String(obj) + "n";
        return numericSeparator ? addNumericSeparator(obj, bigIntStr) : bigIntStr;
      }
      var maxDepth = typeof opts.depth === "undefined" ? 5 : opts.depth;
      if (typeof depth === "undefined") {
        depth = 0;
      }
      if (depth >= maxDepth && maxDepth > 0 && typeof obj === "object") {
        return isArray(obj) ? "[Array]" : "[Object]";
      }
      var indent = getIndent(opts, depth);
      if (typeof seen === "undefined") {
        seen = [];
      } else if (indexOf(seen, obj) >= 0) {
        return "[Circular]";
      }
      function inspect(value, from, noIndent) {
        if (from) {
          seen = $arrSlice.call(seen);
          seen.push(from);
        }
        if (noIndent) {
          var newOpts = {
            depth: opts.depth
          };
          if (has(opts, "quoteStyle")) {
            newOpts.quoteStyle = opts.quoteStyle;
          }
          return inspect_(value, newOpts, depth + 1, seen);
        }
        return inspect_(value, opts, depth + 1, seen);
      }
      __name(inspect, "inspect");
      if (typeof obj === "function" && !isRegExp(obj)) {
        var name = nameOf(obj);
        var keys = arrObjKeys(obj, inspect);
        return "[Function" + (name ? ": " + name : " (anonymous)") + "]" + (keys.length > 0 ? " { " + $join.call(keys, ", ") + " }" : "");
      }
      if (isSymbol(obj)) {
        var symString = hasShammedSymbols ? $replace.call(String(obj), /^(Symbol\(.*\))_[^)]*$/, "$1") : symToString.call(obj);
        return typeof obj === "object" && !hasShammedSymbols ? markBoxed(symString) : symString;
      }
      if (isElement(obj)) {
        var s = "<" + $toLowerCase.call(String(obj.nodeName));
        var attrs = obj.attributes || [];
        for (var i = 0; i < attrs.length; i++) {
          s += " " + attrs[i].name + "=" + wrapQuotes(quote(attrs[i].value), "double", opts);
        }
        s += ">";
        if (obj.childNodes && obj.childNodes.length) {
          s += "...";
        }
        s += "</" + $toLowerCase.call(String(obj.nodeName)) + ">";
        return s;
      }
      if (isArray(obj)) {
        if (obj.length === 0) {
          return "[]";
        }
        var xs = arrObjKeys(obj, inspect);
        if (indent && !singleLineValues(xs)) {
          return "[" + indentedJoin(xs, indent) + "]";
        }
        return "[ " + $join.call(xs, ", ") + " ]";
      }
      if (isError(obj)) {
        var parts = arrObjKeys(obj, inspect);
        if (!("cause" in Error.prototype) && "cause" in obj && !isEnumerable.call(obj, "cause")) {
          return "{ [" + String(obj) + "] " + $join.call($concat.call("[cause]: " + inspect(obj.cause), parts), ", ") + " }";
        }
        if (parts.length === 0) {
          return "[" + String(obj) + "]";
        }
        return "{ [" + String(obj) + "] " + $join.call(parts, ", ") + " }";
      }
      if (typeof obj === "object" && customInspect) {
        if (inspectSymbol && typeof obj[inspectSymbol] === "function" && utilInspect) {
          return utilInspect(obj, { depth: maxDepth - depth });
        } else if (customInspect !== "symbol" && typeof obj.inspect === "function") {
          return obj.inspect();
        }
      }
      if (isMap(obj)) {
        var mapParts = [];
        if (mapForEach) {
          mapForEach.call(obj, function(value, key) {
            mapParts.push(inspect(key, obj, true) + " => " + inspect(value, obj));
          });
        }
        return collectionOf("Map", mapSize.call(obj), mapParts, indent);
      }
      if (isSet(obj)) {
        var setParts = [];
        if (setForEach) {
          setForEach.call(obj, function(value) {
            setParts.push(inspect(value, obj));
          });
        }
        return collectionOf("Set", setSize.call(obj), setParts, indent);
      }
      if (isWeakMap(obj)) {
        return weakCollectionOf("WeakMap");
      }
      if (isWeakSet(obj)) {
        return weakCollectionOf("WeakSet");
      }
      if (isWeakRef(obj)) {
        return weakCollectionOf("WeakRef");
      }
      if (isNumber(obj)) {
        return markBoxed(inspect(Number(obj)));
      }
      if (isBigInt(obj)) {
        return markBoxed(inspect(bigIntValueOf.call(obj)));
      }
      if (isBoolean(obj)) {
        return markBoxed(booleanValueOf.call(obj));
      }
      if (isString(obj)) {
        return markBoxed(inspect(String(obj)));
      }
      if (typeof window !== "undefined" && obj === window) {
        return "{ [object Window] }";
      }
      if (typeof globalThis !== "undefined" && obj === globalThis || typeof global !== "undefined" && obj === global) {
        return "{ [object globalThis] }";
      }
      if (!isDate(obj) && !isRegExp(obj)) {
        var ys = arrObjKeys(obj, inspect);
        var isPlainObject = gPO ? gPO(obj) === Object.prototype : obj instanceof Object || obj.constructor === Object;
        var protoTag = obj instanceof Object ? "" : "null prototype";
        var stringTag = !isPlainObject && toStringTag && Object(obj) === obj && toStringTag in obj ? $slice.call(toStr(obj), 8, -1) : protoTag ? "Object" : "";
        var constructorTag = isPlainObject || typeof obj.constructor !== "function" ? "" : obj.constructor.name ? obj.constructor.name + " " : "";
        var tag = constructorTag + (stringTag || protoTag ? "[" + $join.call($concat.call([], stringTag || [], protoTag || []), ": ") + "] " : "");
        if (ys.length === 0) {
          return tag + "{}";
        }
        if (indent) {
          return tag + "{" + indentedJoin(ys, indent) + "}";
        }
        return tag + "{ " + $join.call(ys, ", ") + " }";
      }
      return String(obj);
    }, "inspect_");
    function wrapQuotes(s, defaultStyle, opts) {
      var style = opts.quoteStyle || defaultStyle;
      var quoteChar = quotes[style];
      return quoteChar + s + quoteChar;
    }
    __name(wrapQuotes, "wrapQuotes");
    function quote(s) {
      return $replace.call(String(s), /"/g, "&quot;");
    }
    __name(quote, "quote");
    function isArray(obj) {
      return toStr(obj) === "[object Array]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isArray, "isArray");
    function isDate(obj) {
      return toStr(obj) === "[object Date]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isDate, "isDate");
    function isRegExp(obj) {
      return toStr(obj) === "[object RegExp]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isRegExp, "isRegExp");
    function isError(obj) {
      return toStr(obj) === "[object Error]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isError, "isError");
    function isString(obj) {
      return toStr(obj) === "[object String]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isString, "isString");
    function isNumber(obj) {
      return toStr(obj) === "[object Number]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isNumber, "isNumber");
    function isBoolean(obj) {
      return toStr(obj) === "[object Boolean]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isBoolean, "isBoolean");
    function isSymbol(obj) {
      if (hasShammedSymbols) {
        return obj && typeof obj === "object" && obj instanceof Symbol;
      }
      if (typeof obj === "symbol") {
        return true;
      }
      if (!obj || typeof obj !== "object" || !symToString) {
        return false;
      }
      try {
        symToString.call(obj);
        return true;
      } catch (e) {
      }
      return false;
    }
    __name(isSymbol, "isSymbol");
    function isBigInt(obj) {
      if (!obj || typeof obj !== "object" || !bigIntValueOf) {
        return false;
      }
      try {
        bigIntValueOf.call(obj);
        return true;
      } catch (e) {
      }
      return false;
    }
    __name(isBigInt, "isBigInt");
    var hasOwn = Object.prototype.hasOwnProperty || function(key) {
      return key in this;
    };
    function has(obj, key) {
      return hasOwn.call(obj, key);
    }
    __name(has, "has");
    function toStr(obj) {
      return objectToString.call(obj);
    }
    __name(toStr, "toStr");
    function nameOf(f) {
      if (f.name) {
        return f.name;
      }
      var m = $match.call(functionToString.call(f), /^function\s*([\w$]+)/);
      if (m) {
        return m[1];
      }
      return null;
    }
    __name(nameOf, "nameOf");
    function indexOf(xs, x) {
      if (xs.indexOf) {
        return xs.indexOf(x);
      }
      for (var i = 0, l = xs.length; i < l; i++) {
        if (xs[i] === x) {
          return i;
        }
      }
      return -1;
    }
    __name(indexOf, "indexOf");
    function isMap(x) {
      if (!mapSize || !x || typeof x !== "object") {
        return false;
      }
      try {
        mapSize.call(x);
        try {
          setSize.call(x);
        } catch (s) {
          return true;
        }
        return x instanceof Map;
      } catch (e) {
      }
      return false;
    }
    __name(isMap, "isMap");
    function isWeakMap(x) {
      if (!weakMapHas || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakMapHas.call(x, weakMapHas);
        try {
          weakSetHas.call(x, weakSetHas);
        } catch (s) {
          return true;
        }
        return x instanceof WeakMap;
      } catch (e) {
      }
      return false;
    }
    __name(isWeakMap, "isWeakMap");
    function isWeakRef(x) {
      if (!weakRefDeref || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakRefDeref.call(x);
        return true;
      } catch (e) {
      }
      return false;
    }
    __name(isWeakRef, "isWeakRef");
    function isSet(x) {
      if (!setSize || !x || typeof x !== "object") {
        return false;
      }
      try {
        setSize.call(x);
        try {
          mapSize.call(x);
        } catch (m) {
          return true;
        }
        return x instanceof Set;
      } catch (e) {
      }
      return false;
    }
    __name(isSet, "isSet");
    function isWeakSet(x) {
      if (!weakSetHas || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakSetHas.call(x, weakSetHas);
        try {
          weakMapHas.call(x, weakMapHas);
        } catch (s) {
          return true;
        }
        return x instanceof WeakSet;
      } catch (e) {
      }
      return false;
    }
    __name(isWeakSet, "isWeakSet");
    function isElement(x) {
      if (!x || typeof x !== "object") {
        return false;
      }
      if (typeof HTMLElement !== "undefined" && x instanceof HTMLElement) {
        return true;
      }
      return typeof x.nodeName === "string" && typeof x.getAttribute === "function";
    }
    __name(isElement, "isElement");
    function inspectString(str, opts) {
      if (str.length > opts.maxStringLength) {
        var remaining = str.length - opts.maxStringLength;
        var trailer = "... " + remaining + " more character" + (remaining > 1 ? "s" : "");
        return inspectString($slice.call(str, 0, opts.maxStringLength), opts) + trailer;
      }
      var quoteRE = quoteREs[opts.quoteStyle || "single"];
      quoteRE.lastIndex = 0;
      var s = $replace.call($replace.call(str, quoteRE, "\\$1"), /[\x00-\x1f]/g, lowbyte);
      return wrapQuotes(s, "single", opts);
    }
    __name(inspectString, "inspectString");
    function lowbyte(c) {
      var n = c.charCodeAt(0);
      var x = {
        8: "b",
        9: "t",
        10: "n",
        12: "f",
        13: "r"
      }[n];
      if (x) {
        return "\\" + x;
      }
      return "\\x" + (n < 16 ? "0" : "") + $toUpperCase.call(n.toString(16));
    }
    __name(lowbyte, "lowbyte");
    function markBoxed(str) {
      return "Object(" + str + ")";
    }
    __name(markBoxed, "markBoxed");
    function weakCollectionOf(type) {
      return type + " { ? }";
    }
    __name(weakCollectionOf, "weakCollectionOf");
    function collectionOf(type, size, entries, indent) {
      var joinedEntries = indent ? indentedJoin(entries, indent) : $join.call(entries, ", ");
      return type + " (" + size + ") {" + joinedEntries + "}";
    }
    __name(collectionOf, "collectionOf");
    function singleLineValues(xs) {
      for (var i = 0; i < xs.length; i++) {
        if (indexOf(xs[i], "\n") >= 0) {
          return false;
        }
      }
      return true;
    }
    __name(singleLineValues, "singleLineValues");
    function getIndent(opts, depth) {
      var baseIndent;
      if (opts.indent === "	") {
        baseIndent = "	";
      } else if (typeof opts.indent === "number" && opts.indent > 0) {
        baseIndent = $join.call(Array(opts.indent + 1), " ");
      } else {
        return null;
      }
      return {
        base: baseIndent,
        prev: $join.call(Array(depth + 1), baseIndent)
      };
    }
    __name(getIndent, "getIndent");
    function indentedJoin(xs, indent) {
      if (xs.length === 0) {
        return "";
      }
      var lineJoiner = "\n" + indent.prev + indent.base;
      return lineJoiner + $join.call(xs, "," + lineJoiner) + "\n" + indent.prev;
    }
    __name(indentedJoin, "indentedJoin");
    function arrObjKeys(obj, inspect) {
      var isArr = isArray(obj);
      var xs = [];
      if (isArr) {
        xs.length = obj.length;
        for (var i = 0; i < obj.length; i++) {
          xs[i] = has(obj, i) ? inspect(obj[i], obj) : "";
        }
      }
      var syms = typeof gOPS === "function" ? gOPS(obj) : [];
      var symMap;
      if (hasShammedSymbols) {
        symMap = {};
        for (var k = 0; k < syms.length; k++) {
          symMap["$" + syms[k]] = syms[k];
        }
      }
      for (var key in obj) {
        if (!has(obj, key)) {
          continue;
        }
        if (isArr && String(Number(key)) === key && key < obj.length) {
          continue;
        }
        if (hasShammedSymbols && symMap["$" + key] instanceof Symbol) {
          continue;
        } else if ($test.call(/[^\w$]/, key)) {
          xs.push(inspect(key, obj) + ": " + inspect(obj[key], obj));
        } else {
          xs.push(key + ": " + inspect(obj[key], obj));
        }
      }
      if (typeof gOPS === "function") {
        for (var j = 0; j < syms.length; j++) {
          if (isEnumerable.call(obj, syms[j])) {
            xs.push("[" + inspect(syms[j]) + "]: " + inspect(obj[syms[j]], obj));
          }
        }
      }
      return xs;
    }
    __name(arrObjKeys, "arrObjKeys");
  }
});

// node_modules/side-channel-list/index.js
var require_side_channel_list = __commonJS({
  "node_modules/side-channel-list/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var inspect = require_object_inspect();
    var $TypeError = require_type();
    var listGetNode = /* @__PURE__ */ __name(function(list, key, isDelete) {
      var prev = list;
      var curr;
      for (; (curr = prev.next) != null; prev = curr) {
        if (curr.key === key) {
          prev.next = curr.next;
          if (!isDelete) {
            curr.next = /** @type {NonNullable<typeof list.next>} */
            list.next;
            list.next = curr;
          }
          return curr;
        }
      }
    }, "listGetNode");
    var listGet = /* @__PURE__ */ __name(function(objects, key) {
      if (!objects) {
        return void 0;
      }
      var node = listGetNode(objects, key);
      return node && node.value;
    }, "listGet");
    var listSet = /* @__PURE__ */ __name(function(objects, key, value) {
      var node = listGetNode(objects, key);
      if (node) {
        node.value = value;
      } else {
        objects.next = /** @type {import('./list.d.ts').ListNode<typeof value, typeof key>} */
        {
          // eslint-disable-line no-param-reassign, no-extra-parens
          key,
          next: objects.next,
          value
        };
      }
    }, "listSet");
    var listHas = /* @__PURE__ */ __name(function(objects, key) {
      if (!objects) {
        return false;
      }
      return !!listGetNode(objects, key);
    }, "listHas");
    var listDelete = /* @__PURE__ */ __name(function(objects, key) {
      if (objects) {
        return listGetNode(objects, key, true);
      }
    }, "listDelete");
    module2.exports = /* @__PURE__ */ __name(function getSideChannelList() {
      var $o;
      var channel = {
        assert: function(key) {
          if (!channel.has(key)) {
            throw new $TypeError("Side channel does not contain " + inspect(key));
          }
        },
        "delete": function(key) {
          var root = $o && $o.next;
          var deletedNode = listDelete($o, key);
          if (deletedNode && root && root === deletedNode) {
            $o = void 0;
          }
          return !!deletedNode;
        },
        get: function(key) {
          return listGet($o, key);
        },
        has: function(key) {
          return listHas($o, key);
        },
        set: function(key, value) {
          if (!$o) {
            $o = {
              next: void 0
            };
          }
          listSet(
            /** @type {NonNullable<typeof $o>} */
            $o,
            key,
            value
          );
        }
      };
      return channel;
    }, "getSideChannelList");
  }
});

// node_modules/es-object-atoms/index.js
var require_es_object_atoms = __commonJS({
  "node_modules/es-object-atoms/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Object;
  }
});

// node_modules/es-errors/index.js
var require_es_errors = __commonJS({
  "node_modules/es-errors/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Error;
  }
});

// node_modules/es-errors/eval.js
var require_eval = __commonJS({
  "node_modules/es-errors/eval.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = EvalError;
  }
});

// node_modules/es-errors/range.js
var require_range = __commonJS({
  "node_modules/es-errors/range.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = RangeError;
  }
});

// node_modules/es-errors/ref.js
var require_ref = __commonJS({
  "node_modules/es-errors/ref.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = ReferenceError;
  }
});

// node_modules/es-errors/syntax.js
var require_syntax = __commonJS({
  "node_modules/es-errors/syntax.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = SyntaxError;
  }
});

// node_modules/es-errors/uri.js
var require_uri = __commonJS({
  "node_modules/es-errors/uri.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = URIError;
  }
});

// node_modules/math-intrinsics/abs.js
var require_abs = __commonJS({
  "node_modules/math-intrinsics/abs.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Math.abs;
  }
});

// node_modules/math-intrinsics/floor.js
var require_floor = __commonJS({
  "node_modules/math-intrinsics/floor.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Math.floor;
  }
});

// node_modules/math-intrinsics/max.js
var require_max = __commonJS({
  "node_modules/math-intrinsics/max.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Math.max;
  }
});

// node_modules/math-intrinsics/min.js
var require_min = __commonJS({
  "node_modules/math-intrinsics/min.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Math.min;
  }
});

// node_modules/math-intrinsics/pow.js
var require_pow = __commonJS({
  "node_modules/math-intrinsics/pow.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Math.pow;
  }
});

// node_modules/gopd/gOPD.js
var require_gOPD = __commonJS({
  "node_modules/gopd/gOPD.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Object.getOwnPropertyDescriptor;
  }
});

// node_modules/gopd/index.js
var require_gopd = __commonJS({
  "node_modules/gopd/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $gOPD = require_gOPD();
    if ($gOPD) {
      try {
        $gOPD([], "length");
      } catch (e) {
        $gOPD = null;
      }
    }
    module2.exports = $gOPD;
  }
});

// node_modules/es-define-property/index.js
var require_es_define_property = __commonJS({
  "node_modules/es-define-property/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $defineProperty = Object.defineProperty || false;
    if ($defineProperty) {
      try {
        $defineProperty({}, "a", { value: 1 });
      } catch (e) {
        $defineProperty = false;
      }
    }
    module2.exports = $defineProperty;
  }
});

// node_modules/has-symbols/shams.js
var require_shams = __commonJS({
  "node_modules/has-symbols/shams.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = /* @__PURE__ */ __name(function hasSymbols() {
      if (typeof Symbol !== "function" || typeof Object.getOwnPropertySymbols !== "function") {
        return false;
      }
      if (typeof Symbol.iterator === "symbol") {
        return true;
      }
      var obj = {};
      var sym = Symbol("test");
      var symObj = Object(sym);
      if (typeof sym === "string") {
        return false;
      }
      if (Object.prototype.toString.call(sym) !== "[object Symbol]") {
        return false;
      }
      if (Object.prototype.toString.call(symObj) !== "[object Symbol]") {
        return false;
      }
      var symVal = 42;
      obj[sym] = symVal;
      for (var _ in obj) {
        return false;
      }
      if (typeof Object.keys === "function" && Object.keys(obj).length !== 0) {
        return false;
      }
      if (typeof Object.getOwnPropertyNames === "function" && Object.getOwnPropertyNames(obj).length !== 0) {
        return false;
      }
      var syms = Object.getOwnPropertySymbols(obj);
      if (syms.length !== 1 || syms[0] !== sym) {
        return false;
      }
      if (!Object.prototype.propertyIsEnumerable.call(obj, sym)) {
        return false;
      }
      if (typeof Object.getOwnPropertyDescriptor === "function") {
        var descriptor = (
          /** @type {PropertyDescriptor} */
          Object.getOwnPropertyDescriptor(obj, sym)
        );
        if (descriptor.value !== symVal || descriptor.enumerable !== true) {
          return false;
        }
      }
      return true;
    }, "hasSymbols");
  }
});

// node_modules/has-symbols/index.js
var require_has_symbols = __commonJS({
  "node_modules/has-symbols/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var origSymbol = typeof Symbol !== "undefined" && Symbol;
    var hasSymbolSham = require_shams();
    module2.exports = /* @__PURE__ */ __name(function hasNativeSymbols() {
      if (typeof origSymbol !== "function") {
        return false;
      }
      if (typeof Symbol !== "function") {
        return false;
      }
      if (typeof origSymbol("foo") !== "symbol") {
        return false;
      }
      if (typeof Symbol("bar") !== "symbol") {
        return false;
      }
      return hasSymbolSham();
    }, "hasNativeSymbols");
  }
});

// node_modules/function-bind/implementation.js
var require_implementation = __commonJS({
  "node_modules/function-bind/implementation.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var ERROR_MESSAGE = "Function.prototype.bind called on incompatible ";
    var toStr = Object.prototype.toString;
    var max = Math.max;
    var funcType = "[object Function]";
    var concatty = /* @__PURE__ */ __name(function concatty2(a, b) {
      var arr = [];
      for (var i = 0; i < a.length; i += 1) {
        arr[i] = a[i];
      }
      for (var j = 0; j < b.length; j += 1) {
        arr[j + a.length] = b[j];
      }
      return arr;
    }, "concatty");
    var slicy = /* @__PURE__ */ __name(function slicy2(arrLike, offset) {
      var arr = [];
      for (var i = offset || 0, j = 0; i < arrLike.length; i += 1, j += 1) {
        arr[j] = arrLike[i];
      }
      return arr;
    }, "slicy");
    var joiny = /* @__PURE__ */ __name(function(arr, joiner) {
      var str = "";
      for (var i = 0; i < arr.length; i += 1) {
        str += arr[i];
        if (i + 1 < arr.length) {
          str += joiner;
        }
      }
      return str;
    }, "joiny");
    module2.exports = /* @__PURE__ */ __name(function bind(that) {
      var target = this;
      if (typeof target !== "function" || toStr.apply(target) !== funcType) {
        throw new TypeError(ERROR_MESSAGE + target);
      }
      var args = slicy(arguments, 1);
      var bound;
      var binder = /* @__PURE__ */ __name(function() {
        if (this instanceof bound) {
          var result = target.apply(
            this,
            concatty(args, arguments)
          );
          if (Object(result) === result) {
            return result;
          }
          return this;
        }
        return target.apply(
          that,
          concatty(args, arguments)
        );
      }, "binder");
      var boundLength = max(0, target.length - args.length);
      var boundArgs = [];
      for (var i = 0; i < boundLength; i++) {
        boundArgs[i] = "$" + i;
      }
      bound = Function("binder", "return function (" + joiny(boundArgs, ",") + "){ return binder.apply(this,arguments); }")(binder);
      if (target.prototype) {
        var Empty = /* @__PURE__ */ __name(function Empty2() {
        }, "Empty");
        Empty.prototype = target.prototype;
        bound.prototype = new Empty();
        Empty.prototype = null;
      }
      return bound;
    }, "bind");
  }
});

// node_modules/function-bind/index.js
var require_function_bind = __commonJS({
  "node_modules/function-bind/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var implementation = require_implementation();
    module2.exports = Function.prototype.bind || implementation;
  }
});

// node_modules/call-bind-apply-helpers/functionCall.js
var require_functionCall = __commonJS({
  "node_modules/call-bind-apply-helpers/functionCall.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Function.prototype.call;
  }
});

// node_modules/call-bind-apply-helpers/functionApply.js
var require_functionApply = __commonJS({
  "node_modules/call-bind-apply-helpers/functionApply.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Function.prototype.apply;
  }
});

// node_modules/call-bind-apply-helpers/reflectApply.js
var require_reflectApply = __commonJS({
  "node_modules/call-bind-apply-helpers/reflectApply.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = typeof Reflect !== "undefined" && Reflect && Reflect.apply;
  }
});

// node_modules/call-bind-apply-helpers/actualApply.js
var require_actualApply = __commonJS({
  "node_modules/call-bind-apply-helpers/actualApply.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var bind = require_function_bind();
    var $apply = require_functionApply();
    var $call = require_functionCall();
    var $reflectApply = require_reflectApply();
    module2.exports = $reflectApply || bind.call($call, $apply);
  }
});

// node_modules/call-bind-apply-helpers/index.js
var require_call_bind_apply_helpers = __commonJS({
  "node_modules/call-bind-apply-helpers/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var bind = require_function_bind();
    var $TypeError = require_type();
    var $call = require_functionCall();
    var $actualApply = require_actualApply();
    module2.exports = /* @__PURE__ */ __name(function callBindBasic(args) {
      if (args.length < 1 || typeof args[0] !== "function") {
        throw new $TypeError("a function is required");
      }
      return $actualApply(bind, $call, args);
    }, "callBindBasic");
  }
});

// node_modules/dunder-proto/get.js
var require_get = __commonJS({
  "node_modules/dunder-proto/get.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var callBind = require_call_bind_apply_helpers();
    var gOPD = require_gopd();
    var hasProtoAccessor;
    try {
      hasProtoAccessor = /** @type {{ __proto__?: typeof Array.prototype }} */
      [].__proto__ === Array.prototype;
    } catch (e) {
      if (!e || typeof e !== "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") {
        throw e;
      }
    }
    var desc = !!hasProtoAccessor && gOPD && gOPD(
      Object.prototype,
      /** @type {keyof typeof Object.prototype} */
      "__proto__"
    );
    var $Object = Object;
    var $getPrototypeOf = $Object.getPrototypeOf;
    module2.exports = desc && typeof desc.get === "function" ? callBind([desc.get]) : typeof $getPrototypeOf === "function" ? (
      /** @type {import('./get')} */
      /* @__PURE__ */ __name(function getDunder(value) {
        return $getPrototypeOf(value == null ? value : $Object(value));
      }, "getDunder")
    ) : false;
  }
});

// node_modules/hasown/index.js
var require_hasown = __commonJS({
  "node_modules/hasown/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var call = Function.prototype.call;
    var $hasOwn = Object.prototype.hasOwnProperty;
    var bind = require_function_bind();
    module2.exports = bind.call(call, $hasOwn);
  }
});

// node_modules/get-intrinsic/index.js
var require_get_intrinsic = __commonJS({
  "node_modules/get-intrinsic/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var undefined2;
    var $Object = require_es_object_atoms();
    var $Error = require_es_errors();
    var $EvalError = require_eval();
    var $RangeError = require_range();
    var $ReferenceError = require_ref();
    var $SyntaxError = require_syntax();
    var $TypeError = require_type();
    var $URIError = require_uri();
    var abs = require_abs();
    var floor = require_floor();
    var max = require_max();
    var min = require_min();
    var pow = require_pow();
    var $Function = Function;
    var getEvalledConstructor = /* @__PURE__ */ __name(function(expressionSyntax) {
      try {
        return $Function('"use strict"; return (' + expressionSyntax + ").constructor;")();
      } catch (e) {
      }
    }, "getEvalledConstructor");
    var $gOPD = require_gopd();
    var $defineProperty = require_es_define_property();
    var throwTypeError = /* @__PURE__ */ __name(function() {
      throw new $TypeError();
    }, "throwTypeError");
    var ThrowTypeError = $gOPD ? function() {
      try {
        arguments.callee;
        return throwTypeError;
      } catch (calleeThrows) {
        try {
          return $gOPD(arguments, "callee").get;
        } catch (gOPDthrows) {
          return throwTypeError;
        }
      }
    }() : throwTypeError;
    var hasSymbols = require_has_symbols()();
    var getDunderProto = require_get();
    var getProto = typeof Reflect === "function" && Reflect.getPrototypeOf || $Object.getPrototypeOf || getDunderProto;
    var $apply = require_functionApply();
    var $call = require_functionCall();
    var needsEval = {};
    var TypedArray = typeof Uint8Array === "undefined" || !getProto ? undefined2 : getProto(Uint8Array);
    var INTRINSICS = {
      __proto__: null,
      "%AggregateError%": typeof AggregateError === "undefined" ? undefined2 : AggregateError,
      "%Array%": Array,
      "%ArrayBuffer%": typeof ArrayBuffer === "undefined" ? undefined2 : ArrayBuffer,
      "%ArrayIteratorPrototype%": hasSymbols && getProto ? getProto([][Symbol.iterator]()) : undefined2,
      "%AsyncFromSyncIteratorPrototype%": undefined2,
      "%AsyncFunction%": needsEval,
      "%AsyncGenerator%": needsEval,
      "%AsyncGeneratorFunction%": needsEval,
      "%AsyncIteratorPrototype%": needsEval,
      "%Atomics%": typeof Atomics === "undefined" ? undefined2 : Atomics,
      "%BigInt%": typeof BigInt === "undefined" ? undefined2 : BigInt,
      "%BigInt64Array%": typeof BigInt64Array === "undefined" ? undefined2 : BigInt64Array,
      "%BigUint64Array%": typeof BigUint64Array === "undefined" ? undefined2 : BigUint64Array,
      "%Boolean%": Boolean,
      "%DataView%": typeof DataView === "undefined" ? undefined2 : DataView,
      "%Date%": Date,
      "%decodeURI%": decodeURI,
      "%decodeURIComponent%": decodeURIComponent,
      "%encodeURI%": encodeURI,
      "%encodeURIComponent%": encodeURIComponent,
      "%Error%": $Error,
      "%eval%": eval,
      // eslint-disable-line no-eval
      "%EvalError%": $EvalError,
      "%Float32Array%": typeof Float32Array === "undefined" ? undefined2 : Float32Array,
      "%Float64Array%": typeof Float64Array === "undefined" ? undefined2 : Float64Array,
      "%FinalizationRegistry%": typeof FinalizationRegistry === "undefined" ? undefined2 : FinalizationRegistry,
      "%Function%": $Function,
      "%GeneratorFunction%": needsEval,
      "%Int8Array%": typeof Int8Array === "undefined" ? undefined2 : Int8Array,
      "%Int16Array%": typeof Int16Array === "undefined" ? undefined2 : Int16Array,
      "%Int32Array%": typeof Int32Array === "undefined" ? undefined2 : Int32Array,
      "%isFinite%": isFinite,
      "%isNaN%": isNaN,
      "%IteratorPrototype%": hasSymbols && getProto ? getProto(getProto([][Symbol.iterator]())) : undefined2,
      "%JSON%": typeof JSON === "object" ? JSON : undefined2,
      "%Map%": typeof Map === "undefined" ? undefined2 : Map,
      "%MapIteratorPrototype%": typeof Map === "undefined" || !hasSymbols || !getProto ? undefined2 : getProto((/* @__PURE__ */ new Map())[Symbol.iterator]()),
      "%Math%": Math,
      "%Number%": Number,
      "%Object%": $Object,
      "%Object.getOwnPropertyDescriptor%": $gOPD,
      "%parseFloat%": parseFloat,
      "%parseInt%": parseInt,
      "%Promise%": typeof Promise === "undefined" ? undefined2 : Promise,
      "%Proxy%": typeof Proxy === "undefined" ? undefined2 : Proxy,
      "%RangeError%": $RangeError,
      "%ReferenceError%": $ReferenceError,
      "%Reflect%": typeof Reflect === "undefined" ? undefined2 : Reflect,
      "%RegExp%": RegExp,
      "%Set%": typeof Set === "undefined" ? undefined2 : Set,
      "%SetIteratorPrototype%": typeof Set === "undefined" || !hasSymbols || !getProto ? undefined2 : getProto((/* @__PURE__ */ new Set())[Symbol.iterator]()),
      "%SharedArrayBuffer%": typeof SharedArrayBuffer === "undefined" ? undefined2 : SharedArrayBuffer,
      "%String%": String,
      "%StringIteratorPrototype%": hasSymbols && getProto ? getProto(""[Symbol.iterator]()) : undefined2,
      "%Symbol%": hasSymbols ? Symbol : undefined2,
      "%SyntaxError%": $SyntaxError,
      "%ThrowTypeError%": ThrowTypeError,
      "%TypedArray%": TypedArray,
      "%TypeError%": $TypeError,
      "%Uint8Array%": typeof Uint8Array === "undefined" ? undefined2 : Uint8Array,
      "%Uint8ClampedArray%": typeof Uint8ClampedArray === "undefined" ? undefined2 : Uint8ClampedArray,
      "%Uint16Array%": typeof Uint16Array === "undefined" ? undefined2 : Uint16Array,
      "%Uint32Array%": typeof Uint32Array === "undefined" ? undefined2 : Uint32Array,
      "%URIError%": $URIError,
      "%WeakMap%": typeof WeakMap === "undefined" ? undefined2 : WeakMap,
      "%WeakRef%": typeof WeakRef === "undefined" ? undefined2 : WeakRef,
      "%WeakSet%": typeof WeakSet === "undefined" ? undefined2 : WeakSet,
      "%Function.prototype.call%": $call,
      "%Function.prototype.apply%": $apply,
      "%Object.defineProperty%": $defineProperty,
      "%Math.abs%": abs,
      "%Math.floor%": floor,
      "%Math.max%": max,
      "%Math.min%": min,
      "%Math.pow%": pow
    };
    if (getProto) {
      try {
        null.error;
      } catch (e) {
        errorProto = getProto(getProto(e));
        INTRINSICS["%Error.prototype%"] = errorProto;
      }
    }
    var errorProto;
    var doEval = /* @__PURE__ */ __name(function doEval2(name) {
      var value;
      if (name === "%AsyncFunction%") {
        value = getEvalledConstructor("async function () {}");
      } else if (name === "%GeneratorFunction%") {
        value = getEvalledConstructor("function* () {}");
      } else if (name === "%AsyncGeneratorFunction%") {
        value = getEvalledConstructor("async function* () {}");
      } else if (name === "%AsyncGenerator%") {
        var fn = doEval2("%AsyncGeneratorFunction%");
        if (fn) {
          value = fn.prototype;
        }
      } else if (name === "%AsyncIteratorPrototype%") {
        var gen = doEval2("%AsyncGenerator%");
        if (gen && getProto) {
          value = getProto(gen.prototype);
        }
      }
      INTRINSICS[name] = value;
      return value;
    }, "doEval");
    var LEGACY_ALIASES = {
      __proto__: null,
      "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
      "%ArrayPrototype%": ["Array", "prototype"],
      "%ArrayProto_entries%": ["Array", "prototype", "entries"],
      "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
      "%ArrayProto_keys%": ["Array", "prototype", "keys"],
      "%ArrayProto_values%": ["Array", "prototype", "values"],
      "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
      "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
      "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
      "%BooleanPrototype%": ["Boolean", "prototype"],
      "%DataViewPrototype%": ["DataView", "prototype"],
      "%DatePrototype%": ["Date", "prototype"],
      "%ErrorPrototype%": ["Error", "prototype"],
      "%EvalErrorPrototype%": ["EvalError", "prototype"],
      "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
      "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
      "%FunctionPrototype%": ["Function", "prototype"],
      "%Generator%": ["GeneratorFunction", "prototype"],
      "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
      "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
      "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
      "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
      "%JSONParse%": ["JSON", "parse"],
      "%JSONStringify%": ["JSON", "stringify"],
      "%MapPrototype%": ["Map", "prototype"],
      "%NumberPrototype%": ["Number", "prototype"],
      "%ObjectPrototype%": ["Object", "prototype"],
      "%ObjProto_toString%": ["Object", "prototype", "toString"],
      "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
      "%PromisePrototype%": ["Promise", "prototype"],
      "%PromiseProto_then%": ["Promise", "prototype", "then"],
      "%Promise_all%": ["Promise", "all"],
      "%Promise_reject%": ["Promise", "reject"],
      "%Promise_resolve%": ["Promise", "resolve"],
      "%RangeErrorPrototype%": ["RangeError", "prototype"],
      "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
      "%RegExpPrototype%": ["RegExp", "prototype"],
      "%SetPrototype%": ["Set", "prototype"],
      "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
      "%StringPrototype%": ["String", "prototype"],
      "%SymbolPrototype%": ["Symbol", "prototype"],
      "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
      "%TypedArrayPrototype%": ["TypedArray", "prototype"],
      "%TypeErrorPrototype%": ["TypeError", "prototype"],
      "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
      "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
      "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
      "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
      "%URIErrorPrototype%": ["URIError", "prototype"],
      "%WeakMapPrototype%": ["WeakMap", "prototype"],
      "%WeakSetPrototype%": ["WeakSet", "prototype"]
    };
    var bind = require_function_bind();
    var hasOwn = require_hasown();
    var $concat = bind.call($call, Array.prototype.concat);
    var $spliceApply = bind.call($apply, Array.prototype.splice);
    var $replace = bind.call($call, String.prototype.replace);
    var $strSlice = bind.call($call, String.prototype.slice);
    var $exec = bind.call($call, RegExp.prototype.exec);
    var rePropName = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g;
    var reEscapeChar = /\\(\\)?/g;
    var stringToPath = /* @__PURE__ */ __name(function stringToPath2(string) {
      var first = $strSlice(string, 0, 1);
      var last = $strSlice(string, -1);
      if (first === "%" && last !== "%") {
        throw new $SyntaxError("invalid intrinsic syntax, expected closing `%`");
      } else if (last === "%" && first !== "%") {
        throw new $SyntaxError("invalid intrinsic syntax, expected opening `%`");
      }
      var result = [];
      $replace(string, rePropName, function(match, number, quote, subString) {
        result[result.length] = quote ? $replace(subString, reEscapeChar, "$1") : number || match;
      });
      return result;
    }, "stringToPath");
    var getBaseIntrinsic = /* @__PURE__ */ __name(function getBaseIntrinsic2(name, allowMissing) {
      var intrinsicName = name;
      var alias;
      if (hasOwn(LEGACY_ALIASES, intrinsicName)) {
        alias = LEGACY_ALIASES[intrinsicName];
        intrinsicName = "%" + alias[0] + "%";
      }
      if (hasOwn(INTRINSICS, intrinsicName)) {
        var value = INTRINSICS[intrinsicName];
        if (value === needsEval) {
          value = doEval(intrinsicName);
        }
        if (typeof value === "undefined" && !allowMissing) {
          throw new $TypeError("intrinsic " + name + " exists, but is not available. Please file an issue!");
        }
        return {
          alias,
          name: intrinsicName,
          value
        };
      }
      throw new $SyntaxError("intrinsic " + name + " does not exist!");
    }, "getBaseIntrinsic");
    module2.exports = /* @__PURE__ */ __name(function GetIntrinsic(name, allowMissing) {
      if (typeof name !== "string" || name.length === 0) {
        throw new $TypeError("intrinsic name must be a non-empty string");
      }
      if (arguments.length > 1 && typeof allowMissing !== "boolean") {
        throw new $TypeError('"allowMissing" argument must be a boolean');
      }
      if ($exec(/^%?[^%]*%?$/, name) === null) {
        throw new $SyntaxError("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
      }
      var parts = stringToPath(name);
      var intrinsicBaseName = parts.length > 0 ? parts[0] : "";
      var intrinsic = getBaseIntrinsic("%" + intrinsicBaseName + "%", allowMissing);
      var intrinsicRealName = intrinsic.name;
      var value = intrinsic.value;
      var skipFurtherCaching = false;
      var alias = intrinsic.alias;
      if (alias) {
        intrinsicBaseName = alias[0];
        $spliceApply(parts, $concat([0, 1], alias));
      }
      for (var i = 1, isOwn = true; i < parts.length; i += 1) {
        var part = parts[i];
        var first = $strSlice(part, 0, 1);
        var last = $strSlice(part, -1);
        if ((first === '"' || first === "'" || first === "`" || (last === '"' || last === "'" || last === "`")) && first !== last) {
          throw new $SyntaxError("property names with quotes must have matching quotes");
        }
        if (part === "constructor" || !isOwn) {
          skipFurtherCaching = true;
        }
        intrinsicBaseName += "." + part;
        intrinsicRealName = "%" + intrinsicBaseName + "%";
        if (hasOwn(INTRINSICS, intrinsicRealName)) {
          value = INTRINSICS[intrinsicRealName];
        } else if (value != null) {
          if (!(part in value)) {
            if (!allowMissing) {
              throw new $TypeError("base intrinsic for " + name + " exists, but the property is not available.");
            }
            return void 0;
          }
          if ($gOPD && i + 1 >= parts.length) {
            var desc = $gOPD(value, part);
            isOwn = !!desc;
            if (isOwn && "get" in desc && !("originalValue" in desc.get)) {
              value = desc.get;
            } else {
              value = value[part];
            }
          } else {
            isOwn = hasOwn(value, part);
            value = value[part];
          }
          if (isOwn && !skipFurtherCaching) {
            INTRINSICS[intrinsicRealName] = value;
          }
        }
      }
      return value;
    }, "GetIntrinsic");
  }
});

// node_modules/call-bound/index.js
var require_call_bound = __commonJS({
  "node_modules/call-bound/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var callBindBasic = require_call_bind_apply_helpers();
    var $indexOf = callBindBasic([GetIntrinsic("%String.prototype.indexOf%")]);
    module2.exports = /* @__PURE__ */ __name(function callBoundIntrinsic(name, allowMissing) {
      var intrinsic = (
        /** @type {Parameters<typeof callBindBasic>[0][0]} */
        GetIntrinsic(name, !!allowMissing)
      );
      if (typeof intrinsic === "function" && $indexOf(name, ".prototype.") > -1) {
        return callBindBasic([intrinsic]);
      }
      return intrinsic;
    }, "callBoundIntrinsic");
  }
});

// node_modules/side-channel-map/index.js
var require_side_channel_map = __commonJS({
  "node_modules/side-channel-map/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var callBound = require_call_bound();
    var inspect = require_object_inspect();
    var $TypeError = require_type();
    var $Map = GetIntrinsic("%Map%", true);
    var $mapGet = callBound("Map.prototype.get", true);
    var $mapSet = callBound("Map.prototype.set", true);
    var $mapHas = callBound("Map.prototype.has", true);
    var $mapDelete = callBound("Map.prototype.delete", true);
    var $mapSize = callBound("Map.prototype.size", true);
    module2.exports = !!$Map && /** @type {Exclude<import('.'), false>} */
    /* @__PURE__ */ __name(function getSideChannelMap() {
      var $m;
      var channel = {
        assert: function(key) {
          if (!channel.has(key)) {
            throw new $TypeError("Side channel does not contain " + inspect(key));
          }
        },
        "delete": function(key) {
          if ($m) {
            var result = $mapDelete($m, key);
            if ($mapSize($m) === 0) {
              $m = void 0;
            }
            return result;
          }
          return false;
        },
        get: function(key) {
          if ($m) {
            return $mapGet($m, key);
          }
        },
        has: function(key) {
          if ($m) {
            return $mapHas($m, key);
          }
          return false;
        },
        set: function(key, value) {
          if (!$m) {
            $m = new $Map();
          }
          $mapSet($m, key, value);
        }
      };
      return channel;
    }, "getSideChannelMap");
  }
});

// node_modules/side-channel-weakmap/index.js
var require_side_channel_weakmap = __commonJS({
  "node_modules/side-channel-weakmap/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var callBound = require_call_bound();
    var inspect = require_object_inspect();
    var getSideChannelMap = require_side_channel_map();
    var $TypeError = require_type();
    var $WeakMap = GetIntrinsic("%WeakMap%", true);
    var $weakMapGet = callBound("WeakMap.prototype.get", true);
    var $weakMapSet = callBound("WeakMap.prototype.set", true);
    var $weakMapHas = callBound("WeakMap.prototype.has", true);
    var $weakMapDelete = callBound("WeakMap.prototype.delete", true);
    module2.exports = $WeakMap ? (
      /** @type {Exclude<import('.'), false>} */
      /* @__PURE__ */ __name(function getSideChannelWeakMap() {
        var $wm;
        var $m;
        var channel = {
          assert: function(key) {
            if (!channel.has(key)) {
              throw new $TypeError("Side channel does not contain " + inspect(key));
            }
          },
          "delete": function(key) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if ($wm) {
                return $weakMapDelete($wm, key);
              }
            } else if (getSideChannelMap) {
              if ($m) {
                return $m["delete"](key);
              }
            }
            return false;
          },
          get: function(key) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if ($wm) {
                return $weakMapGet($wm, key);
              }
            }
            return $m && $m.get(key);
          },
          has: function(key) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if ($wm) {
                return $weakMapHas($wm, key);
              }
            }
            return !!$m && $m.has(key);
          },
          set: function(key, value) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if (!$wm) {
                $wm = new $WeakMap();
              }
              $weakMapSet($wm, key, value);
            } else if (getSideChannelMap) {
              if (!$m) {
                $m = getSideChannelMap();
              }
              $m.set(key, value);
            }
          }
        };
        return channel;
      }, "getSideChannelWeakMap")
    ) : getSideChannelMap;
  }
});

// node_modules/side-channel/index.js
var require_side_channel = __commonJS({
  "node_modules/side-channel/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $TypeError = require_type();
    var inspect = require_object_inspect();
    var getSideChannelList = require_side_channel_list();
    var getSideChannelMap = require_side_channel_map();
    var getSideChannelWeakMap = require_side_channel_weakmap();
    var makeChannel = getSideChannelWeakMap || getSideChannelMap || getSideChannelList;
    module2.exports = /* @__PURE__ */ __name(function getSideChannel() {
      var $channelData;
      var channel = {
        assert: function(key) {
          if (!channel.has(key)) {
            throw new $TypeError("Side channel does not contain " + inspect(key));
          }
        },
        "delete": function(key) {
          return !!$channelData && $channelData["delete"](key);
        },
        get: function(key) {
          return $channelData && $channelData.get(key);
        },
        has: function(key) {
          return !!$channelData && $channelData.has(key);
        },
        set: function(key, value) {
          if (!$channelData) {
            $channelData = makeChannel();
          }
          $channelData.set(key, value);
        }
      };
      return channel;
    }, "getSideChannel");
  }
});

// node_modules/@codahq/packs-sdk/node_modules/qs/lib/formats.js
var require_formats = __commonJS({
  "node_modules/@codahq/packs-sdk/node_modules/qs/lib/formats.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var replace = String.prototype.replace;
    var percentTwenties = /%20/g;
    var Format = {
      RFC1738: "RFC1738",
      RFC3986: "RFC3986"
    };
    module2.exports = {
      "default": Format.RFC3986,
      formatters: {
        RFC1738: function(value) {
          return replace.call(value, percentTwenties, "+");
        },
        RFC3986: function(value) {
          return String(value);
        }
      },
      RFC1738: Format.RFC1738,
      RFC3986: Format.RFC3986
    };
  }
});

// node_modules/@codahq/packs-sdk/node_modules/qs/lib/utils.js
var require_utils = __commonJS({
  "node_modules/@codahq/packs-sdk/node_modules/qs/lib/utils.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var formats = require_formats();
    var has = Object.prototype.hasOwnProperty;
    var isArray = Array.isArray;
    var hexTable = function() {
      var array = [];
      for (var i = 0; i < 256; ++i) {
        array.push("%" + ((i < 16 ? "0" : "") + i.toString(16)).toUpperCase());
      }
      return array;
    }();
    var compactQueue = /* @__PURE__ */ __name(function compactQueue2(queue) {
      while (queue.length > 1) {
        var item = queue.pop();
        var obj = item.obj[item.prop];
        if (isArray(obj)) {
          var compacted = [];
          for (var j = 0; j < obj.length; ++j) {
            if (typeof obj[j] !== "undefined") {
              compacted.push(obj[j]);
            }
          }
          item.obj[item.prop] = compacted;
        }
      }
    }, "compactQueue");
    var arrayToObject = /* @__PURE__ */ __name(function arrayToObject2(source, options) {
      var obj = options && options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
      for (var i = 0; i < source.length; ++i) {
        if (typeof source[i] !== "undefined") {
          obj[i] = source[i];
        }
      }
      return obj;
    }, "arrayToObject");
    var merge = /* @__PURE__ */ __name(function merge2(target, source, options) {
      if (!source) {
        return target;
      }
      if (typeof source !== "object") {
        if (isArray(target)) {
          target.push(source);
        } else if (target && typeof target === "object") {
          if (options && (options.plainObjects || options.allowPrototypes) || !has.call(Object.prototype, source)) {
            target[source] = true;
          }
        } else {
          return [target, source];
        }
        return target;
      }
      if (!target || typeof target !== "object") {
        return [target].concat(source);
      }
      var mergeTarget = target;
      if (isArray(target) && !isArray(source)) {
        mergeTarget = arrayToObject(target, options);
      }
      if (isArray(target) && isArray(source)) {
        source.forEach(function(item, i) {
          if (has.call(target, i)) {
            var targetItem = target[i];
            if (targetItem && typeof targetItem === "object" && item && typeof item === "object") {
              target[i] = merge2(targetItem, item, options);
            } else {
              target.push(item);
            }
          } else {
            target[i] = item;
          }
        });
        return target;
      }
      return Object.keys(source).reduce(function(acc, key) {
        var value = source[key];
        if (has.call(acc, key)) {
          acc[key] = merge2(acc[key], value, options);
        } else {
          acc[key] = value;
        }
        return acc;
      }, mergeTarget);
    }, "merge");
    var assign = /* @__PURE__ */ __name(function assignSingleSource(target, source) {
      return Object.keys(source).reduce(function(acc, key) {
        acc[key] = source[key];
        return acc;
      }, target);
    }, "assignSingleSource");
    var decode = /* @__PURE__ */ __name(function(str, decoder, charset) {
      var strWithoutPlus = str.replace(/\+/g, " ");
      if (charset === "iso-8859-1") {
        return strWithoutPlus.replace(/%[0-9a-f]{2}/gi, unescape);
      }
      try {
        return decodeURIComponent(strWithoutPlus);
      } catch (e) {
        return strWithoutPlus;
      }
    }, "decode");
    var encode = /* @__PURE__ */ __name(function encode2(str, defaultEncoder, charset, kind, format) {
      if (str.length === 0) {
        return str;
      }
      var string = str;
      if (typeof str === "symbol") {
        string = Symbol.prototype.toString.call(str);
      } else if (typeof str !== "string") {
        string = String(str);
      }
      if (charset === "iso-8859-1") {
        return escape(string).replace(/%u[0-9a-f]{4}/gi, function($0) {
          return "%26%23" + parseInt($0.slice(2), 16) + "%3B";
        });
      }
      var out = "";
      for (var i = 0; i < string.length; ++i) {
        var c = string.charCodeAt(i);
        if (c === 45 || c === 46 || c === 95 || c === 126 || c >= 48 && c <= 57 || c >= 65 && c <= 90 || c >= 97 && c <= 122 || format === formats.RFC1738 && (c === 40 || c === 41)) {
          out += string.charAt(i);
          continue;
        }
        if (c < 128) {
          out = out + hexTable[c];
          continue;
        }
        if (c < 2048) {
          out = out + (hexTable[192 | c >> 6] + hexTable[128 | c & 63]);
          continue;
        }
        if (c < 55296 || c >= 57344) {
          out = out + (hexTable[224 | c >> 12] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63]);
          continue;
        }
        i += 1;
        c = 65536 + ((c & 1023) << 10 | string.charCodeAt(i) & 1023);
        out += hexTable[240 | c >> 18] + hexTable[128 | c >> 12 & 63] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63];
      }
      return out;
    }, "encode");
    var compact = /* @__PURE__ */ __name(function compact2(value) {
      var queue = [{ obj: { o: value }, prop: "o" }];
      var refs = [];
      for (var i = 0; i < queue.length; ++i) {
        var item = queue[i];
        var obj = item.obj[item.prop];
        var keys = Object.keys(obj);
        for (var j = 0; j < keys.length; ++j) {
          var key = keys[j];
          var val = obj[key];
          if (typeof val === "object" && val !== null && refs.indexOf(val) === -1) {
            queue.push({ obj, prop: key });
            refs.push(val);
          }
        }
      }
      compactQueue(queue);
      return value;
    }, "compact");
    var isRegExp = /* @__PURE__ */ __name(function isRegExp2(obj) {
      return Object.prototype.toString.call(obj) === "[object RegExp]";
    }, "isRegExp");
    var isBuffer = /* @__PURE__ */ __name(function isBuffer2(obj) {
      if (!obj || typeof obj !== "object") {
        return false;
      }
      return !!(obj.constructor && obj.constructor.isBuffer && obj.constructor.isBuffer(obj));
    }, "isBuffer");
    var combine = /* @__PURE__ */ __name(function combine2(a, b) {
      return [].concat(a, b);
    }, "combine");
    var maybeMap = /* @__PURE__ */ __name(function maybeMap2(val, fn) {
      if (isArray(val)) {
        var mapped = [];
        for (var i = 0; i < val.length; i += 1) {
          mapped.push(fn(val[i]));
        }
        return mapped;
      }
      return fn(val);
    }, "maybeMap");
    module2.exports = {
      arrayToObject,
      assign,
      combine,
      compact,
      decode,
      encode,
      isBuffer,
      isRegExp,
      maybeMap,
      merge
    };
  }
});

// node_modules/@codahq/packs-sdk/node_modules/qs/lib/stringify.js
var require_stringify = __commonJS({
  "node_modules/@codahq/packs-sdk/node_modules/qs/lib/stringify.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var getSideChannel = require_side_channel();
    var utils = require_utils();
    var formats = require_formats();
    var has = Object.prototype.hasOwnProperty;
    var arrayPrefixGenerators = {
      brackets: /* @__PURE__ */ __name(function brackets(prefix) {
        return prefix + "[]";
      }, "brackets"),
      comma: "comma",
      indices: /* @__PURE__ */ __name(function indices(prefix, key) {
        return prefix + "[" + key + "]";
      }, "indices"),
      repeat: /* @__PURE__ */ __name(function repeat(prefix) {
        return prefix;
      }, "repeat")
    };
    var isArray = Array.isArray;
    var push = Array.prototype.push;
    var pushToArray = /* @__PURE__ */ __name(function(arr, valueOrArray) {
      push.apply(arr, isArray(valueOrArray) ? valueOrArray : [valueOrArray]);
    }, "pushToArray");
    var toISO = Date.prototype.toISOString;
    var defaultFormat = formats["default"];
    var defaults = {
      addQueryPrefix: false,
      allowDots: false,
      charset: "utf-8",
      charsetSentinel: false,
      delimiter: "&",
      encode: true,
      encoder: utils.encode,
      encodeValuesOnly: false,
      format: defaultFormat,
      formatter: formats.formatters[defaultFormat],
      // deprecated
      indices: false,
      serializeDate: /* @__PURE__ */ __name(function serializeDate(date) {
        return toISO.call(date);
      }, "serializeDate"),
      skipNulls: false,
      strictNullHandling: false
    };
    var isNonNullishPrimitive = /* @__PURE__ */ __name(function isNonNullishPrimitive2(v) {
      return typeof v === "string" || typeof v === "number" || typeof v === "boolean" || typeof v === "symbol" || typeof v === "bigint";
    }, "isNonNullishPrimitive");
    var sentinel = {};
    var stringify = /* @__PURE__ */ __name(function stringify2(object, prefix, generateArrayPrefix, commaRoundTrip, strictNullHandling, skipNulls, encoder, filter, sort, allowDots, serializeDate, format, formatter, encodeValuesOnly, charset, sideChannel) {
      var obj = object;
      var tmpSc = sideChannel;
      var step = 0;
      var findFlag = false;
      while ((tmpSc = tmpSc.get(sentinel)) !== void 0 && !findFlag) {
        var pos = tmpSc.get(object);
        step += 1;
        if (typeof pos !== "undefined") {
          if (pos === step) {
            throw new RangeError("Cyclic object value");
          } else {
            findFlag = true;
          }
        }
        if (typeof tmpSc.get(sentinel) === "undefined") {
          step = 0;
        }
      }
      if (typeof filter === "function") {
        obj = filter(prefix, obj);
      } else if (obj instanceof Date) {
        obj = serializeDate(obj);
      } else if (generateArrayPrefix === "comma" && isArray(obj)) {
        obj = utils.maybeMap(obj, function(value2) {
          if (value2 instanceof Date) {
            return serializeDate(value2);
          }
          return value2;
        });
      }
      if (obj === null) {
        if (strictNullHandling) {
          return encoder && !encodeValuesOnly ? encoder(prefix, defaults.encoder, charset, "key", format) : prefix;
        }
        obj = "";
      }
      if (isNonNullishPrimitive(obj) || utils.isBuffer(obj)) {
        if (encoder) {
          var keyValue = encodeValuesOnly ? prefix : encoder(prefix, defaults.encoder, charset, "key", format);
          return [formatter(keyValue) + "=" + formatter(encoder(obj, defaults.encoder, charset, "value", format))];
        }
        return [formatter(prefix) + "=" + formatter(String(obj))];
      }
      var values = [];
      if (typeof obj === "undefined") {
        return values;
      }
      var objKeys;
      if (generateArrayPrefix === "comma" && isArray(obj)) {
        if (encodeValuesOnly && encoder) {
          obj = utils.maybeMap(obj, encoder);
        }
        objKeys = [{ value: obj.length > 0 ? obj.join(",") || null : void 0 }];
      } else if (isArray(filter)) {
        objKeys = filter;
      } else {
        var keys = Object.keys(obj);
        objKeys = sort ? keys.sort(sort) : keys;
      }
      var adjustedPrefix = commaRoundTrip && isArray(obj) && obj.length === 1 ? prefix + "[]" : prefix;
      for (var j = 0; j < objKeys.length; ++j) {
        var key = objKeys[j];
        var value = typeof key === "object" && typeof key.value !== "undefined" ? key.value : obj[key];
        if (skipNulls && value === null) {
          continue;
        }
        var keyPrefix = isArray(obj) ? typeof generateArrayPrefix === "function" ? generateArrayPrefix(adjustedPrefix, key) : adjustedPrefix : adjustedPrefix + (allowDots ? "." + key : "[" + key + "]");
        sideChannel.set(object, step);
        var valueSideChannel = getSideChannel();
        valueSideChannel.set(sentinel, sideChannel);
        pushToArray(values, stringify2(
          value,
          keyPrefix,
          generateArrayPrefix,
          commaRoundTrip,
          strictNullHandling,
          skipNulls,
          generateArrayPrefix === "comma" && encodeValuesOnly && isArray(obj) ? null : encoder,
          filter,
          sort,
          allowDots,
          serializeDate,
          format,
          formatter,
          encodeValuesOnly,
          charset,
          valueSideChannel
        ));
      }
      return values;
    }, "stringify");
    var normalizeStringifyOptions = /* @__PURE__ */ __name(function normalizeStringifyOptions2(opts) {
      if (!opts) {
        return defaults;
      }
      if (opts.encoder !== null && typeof opts.encoder !== "undefined" && typeof opts.encoder !== "function") {
        throw new TypeError("Encoder has to be a function.");
      }
      var charset = opts.charset || defaults.charset;
      if (typeof opts.charset !== "undefined" && opts.charset !== "utf-8" && opts.charset !== "iso-8859-1") {
        throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
      }
      var format = formats["default"];
      if (typeof opts.format !== "undefined") {
        if (!has.call(formats.formatters, opts.format)) {
          throw new TypeError("Unknown format option provided.");
        }
        format = opts.format;
      }
      var formatter = formats.formatters[format];
      var filter = defaults.filter;
      if (typeof opts.filter === "function" || isArray(opts.filter)) {
        filter = opts.filter;
      }
      return {
        addQueryPrefix: typeof opts.addQueryPrefix === "boolean" ? opts.addQueryPrefix : defaults.addQueryPrefix,
        allowDots: typeof opts.allowDots === "undefined" ? defaults.allowDots : !!opts.allowDots,
        charset,
        charsetSentinel: typeof opts.charsetSentinel === "boolean" ? opts.charsetSentinel : defaults.charsetSentinel,
        delimiter: typeof opts.delimiter === "undefined" ? defaults.delimiter : opts.delimiter,
        encode: typeof opts.encode === "boolean" ? opts.encode : defaults.encode,
        encoder: typeof opts.encoder === "function" ? opts.encoder : defaults.encoder,
        encodeValuesOnly: typeof opts.encodeValuesOnly === "boolean" ? opts.encodeValuesOnly : defaults.encodeValuesOnly,
        filter,
        format,
        formatter,
        serializeDate: typeof opts.serializeDate === "function" ? opts.serializeDate : defaults.serializeDate,
        skipNulls: typeof opts.skipNulls === "boolean" ? opts.skipNulls : defaults.skipNulls,
        sort: typeof opts.sort === "function" ? opts.sort : null,
        strictNullHandling: typeof opts.strictNullHandling === "boolean" ? opts.strictNullHandling : defaults.strictNullHandling
      };
    }, "normalizeStringifyOptions");
    module2.exports = function(object, opts) {
      var obj = object;
      var options = normalizeStringifyOptions(opts);
      var objKeys;
      var filter;
      if (typeof options.filter === "function") {
        filter = options.filter;
        obj = filter("", obj);
      } else if (isArray(options.filter)) {
        filter = options.filter;
        objKeys = filter;
      }
      var keys = [];
      if (typeof obj !== "object" || obj === null) {
        return "";
      }
      var arrayFormat;
      if (opts && opts.arrayFormat in arrayPrefixGenerators) {
        arrayFormat = opts.arrayFormat;
      } else if (opts && "indices" in opts) {
        arrayFormat = opts.indices ? "indices" : "repeat";
      } else {
        arrayFormat = "indices";
      }
      var generateArrayPrefix = arrayPrefixGenerators[arrayFormat];
      if (opts && "commaRoundTrip" in opts && typeof opts.commaRoundTrip !== "boolean") {
        throw new TypeError("`commaRoundTrip` must be a boolean, or absent");
      }
      var commaRoundTrip = generateArrayPrefix === "comma" && opts && opts.commaRoundTrip;
      if (!objKeys) {
        objKeys = Object.keys(obj);
      }
      if (options.sort) {
        objKeys.sort(options.sort);
      }
      var sideChannel = getSideChannel();
      for (var i = 0; i < objKeys.length; ++i) {
        var key = objKeys[i];
        if (options.skipNulls && obj[key] === null) {
          continue;
        }
        pushToArray(keys, stringify(
          obj[key],
          key,
          generateArrayPrefix,
          commaRoundTrip,
          options.strictNullHandling,
          options.skipNulls,
          options.encode ? options.encoder : null,
          options.filter,
          options.sort,
          options.allowDots,
          options.serializeDate,
          options.format,
          options.formatter,
          options.encodeValuesOnly,
          options.charset,
          sideChannel
        ));
      }
      var joined = keys.join(options.delimiter);
      var prefix = options.addQueryPrefix === true ? "?" : "";
      if (options.charsetSentinel) {
        if (options.charset === "iso-8859-1") {
          prefix += "utf8=%26%2310003%3B&";
        } else {
          prefix += "utf8=%E2%9C%93&";
        }
      }
      return joined.length > 0 ? prefix + joined : "";
    };
  }
});

// node_modules/@codahq/packs-sdk/node_modules/qs/lib/parse.js
var require_parse = __commonJS({
  "node_modules/@codahq/packs-sdk/node_modules/qs/lib/parse.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var utils = require_utils();
    var has = Object.prototype.hasOwnProperty;
    var isArray = Array.isArray;
    var defaults = {
      allowDots: false,
      allowPrototypes: false,
      allowSparse: false,
      arrayLimit: 20,
      charset: "utf-8",
      charsetSentinel: false,
      comma: false,
      decoder: utils.decode,
      delimiter: "&",
      depth: 5,
      ignoreQueryPrefix: false,
      interpretNumericEntities: false,
      parameterLimit: 1e3,
      parseArrays: true,
      plainObjects: false,
      strictNullHandling: false
    };
    var interpretNumericEntities = /* @__PURE__ */ __name(function(str) {
      return str.replace(/&#(\d+);/g, function($0, numberStr) {
        return String.fromCharCode(parseInt(numberStr, 10));
      });
    }, "interpretNumericEntities");
    var parseArrayValue = /* @__PURE__ */ __name(function(val, options) {
      if (val && typeof val === "string" && options.comma && val.indexOf(",") > -1) {
        return val.split(",");
      }
      return val;
    }, "parseArrayValue");
    var isoSentinel = "utf8=%26%2310003%3B";
    var charsetSentinel = "utf8=%E2%9C%93";
    var parseValues = /* @__PURE__ */ __name(function parseQueryStringValues(str, options) {
      var obj = { __proto__: null };
      var cleanStr = options.ignoreQueryPrefix ? str.replace(/^\?/, "") : str;
      var limit = options.parameterLimit === Infinity ? void 0 : options.parameterLimit;
      var parts = cleanStr.split(options.delimiter, limit);
      var skipIndex = -1;
      var i;
      var charset = options.charset;
      if (options.charsetSentinel) {
        for (i = 0; i < parts.length; ++i) {
          if (parts[i].indexOf("utf8=") === 0) {
            if (parts[i] === charsetSentinel) {
              charset = "utf-8";
            } else if (parts[i] === isoSentinel) {
              charset = "iso-8859-1";
            }
            skipIndex = i;
            i = parts.length;
          }
        }
      }
      for (i = 0; i < parts.length; ++i) {
        if (i === skipIndex) {
          continue;
        }
        var part = parts[i];
        var bracketEqualsPos = part.indexOf("]=");
        var pos = bracketEqualsPos === -1 ? part.indexOf("=") : bracketEqualsPos + 1;
        var key, val;
        if (pos === -1) {
          key = options.decoder(part, defaults.decoder, charset, "key");
          val = options.strictNullHandling ? null : "";
        } else {
          key = options.decoder(part.slice(0, pos), defaults.decoder, charset, "key");
          val = utils.maybeMap(
            parseArrayValue(part.slice(pos + 1), options),
            function(encodedVal) {
              return options.decoder(encodedVal, defaults.decoder, charset, "value");
            }
          );
        }
        if (val && options.interpretNumericEntities && charset === "iso-8859-1") {
          val = interpretNumericEntities(val);
        }
        if (part.indexOf("[]=") > -1) {
          val = isArray(val) ? [val] : val;
        }
        if (has.call(obj, key)) {
          obj[key] = utils.combine(obj[key], val);
        } else {
          obj[key] = val;
        }
      }
      return obj;
    }, "parseQueryStringValues");
    var parseObject = /* @__PURE__ */ __name(function(chain, val, options, valuesParsed) {
      var leaf = valuesParsed ? val : parseArrayValue(val, options);
      for (var i = chain.length - 1; i >= 0; --i) {
        var obj;
        var root = chain[i];
        if (root === "[]" && options.parseArrays) {
          obj = [].concat(leaf);
        } else {
          obj = options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
          var cleanRoot = root.charAt(0) === "[" && root.charAt(root.length - 1) === "]" ? root.slice(1, -1) : root;
          var index = parseInt(cleanRoot, 10);
          if (!options.parseArrays && cleanRoot === "") {
            obj = { 0: leaf };
          } else if (!isNaN(index) && root !== cleanRoot && String(index) === cleanRoot && index >= 0 && (options.parseArrays && index <= options.arrayLimit)) {
            obj = [];
            obj[index] = leaf;
          } else if (cleanRoot !== "__proto__") {
            obj[cleanRoot] = leaf;
          }
        }
        leaf = obj;
      }
      return leaf;
    }, "parseObject");
    var parseKeys = /* @__PURE__ */ __name(function parseQueryStringKeys(givenKey, val, options, valuesParsed) {
      if (!givenKey) {
        return;
      }
      var key = options.allowDots ? givenKey.replace(/\.([^.[]+)/g, "[$1]") : givenKey;
      var brackets = /(\[[^[\]]*])/;
      var child = /(\[[^[\]]*])/g;
      var segment = options.depth > 0 && brackets.exec(key);
      var parent = segment ? key.slice(0, segment.index) : key;
      var keys = [];
      if (parent) {
        if (!options.plainObjects && has.call(Object.prototype, parent)) {
          if (!options.allowPrototypes) {
            return;
          }
        }
        keys.push(parent);
      }
      var i = 0;
      while (options.depth > 0 && (segment = child.exec(key)) !== null && i < options.depth) {
        i += 1;
        if (!options.plainObjects && has.call(Object.prototype, segment[1].slice(1, -1))) {
          if (!options.allowPrototypes) {
            return;
          }
        }
        keys.push(segment[1]);
      }
      if (segment) {
        keys.push("[" + key.slice(segment.index) + "]");
      }
      return parseObject(keys, val, options, valuesParsed);
    }, "parseQueryStringKeys");
    var normalizeParseOptions = /* @__PURE__ */ __name(function normalizeParseOptions2(opts) {
      if (!opts) {
        return defaults;
      }
      if (opts.decoder !== null && opts.decoder !== void 0 && typeof opts.decoder !== "function") {
        throw new TypeError("Decoder has to be a function.");
      }
      if (typeof opts.charset !== "undefined" && opts.charset !== "utf-8" && opts.charset !== "iso-8859-1") {
        throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
      }
      var charset = typeof opts.charset === "undefined" ? defaults.charset : opts.charset;
      return {
        allowDots: typeof opts.allowDots === "undefined" ? defaults.allowDots : !!opts.allowDots,
        allowPrototypes: typeof opts.allowPrototypes === "boolean" ? opts.allowPrototypes : defaults.allowPrototypes,
        allowSparse: typeof opts.allowSparse === "boolean" ? opts.allowSparse : defaults.allowSparse,
        arrayLimit: typeof opts.arrayLimit === "number" ? opts.arrayLimit : defaults.arrayLimit,
        charset,
        charsetSentinel: typeof opts.charsetSentinel === "boolean" ? opts.charsetSentinel : defaults.charsetSentinel,
        comma: typeof opts.comma === "boolean" ? opts.comma : defaults.comma,
        decoder: typeof opts.decoder === "function" ? opts.decoder : defaults.decoder,
        delimiter: typeof opts.delimiter === "string" || utils.isRegExp(opts.delimiter) ? opts.delimiter : defaults.delimiter,
        // eslint-disable-next-line no-implicit-coercion, no-extra-parens
        depth: typeof opts.depth === "number" || opts.depth === false ? +opts.depth : defaults.depth,
        ignoreQueryPrefix: opts.ignoreQueryPrefix === true,
        interpretNumericEntities: typeof opts.interpretNumericEntities === "boolean" ? opts.interpretNumericEntities : defaults.interpretNumericEntities,
        parameterLimit: typeof opts.parameterLimit === "number" ? opts.parameterLimit : defaults.parameterLimit,
        parseArrays: opts.parseArrays !== false,
        plainObjects: typeof opts.plainObjects === "boolean" ? opts.plainObjects : defaults.plainObjects,
        strictNullHandling: typeof opts.strictNullHandling === "boolean" ? opts.strictNullHandling : defaults.strictNullHandling
      };
    }, "normalizeParseOptions");
    module2.exports = function(str, opts) {
      var options = normalizeParseOptions(opts);
      if (str === "" || str === null || typeof str === "undefined") {
        return options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
      }
      var tempObj = typeof str === "string" ? parseValues(str, options) : str;
      var obj = options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
      var keys = Object.keys(tempObj);
      for (var i = 0; i < keys.length; ++i) {
        var key = keys[i];
        var newObj = parseKeys(key, tempObj[key], options, typeof str === "string");
        obj = utils.merge(obj, newObj, options);
      }
      if (options.allowSparse === true) {
        return obj;
      }
      return utils.compact(obj);
    };
  }
});

// node_modules/@codahq/packs-sdk/node_modules/qs/lib/index.js
var require_lib = __commonJS({
  "node_modules/@codahq/packs-sdk/node_modules/qs/lib/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var stringify = require_stringify();
    var parse = require_parse();
    var formats = require_formats();
    module2.exports = {
      formats,
      parse,
      stringify
    };
  }
});

// node_modules/requires-port/index.js
var require_requires_port = __commonJS({
  "node_modules/requires-port/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = /* @__PURE__ */ __name(function required(port, protocol) {
      protocol = protocol.split(":")[0];
      port = +port;
      if (!port)
        return false;
      switch (protocol) {
        case "http":
        case "ws":
          return port !== 80;
        case "https":
        case "wss":
          return port !== 443;
        case "ftp":
          return port !== 21;
        case "gopher":
          return port !== 70;
        case "file":
          return false;
      }
      return port !== 0;
    }, "required");
  }
});

// node_modules/querystringify/index.js
var require_querystringify = __commonJS({
  "node_modules/querystringify/index.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var has = Object.prototype.hasOwnProperty;
    var undef;
    function decode(input) {
      try {
        return decodeURIComponent(input.replace(/\+/g, " "));
      } catch (e) {
        return null;
      }
    }
    __name(decode, "decode");
    function encode(input) {
      try {
        return encodeURIComponent(input);
      } catch (e) {
        return null;
      }
    }
    __name(encode, "encode");
    function querystring(query) {
      var parser = /([^=?#&]+)=?([^&]*)/g, result = {}, part;
      while (part = parser.exec(query)) {
        var key = decode(part[1]), value = decode(part[2]);
        if (key === null || value === null || key in result)
          continue;
        result[key] = value;
      }
      return result;
    }
    __name(querystring, "querystring");
    function querystringify(obj, prefix) {
      prefix = prefix || "";
      var pairs = [], value, key;
      if ("string" !== typeof prefix)
        prefix = "?";
      for (key in obj) {
        if (has.call(obj, key)) {
          value = obj[key];
          if (!value && (value === null || value === undef || isNaN(value))) {
            value = "";
          }
          key = encode(key);
          value = encode(value);
          if (key === null || value === null)
            continue;
          pairs.push(key + "=" + value);
        }
      }
      return pairs.length ? prefix + pairs.join("&") : "";
    }
    __name(querystringify, "querystringify");
    exports2.stringify = querystringify;
    exports2.parse = querystring;
  }
});

// node_modules/url-parse/index.js
var require_url_parse = __commonJS({
  "node_modules/url-parse/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var required = require_requires_port();
    var qs = require_querystringify();
    var controlOrWhitespace = /^[\x00-\x20\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]+/;
    var CRHTLF = /[\n\r\t]/g;
    var slashes = /^[A-Za-z][A-Za-z0-9+-.]*:\/\//;
    var port = /:\d+$/;
    var protocolre = /^([a-z][a-z0-9.+-]*:)?(\/\/)?([\\/]+)?([\S\s]*)/i;
    var windowsDriveLetter = /^[a-zA-Z]:/;
    function trimLeft(str) {
      return (str ? str : "").toString().replace(controlOrWhitespace, "");
    }
    __name(trimLeft, "trimLeft");
    var rules = [
      ["#", "hash"],
      // Extract from the back.
      ["?", "query"],
      // Extract from the back.
      /* @__PURE__ */ __name(function sanitize(address, url) {
        return isSpecial(url.protocol) ? address.replace(/\\/g, "/") : address;
      }, "sanitize"),
      ["/", "pathname"],
      // Extract from the back.
      ["@", "auth", 1],
      // Extract from the front.
      [NaN, "host", void 0, 1, 1],
      // Set left over value.
      [/:(\d*)$/, "port", void 0, 1],
      // RegExp the back.
      [NaN, "hostname", void 0, 1, 1]
      // Set left over.
    ];
    var ignore = { hash: 1, query: 1 };
    function lolcation(loc) {
      var globalVar;
      if (typeof window !== "undefined")
        globalVar = window;
      else if (typeof global !== "undefined")
        globalVar = global;
      else if (typeof self !== "undefined")
        globalVar = self;
      else
        globalVar = {};
      var location2 = globalVar.location || {};
      loc = loc || location2;
      var finaldestination = {}, type = typeof loc, key;
      if ("blob:" === loc.protocol) {
        finaldestination = new Url(unescape(loc.pathname), {});
      } else if ("string" === type) {
        finaldestination = new Url(loc, {});
        for (key in ignore)
          delete finaldestination[key];
      } else if ("object" === type) {
        for (key in loc) {
          if (key in ignore)
            continue;
          finaldestination[key] = loc[key];
        }
        if (finaldestination.slashes === void 0) {
          finaldestination.slashes = slashes.test(loc.href);
        }
      }
      return finaldestination;
    }
    __name(lolcation, "lolcation");
    function isSpecial(scheme) {
      return scheme === "file:" || scheme === "ftp:" || scheme === "http:" || scheme === "https:" || scheme === "ws:" || scheme === "wss:";
    }
    __name(isSpecial, "isSpecial");
    function extractProtocol(address, location2) {
      address = trimLeft(address);
      address = address.replace(CRHTLF, "");
      location2 = location2 || {};
      var match = protocolre.exec(address);
      var protocol = match[1] ? match[1].toLowerCase() : "";
      var forwardSlashes = !!match[2];
      var otherSlashes = !!match[3];
      var slashesCount = 0;
      var rest;
      if (forwardSlashes) {
        if (otherSlashes) {
          rest = match[2] + match[3] + match[4];
          slashesCount = match[2].length + match[3].length;
        } else {
          rest = match[2] + match[4];
          slashesCount = match[2].length;
        }
      } else {
        if (otherSlashes) {
          rest = match[3] + match[4];
          slashesCount = match[3].length;
        } else {
          rest = match[4];
        }
      }
      if (protocol === "file:") {
        if (slashesCount >= 2) {
          rest = rest.slice(2);
        }
      } else if (isSpecial(protocol)) {
        rest = match[4];
      } else if (protocol) {
        if (forwardSlashes) {
          rest = rest.slice(2);
        }
      } else if (slashesCount >= 2 && isSpecial(location2.protocol)) {
        rest = match[4];
      }
      return {
        protocol,
        slashes: forwardSlashes || isSpecial(protocol),
        slashesCount,
        rest
      };
    }
    __name(extractProtocol, "extractProtocol");
    function resolve(relative, base) {
      if (relative === "")
        return base;
      var path = (base || "/").split("/").slice(0, -1).concat(relative.split("/")), i = path.length, last = path[i - 1], unshift = false, up = 0;
      while (i--) {
        if (path[i] === ".") {
          path.splice(i, 1);
        } else if (path[i] === "..") {
          path.splice(i, 1);
          up++;
        } else if (up) {
          if (i === 0)
            unshift = true;
          path.splice(i, 1);
          up--;
        }
      }
      if (unshift)
        path.unshift("");
      if (last === "." || last === "..")
        path.push("");
      return path.join("/");
    }
    __name(resolve, "resolve");
    function Url(address, location2, parser) {
      address = trimLeft(address);
      address = address.replace(CRHTLF, "");
      if (!(this instanceof Url)) {
        return new Url(address, location2, parser);
      }
      var relative, extracted, parse, instruction, index, key, instructions = rules.slice(), type = typeof location2, url = this, i = 0;
      if ("object" !== type && "string" !== type) {
        parser = location2;
        location2 = null;
      }
      if (parser && "function" !== typeof parser)
        parser = qs.parse;
      location2 = lolcation(location2);
      extracted = extractProtocol(address || "", location2);
      relative = !extracted.protocol && !extracted.slashes;
      url.slashes = extracted.slashes || relative && location2.slashes;
      url.protocol = extracted.protocol || location2.protocol || "";
      address = extracted.rest;
      if (extracted.protocol === "file:" && (extracted.slashesCount !== 2 || windowsDriveLetter.test(address)) || !extracted.slashes && (extracted.protocol || extracted.slashesCount < 2 || !isSpecial(url.protocol))) {
        instructions[3] = [/(.*)/, "pathname"];
      }
      for (; i < instructions.length; i++) {
        instruction = instructions[i];
        if (typeof instruction === "function") {
          address = instruction(address, url);
          continue;
        }
        parse = instruction[0];
        key = instruction[1];
        if (parse !== parse) {
          url[key] = address;
        } else if ("string" === typeof parse) {
          index = parse === "@" ? address.lastIndexOf(parse) : address.indexOf(parse);
          if (~index) {
            if ("number" === typeof instruction[2]) {
              url[key] = address.slice(0, index);
              address = address.slice(index + instruction[2]);
            } else {
              url[key] = address.slice(index);
              address = address.slice(0, index);
            }
          }
        } else if (index = parse.exec(address)) {
          url[key] = index[1];
          address = address.slice(0, index.index);
        }
        url[key] = url[key] || (relative && instruction[3] ? location2[key] || "" : "");
        if (instruction[4])
          url[key] = url[key].toLowerCase();
      }
      if (parser)
        url.query = parser(url.query);
      if (relative && location2.slashes && url.pathname.charAt(0) !== "/" && (url.pathname !== "" || location2.pathname !== "")) {
        url.pathname = resolve(url.pathname, location2.pathname);
      }
      if (url.pathname.charAt(0) !== "/" && isSpecial(url.protocol)) {
        url.pathname = "/" + url.pathname;
      }
      if (!required(url.port, url.protocol)) {
        url.host = url.hostname;
        url.port = "";
      }
      url.username = url.password = "";
      if (url.auth) {
        index = url.auth.indexOf(":");
        if (~index) {
          url.username = url.auth.slice(0, index);
          url.username = encodeURIComponent(decodeURIComponent(url.username));
          url.password = url.auth.slice(index + 1);
          url.password = encodeURIComponent(decodeURIComponent(url.password));
        } else {
          url.username = encodeURIComponent(decodeURIComponent(url.auth));
        }
        url.auth = url.password ? url.username + ":" + url.password : url.username;
      }
      url.origin = url.protocol !== "file:" && isSpecial(url.protocol) && url.host ? url.protocol + "//" + url.host : "null";
      url.href = url.toString();
    }
    __name(Url, "Url");
    function set(part, value, fn) {
      var url = this;
      switch (part) {
        case "query":
          if ("string" === typeof value && value.length) {
            value = (fn || qs.parse)(value);
          }
          url[part] = value;
          break;
        case "port":
          url[part] = value;
          if (!required(value, url.protocol)) {
            url.host = url.hostname;
            url[part] = "";
          } else if (value) {
            url.host = url.hostname + ":" + value;
          }
          break;
        case "hostname":
          url[part] = value;
          if (url.port)
            value += ":" + url.port;
          url.host = value;
          break;
        case "host":
          url[part] = value;
          if (port.test(value)) {
            value = value.split(":");
            url.port = value.pop();
            url.hostname = value.join(":");
          } else {
            url.hostname = value;
            url.port = "";
          }
          break;
        case "protocol":
          url.protocol = value.toLowerCase();
          url.slashes = !fn;
          break;
        case "pathname":
        case "hash":
          if (value) {
            var char = part === "pathname" ? "/" : "#";
            url[part] = value.charAt(0) !== char ? char + value : value;
          } else {
            url[part] = value;
          }
          break;
        case "username":
        case "password":
          url[part] = encodeURIComponent(value);
          break;
        case "auth":
          var index = value.indexOf(":");
          if (~index) {
            url.username = value.slice(0, index);
            url.username = encodeURIComponent(decodeURIComponent(url.username));
            url.password = value.slice(index + 1);
            url.password = encodeURIComponent(decodeURIComponent(url.password));
          } else {
            url.username = encodeURIComponent(decodeURIComponent(value));
          }
      }
      for (var i = 0; i < rules.length; i++) {
        var ins = rules[i];
        if (ins[4])
          url[ins[1]] = url[ins[1]].toLowerCase();
      }
      url.auth = url.password ? url.username + ":" + url.password : url.username;
      url.origin = url.protocol !== "file:" && isSpecial(url.protocol) && url.host ? url.protocol + "//" + url.host : "null";
      url.href = url.toString();
      return url;
    }
    __name(set, "set");
    function toString(stringify) {
      if (!stringify || "function" !== typeof stringify)
        stringify = qs.stringify;
      var query, url = this, host = url.host, protocol = url.protocol;
      if (protocol && protocol.charAt(protocol.length - 1) !== ":")
        protocol += ":";
      var result = protocol + (url.protocol && url.slashes || isSpecial(url.protocol) ? "//" : "");
      if (url.username) {
        result += url.username;
        if (url.password)
          result += ":" + url.password;
        result += "@";
      } else if (url.password) {
        result += ":" + url.password;
        result += "@";
      } else if (url.protocol !== "file:" && isSpecial(url.protocol) && !host && url.pathname !== "/") {
        result += "@";
      }
      if (host[host.length - 1] === ":" || port.test(url.hostname) && !url.port) {
        host += ":";
      }
      result += host + url.pathname;
      query = "object" === typeof url.query ? stringify(url.query) : url.query;
      if (query)
        result += "?" !== query.charAt(0) ? "?" + query : query;
      if (url.hash)
        result += url.hash;
      return result;
    }
    __name(toString, "toString");
    Url.prototype = { set, toString };
    Url.extractProtocol = extractProtocol;
    Url.location = lolcation;
    Url.trimLeft = trimLeft;
    Url.qs = qs;
    module2.exports = Url;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/url.js
var require_url = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/url.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var __importDefault = exports2 && exports2.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.join = exports2.getQueryParams = exports2.withQueryParams = void 0;
    var ensure_1 = require_ensure();
    var qs_1 = __importDefault(require_lib());
    var url_parse_1 = __importDefault(require_url_parse());
    function withQueryParams12(url, params) {
      if (!params) {
        return url;
      }
      const parsedUrl = (0, url_parse_1.default)(url);
      const updatedParams = Object.assign({}, qs_1.default.parse(parsedUrl.query, { ignoreQueryPrefix: true }), params);
      parsedUrl.set("query", qs_1.default.stringify(JSON.parse(JSON.stringify(updatedParams)), { addQueryPrefix: true }));
      return parsedUrl.toString();
    }
    __name(withQueryParams12, "withQueryParams");
    exports2.withQueryParams = withQueryParams12;
    function getQueryParams(url) {
      const parsedUrl = (0, url_parse_1.default)(url);
      return qs_1.default.parse(parsedUrl.query, { ignoreQueryPrefix: true });
    }
    __name(getQueryParams, "getQueryParams");
    exports2.getQueryParams = getQueryParams;
    function join(...tokens) {
      if (!tokens || !tokens.length) {
        return "";
      }
      const combinedTokens = [];
      for (const token of tokens) {
        (0, ensure_1.ensureNonEmptyString)(token);
        if (combinedTokens.length === 0) {
          combinedTokens.push(token);
        } else {
          combinedTokens.push(token.replace(/^\/+/, ""));
        }
        if (!token.endsWith("/")) {
          combinedTokens.push("/");
        }
      }
      const combined = combinedTokens.join("");
      if (!tokens[tokens.length - 1].endsWith("/")) {
        return combined.slice(0, combined.length - 1);
      }
      return combined;
    }
    __name(join, "join");
    exports2.join = join;
  }
});

// node_modules/@codahq/packs-sdk/dist/handler_templates.js
var require_handler_templates = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/handler_templates.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var __importDefault = exports2 && exports2.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.generateObjectResponseHandler = exports2.untransformKeys = exports2.untransformBody = exports2.transformBody = exports2.generateRequestHandler = void 0;
    var clone_1 = __importDefault(require_clone());
    var object_utils_1 = require_object_utils();
    var ensure_1 = require_ensure();
    var schema_1 = require_schema();
    var schema_2 = require_schema();
    var url_1 = require_url();
    function generateParamMap(keys, nameToValueMap, optionalNames) {
      const map = {};
      keys.forEach((key) => {
        let val = nameToValueMap[key];
        if (typeof val === "undefined") {
          if (optionalNames && optionalNames.has(key)) {
            return;
          }
          val = "";
        }
        map[key] = val;
      });
      return map;
    }
    __name(generateParamMap, "generateParamMap");
    function generateQueryParamMap(keys, nameToValueMap, optionalNames) {
      const map = {};
      keys.forEach((key) => {
        let val = nameToValueMap[key];
        if (typeof val === "undefined") {
          if (optionalNames && optionalNames.has(key)) {
            return;
          }
          val = "";
        }
        map[key] = encodeURIComponent(String(val));
      });
      return map;
    }
    __name(generateQueryParamMap, "generateQueryParamMap");
    function formatString(template, params) {
      let result = template;
      for (const [key, value] of Object.entries(params)) {
        result = result.replace(`{${key}}`, value);
      }
      return result;
    }
    __name(formatString, "formatString");
    function generateRequestHandler(request2, parameters) {
      const { url, queryParams, nameMapping: paramNameMapping, bodyTemplate, bodyParams, method, headers, transforms } = request2;
      const indexToNameMap = /* @__PURE__ */ new Map();
      const names = /* @__PURE__ */ new Set();
      const optionalNames = /* @__PURE__ */ new Set();
      parameters.forEach((arg, index) => {
        const name = paramNameMapping && paramNameMapping[arg.name] || arg.name;
        if (names.has(name)) {
          throw new Error(`Duplicate name ${name} detected`);
        }
        names.add(name);
        if (arg.optional) {
          optionalNames.add(name);
        }
        indexToNameMap.set(index, name);
      });
      const hasQueryParams = Boolean(queryParams && queryParams.length);
      const hasBodyParams = Boolean(bodyParams && bodyParams.length);
      return /* @__PURE__ */ __name(function requestHandler(params) {
        const nameMapping = {};
        params.forEach((param, index) => {
          const paramName = (0, ensure_1.ensureExists)(indexToNameMap.get(index));
          const paramTransform = transforms ? transforms[paramName] : void 0;
          if (paramTransform) {
            const transformResult = paramTransform(param);
            if (transformResult && typeof transformResult === "object") {
              Object.assign(nameMapping, transformResult);
            } else {
              nameMapping[paramName] = transformResult;
            }
          } else {
            nameMapping[paramName] = param;
          }
        });
        const baseUrl = formatString(url, generateQueryParamMap(Object.keys(nameMapping), nameMapping));
        const fullUrl = hasQueryParams ? (0, url_1.withQueryParams)(baseUrl, generateQueryParamMap((0, ensure_1.ensureExists)(queryParams), nameMapping, optionalNames)) : baseUrl;
        let body;
        if (bodyTemplate) {
          body = (0, clone_1.default)(bodyTemplate);
        }
        if (hasBodyParams) {
          const currentBodyParams = generateParamMap((0, ensure_1.ensureExists)(bodyParams), nameMapping, optionalNames);
          body = body ? { ...body, ...currentBodyParams } : currentBodyParams;
        }
        return {
          url: fullUrl,
          method,
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            ...headers
          },
          body: body ? JSON.stringify(body) : void 0
        };
      }, "requestHandler");
    }
    __name(generateRequestHandler, "generateRequestHandler");
    exports2.generateRequestHandler = generateRequestHandler;
    function mapKeys(obj, schema) {
      if (!(schema && (0, schema_2.isObject)(schema))) {
        return obj;
      }
      const { properties } = schema;
      const remappedKeys = /* @__PURE__ */ new Map();
      for (const key in properties) {
        if (properties.hasOwnProperty(key) && properties[key].fromKey) {
          const fromKey = (0, ensure_1.ensureExists)(properties[key].fromKey);
          remappedKeys.set(fromKey, [...remappedKeys.get(fromKey) || [], key]);
        }
      }
      const remappedObject = {};
      for (const key in obj) {
        if (!obj.hasOwnProperty(key)) {
          continue;
        }
        const mappedKeys = remappedKeys.get(key) || [key];
        for (const newKey of mappedKeys) {
          if (!schema.properties[newKey] && !schema.includeUnknownProperties) {
            continue;
          }
          remappedObject[newKey] = mappedKeys.length > 1 ? (0, object_utils_1.deepCopy)(obj[key]) : obj[key];
          const keySchema = schema.properties[newKey];
          const currentValue = remappedObject[newKey];
          if (Array.isArray(currentValue) && (0, schema_1.isArray)(keySchema) && (0, schema_2.isObject)(keySchema.items)) {
            remappedObject[newKey] = currentValue.map((val) => mapKeys(val, keySchema.items));
          } else if (typeof currentValue === "object" && (0, schema_2.isObject)(keySchema)) {
            remappedObject[newKey] = mapKeys(currentValue, keySchema);
          }
        }
      }
      return remappedObject;
    }
    __name(mapKeys, "mapKeys");
    function transformBody(body, schema) {
      if ((0, schema_1.isArray)(schema) && (0, schema_2.isObject)(schema.items)) {
        const objects = body;
        const mappedObjs = objects.map((obj) => mapKeys(obj, schema.items));
        return mappedObjs;
      }
      if ((0, schema_2.isObject)(schema)) {
        return mapKeys(body, schema);
      }
      return body;
    }
    __name(transformBody, "transformBody");
    exports2.transformBody = transformBody;
    function getUnmapKeyLookup(schema) {
      const remappedKeys = /* @__PURE__ */ new Map();
      if (!(schema && (0, schema_2.isObject)(schema))) {
        return remappedKeys;
      }
      const { properties } = schema;
      for (const key in properties) {
        if (properties.hasOwnProperty(key) && properties[key].fromKey) {
          const fromKey = (0, ensure_1.ensureExists)(properties[key].fromKey);
          remappedKeys.set(key, fromKey);
        }
      }
      return remappedKeys;
    }
    __name(getUnmapKeyLookup, "getUnmapKeyLookup");
    function unmapKeys(obj, schema) {
      if (!(schema && (0, schema_2.isObject)(schema))) {
        return obj;
      }
      const remappedKeys = getUnmapKeyLookup(schema);
      const remappedObject = {};
      for (const key in obj) {
        if (!obj.hasOwnProperty(key)) {
          continue;
        }
        const newKey = remappedKeys.get(key) || key;
        if (!schema.properties[key] && !schema.includeUnknownProperties) {
          continue;
        }
        remappedObject[newKey] = (0, object_utils_1.deepCopy)(obj[key]);
        const keySchema = schema.properties[key];
        const currentValue = remappedObject[newKey];
        if (Array.isArray(currentValue) && (0, schema_1.isArray)(keySchema) && (0, schema_2.isObject)(keySchema.items)) {
          remappedObject[newKey] = currentValue.map((val) => unmapKeys(val, keySchema.items));
        } else if (typeof currentValue === "object" && (0, schema_2.isObject)(keySchema)) {
          remappedObject[newKey] = unmapKeys(currentValue, keySchema);
        }
      }
      return remappedObject;
    }
    __name(unmapKeys, "unmapKeys");
    function untransformBody(body, schema) {
      if ((0, schema_1.isArray)(schema) && (0, schema_2.isObject)(schema.items)) {
        const objects = body;
        const mappedObjs = objects.map((obj) => unmapKeys(obj, schema.items));
        return mappedObjs;
      }
      if ((0, schema_2.isObject)(schema)) {
        return unmapKeys(body, schema);
      }
      return body;
    }
    __name(untransformBody, "untransformBody");
    exports2.untransformBody = untransformBody;
    function untransformKeys(keys, schema) {
      const schemaObject = (0, schema_1.isArray)(schema) && (0, schema_2.isObject)(schema.items) ? schema.items : schema;
      const remappedKeys = getUnmapKeyLookup(schemaObject);
      return keys.map((key) => remappedKeys.get(key) || key);
    }
    __name(untransformKeys, "untransformKeys");
    exports2.untransformKeys = untransformKeys;
    function generateObjectResponseHandler(response) {
      const { projectKey } = response;
      return /* @__PURE__ */ __name(function objectResponseHandler(resp) {
        const { body } = resp;
        if (typeof body !== "object") {
          return body;
        }
        const projectedBody = projectKey ? body[projectKey] : body;
        return projectedBody;
      }, "objectResponseHandler");
    }
    __name(generateObjectResponseHandler, "generateObjectResponseHandler");
    exports2.generateObjectResponseHandler = generateObjectResponseHandler;
  }
});

// node_modules/@codahq/packs-sdk/dist/api.js
var require_api = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/api.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.maybeRewriteConnectionForFormula = exports2.maybeRewriteConnectionForNamedPropertyOptions = exports2.makeEmptyFormula = exports2.makeTranslateObjectFormula = exports2.makeDynamicSyncTable = exports2.makeSyncTableLegacy = exports2.makeSyncTable = exports2.makeObjectFormula = exports2.makeSimpleAutocompleteMetadataFormula = exports2.autocompleteSearchObjects = exports2.simpleAutocomplete = exports2.makePropertyOptionsFormula = exports2.makeMetadataFormula = exports2.normalizePropertyOptionsResults = exports2.makeFormula = exports2.makeStringFormula = exports2.makeNumericFormula = exports2.UpdateOutcome = exports2.isSyncPackFormula = exports2.isStringPackFormula = exports2.isObjectPackFormula = exports2.check = exports2.makeUserVisibleError = exports2.makeFileArrayParameter = exports2.makeFileParameter = exports2.makeImageArrayParameter = exports2.makeImageParameter = exports2.makeHtmlArrayParameter = exports2.makeHtmlParameter = exports2.makeDateArrayParameter = exports2.makeDateParameter = exports2.makeBooleanArrayParameter = exports2.makeBooleanParameter = exports2.makeNumericArrayParameter = exports2.makeNumericParameter = exports2.makeStringArrayParameter = exports2.makeStringParameter = exports2.makeParameter = exports2.wrapGetSchema = exports2.wrapMetadataFunction = exports2.isDynamicSyncTable = exports2.isUserVisibleError = exports2.ResponseSizeTooLargeError = exports2.MissingScopesError = exports2.StatusCodeError = exports2.UserVisibleError = void 0;
    var api_types_1 = require_api_types();
    var api_types_2 = require_api_types();
    var api_types_3 = require_api_types();
    var api_types_4 = require_api_types();
    var api_types_5 = require_api_types();
    var api_types_6 = require_api_types();
    var schema_1 = require_schema();
    var schema_2 = require_schema();
    var ensure_1 = require_ensure();
    var api_types_7 = require_api_types();
    var api_types_8 = require_api_types();
    var object_utils_1 = require_object_utils();
    var ensure_2 = require_ensure();
    var api_types_9 = require_api_types();
    var handler_templates_1 = require_handler_templates();
    var handler_templates_2 = require_handler_templates();
    var api_types_10 = require_api_types();
    var api_types_11 = require_api_types();
    var object_utils_2 = require_object_utils();
    var schema_3 = require_schema();
    var schema_4 = require_schema();
    var schema_5 = require_schema();
    var schema_6 = require_schema();
    var api_types_12 = require_api_types();
    var migration_1 = require_migration();
    var api_types_13 = require_api_types();
    var schema_7 = require_schema();
    var _UserVisibleError = class _UserVisibleError extends Error {
      /**
       * Use to construct a user-visible error.
       */
      constructor(message, internalError) {
        super(message);
        this.isUserVisible = true;
        this.internalError = internalError;
      }
    };
    __name(_UserVisibleError, "UserVisibleError");
    var UserVisibleError26 = _UserVisibleError;
    exports2.UserVisibleError = UserVisibleError26;
    var _StatusCodeError = class _StatusCodeError extends Error {
      /** @hidden */
      constructor(statusCode, body, options, response) {
        super(`${statusCode} - ${JSON.stringify(body)}`);
        this.name = "StatusCodeError";
        this.statusCode = statusCode;
        this.body = body;
        this.error = body;
        this.options = options;
        let responseBody = response === null || response === void 0 ? void 0 : response.body;
        if (typeof responseBody === "object") {
          responseBody = JSON.stringify(responseBody);
        }
        this.response = { ...response, body: responseBody };
      }
      /** Returns if the error is an instance of StatusCodeError. Note that `instanceof` may not work. */
      static isStatusCodeError(err) {
        return "name" in err && err.name === _StatusCodeError.name;
      }
    };
    __name(_StatusCodeError, "StatusCodeError");
    var StatusCodeError = _StatusCodeError;
    exports2.StatusCodeError = StatusCodeError;
    var _MissingScopesError = class _MissingScopesError extends Error {
      /** @hidden */
      constructor(message) {
        super(message || "Additional permissions are required");
        this.name = "MissingScopesError";
      }
      /** Returns if the error is an instance of MissingScopesError. Note that `instanceof` may not work. */
      static isMissingScopesError(err) {
        return "name" in err && err.name === _MissingScopesError.name;
      }
    };
    __name(_MissingScopesError, "MissingScopesError");
    var MissingScopesError = _MissingScopesError;
    exports2.MissingScopesError = MissingScopesError;
    var _ResponseSizeTooLargeError = class _ResponseSizeTooLargeError extends Error {
      /** @hidden */
      constructor(message) {
        super(message || "Response size too large");
        this.name = "ResponseSizeTooLargeError";
      }
      /** Returns if the error is an instance of ResponseSizeTooLargeError. Note that `instanceof` may not work. */
      static isResponseSizeTooLargeError(err) {
        return "name" in err && err.name === _ResponseSizeTooLargeError.name;
      }
    };
    __name(_ResponseSizeTooLargeError, "ResponseSizeTooLargeError");
    var ResponseSizeTooLargeError = _ResponseSizeTooLargeError;
    exports2.ResponseSizeTooLargeError = ResponseSizeTooLargeError;
    function isUserVisibleError(error) {
      return "isUserVisible" in error && error.isUserVisible;
    }
    __name(isUserVisibleError, "isUserVisibleError");
    exports2.isUserVisibleError = isUserVisibleError;
    function isDynamicSyncTable(syncTable) {
      return "isDynamic" in syncTable;
    }
    __name(isDynamicSyncTable, "isDynamicSyncTable");
    exports2.isDynamicSyncTable = isDynamicSyncTable;
    function wrapMetadataFunction(fnOrFormula) {
      return typeof fnOrFormula === "function" ? makeMetadataFormula(fnOrFormula) : fnOrFormula;
    }
    __name(wrapMetadataFunction, "wrapMetadataFunction");
    exports2.wrapMetadataFunction = wrapMetadataFunction;
    function transformToArraySchema(schema) {
      if ((schema === null || schema === void 0 ? void 0 : schema.type) === schema_2.ValueType.Array) {
        return schema;
      } else {
        return {
          type: schema_2.ValueType.Array,
          items: schema
        };
      }
    }
    __name(transformToArraySchema, "transformToArraySchema");
    function wrapGetSchema(getSchema) {
      if (!getSchema) {
        return;
      }
      return {
        ...getSchema,
        execute(params, context) {
          const schema = getSchema.execute(params, context);
          if ((0, object_utils_2.isPromise)(schema)) {
            return schema.then((value) => transformToArraySchema(value));
          } else {
            return transformToArraySchema(schema);
          }
        }
      };
    }
    __name(wrapGetSchema, "wrapGetSchema");
    exports2.wrapGetSchema = wrapGetSchema;
    function makeParameter28(paramDefinition) {
      const { type, autocomplete: autocompleteDefOrItems, crawlStrategy: crawlStrategyDef, allowManualInput: allowManualInputDef, ...rest } = paramDefinition;
      const actualType = api_types_4.ParameterTypeInputMap[type];
      let autocomplete;
      if (Array.isArray(autocompleteDefOrItems)) {
        const autocompleteDef = makeSimpleAutocompleteMetadataFormula(autocompleteDefOrItems);
        autocomplete = wrapMetadataFunction(autocompleteDef);
      } else {
        autocomplete = wrapMetadataFunction(autocompleteDefOrItems);
      }
      let crawlStrategy;
      if (crawlStrategyDef) {
        if (crawlStrategyDef.parentTable) {
          const { tableName, propertyKey, inheritPermissions } = crawlStrategyDef.parentTable;
          crawlStrategy = {
            parentTable: {
              tableName,
              propertyKey: (0, schema_6.normalizeSchemaKey)(propertyKey),
              inheritPermissions
            }
          };
        } else {
          crawlStrategy = crawlStrategyDef;
        }
      }
      const allowManualInput = !(allowManualInputDef === false);
      return Object.freeze({
        ...rest,
        allowManualInput,
        autocomplete,
        type: actualType,
        crawlStrategy
      });
    }
    __name(makeParameter28, "makeParameter");
    exports2.makeParameter = makeParameter28;
    function makeStringParameter2(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.string });
    }
    __name(makeStringParameter2, "makeStringParameter");
    exports2.makeStringParameter = makeStringParameter2;
    function makeStringArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_13.stringArray });
    }
    __name(makeStringArrayParameter, "makeStringArrayParameter");
    exports2.makeStringArrayParameter = makeStringArrayParameter;
    function makeNumericParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.number });
    }
    __name(makeNumericParameter, "makeNumericParameter");
    exports2.makeNumericParameter = makeNumericParameter;
    function makeNumericArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_12.numberArray });
    }
    __name(makeNumericArrayParameter, "makeNumericArrayParameter");
    exports2.makeNumericArrayParameter = makeNumericArrayParameter;
    function makeBooleanParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.boolean });
    }
    __name(makeBooleanParameter, "makeBooleanParameter");
    exports2.makeBooleanParameter = makeBooleanParameter;
    function makeBooleanArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_7.booleanArray });
    }
    __name(makeBooleanArrayParameter, "makeBooleanArrayParameter");
    exports2.makeBooleanArrayParameter = makeBooleanArrayParameter;
    function makeDateParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.date });
    }
    __name(makeDateParameter, "makeDateParameter");
    exports2.makeDateParameter = makeDateParameter;
    function makeDateArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_8.dateArray });
    }
    __name(makeDateArrayParameter, "makeDateArrayParameter");
    exports2.makeDateArrayParameter = makeDateArrayParameter;
    function makeHtmlParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.html });
    }
    __name(makeHtmlParameter, "makeHtmlParameter");
    exports2.makeHtmlParameter = makeHtmlParameter;
    function makeHtmlArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_10.htmlArray });
    }
    __name(makeHtmlArrayParameter, "makeHtmlArrayParameter");
    exports2.makeHtmlArrayParameter = makeHtmlArrayParameter;
    function makeImageParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.image });
    }
    __name(makeImageParameter, "makeImageParameter");
    exports2.makeImageParameter = makeImageParameter;
    function makeImageArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_11.imageArray });
    }
    __name(makeImageArrayParameter, "makeImageArrayParameter");
    exports2.makeImageArrayParameter = makeImageArrayParameter;
    function makeFileParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.file });
    }
    __name(makeFileParameter, "makeFileParameter");
    exports2.makeFileParameter = makeFileParameter;
    function makeFileArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_9.fileArray });
    }
    __name(makeFileArrayParameter, "makeFileArrayParameter");
    exports2.makeFileArrayParameter = makeFileArrayParameter;
    function makeUserVisibleError(msg) {
      return new UserVisibleError26(msg);
    }
    __name(makeUserVisibleError, "makeUserVisibleError");
    exports2.makeUserVisibleError = makeUserVisibleError;
    function check(condition, msg) {
      if (!condition) {
        throw makeUserVisibleError(msg);
      }
    }
    __name(check, "check");
    exports2.check = check;
    function isObjectPackFormula(fn) {
      return fn.resultType === api_types_6.Type.object;
    }
    __name(isObjectPackFormula, "isObjectPackFormula");
    exports2.isObjectPackFormula = isObjectPackFormula;
    function isStringPackFormula(fn) {
      return fn.resultType === api_types_6.Type.string;
    }
    __name(isStringPackFormula, "isStringPackFormula");
    exports2.isStringPackFormula = isStringPackFormula;
    function isSyncPackFormula(fn) {
      return Boolean(fn.isSyncFormula);
    }
    __name(isSyncPackFormula, "isSyncPackFormula");
    exports2.isSyncPackFormula = isSyncPackFormula;
    var UpdateOutcome;
    (function(UpdateOutcome2) {
      UpdateOutcome2["Success"] = "success";
      UpdateOutcome2["Error"] = "error";
    })(UpdateOutcome || (exports2.UpdateOutcome = UpdateOutcome = {}));
    function makeNumericFormula(definition) {
      return Object.assign({}, definition, { resultType: api_types_6.Type.number });
    }
    __name(makeNumericFormula, "makeNumericFormula");
    exports2.makeNumericFormula = makeNumericFormula;
    function makeStringFormula(definition) {
      const { response } = definition;
      return Object.assign({}, definition, {
        resultType: api_types_6.Type.string,
        ...response && { schema: response.schema }
      });
    }
    __name(makeStringFormula, "makeStringFormula");
    exports2.makeStringFormula = makeStringFormula;
    function makeFormula2(fullDefinition) {
      let formula;
      switch (fullDefinition.resultType) {
        case schema_2.ValueType.String: {
          const def = {
            ...fullDefinition,
            codaType: "codaType" in fullDefinition ? fullDefinition.codaType : void 0,
            formulaSchema: "schema" in fullDefinition ? fullDefinition.schema : void 0
          };
          const { onError: _, resultType: unused, codaType, formulaSchema, ...rest } = def;
          (0, ensure_1.assertCondition)(codaType !== schema_1.ValueHintType.SelectList, "ValueHintType.SelectList is not supported for formula result types.");
          const stringFormula = {
            ...rest,
            resultType: api_types_6.Type.string,
            schema: formulaSchema || (codaType ? { type: schema_2.ValueType.String, codaType } : void 0)
          };
          formula = stringFormula;
          break;
        }
        case schema_2.ValueType.Number: {
          const def = {
            ...fullDefinition,
            codaType: "codaType" in fullDefinition ? fullDefinition.codaType : void 0,
            formulaSchema: "schema" in fullDefinition ? fullDefinition.schema : void 0
          };
          const { onError: _, resultType: unused, codaType, formulaSchema, ...rest } = def;
          const numericFormula = {
            ...rest,
            resultType: api_types_6.Type.number,
            schema: formulaSchema || (codaType ? { type: schema_2.ValueType.Number, codaType } : void 0)
          };
          formula = numericFormula;
          break;
        }
        case schema_2.ValueType.Boolean: {
          const { onError: _, resultType: unused, ...rest } = fullDefinition;
          const booleanFormula = {
            ...rest,
            resultType: api_types_6.Type.boolean
          };
          formula = booleanFormula;
          break;
        }
        case schema_2.ValueType.Array: {
          const { onError: _, resultType: unused, items, ...rest } = fullDefinition;
          const arrayFormula = {
            ...rest,
            // TypeOf<SchemaType<ArraySchema<SchemaT>>> is always Type.object but TS can't infer this.
            resultType: api_types_6.Type.object,
            // The deepCopy() is here to drop property option functions, which have no effect on non-sync formulas.
            schema: (0, object_utils_1.deepCopy)((0, schema_5.normalizeSchema)({ type: schema_2.ValueType.Array, items }))
          };
          formula = arrayFormula;
          break;
        }
        case schema_2.ValueType.Object: {
          const { onError: _, resultType: unused, schema, ...rest } = fullDefinition;
          const objectFormula = {
            ...rest,
            resultType: api_types_6.Type.object,
            // The deepCopy() is here to drop property option functions, which have no effect on non-sync formulas.
            schema: (0, object_utils_1.deepCopy)((0, schema_5.normalizeSchema)(schema))
          };
          formula = objectFormula;
          break;
        }
        default:
          return (0, ensure_2.ensureUnreachable)(fullDefinition);
      }
      const onError = fullDefinition.onError;
      if (onError) {
        const wrappedExecute = formula.execute;
        formula.execute = async function(params, context) {
          try {
            return await wrappedExecute(params, context);
          } catch (err) {
            return onError(err);
          }
        };
      }
      return maybeRewriteConnectionForFormula(formula, fullDefinition.connectionRequirement);
    }
    __name(makeFormula2, "makeFormula");
    exports2.makeFormula = makeFormula2;
    function normalizePropertyOptionsResultsArray(results) {
      return results.map((r) => {
        if (typeof r === "object" && Object.keys(r).length === 2 && "display" in r && "value" in r) {
          return { display: r.display, value: r.value };
        }
        return { display: void 0, value: r };
      });
    }
    __name(normalizePropertyOptionsResultsArray, "normalizePropertyOptionsResultsArray");
    function normalizePropertyOptionsResults(results) {
      if (Array.isArray(results)) {
        return {
          results: normalizePropertyOptionsResultsArray(results)
        };
      }
      const { result: resultsArray, ...otherProps } = results;
      return {
        results: normalizePropertyOptionsResultsArray(resultsArray),
        ...otherProps
      };
    }
    __name(normalizePropertyOptionsResults, "normalizePropertyOptionsResults");
    exports2.normalizePropertyOptionsResults = normalizePropertyOptionsResults;
    function makeMetadataFormula(execute, options) {
      return makeObjectFormula({
        name: "getMetadata",
        description: "Gets metadata",
        // Formula context is serialized here because we do not want to pass objects into
        // regular pack functions (which this is)
        execute([search, serializedFormulaContext], context) {
          let formulaContext = {};
          try {
            formulaContext = JSON.parse(serializedFormulaContext || "");
          } catch (err) {
          }
          return execute(context, search, formulaContext);
        },
        parameters: [
          makeParameter28({
            type: api_types_3.ParameterType.String,
            name: "search",
            description: "Metadata to search for.",
            optional: true
          }),
          makeParameter28({
            type: api_types_3.ParameterType.String,
            name: "formulaContext",
            description: "Serialized JSON for metadata.",
            optional: true
          })
        ],
        examples: [],
        connectionRequirement: (options === null || options === void 0 ? void 0 : options.connectionRequirement) || api_types_1.ConnectionRequirement.Optional
      });
    }
    __name(makeMetadataFormula, "makeMetadataFormula");
    exports2.makeMetadataFormula = makeMetadataFormula;
    function makePropertyOptionsFormula({ execute, schema, name }) {
      if (!(execute instanceof Function)) {
        throw new Error(`Value for execute must be a function`);
      }
      const executeRetyped = execute;
      const innerExecute = /* @__PURE__ */ __name(async ([], context) => executeRetyped(context), "innerExecute");
      const formulaDefn = {
        connectionRequirement: api_types_1.ConnectionRequirement.Optional,
        execute: innerExecute,
        name,
        description: `A property options function for ${name}`,
        parameters: [],
        resultType: schema_2.ValueType.Array,
        items: schema
      };
      const formula = makeFormula2(formulaDefn);
      return formula;
    }
    __name(makePropertyOptionsFormula, "makePropertyOptionsFormula");
    exports2.makePropertyOptionsFormula = makePropertyOptionsFormula;
    function simpleAutocomplete(search, options) {
      const normalizedSearch = (search || "").toLowerCase();
      const filtered = options.filter((option) => {
        const display = typeof option === "string" || typeof option === "number" ? option : option.display;
        return display.toString().toLowerCase().includes(normalizedSearch);
      });
      const metadataResults = [];
      for (const option of filtered) {
        if (typeof option === "string") {
          metadataResults.push({
            value: option,
            display: option
          });
        } else if (typeof option === "number") {
          metadataResults.push({
            value: option,
            display: option.toString()
          });
        } else {
          metadataResults.push(option);
        }
      }
      return Promise.resolve(metadataResults);
    }
    __name(simpleAutocomplete, "simpleAutocomplete");
    exports2.simpleAutocomplete = simpleAutocomplete;
    async function autocompleteSearchObjects(search, objs, displayKey, valueKey) {
      if (typeof search !== "string") {
        throw new TypeError(`Expecting a string for "search" parameter but received ${search}`);
      }
      const normalizedSearch = search.toLowerCase();
      const metadataResults = [];
      for (const obj of objs) {
        const display = obj[displayKey];
        if (!display.toLowerCase().includes(normalizedSearch)) {
          continue;
        }
        const value = obj[valueKey];
        metadataResults.push({ display, value });
      }
      return metadataResults;
    }
    __name(autocompleteSearchObjects, "autocompleteSearchObjects");
    exports2.autocompleteSearchObjects = autocompleteSearchObjects;
    function makeSimpleAutocompleteMetadataFormula(options) {
      return makeMetadataFormula((_context, search) => simpleAutocomplete(search, options), {
        // A connection won't be used here, but if the parent formula uses a connection
        // the execution code is going to try to pass it here. We should fix that.
        connectionRequirement: api_types_1.ConnectionRequirement.Optional
      });
    }
    __name(makeSimpleAutocompleteMetadataFormula, "makeSimpleAutocompleteMetadataFormula");
    exports2.makeSimpleAutocompleteMetadataFormula = makeSimpleAutocompleteMetadataFormula;
    function isResponseHandlerTemplate(obj) {
      return obj && obj.schema;
    }
    __name(isResponseHandlerTemplate, "isResponseHandlerTemplate");
    function isResponseExampleTemplate(obj) {
      return obj && obj.example;
    }
    __name(isResponseExampleTemplate, "isResponseExampleTemplate");
    function makeObjectFormula({ response, ...definition }) {
      let schema;
      if (response) {
        if (isResponseHandlerTemplate(response) && response.schema) {
          const inputSchema = (0, object_utils_1.deepCopy)(response.schema);
          response.schema = (0, schema_5.normalizeSchema)(inputSchema);
          schema = response.schema;
        } else if (isResponseExampleTemplate(response)) {
        }
      }
      let execute = definition.execute;
      if (isResponseHandlerTemplate(response)) {
        const { onError } = response;
        const wrappedExecute = execute;
        const responseHandler = (0, handler_templates_1.generateObjectResponseHandler)(response);
        execute = /* @__PURE__ */ __name(async function exec(params, context) {
          let result;
          try {
            result = await wrappedExecute(params, context);
          } catch (err) {
            if (onError) {
              result = onError(err);
            } else {
              throw err;
            }
          }
          return responseHandler({ body: result || {}, status: 200, headers: {} });
        }, "exec");
      }
      return Object.assign({}, definition, {
        resultType: api_types_6.Type.object,
        execute,
        schema
      });
    }
    __name(makeObjectFormula, "makeObjectFormula");
    exports2.makeObjectFormula = makeObjectFormula;
    function makeSyncTable({ name, description, identityName, schema: inputSchema, formula, connectionRequirement, dynamicOptions = {}, role }) {
      const { getSchema: getSchemaDef, entityName, defaultAddDynamicColumns } = dynamicOptions;
      const { execute: wrappedExecute, executeUpdate: wrappedExecuteUpdate, executeGetPermissions, onError, ...definition } = maybeRewriteConnectionForFormula(formula, connectionRequirement);
      const schemaDef = (0, object_utils_1.deepCopy)(inputSchema);
      if (!identityName) {
        throw new Error(`Sync table schemas must set an identityName`);
      }
      if (schemaDef.identity) {
        if (schemaDef.identity.name && schemaDef.identity.name !== identityName) {
          throw new Error(`Identity name mismatch for sync table ${name}. Either remove the schema's identity.name (${schemaDef.identity.name}) or ensure it matches the table's identityName (${identityName}).`);
        }
        schemaDef.identity = { ...schemaDef.identity, name: identityName };
      } else {
        schemaDef.identity = { name: identityName };
      }
      if (role === api_types_5.TableRole.Users) {
        if (!schemaDef.userEmailProperty) {
          throw new Error(`Sync table schemas with role ${api_types_5.TableRole.Users} must set a userEmailProperty`);
        }
        if (!schemaDef.userIdProperty) {
          throw new Error(`Sync table schemas with role ${api_types_5.TableRole.Users} must set a userIdProperty`);
        }
      }
      if (role === api_types_5.TableRole.GroupMembers) {
        if (!schemaDef.groupIdProperty) {
          throw new Error(`Sync table schemas with role ${api_types_5.TableRole.GroupMembers} must set a groupIdProperty`);
        }
        if (!schemaDef.userIdProperty && !schemaDef.memberGroupIdProperty) {
          throw new Error(`Sync table schemas with role ${api_types_5.TableRole.GroupMembers} must set a userIdProperty or memberGroupIdProperty`);
        }
      }
      const getSchema = wrapGetSchema(wrapMetadataFunction(getSchemaDef));
      const schema = (0, schema_3.makeObjectSchema)(schemaDef);
      let namedPropertyOptions = moveJsPropertyOptionsFunctionsToFormulas({
        inputSchema,
        schema,
        identityName
      });
      if (dynamicOptions.propertyOptions) {
        namedPropertyOptions !== null && namedPropertyOptions !== void 0 ? namedPropertyOptions : namedPropertyOptions = {};
        namedPropertyOptions[api_types_2.OptionsType.Dynamic] = makePropertyOptionsFormula({
          execute: dynamicOptions.propertyOptions,
          schema: (0, schema_3.makeObjectSchema)({
            // A dynamic autocomplete formula can return different result types depending
            // on which property is being autocompleted, so there's no accurate schema
            // type to set on the formula. We just use an empty object schema, but it could
            // be anything.
            properties: {}
          }),
          name: `${identityName}.DynamicPropertyOptions`
        });
      }
      const normalizedSchema = (0, schema_5.normalizeSchema)(schema);
      const formulaSchema = getSchema ? void 0 : { type: schema_2.ValueType.Array, items: normalizedSchema };
      const { identity, id, primary } = (0, migration_1.objectSchemaHelper)(schema);
      if (!(primary && id)) {
        throw new Error(`Sync table schemas should have defined properties for idProperty and displayProperty`);
      }
      if (!identity) {
        throw new Error(`Unknown error creating sync table identity`);
      }
      if (name.includes(" ")) {
        throw new Error("Sync table name should not include spaces");
      }
      const responseHandler = (0, handler_templates_1.generateObjectResponseHandler)({ schema: formulaSchema });
      const execute = /* @__PURE__ */ __name(async function exec(params, context) {
        let syncResult;
        try {
          syncResult = await wrappedExecute(params, context) || {};
        } catch (err) {
          onError === null || onError === void 0 ? void 0 : onError(err);
          throw err;
        }
        const appliedSchema = context.sync.schema;
        const result = responseHandler({ body: syncResult.result || [], status: 200, headers: {} }, appliedSchema);
        const { continuation, completion, deletedItemIds, deletedRowIds, deletionPredicate } = syncResult;
        const returnValue = {
          result
        };
        if (continuation) {
          returnValue.continuation = continuation;
        }
        if (completion) {
          returnValue.completion = completion;
        }
        if (deletedRowIds !== null && deletedRowIds !== void 0 ? deletedRowIds : deletedItemIds) {
          returnValue.deletedRowIds = deletedRowIds !== null && deletedRowIds !== void 0 ? deletedRowIds : deletedItemIds;
          returnValue.deletedItemIds = returnValue.deletedRowIds;
        }
        if (deletionPredicate) {
          returnValue.deletionPredicate = deletionPredicate;
        }
        return returnValue;
      }, "exec");
      const executeUpdate = wrappedExecuteUpdate ? /* @__PURE__ */ __name(async function execUpdate(params, updates, context) {
        const { result } = await wrappedExecuteUpdate(params, updates, context) || {};
        const appliedSchema = context.sync.schema;
        return {
          result: responseHandler({ body: result || [], status: 200, headers: {} }, appliedSchema)
        };
      }, "execUpdate") : void 0;
      return {
        name,
        description,
        schema: normalizedSchema,
        identityName,
        getter: {
          ...definition,
          cacheTtlSecs: 0,
          execute,
          executeUpdate,
          schema: formulaSchema,
          isSyncFormula: true,
          supportsUpdates: Boolean(executeUpdate),
          supportsGetPermissions: Boolean(executeGetPermissions),
          connectionRequirement: definition.connectionRequirement || connectionRequirement,
          resultType: api_types_6.Type.object,
          executeGetPermissions
        },
        getSchema: maybeRewriteConnectionForFormula(getSchema, connectionRequirement),
        entityName,
        defaultAddDynamicColumns,
        namedPropertyOptions: maybeRewriteConnectionForNamedPropertyOptions(namedPropertyOptions, connectionRequirement),
        role
      };
    }
    __name(makeSyncTable, "makeSyncTable");
    exports2.makeSyncTable = makeSyncTable;
    function makeSyncTableLegacy(name, schema, formula, connectionRequirement, dynamicOptions = {}) {
      var _a;
      if (!((_a = schema.identity) === null || _a === void 0 ? void 0 : _a.name)) {
        throw new Error("Legacy sync tables must specify identity.name");
      }
      if (schema.__packId) {
        throw new Error("Do not use the __packId field, it is only for internal Coda use.");
      }
      return makeSyncTable({
        name,
        identityName: schema.identity.name,
        schema,
        formula,
        connectionRequirement,
        dynamicOptions
      });
    }
    __name(makeSyncTableLegacy, "makeSyncTableLegacy");
    exports2.makeSyncTableLegacy = makeSyncTableLegacy;
    function makeDynamicSyncTable({ name, description, getName: getNameDef, getSchema: getSchemaDef, identityName, getDisplayUrl: getDisplayUrlDef, formula, listDynamicUrls: listDynamicUrlsDef, searchDynamicUrls: searchDynamicUrlsDef, entityName, connectionRequirement, defaultAddDynamicColumns, placeholderSchema: placeholderSchemaInput, propertyOptions }) {
      const placeholderSchema = placeholderSchemaInput || // default placeholder only shows a column of id, which will be replaced later by the dynamic schema.
      (0, schema_3.makeObjectSchema)({
        type: schema_2.ValueType.Object,
        idProperty: "id",
        displayProperty: "id",
        identity: { name: identityName },
        properties: {
          id: { type: schema_2.ValueType.String }
        }
      });
      const getName = wrapMetadataFunction(getNameDef);
      const getSchema = wrapMetadataFunction(getSchemaDef);
      const getDisplayUrl = wrapMetadataFunction(getDisplayUrlDef);
      const listDynamicUrls = wrapMetadataFunction(listDynamicUrlsDef);
      const searchDynamicUrls = wrapMetadataFunction(searchDynamicUrlsDef);
      const table = makeSyncTable({
        name,
        description,
        identityName,
        schema: placeholderSchema,
        formula,
        connectionRequirement,
        dynamicOptions: { getSchema, entityName, defaultAddDynamicColumns, propertyOptions }
      });
      return {
        ...table,
        isDynamic: true,
        getDisplayUrl: maybeRewriteConnectionForFormula(getDisplayUrl, connectionRequirement),
        listDynamicUrls: maybeRewriteConnectionForFormula(listDynamicUrls, connectionRequirement),
        searchDynamicUrls: maybeRewriteConnectionForFormula(searchDynamicUrls, connectionRequirement),
        getName: maybeRewriteConnectionForFormula(getName, connectionRequirement)
      };
    }
    __name(makeDynamicSyncTable, "makeDynamicSyncTable");
    exports2.makeDynamicSyncTable = makeDynamicSyncTable;
    function makeTranslateObjectFormula({ response, ...definition }) {
      const { request: request2, ...rest } = definition;
      const { parameters } = rest;
      response.schema = response.schema ? (0, schema_5.normalizeSchema)(response.schema) : void 0;
      const { onError } = response;
      const requestHandler = (0, handler_templates_2.generateRequestHandler)(request2, parameters);
      const responseHandler = (0, handler_templates_1.generateObjectResponseHandler)(response);
      function execute(params, context) {
        return context.fetcher.fetch(requestHandler(params)).catch((err) => {
          onError === null || onError === void 0 ? void 0 : onError(err);
          throw err;
        }).then(responseHandler);
      }
      __name(execute, "execute");
      return Object.assign({}, rest, {
        execute,
        resultType: api_types_6.Type.object,
        schema: response.schema
      });
    }
    __name(makeTranslateObjectFormula, "makeTranslateObjectFormula");
    exports2.makeTranslateObjectFormula = makeTranslateObjectFormula;
    function makeEmptyFormula(definition) {
      const { request: request2, ...rest } = definition;
      const { parameters } = rest;
      const requestHandler = (0, handler_templates_2.generateRequestHandler)(request2, parameters);
      function execute(params, context) {
        return context.fetcher.fetch(requestHandler(params)).then(() => "");
      }
      __name(execute, "execute");
      return Object.assign({}, rest, {
        execute,
        resultType: api_types_6.Type.string
      });
    }
    __name(makeEmptyFormula, "makeEmptyFormula");
    exports2.makeEmptyFormula = makeEmptyFormula;
    function maybeRewriteConnectionForNamedPropertyOptions(namedPropertyOptions, connectionRequirement) {
      if (!namedPropertyOptions) {
        return namedPropertyOptions;
      }
      const result = {};
      for (const name of Object.keys(namedPropertyOptions)) {
        result[name] = maybeRewriteConnectionForFormula(namedPropertyOptions[name], connectionRequirement);
      }
      return result;
    }
    __name(maybeRewriteConnectionForNamedPropertyOptions, "maybeRewriteConnectionForNamedPropertyOptions");
    exports2.maybeRewriteConnectionForNamedPropertyOptions = maybeRewriteConnectionForNamedPropertyOptions;
    function maybeRewriteConnectionForFormula(formula, connectionRequirement) {
      var _a;
      if (formula && connectionRequirement) {
        return {
          ...formula,
          parameters: formula.parameters.map((param) => {
            return {
              ...param,
              autocomplete: param.autocomplete ? maybeRewriteConnectionForFormula(param.autocomplete, connectionRequirement) : void 0
            };
          }),
          varargParameters: (_a = formula.varargParameters) === null || _a === void 0 ? void 0 : _a.map((param) => {
            return {
              ...param,
              autocomplete: param.autocomplete ? maybeRewriteConnectionForFormula(param.autocomplete, connectionRequirement) : void 0
            };
          }),
          connectionRequirement
        };
      }
      return formula;
    }
    __name(maybeRewriteConnectionForFormula, "maybeRewriteConnectionForFormula");
    exports2.maybeRewriteConnectionForFormula = maybeRewriteConnectionForFormula;
    function listPropertiesWithOptionsFunctions(schema) {
      const result = [];
      for (const propertyName of Object.keys(schema.properties)) {
        const propertySchema = (0, schema_4.maybeUnwrapArraySchema)(schema.properties[propertyName]);
        if (!propertySchema || !("options" in propertySchema)) {
          continue;
        }
        const { options } = propertySchema;
        if (!options) {
          continue;
        }
        if (typeof options !== "function") {
          continue;
        }
        result.push(propertyName);
      }
      return result;
    }
    __name(listPropertiesWithOptionsFunctions, "listPropertiesWithOptionsFunctions");
    function moveJsPropertyOptionsFunctionsToFormulas({
      inputSchema,
      // DO NOT MUTATE inputSchema!
      schema,
      identityName
    }) {
      const namedPropertyOptions = {};
      const propertiesWithOptionsFunctions = listPropertiesWithOptionsFunctions(inputSchema);
      if (!propertiesWithOptionsFunctions.length) {
        return void 0;
      }
      for (const propertyName of propertiesWithOptionsFunctions) {
        const inputSchemaWithoutArray = (0, schema_4.maybeUnwrapArraySchema)(inputSchema.properties[propertyName]);
        const outputSchema = (0, schema_4.maybeUnwrapArraySchema)(schema.properties[propertyName]);
        (0, ensure_1.assertCondition)((0, schema_7.unwrappedSchemaSupportsOptions)(inputSchemaWithoutArray), `Property "${propertyName}" must have codaType of ValueHintType.SelectList or ValueHintType.Reference to configure property options`);
        (0, ensure_1.assertCondition)((0, schema_7.unwrappedSchemaSupportsOptions)(outputSchema), `Property "${propertyName}" lost codaType on deep copy?...`);
        outputSchema.options = propertyName;
        namedPropertyOptions[propertyName] = makePropertyOptionsFormula({
          execute: inputSchemaWithoutArray.options,
          schema: schema.properties[propertyName],
          name: `${identityName}.${propertyName}.Options`
        });
      }
      return namedPropertyOptions;
    }
    __name(moveJsPropertyOptionsFunctionsToFormulas, "moveJsPropertyOptionsFunctionsToFormulas");
  }
});

// node_modules/@codahq/packs-sdk/dist/builder.js
var require_builder = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/builder.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.PackDefinitionBuilder = exports2.newPack = void 0;
    var types_1 = require_types();
    var api_types_1 = require_api_types();
    var api_1 = require_api();
    var api_2 = require_api();
    var api_3 = require_api();
    var api_4 = require_api();
    var api_5 = require_api();
    var api_6 = require_api();
    var migration_1 = require_migration();
    var api_7 = require_api();
    function newPack2(definition) {
      return new PackDefinitionBuilder(definition);
    }
    __name(newPack2, "newPack");
    exports2.newPack = newPack2;
    var _PackDefinitionBuilder = class _PackDefinitionBuilder {
      /**
       * Constructs a {@link PackDefinitionBuilder}. However, `coda.newPack()` should be used instead
       * rather than constructing a builder directly.
       */
      constructor(definition) {
        const { formulas, formats, syncTables, networkDomains, defaultAuthentication, systemConnectionAuthentication, version, formulaNamespace } = definition || {};
        this.formulas = formulas || [];
        this.formats = formats || [];
        this.syncTables = syncTables || [];
        this.networkDomains = networkDomains || [];
        this.defaultAuthentication = defaultAuthentication;
        this.systemConnectionAuthentication = systemConnectionAuthentication;
        this.version = version;
        this.formulaNamespace = formulaNamespace || "Deprecated";
      }
      /**
       * Adds a formula definition to this pack.
       *
       * In the web editor, the `/Formula` shortcut will insert a snippet of a skeleton formula.
       *
       * @example
       * ```
       * pack.addFormula({
       *   resultType: ValueType.String,
       *    name: 'MyFormula',
       *    description: 'My description.',
       *    parameters: [
       *      makeParameter({
       *        type: ParameterType.String,
       *        name: 'myParam',
       *        description: 'My param description.',
       *      }),
       *    ],
       *    execute: async ([param]) => {
       *      return `Hello ${param}`;
       *    },
       * });
       * ```
       */
      addFormula(definition) {
        const formula = (0, api_3.makeFormula)({
          ...definition,
          connectionRequirement: definition.connectionRequirement || this._defaultConnectionRequirement
        });
        this.formulas.push(formula);
        return this;
      }
      /**
       * Adds a sync table definition to this pack.
       *
       * In the web editor, the `/SyncTable` shortcut will insert a snippet of a skeleton sync table.
       *
       * @example
       * ```
       * pack.addSyncTable({
       *   name: 'MySyncTable',
       *   identityName: 'EntityName',
       *   schema: coda.makeObjectSchema({
       *     ...
       *   }),
       *   formula: {
       *     ...
       *   },
       * });
       * ```
       */
      addSyncTable(definition) {
        const connectionRequirementToUse = definition.connectionRequirement || this._defaultConnectionRequirement;
        const syncTable = (0, api_4.makeSyncTable)({
          ...definition,
          connectionRequirement: connectionRequirementToUse
        });
        this.syncTables.push(syncTable);
        return this;
      }
      /**
       * Adds a dynamic sync table definition to this pack.
       *
       * In the web editor, the `/DynamicSyncTable` shortcut will insert a snippet of a skeleton sync table.
       *
       * @example
       * ```
       * pack.addDynamicSyncTable({
       *   name: "MySyncTable",
       *   getName: async funciton (context) => {
       *     const response = await context.fetcher.fetch({method: "GET", url: context.sync.dynamicUrl});
       *     return response.body.name;
       *   },
       *   getName: async function (context) => {
       *     const response = await context.fetcher.fetch({method: "GET", url: context.sync.dynamicUrl});
       *     return response.body.browserLink;
       *   },
       *   ...
       * });
       * ```
       */
      addDynamicSyncTable(definition) {
        const dynamicSyncTable = (0, api_2.makeDynamicSyncTable)({
          ...definition,
          connectionRequirement: definition.connectionRequirement || this._defaultConnectionRequirement
        });
        this.syncTables.push(dynamicSyncTable);
        return this;
      }
      /**
       * Adds a column format definition to this pack.
       *
       * In the web editor, the `/ColumnFormat` shortcut will insert a snippet of a skeleton format.
       *
       * @example
       * ```
       * pack.addColumnFormat({
       *   name: 'MyColumn',
       *   formulaName: 'MyFormula',
       * });
       * ```
       */
      addColumnFormat(format) {
        this.formats.push(format);
        return this;
      }
      _wrapAuthenticationFunctions(authentication) {
        const { getConnectionName: getConnectionNameDef, getConnectionUserId: getConnectionUserIdDef, postSetup: postSetupDef, ...rest } = authentication;
        const getConnectionName = (0, api_7.wrapMetadataFunction)(getConnectionNameDef);
        const getConnectionUserId = (0, api_7.wrapMetadataFunction)(getConnectionUserIdDef);
        const postSetup = postSetupDef === null || postSetupDef === void 0 ? void 0 : postSetupDef.map((step) => {
          const getOptions = (0, api_7.wrapMetadataFunction)((0, migration_1.setEndpointDefHelper)(step).getOptions);
          const getOptionsFormula = (0, api_7.wrapMetadataFunction)(step.getOptionsFormula);
          return { ...step, getOptions, getOptionsFormula };
        });
        return { ...rest, getConnectionName, getConnectionUserId, postSetup };
      }
      /**
       * Sets this pack to use authentication for individual users, using the
       * authentication method is the given definition.
       *
       * Each user will need to register an account in order to use this pack.
       *
       * In the web editor, the `/UserAuthentication` shortcut will insert a snippet of a skeleton
       * authentication definition.
       *
       * By default, this will set a default connection (account) requirement, making a user account
       * required to invoke all formulas in this pack unless you specify differently on a particular
       * formula. To change the default, you can pass a `defaultConnectionRequirement` option into
       * this method.
       *
       * @example
       * ```
       * pack.setUserAuthentication({
       *   type: AuthenticationType.HeaderBearerToken,
       * });
       * ```
       */
      setUserAuthentication(authDef) {
        const { defaultConnectionRequirement = api_types_1.ConnectionRequirement.Required, ...authentication } = authDef;
        if (authentication.type === types_1.AuthenticationType.None || authentication.type === types_1.AuthenticationType.Various) {
          this.defaultAuthentication = authentication;
        } else {
          this.defaultAuthentication = this._wrapAuthenticationFunctions(authentication);
        }
        if (authentication.type !== types_1.AuthenticationType.None) {
          this._setDefaultConnectionRequirement(defaultConnectionRequirement);
        }
        return this;
      }
      /**
       * Sets this pack to use authentication provided by you as the maker of this pack.
       *
       * You will need to register credentials to use with this pack. When users use the
       * pack, their requests will be authenticated with those system credentials, they need
       * not register their own account.
       *
       * In the web editor, the `/SystemAuthentication` shortcut will insert a snippet of a skeleton
       * authentication definition.
       *
       * @example
       * ```
       * pack.setSystemAuthentication({
       *   type: AuthenticationType.HeaderBearerToken,
       * });
       * ```
       */
      setSystemAuthentication(systemAuthentication) {
        this.systemConnectionAuthentication = this._wrapAuthenticationFunctions(systemAuthentication);
        return this;
      }
      /**
       * TODO(patrick): Unhide this
       * @hidden
       */
      addAdminAuthentication(adminAuth) {
        if (!this.adminAuthentications) {
          this.adminAuthentications = [];
        }
        this.adminAuthentications.push({
          ...adminAuth,
          authentication: this._wrapAuthenticationFunctions(adminAuth.authentication)
        });
        return this;
      }
      /**
       * Adds the domain that this pack makes HTTP requests to.
       * For example, if your pack makes HTTP requests to "api.example.com",
       * use "example.com" as your network domain.
       *
       * If your pack make HTTP requests, it must declare a network domain,
       * for security purposes. Coda enforces that your pack cannot make requests to
       * any undeclared domains.
       *
       * You are allowed one network domain per pack by default. If your pack needs
       * to connect to multiple domains, contact Coda Support for approval.
       *
       * @example
       * ```
       * pack.addNetworkDomain('example.com');
       * ```
       */
      addNetworkDomain(...domain) {
        this.networkDomains.push(...domain);
        return this;
      }
      /**
       * Sets the semantic version of this pack version, e.g. `'1.2.3'`.
       *
       * This is optional, and you only need to provide a version if you are manually doing
       * semantic versioning, or using the CLI. If using the web editor, you can omit this
       * and the web editor will automatically provide an appropriate semantic version
       * each time you build a version.
       *
       * @example
       * ```
       * pack.setVersion('1.2.3');
       * ```
       */
      setVersion(version) {
        this.version = version;
        return this;
      }
      _setDefaultConnectionRequirement(connectionRequirement) {
        this._defaultConnectionRequirement = connectionRequirement;
        this.formulas = this.formulas.map((formula) => {
          return formula.connectionRequirement ? formula : (0, api_5.maybeRewriteConnectionForFormula)(formula, connectionRequirement);
        });
        this.syncTables = this.syncTables.map((syncTable) => {
          if (syncTable.getter.connectionRequirement) {
            return syncTable;
          } else if ((0, api_1.isDynamicSyncTable)(syncTable)) {
            return {
              ...syncTable,
              getter: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getter, connectionRequirement),
              // These 4 are metadata formulas, so they use ConnectionRequirement.Required
              // by default if you don't specify a connection requirement (a legacy behavior
              // that is confusing and perhaps undesirable now that we have better builders).
              // We don't know if the maker set Required explicitly or if was just the default,
              // so we don't know if we should overwrite the connection requirement. For lack
              // of a better option, we'll override it here regardless. This ensure that these
              // dynamic sync table metadata formulas have the same connetion requirement as the
              // sync table itself, which seems desirable basically 100% of the time and should
              // always work, but it does give rise to confusing behavior that calling
              // setDefaultConnectionRequirement() can wipe away an explicit connection
              // requirement override set on one of these 4 metadata formulas.
              getName: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getName, connectionRequirement),
              getDisplayUrl: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getDisplayUrl, connectionRequirement),
              getSchema: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getSchema, connectionRequirement),
              listDynamicUrls: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.listDynamicUrls, connectionRequirement),
              searchDynamicUrls: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.searchDynamicUrls, connectionRequirement),
              namedPropertyOptions: (0, api_6.maybeRewriteConnectionForNamedPropertyOptions)(syncTable.namedPropertyOptions, connectionRequirement)
            };
          } else {
            return {
              ...syncTable,
              getter: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getter, connectionRequirement),
              getSchema: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getSchema, connectionRequirement),
              namedPropertyOptions: (0, api_6.maybeRewriteConnectionForNamedPropertyOptions)(syncTable.namedPropertyOptions, connectionRequirement)
            };
          }
        });
        return this;
      }
    };
    __name(_PackDefinitionBuilder, "PackDefinitionBuilder");
    var PackDefinitionBuilder = _PackDefinitionBuilder;
    exports2.PackDefinitionBuilder = PackDefinitionBuilder;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/schema.js
var require_schema2 = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/schema.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.getEffectivePropertyKeysFromSchema = void 0;
    var schema_1 = require_schema();
    function getEffectivePropertyKeysFromSchema(schema) {
      if (schema.type === schema_1.ValueType.Array) {
        schema = schema.items;
      }
      if (schema.type !== schema_1.ValueType.Object) {
        return;
      }
      return [...new Set(Object.entries(schema.properties).map(([key, property]) => property.fromKey || key))];
    }
    __name(getEffectivePropertyKeysFromSchema, "getEffectivePropertyKeysFromSchema");
    exports2.getEffectivePropertyKeysFromSchema = getEffectivePropertyKeysFromSchema;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/svg.js
var require_svg = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/svg.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SvgConstants = void 0;
    var SvgConstants;
    (function(SvgConstants2) {
      SvgConstants2.DarkModeFragmentId = "DarkMode";
      SvgConstants2.DataUrlPrefix = "data:image/svg+xml;base64,";
      SvgConstants2.DataUrlPrefixWithDarkModeSupport = "data:image/svg+xml;supportsDarkMode=1;base64,";
    })(SvgConstants || (exports2.SvgConstants = SvgConstants = {}));
  }
});

// node_modules/@codahq/packs-sdk/dist/index.js
var require_dist = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/index.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.makeObjectSchema = exports2.makeAttributionNode = exports2.generateSchema = exports2.ValueType = exports2.ValueHintType = exports2.ScaleIconSet = exports2.PropertyLabelValueTemplate = exports2.LinkDisplayType = exports2.IndexingStrategy = exports2.ImageOutline = exports2.ImageShapeStyle = exports2.ImageCornerStyle = exports2.EmailDisplayType = exports2.DurationUnit = exports2.CurrencyFormat = exports2.AttributionNodeType = exports2.ensureUnreachable = exports2.ensureNonEmptyString = exports2.ensureExists = exports2.assertCondition = exports2.SvgConstants = exports2.getEffectivePropertyKeysFromSchema = exports2.withQueryParams = exports2.joinUrl = exports2.getQueryParams = exports2.simpleAutocomplete = exports2.makeSimpleAutocompleteMetadataFormula = exports2.autocompleteSearchObjects = exports2.makeParameter = exports2.makeTranslateObjectFormula = exports2.makeSyncTable = exports2.makeFormula = exports2.makeEmptyFormula = exports2.makeDynamicSyncTable = exports2.makePropertyOptionsFormula = exports2.makeMetadataFormula = exports2.UserVisibleError = exports2.Type = exports2.MissingScopesError = exports2.StatusCodeError = exports2.PrecannedDateRange = exports2.ParameterType = exports2.NetworkConnection = exports2.UpdateOutcome = exports2.ConnectionRequirement = exports2.OptionsType = exports2.PackDefinitionBuilder = exports2.newPack = exports2.PostSetupType = exports2.AuthenticationType = void 0;
    exports2.TokenExchangeCredentialsLocation = exports2.ValidFetchMethods = exports2.withIdentity = exports2.makeSchema = exports2.makeReferenceSchemaFromObjectSchema = void 0;
    var types_1 = require_types();
    Object.defineProperty(exports2, "AuthenticationType", { enumerable: true, get: function() {
      return types_1.AuthenticationType;
    } });
    var types_2 = require_types();
    Object.defineProperty(exports2, "PostSetupType", { enumerable: true, get: function() {
      return types_2.PostSetupType;
    } });
    var builder_1 = require_builder();
    Object.defineProperty(exports2, "newPack", { enumerable: true, get: function() {
      return builder_1.newPack;
    } });
    var builder_2 = require_builder();
    Object.defineProperty(exports2, "PackDefinitionBuilder", { enumerable: true, get: function() {
      return builder_2.PackDefinitionBuilder;
    } });
    var api_types_1 = require_api_types();
    Object.defineProperty(exports2, "OptionsType", { enumerable: true, get: function() {
      return api_types_1.OptionsType;
    } });
    var api_types_2 = require_api_types();
    Object.defineProperty(exports2, "ConnectionRequirement", { enumerable: true, get: function() {
      return api_types_2.ConnectionRequirement;
    } });
    var api_1 = require_api();
    Object.defineProperty(exports2, "UpdateOutcome", { enumerable: true, get: function() {
      return api_1.UpdateOutcome;
    } });
    var api_types_3 = require_api_types();
    Object.defineProperty(exports2, "NetworkConnection", { enumerable: true, get: function() {
      return api_types_3.NetworkConnection;
    } });
    var api_types_4 = require_api_types();
    Object.defineProperty(exports2, "ParameterType", { enumerable: true, get: function() {
      return api_types_4.ParameterType;
    } });
    var api_types_5 = require_api_types();
    Object.defineProperty(exports2, "PrecannedDateRange", { enumerable: true, get: function() {
      return api_types_5.PrecannedDateRange;
    } });
    var api_2 = require_api();
    Object.defineProperty(exports2, "StatusCodeError", { enumerable: true, get: function() {
      return api_2.StatusCodeError;
    } });
    var api_3 = require_api();
    Object.defineProperty(exports2, "MissingScopesError", { enumerable: true, get: function() {
      return api_3.MissingScopesError;
    } });
    var api_types_6 = require_api_types();
    Object.defineProperty(exports2, "Type", { enumerable: true, get: function() {
      return api_types_6.Type;
    } });
    var api_4 = require_api();
    Object.defineProperty(exports2, "UserVisibleError", { enumerable: true, get: function() {
      return api_4.UserVisibleError;
    } });
    var api_5 = require_api();
    Object.defineProperty(exports2, "makeMetadataFormula", { enumerable: true, get: function() {
      return api_5.makeMetadataFormula;
    } });
    var api_6 = require_api();
    Object.defineProperty(exports2, "makePropertyOptionsFormula", { enumerable: true, get: function() {
      return api_6.makePropertyOptionsFormula;
    } });
    var api_7 = require_api();
    Object.defineProperty(exports2, "makeDynamicSyncTable", { enumerable: true, get: function() {
      return api_7.makeDynamicSyncTable;
    } });
    var api_8 = require_api();
    Object.defineProperty(exports2, "makeEmptyFormula", { enumerable: true, get: function() {
      return api_8.makeEmptyFormula;
    } });
    var api_9 = require_api();
    Object.defineProperty(exports2, "makeFormula", { enumerable: true, get: function() {
      return api_9.makeFormula;
    } });
    var api_10 = require_api();
    Object.defineProperty(exports2, "makeSyncTable", { enumerable: true, get: function() {
      return api_10.makeSyncTable;
    } });
    var api_11 = require_api();
    Object.defineProperty(exports2, "makeTranslateObjectFormula", { enumerable: true, get: function() {
      return api_11.makeTranslateObjectFormula;
    } });
    var api_12 = require_api();
    Object.defineProperty(exports2, "makeParameter", { enumerable: true, get: function() {
      return api_12.makeParameter;
    } });
    var api_13 = require_api();
    Object.defineProperty(exports2, "autocompleteSearchObjects", { enumerable: true, get: function() {
      return api_13.autocompleteSearchObjects;
    } });
    var api_14 = require_api();
    Object.defineProperty(exports2, "makeSimpleAutocompleteMetadataFormula", { enumerable: true, get: function() {
      return api_14.makeSimpleAutocompleteMetadataFormula;
    } });
    var api_15 = require_api();
    Object.defineProperty(exports2, "simpleAutocomplete", { enumerable: true, get: function() {
      return api_15.simpleAutocomplete;
    } });
    var url_1 = require_url();
    Object.defineProperty(exports2, "getQueryParams", { enumerable: true, get: function() {
      return url_1.getQueryParams;
    } });
    var url_2 = require_url();
    Object.defineProperty(exports2, "joinUrl", { enumerable: true, get: function() {
      return url_2.join;
    } });
    var url_3 = require_url();
    Object.defineProperty(exports2, "withQueryParams", { enumerable: true, get: function() {
      return url_3.withQueryParams;
    } });
    var schema_1 = require_schema2();
    Object.defineProperty(exports2, "getEffectivePropertyKeysFromSchema", { enumerable: true, get: function() {
      return schema_1.getEffectivePropertyKeysFromSchema;
    } });
    var svg_1 = require_svg();
    Object.defineProperty(exports2, "SvgConstants", { enumerable: true, get: function() {
      return svg_1.SvgConstants;
    } });
    var ensure_1 = require_ensure();
    Object.defineProperty(exports2, "assertCondition", { enumerable: true, get: function() {
      return ensure_1.assertCondition;
    } });
    var ensure_2 = require_ensure();
    Object.defineProperty(exports2, "ensureExists", { enumerable: true, get: function() {
      return ensure_2.ensureExists;
    } });
    var ensure_3 = require_ensure();
    Object.defineProperty(exports2, "ensureNonEmptyString", { enumerable: true, get: function() {
      return ensure_3.ensureNonEmptyString;
    } });
    var ensure_4 = require_ensure();
    Object.defineProperty(exports2, "ensureUnreachable", { enumerable: true, get: function() {
      return ensure_4.ensureUnreachable;
    } });
    var schema_2 = require_schema();
    Object.defineProperty(exports2, "AttributionNodeType", { enumerable: true, get: function() {
      return schema_2.AttributionNodeType;
    } });
    var schema_3 = require_schema();
    Object.defineProperty(exports2, "CurrencyFormat", { enumerable: true, get: function() {
      return schema_3.CurrencyFormat;
    } });
    var schema_4 = require_schema();
    Object.defineProperty(exports2, "DurationUnit", { enumerable: true, get: function() {
      return schema_4.DurationUnit;
    } });
    var schema_5 = require_schema();
    Object.defineProperty(exports2, "EmailDisplayType", { enumerable: true, get: function() {
      return schema_5.EmailDisplayType;
    } });
    var schema_6 = require_schema();
    Object.defineProperty(exports2, "ImageCornerStyle", { enumerable: true, get: function() {
      return schema_6.ImageCornerStyle;
    } });
    var schema_7 = require_schema();
    Object.defineProperty(exports2, "ImageShapeStyle", { enumerable: true, get: function() {
      return schema_7.ImageShapeStyle;
    } });
    var schema_8 = require_schema();
    Object.defineProperty(exports2, "ImageOutline", { enumerable: true, get: function() {
      return schema_8.ImageOutline;
    } });
    var schema_9 = require_schema();
    Object.defineProperty(exports2, "IndexingStrategy", { enumerable: true, get: function() {
      return schema_9.IndexingStrategy;
    } });
    var schema_10 = require_schema();
    Object.defineProperty(exports2, "LinkDisplayType", { enumerable: true, get: function() {
      return schema_10.LinkDisplayType;
    } });
    var schema_11 = require_schema();
    Object.defineProperty(exports2, "PropertyLabelValueTemplate", { enumerable: true, get: function() {
      return schema_11.PropertyLabelValueTemplate;
    } });
    var schema_12 = require_schema();
    Object.defineProperty(exports2, "ScaleIconSet", { enumerable: true, get: function() {
      return schema_12.ScaleIconSet;
    } });
    var schema_13 = require_schema();
    Object.defineProperty(exports2, "ValueHintType", { enumerable: true, get: function() {
      return schema_13.ValueHintType;
    } });
    var schema_14 = require_schema();
    Object.defineProperty(exports2, "ValueType", { enumerable: true, get: function() {
      return schema_14.ValueType;
    } });
    var schema_15 = require_schema();
    Object.defineProperty(exports2, "generateSchema", { enumerable: true, get: function() {
      return schema_15.generateSchema;
    } });
    var schema_16 = require_schema();
    Object.defineProperty(exports2, "makeAttributionNode", { enumerable: true, get: function() {
      return schema_16.makeAttributionNode;
    } });
    var schema_17 = require_schema();
    Object.defineProperty(exports2, "makeObjectSchema", { enumerable: true, get: function() {
      return schema_17.makeObjectSchema;
    } });
    var schema_18 = require_schema();
    Object.defineProperty(exports2, "makeReferenceSchemaFromObjectSchema", { enumerable: true, get: function() {
      return schema_18.makeReferenceSchemaFromObjectSchema;
    } });
    var schema_19 = require_schema();
    Object.defineProperty(exports2, "makeSchema", { enumerable: true, get: function() {
      return schema_19.makeSchema;
    } });
    var schema_20 = require_schema();
    Object.defineProperty(exports2, "withIdentity", { enumerable: true, get: function() {
      return schema_20.withIdentity;
    } });
    var api_types_7 = require_api_types();
    Object.defineProperty(exports2, "ValidFetchMethods", { enumerable: true, get: function() {
      return api_types_7.ValidFetchMethods;
    } });
    var types_3 = require_types();
    Object.defineProperty(exports2, "TokenExchangeCredentialsLocation", { enumerable: true, get: function() {
      return types_3.TokenExchangeCredentialsLocation;
    } });
  }
});

// node_modules/@terraformer/arcgis/dist/t-arcgis.umd.js
var require_t_arcgis_umd = __commonJS({
  "node_modules/@terraformer/arcgis/dist/t-arcgis.umd.js"(exports2, module2) {
    init_crypto_shim();
    (function(global2, factory) {
      typeof exports2 === "object" && typeof module2 !== "undefined" ? factory(exports2) : typeof define === "function" && define.amd ? define(["exports"], factory) : (global2 = typeof globalThis !== "undefined" ? globalThis : global2 || self, factory(global2.Terraformer = global2.Terraformer || {}));
    })(exports2, function(exports3) {
      "use strict";
      var edgeIntersectsEdge = /* @__PURE__ */ __name(function edgeIntersectsEdge2(a1, a2, b1, b2) {
        var uaT = (b2[0] - b1[0]) * (a1[1] - b1[1]) - (b2[1] - b1[1]) * (a1[0] - b1[0]);
        var ubT = (a2[0] - a1[0]) * (a1[1] - b1[1]) - (a2[1] - a1[1]) * (a1[0] - b1[0]);
        var uB = (b2[1] - b1[1]) * (a2[0] - a1[0]) - (b2[0] - b1[0]) * (a2[1] - a1[1]);
        if (uB !== 0) {
          var ua = uaT / uB;
          var ub = ubT / uB;
          if (ua >= 0 && ua <= 1 && ub >= 0 && ub <= 1) {
            return true;
          }
        }
        return false;
      }, "edgeIntersectsEdge");
      var coordinatesContainPoint = /* @__PURE__ */ __name(function coordinatesContainPoint2(coordinates, point) {
        var contains = false;
        for (var i = -1, l = coordinates.length, j = l - 1; ++i < l; j = i) {
          if ((coordinates[i][1] <= point[1] && point[1] < coordinates[j][1] || coordinates[j][1] <= point[1] && point[1] < coordinates[i][1]) && point[0] < (coordinates[j][0] - coordinates[i][0]) * (point[1] - coordinates[i][1]) / (coordinates[j][1] - coordinates[i][1]) + coordinates[i][0]) {
            contains = !contains;
          }
        }
        return contains;
      }, "coordinatesContainPoint");
      var pointsEqual = /* @__PURE__ */ __name(function pointsEqual2(a, b) {
        for (var i = 0; i < a.length; i++) {
          if (a[i] !== b[i]) {
            return false;
          }
        }
        return true;
      }, "pointsEqual");
      var arrayIntersectsArray = /* @__PURE__ */ __name(function arrayIntersectsArray2(a, b) {
        for (var i = 0; i < a.length - 1; i++) {
          for (var j = 0; j < b.length - 1; j++) {
            if (edgeIntersectsEdge(a[i], a[i + 1], b[j], b[j + 1])) {
              return true;
            }
          }
        }
        return false;
      }, "arrayIntersectsArray");
      var closeRing = /* @__PURE__ */ __name(function closeRing2(coordinates) {
        if (!pointsEqual(coordinates[0], coordinates[coordinates.length - 1])) {
          coordinates.push(coordinates[0]);
        }
        return coordinates;
      }, "closeRing");
      var ringIsClockwise = /* @__PURE__ */ __name(function ringIsClockwise2(ringToTest) {
        var total = 0;
        var i = 0;
        var rLength = ringToTest.length;
        var pt1 = ringToTest[i];
        var pt2;
        for (i; i < rLength - 1; i++) {
          pt2 = ringToTest[i + 1];
          total += (pt2[0] - pt1[0]) * (pt2[1] + pt1[1]);
          pt1 = pt2;
        }
        return total >= 0;
      }, "ringIsClockwise");
      var shallowClone = /* @__PURE__ */ __name(function shallowClone2(obj) {
        var target = {};
        for (var i in obj) {
          if (obj.hasOwnProperty(i)) {
            target[i] = obj[i];
          }
        }
        return target;
      }, "shallowClone");
      var coordinatesContainCoordinates = /* @__PURE__ */ __name(function coordinatesContainCoordinates2(outer, inner) {
        var intersects = arrayIntersectsArray(outer, inner);
        var contains = coordinatesContainPoint(outer, inner[0]);
        if (!intersects && contains) {
          return true;
        }
        return false;
      }, "coordinatesContainCoordinates");
      var convertRingsToGeoJSON = /* @__PURE__ */ __name(function convertRingsToGeoJSON2(rings) {
        var outerRings = [];
        var holes = [];
        var x;
        var outerRing;
        var hole;
        for (var r = 0; r < rings.length; r++) {
          var ring = closeRing(rings[r].slice(0));
          if (ring.length < 4) {
            continue;
          }
          if (ringIsClockwise(ring)) {
            var polygon = [ring.slice().reverse()];
            outerRings.push(polygon);
          } else {
            holes.push(ring.slice().reverse());
          }
        }
        var uncontainedHoles = [];
        while (holes.length) {
          hole = holes.pop();
          var contained = false;
          for (x = outerRings.length - 1; x >= 0; x--) {
            outerRing = outerRings[x][0];
            if (coordinatesContainCoordinates(outerRing, hole)) {
              outerRings[x].push(hole);
              contained = true;
              break;
            }
          }
          if (!contained) {
            uncontainedHoles.push(hole);
          }
        }
        while (uncontainedHoles.length) {
          hole = uncontainedHoles.pop();
          var intersects = false;
          for (x = outerRings.length - 1; x >= 0; x--) {
            outerRing = outerRings[x][0];
            if (arrayIntersectsArray(outerRing, hole)) {
              outerRings[x].push(hole);
              intersects = true;
              break;
            }
          }
          if (!intersects) {
            outerRings.push([hole.reverse()]);
          }
        }
        if (outerRings.length === 1) {
          return {
            type: "Polygon",
            coordinates: outerRings[0]
          };
        } else {
          return {
            type: "MultiPolygon",
            coordinates: outerRings
          };
        }
      }, "convertRingsToGeoJSON");
      var getId = /* @__PURE__ */ __name(function getId2(attributes, idAttribute) {
        var keys = idAttribute ? [idAttribute, "OBJECTID", "FID"] : ["OBJECTID", "FID"];
        for (var i = 0; i < keys.length; i++) {
          var key = keys[i];
          if (key in attributes && (typeof attributes[key] === "string" || typeof attributes[key] === "number")) {
            return attributes[key];
          }
        }
        throw Error("No valid id attribute found");
      }, "getId");
      var arcgisToGeoJSON6 = /* @__PURE__ */ __name(function arcgisToGeoJSON7(arcgis, idAttribute) {
        var geojson = {};
        if (arcgis.features) {
          geojson.type = "FeatureCollection";
          geojson.features = [];
          for (var i = 0; i < arcgis.features.length; i++) {
            geojson.features.push(arcgisToGeoJSON7(arcgis.features[i], idAttribute));
          }
        }
        if (typeof arcgis.x === "number" && typeof arcgis.y === "number") {
          geojson.type = "Point";
          geojson.coordinates = [arcgis.x, arcgis.y];
          if (typeof arcgis.z === "number") {
            geojson.coordinates.push(arcgis.z);
          }
        }
        if (arcgis.points) {
          geojson.type = "MultiPoint";
          geojson.coordinates = arcgis.points.slice(0);
        }
        if (arcgis.paths) {
          if (arcgis.paths.length === 1) {
            geojson.type = "LineString";
            geojson.coordinates = arcgis.paths[0].slice(0);
          } else {
            geojson.type = "MultiLineString";
            geojson.coordinates = arcgis.paths.slice(0);
          }
        }
        if (arcgis.rings) {
          geojson = convertRingsToGeoJSON(arcgis.rings.slice(0));
        }
        if (typeof arcgis.xmin === "number" && typeof arcgis.ymin === "number" && typeof arcgis.xmax === "number" && typeof arcgis.ymax === "number") {
          geojson.type = "Polygon";
          geojson.coordinates = [[[arcgis.xmax, arcgis.ymax], [arcgis.xmin, arcgis.ymax], [arcgis.xmin, arcgis.ymin], [arcgis.xmax, arcgis.ymin], [arcgis.xmax, arcgis.ymax]]];
        }
        if (arcgis.geometry || arcgis.attributes) {
          geojson.type = "Feature";
          geojson.geometry = arcgis.geometry ? arcgisToGeoJSON7(arcgis.geometry) : null;
          geojson.properties = arcgis.attributes ? shallowClone(arcgis.attributes) : null;
          if (arcgis.attributes) {
            try {
              geojson.id = getId(arcgis.attributes, idAttribute);
            } catch (err) {
            }
          }
        }
        if (JSON.stringify(geojson.geometry) === JSON.stringify({})) {
          geojson.geometry = null;
        }
        if (arcgis.spatialReference && arcgis.spatialReference.wkid && arcgis.spatialReference.wkid !== 4326) {
          console.warn("Object converted in non-standard crs - " + JSON.stringify(arcgis.spatialReference));
        }
        return geojson;
      }, "arcgisToGeoJSON");
      var orientRings = /* @__PURE__ */ __name(function orientRings2(poly) {
        var output = [];
        var polygon = poly.slice(0);
        var outerRing = closeRing(polygon.shift().slice(0));
        if (outerRing.length >= 4) {
          if (!ringIsClockwise(outerRing)) {
            outerRing.reverse();
          }
          output.push(outerRing);
          for (var i = 0; i < polygon.length; i++) {
            var hole = closeRing(polygon[i].slice(0));
            if (hole.length >= 4) {
              if (ringIsClockwise(hole)) {
                hole.reverse();
              }
              output.push(hole);
            }
          }
        }
        return output;
      }, "orientRings");
      var flattenMultiPolygonRings = /* @__PURE__ */ __name(function flattenMultiPolygonRings2(rings) {
        var output = [];
        for (var i = 0; i < rings.length; i++) {
          var polygon = orientRings(rings[i]);
          for (var x = polygon.length - 1; x >= 0; x--) {
            var ring = polygon[x].slice(0);
            output.push(ring);
          }
        }
        return output;
      }, "flattenMultiPolygonRings");
      var geojsonToArcGIS = /* @__PURE__ */ __name(function geojsonToArcGIS2(geojson, idAttribute) {
        idAttribute = idAttribute || "OBJECTID";
        var spatialReference = {
          wkid: 4326
        };
        var result = {};
        var i;
        switch (geojson.type) {
          case "Point":
            result.x = geojson.coordinates[0];
            result.y = geojson.coordinates[1];
            if (geojson.coordinates[2] != null) {
              result.z = geojson.coordinates[2];
            }
            result.spatialReference = spatialReference;
            break;
          case "MultiPoint":
            result.points = geojson.coordinates.slice(0);
            if (geojson.coordinates[0][2] != null) {
              result.hasZ = true;
            }
            result.spatialReference = spatialReference;
            break;
          case "LineString":
            result.paths = [geojson.coordinates.slice(0)];
            if (geojson.coordinates[0][2] != null) {
              result.hasZ = true;
            }
            result.spatialReference = spatialReference;
            break;
          case "MultiLineString":
            result.paths = geojson.coordinates.slice(0);
            if (geojson.coordinates[0][0][2] != null) {
              result.hasZ = true;
            }
            result.spatialReference = spatialReference;
            break;
          case "Polygon":
            result.rings = orientRings(geojson.coordinates.slice(0));
            if (geojson.coordinates[0][0][2] != null) {
              result.hasZ = true;
            }
            result.spatialReference = spatialReference;
            break;
          case "MultiPolygon":
            result.rings = flattenMultiPolygonRings(geojson.coordinates.slice(0));
            if (geojson.coordinates[0][0][0][2] != null) {
              result.hasZ = true;
            }
            result.spatialReference = spatialReference;
            break;
          case "Feature":
            if (geojson.geometry) {
              result.geometry = geojsonToArcGIS2(geojson.geometry, idAttribute);
            }
            result.attributes = geojson.properties ? shallowClone(geojson.properties) : {};
            if (geojson.id) {
              result.attributes[idAttribute] = geojson.id;
            }
            break;
          case "FeatureCollection":
            result = [];
            for (i = 0; i < geojson.features.length; i++) {
              result.push(geojsonToArcGIS2(geojson.features[i], idAttribute));
            }
            break;
          case "GeometryCollection":
            result = [];
            for (i = 0; i < geojson.geometries.length; i++) {
              result.push(geojsonToArcGIS2(geojson.geometries[i], idAttribute));
            }
            break;
        }
        return result;
      }, "geojsonToArcGIS");
      exports3.arcgisToGeoJSON = arcgisToGeoJSON6;
      exports3.geojsonToArcGIS = geojsonToArcGIS;
      Object.defineProperty(exports3, "__esModule", { value: true });
    });
  }
});

// src/pack.ts
var pack_exports = {};
__export(pack_exports, {
  default: () => pack_default,
  pack: () => pack
});
module.exports = __toCommonJS(pack_exports);
init_crypto_shim();
var coda78 = __toESM(require_dist());

// src/syncTables/AllGisServices.ts
init_crypto_shim();
var coda3 = __toESM(require_dist());

// src/helpers/arcgis.ts
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/index.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/add.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/index.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/request.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/encode-form-data.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/process-params.js
init_crypto_shim();
function requiresFormData(params) {
  return Object.keys(params).some((key) => {
    let value = params[key];
    if (!value) {
      return false;
    }
    if (value && value.toParam) {
      value = value.toParam();
    }
    const type = value.constructor.name;
    switch (type) {
      case "Array":
        return false;
      case "Object":
        return false;
      case "Date":
        return false;
      case "Function":
        return false;
      case "Boolean":
        return false;
      case "String":
        return false;
      case "Number":
        return false;
      default:
        return true;
    }
  });
}
__name(requiresFormData, "requiresFormData");
function processParams(params) {
  const newParams = {};
  Object.keys(params).forEach((key) => {
    var _a, _b;
    let param = params[key];
    if (param && param.toParam) {
      param = param.toParam();
    }
    if (!param && param !== 0 && typeof param !== "boolean" && typeof param !== "string") {
      return;
    }
    const type = param.constructor.name;
    let value;
    switch (type) {
      case "Array":
        const firstElementType = (_b = (_a = param[0]) === null || _a === void 0 ? void 0 : _a.constructor) === null || _b === void 0 ? void 0 : _b.name;
        value = firstElementType === "Array" ? param : firstElementType === "Object" ? JSON.stringify(param) : param.join(",");
        break;
      case "Object":
        value = JSON.stringify(param);
        break;
      case "Date":
        value = param.valueOf();
        break;
      case "Function":
        value = null;
        break;
      case "Boolean":
        value = param + "";
        break;
      default:
        value = param;
        break;
    }
    if (value || value === 0 || typeof value === "string" || Array.isArray(value)) {
      newParams[key] = value;
    }
  });
  return newParams;
}
__name(processParams, "processParams");

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/encode-query-string.js
init_crypto_shim();
function encodeParam(key, value) {
  if (Array.isArray(value) && value[0] && Array.isArray(value[0])) {
    return value.map((arrayElem) => encodeParam(key, arrayElem)).join("&");
  }
  return encodeURIComponent(key) + "=" + encodeURIComponent(value);
}
__name(encodeParam, "encodeParam");
function encodeQueryString(params) {
  const newParams = processParams(params);
  return Object.keys(newParams).map((key) => {
    return encodeParam(key, newParams[key]);
  }).join("&");
}
__name(encodeQueryString, "encodeQueryString");

// node_modules/@esri/arcgis-rest-form-data/browser-ponyfill.mjs
init_crypto_shim();
var FormData = globalThis.FormData;
var File = globalThis.File;
var Blob2 = globalThis.Blob;

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/encode-form-data.js
function encodeFormData(params, forceFormData) {
  const useFormData = requiresFormData(params) || forceFormData;
  const newParams = processParams(params);
  if (useFormData) {
    const formData = new FormData();
    Object.keys(newParams).forEach((key) => {
      if (typeof Blob !== "undefined" && newParams[key] instanceof Blob) {
        const filename = newParams["fileName"] || newParams[key].name || key;
        formData.append(key, newParams[key], filename);
      } else {
        formData.append(key, newParams[key]);
      }
    });
    return formData;
  } else {
    return encodeQueryString(params);
  }
}
__name(encodeFormData, "encodeFormData");

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/ArcGISRequestError.js
init_crypto_shim();
var _ArcGISRequestError = class _ArcGISRequestError extends Error {
  /**
   * Create a new `ArcGISRequestError`  object.
   *
   * @param message - The error message from the API
   * @param code - The error code from the API
   * @param response - The original response from the API that caused the error
   * @param url - The original url of the request
   * @param options - The original options and parameters of the request
   */
  constructor(message, code, response, url, options) {
    super(message);
    const actualProto = new.target.prototype;
    Object.setPrototypeOf(this, actualProto);
    message = message || "UNKNOWN_ERROR";
    code = code || "UNKNOWN_ERROR_CODE";
    this.name = "ArcGISRequestError";
    this.message = code === "UNKNOWN_ERROR_CODE" ? message : `${code}: ${message}`;
    this.originalMessage = message;
    this.code = code;
    this.response = response;
    this.url = url;
    this.options = options;
  }
};
__name(_ArcGISRequestError, "ArcGISRequestError");
var ArcGISRequestError = _ArcGISRequestError;

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/warn.js
init_crypto_shim();
function warn(message) {
  if (console && console.warn) {
    console.warn.apply(console, [message]);
  }
}
__name(warn, "warn");

// node_modules/@esri/arcgis-rest-fetch/browser-ponyfill.mjs
init_crypto_shim();
function getFetch() {
  return Promise.resolve({
    fetch: globalThis.fetch,
    Headers: globalThis.Headers,
    Response: globalThis.Response,
    Request: globalThis.Request
  });
}
__name(getFetch, "getFetch");

// node_modules/@esri/arcgis-rest-request/dist/esm/request.js
var NODEJS_DEFAULT_REFERER_HEADER = `@esri/arcgis-rest-js`;
function getDefaultRequestOptions() {
  return globalThis.DEFAULT_ARCGIS_REQUEST_OPTIONS || {
    httpMethod: "POST",
    params: {
      f: "json"
    }
  };
}
__name(getDefaultRequestOptions, "getDefaultRequestOptions");
var _ArcGISAuthError = class _ArcGISAuthError extends ArcGISRequestError {
  /**
   * Create a new `ArcGISAuthError`  object.
   *
   * @param message - The error message from the API
   * @param code - The error code from the API
   * @param response - The original response from the API that caused the error
   * @param url - The original url of the request
   * @param options - The original options of the request
   */
  constructor(message = "AUTHENTICATION_ERROR", code = "AUTHENTICATION_ERROR_CODE", response, url, options) {
    super(message, code, response, url, options);
    this.name = "ArcGISAuthError";
    this.message = code === "AUTHENTICATION_ERROR_CODE" ? message : `${code}: ${message}`;
    const actualProto = new.target.prototype;
    Object.setPrototypeOf(this, actualProto);
  }
  retry(getSession, retryLimit = 1) {
    let tries = 0;
    const retryRequest = /* @__PURE__ */ __name((resolve, reject) => {
      tries = tries + 1;
      getSession(this.url, this.options).then((session) => {
        const newOptions = Object.assign(Object.assign({}, this.options), { authentication: session });
        return internalRequest(this.url, newOptions);
      }).then((response) => {
        resolve(response);
      }).catch((e) => {
        if (e.name === "ArcGISAuthError" && tries < retryLimit) {
          retryRequest(resolve, reject);
        } else if (e.name === this.name && e.message === this.message && tries >= retryLimit) {
          reject(this);
        } else {
          reject(e);
        }
      });
    }, "retryRequest");
    return new Promise((resolve, reject) => {
      retryRequest(resolve, reject);
    });
  }
};
__name(_ArcGISAuthError, "ArcGISAuthError");
var ArcGISAuthError = _ArcGISAuthError;
function checkForErrors(response, url, params, options, originalAuthError) {
  if (response.code >= 400) {
    const { message, code } = response;
    throw new ArcGISRequestError(message, code, response, url, options);
  }
  if (response.error) {
    const { message, code, messageCode } = response.error;
    const errorCode = messageCode || code || "UNKNOWN_ERROR_CODE";
    if (code === 498 || code === 499) {
      if (originalAuthError) {
        throw originalAuthError;
      } else {
        throw new ArcGISAuthError(message, errorCode, response, url, options);
      }
    }
    throw new ArcGISRequestError(message, errorCode, response, url, options);
  }
  if (response.status === "failed" || response.status === "failure") {
    let message;
    let code = "UNKNOWN_ERROR_CODE";
    try {
      message = JSON.parse(response.statusMessage).message;
      code = JSON.parse(response.statusMessage).code;
    } catch (e) {
      message = response.statusMessage || response.message;
    }
    throw new ArcGISRequestError(message, code, response, url, options);
  }
  return response;
}
__name(checkForErrors, "checkForErrors");
function internalRequest(url, requestOptions) {
  const defaults = getDefaultRequestOptions();
  const options = Object.assign(Object.assign(Object.assign({ httpMethod: "POST" }, defaults), requestOptions), {
    params: Object.assign(Object.assign({}, defaults.params), requestOptions.params),
    headers: Object.assign(Object.assign({}, defaults.headers), requestOptions.headers)
  });
  const { httpMethod, rawResponse } = options;
  const params = Object.assign({ f: "json" }, options.params);
  let originalAuthError = null;
  const fetchOptions = {
    method: httpMethod,
    signal: options.signal,
    /* ensures behavior mimics XMLHttpRequest.
    needed to support sending IWA cookies */
    credentials: options.credentials || "same-origin"
  };
  if (options.headers && options.headers["X-Esri-Auth-Client-Id"] && url.indexOf("/oauth2/platformSelf") > -1) {
    fetchOptions.credentials = "include";
  }
  let authentication;
  if (typeof options.authentication === "string") {
    const rawToken = options.authentication;
    authentication = {
      portal: "https://www.arcgis.com/sharing/rest",
      getToken: () => {
        return Promise.resolve(rawToken);
      }
    };
    if (!options.authentication.startsWith("AAPK") && !options.authentication.startsWith("AATK") && // doesn't look like an API Key
    !options.suppressWarnings && // user doesn't want to suppress warnings for this request
    !globalThis.ARCGIS_REST_JS_SUPPRESS_TOKEN_WARNING) {
      warn(`Using an oAuth 2.0 access token directly in the token option is discouraged. Consider using ArcGISIdentityManager or Application session. See https://esriurl.com/arcgis-rest-js-direct-token-warning for more information.`);
      globalThis.ARCGIS_REST_JS_SUPPRESS_TOKEN_WARNING = true;
    }
  } else {
    authentication = options.authentication;
  }
  const originalUrl = url;
  return (authentication ? authentication.getToken(url).catch((err) => {
    err.url = url;
    err.options = options;
    originalAuthError = err;
    return Promise.resolve("");
  }) : Promise.resolve("")).then((token) => {
    if (token.length) {
      params.token = token;
    }
    if (authentication && authentication.getDomainCredentials) {
      fetchOptions.credentials = authentication.getDomainCredentials(url);
    }
    const requestHeaders = {};
    if (fetchOptions.method === "GET") {
      if (params.token && options.hideToken && // Sharing API does not support preflight check required by modern browsers https://developer.mozilla.org/en-US/docs/Glossary/Preflight_request
      typeof window === "undefined") {
        requestHeaders["X-Esri-Authorization"] = `Bearer ${params.token}`;
        delete params.token;
      }
      const queryParams = encodeQueryString(params);
      const urlWithQueryString = queryParams === "" ? url : url + "?" + encodeQueryString(params);
      if (
        // This would exceed the maximum length for URLs specified by the consumer and requires POST
        options.maxUrlLength && urlWithQueryString.length > options.maxUrlLength || // Or if the customer requires the token to be hidden and it has not already been hidden in the header (for browsers)
        params.token && options.hideToken
      ) {
        fetchOptions.method = "POST";
        if (token.length && options.hideToken) {
          params.token = token;
          delete requestHeaders["X-Esri-Authorization"];
        }
      } else {
        url = urlWithQueryString;
      }
    }
    const forceFormData = new RegExp("/items/.+/updateResources").test(url);
    if (fetchOptions.method === "POST") {
      fetchOptions.body = encodeFormData(params, forceFormData);
    }
    fetchOptions.headers = Object.assign(Object.assign({}, requestHeaders), options.headers);
    if ((typeof window === "undefined" || window && typeof window.document === "undefined") && !fetchOptions.headers.referer) {
      fetchOptions.headers.referer = NODEJS_DEFAULT_REFERER_HEADER;
    }
    if (!requiresFormData(params) && !forceFormData) {
      fetchOptions.headers["Content-Type"] = "application/x-www-form-urlencoded";
    }
    return globalThis.fetch ? globalThis.fetch(url, fetchOptions) : getFetch().then(({ fetch }) => {
      return fetch(url, fetchOptions);
    });
  }).then((response) => {
    if (!response.ok) {
      return response.json().then((jsonError) => {
        const { status, statusText } = response;
        const { message, details } = jsonError.error;
        const formattedMessage = `${message}. ${details ? details.join(" ") : ""}`.trim();
        throw new ArcGISRequestError(formattedMessage, `HTTP ${status} ${statusText}`, jsonError, url, options);
      }).catch((e) => {
        if (e.name === "ArcGISRequestError") {
          throw e;
        }
        const { status, statusText } = response;
        throw new ArcGISRequestError(statusText, `HTTP ${status}`, response, url, options);
      });
    }
    if (rawResponse) {
      return response;
    }
    switch (params.f) {
      case "json":
        return response.json();
      case "geojson":
        return response.json();
      case "html":
        return response.text();
      case "text":
        return response.text();
      default:
        return response.blob();
    }
  }).then((data) => {
    if ((params.f === "json" || params.f === "geojson") && !rawResponse) {
      const response = checkForErrors(data, originalUrl, params, options, originalAuthError);
      if (originalAuthError) {
        const truncatedUrl = url.toLowerCase().split(/\/rest(\/admin)?\/services\//)[0];
        options.authentication.federatedServers[truncatedUrl] = {
          token: [],
          // default to 24 hours
          expires: new Date(Date.now() + 86400 * 1e3)
        };
        originalAuthError = null;
      }
      return response;
    } else {
      return data;
    }
  });
}
__name(internalRequest, "internalRequest");
function request(url, requestOptions = { params: { f: "json" } }) {
  return internalRequest(url, requestOptions).catch((e) => {
    if (e instanceof ArcGISAuthError && requestOptions.authentication && typeof requestOptions.authentication !== "string" && requestOptions.authentication.canRefresh && requestOptions.authentication.refreshCredentials) {
      return e.retry(() => {
        return requestOptions.authentication.refreshCredentials();
      }, 1);
    } else {
      return Promise.reject(e);
    }
  });
}
__name(request, "request");

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/append-custom-params.js
init_crypto_shim();
function appendCustomParams(customOptions, keys, baseOptions) {
  const requestOptionsKeys = [
    "params",
    "httpMethod",
    "rawResponse",
    "authentication",
    "portal",
    "fetch",
    "maxUrlLength",
    "headers"
  ];
  const options = Object.assign(Object.assign({ params: {} }, baseOptions), customOptions);
  options.params = keys.reduce((value, key) => {
    if (customOptions[key] || typeof customOptions[key] === "boolean" || typeof customOptions[key] === "number" && customOptions[key] === 0) {
      value[key] = customOptions[key];
    }
    return value;
  }, options.params);
  return requestOptionsKeys.reduce((value, key) => {
    if (options[key]) {
      value[key] = options[key];
    }
    return value;
  }, {});
}
__name(appendCustomParams, "appendCustomParams");

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/ArcGISTokenRequestError.js
init_crypto_shim();
var ArcGISTokenRequestErrorCodes;
(function(ArcGISTokenRequestErrorCodes2) {
  ArcGISTokenRequestErrorCodes2["TOKEN_REFRESH_FAILED"] = "TOKEN_REFRESH_FAILED";
  ArcGISTokenRequestErrorCodes2["GENERATE_TOKEN_FOR_SERVER_FAILED"] = "GENERATE_TOKEN_FOR_SERVER_FAILED";
  ArcGISTokenRequestErrorCodes2["REFRESH_TOKEN_EXCHANGE_FAILED"] = "REFRESH_TOKEN_EXCHANGE_FAILED";
  ArcGISTokenRequestErrorCodes2["NOT_FEDERATED"] = "NOT_FEDERATED";
  ArcGISTokenRequestErrorCodes2["UNKNOWN_ERROR_CODE"] = "UNKNOWN_ERROR_CODE";
})(ArcGISTokenRequestErrorCodes || (ArcGISTokenRequestErrorCodes = {}));
var _ArcGISTokenRequestError = class _ArcGISTokenRequestError extends Error {
  /**
   * Create a new `ArcGISTokenRequestError`  object.
   *
   * @param message - The error message from the API
   * @param code - The error code from the API
   * @param response - The original response from the API that caused the error
   * @param url - The original url of the request
   * @param options - The original options and parameters of the request
   */
  constructor(message = "UNKNOWN_ERROR", code = ArcGISTokenRequestErrorCodes.UNKNOWN_ERROR_CODE, response, url, options) {
    super(message);
    const actualProto = new.target.prototype;
    Object.setPrototypeOf(this, actualProto);
    this.name = "ArcGISTokenRequestError";
    this.message = `${code}: ${message}`;
    this.originalMessage = message;
    this.code = code;
    this.response = response;
    this.url = url;
    this.options = options;
  }
};
__name(_ArcGISTokenRequestError, "ArcGISTokenRequestError");
var ArcGISTokenRequestError = _ArcGISTokenRequestError;

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/ArcGISAccessDeniedError.js
init_crypto_shim();
var _ArcGISAccessDeniedError = class _ArcGISAccessDeniedError extends Error {
  /**
   * Create a new `ArcGISAccessDeniedError`  object.
   */
  constructor() {
    const message = "The user has denied your authorization request.";
    super(message);
    const actualProto = new.target.prototype;
    Object.setPrototypeOf(this, actualProto);
    this.name = "ArcGISAccessDeniedError";
  }
};
__name(_ArcGISAccessDeniedError, "ArcGISAccessDeniedError");
var ArcGISAccessDeniedError = _ArcGISAccessDeniedError;

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/ArcGISJobError.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/clean-url.js
init_crypto_shim();
function cleanUrl(url) {
  if (typeof url !== "string") {
    return url;
  }
  url = url.trim();
  if (url[url.length - 1] === "/") {
    url = url.slice(0, -1);
  }
  return url;
}
__name(cleanUrl, "cleanUrl");

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/decode-query-string.js
init_crypto_shim();
function decodeParam(param) {
  const [key, value] = param.split("=");
  return { key: decodeURIComponent(key), value: decodeURIComponent(value) };
}
__name(decodeParam, "decodeParam");
function decodeQueryString(query) {
  if (!query || query.length <= 0) {
    return {};
  }
  return query.replace(/^#/, "").replace(/^\?/, "").split("&").reduce((acc, entry) => {
    const { key, value } = decodeParam(entry);
    acc[key] = value;
    return acc;
  }, {});
}
__name(decodeQueryString, "decodeQueryString");

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/ErrorTypes.js
init_crypto_shim();
var ErrorTypes;
(function(ErrorTypes2) {
  ErrorTypes2["ArcGISRequestError"] = "ArcGISRequestError";
  ErrorTypes2["ArcGISAuthError"] = "ArcGISAuthError";
  ErrorTypes2["ArcGISAccessDeniedError"] = "ArcGISAccessDeniedError";
  ErrorTypes2["ArcGISTokenRequestError"] = "ArcGISTokenRequestError";
})(ErrorTypes || (ErrorTypes = {}));

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/GrantTypes.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/HTTPMethods.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/IAuthenticationManager.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/IFetchTokenParams.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/IGenerateTokenParams.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/IParams.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/IParamBuilder.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/IParamsBuilder.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/IRequestOptions.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/ITokenRequestOptions.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/ResponseFormats.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/retryAuthError.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/ApplicationCredentialsManager.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/fetch-token.js
init_crypto_shim();
var FIVE_MINUTES_IN_MILLISECONDS = 5 * 60 * 1e3;
function fetchToken(url, requestOptions) {
  const options = requestOptions;
  options.rawResponse = false;
  return request(url, options).then((response) => {
    if ("token" in response && "expires" in response) {
      return {
        token: response.token,
        username: requestOptions.params.username,
        expires: new Date(response.expires)
      };
    }
    const portalTokenResponse = {
      token: response.access_token,
      username: response.username,
      expires: new Date(
        // convert seconds in response to milliseconds and add the value to the current time to calculate a static expiration timestamp
        // we subtract 5 minutes here to make sure that we refresh the token early if the user makes requests
        Date.now() + response.expires_in * 1e3 - FIVE_MINUTES_IN_MILLISECONDS
      ),
      ssl: response.ssl === true
    };
    if (response.refresh_token) {
      portalTokenResponse.refreshToken = response.refresh_token;
    }
    if (response.refresh_token_expires_in) {
      portalTokenResponse.refreshTokenExpires = new Date(
        // convert seconds in response to milliseconds and add the value to the current time to calculate a static expiration timestamp
        // we subtract 5 minutes here to make sure that we refresh the token early if the user makes requests
        Date.now() + response.refresh_token_expires_in * 1e3 - FIVE_MINUTES_IN_MILLISECONDS
      );
    }
    return portalTokenResponse;
  });
}
__name(fetchToken, "fetchToken");

// node_modules/@esri/arcgis-rest-request/dist/esm/ApiKeyManager.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/ArcGISIdentityManager.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/federation-utils.js
init_crypto_shim();
var arcgisOnlineUrlRegex = /^https?:\/\/(\S+)\.arcgis\.com.+/;
function isOnline(url) {
  return arcgisOnlineUrlRegex.test(url);
}
__name(isOnline, "isOnline");
function normalizeOnlinePortalUrl(portalUrl) {
  if (!arcgisOnlineUrlRegex.test(portalUrl)) {
    return portalUrl;
  }
  switch (getOnlineEnvironment(portalUrl)) {
    case "dev":
      return "https://devext.arcgis.com/sharing/rest";
    case "qa":
      return "https://qaext.arcgis.com/sharing/rest";
    default:
      return "https://www.arcgis.com/sharing/rest";
  }
}
__name(normalizeOnlinePortalUrl, "normalizeOnlinePortalUrl");
function getOnlineEnvironment(url) {
  if (!arcgisOnlineUrlRegex.test(url)) {
    return null;
  }
  const match = url.match(arcgisOnlineUrlRegex);
  const subdomain = match[1].split(".").pop();
  if (subdomain.includes("dev")) {
    return "dev";
  }
  if (subdomain.includes("qa")) {
    return "qa";
  }
  return "production";
}
__name(getOnlineEnvironment, "getOnlineEnvironment");
function isFederated(owningSystemUrl, portalUrl) {
  const normalizedPortalUrl = cleanUrl(normalizeOnlinePortalUrl(portalUrl)).replace(/https?:\/\//, "");
  const normalizedOwningSystemUrl = cleanUrl(owningSystemUrl).replace(/https?:\/\//, "");
  return new RegExp(normalizedOwningSystemUrl, "i").test(normalizedPortalUrl);
}
__name(isFederated, "isFederated");
function canUseOnlineToken(portalUrl, requestUrl) {
  const portalIsOnline = isOnline(portalUrl);
  const requestIsOnline = isOnline(requestUrl);
  const portalEnv = getOnlineEnvironment(portalUrl);
  const requestEnv = getOnlineEnvironment(requestUrl);
  if (portalIsOnline && requestIsOnline && portalEnv === requestEnv) {
    return true;
  }
  return false;
}
__name(canUseOnlineToken, "canUseOnlineToken");

// node_modules/@esri/arcgis-rest-request/dist/esm/validate-app-access.js
init_crypto_shim();
function validateAppAccess(token, clientId, portal = "https://www.arcgis.com/sharing/rest") {
  const url = `${portal}/oauth2/validateAppAccess`;
  const ro = {
    method: "POST",
    params: {
      f: "json",
      client_id: clientId,
      token
    }
  };
  return request(url, ro);
}
__name(validateAppAccess, "validateAppAccess");

// node_modules/@esri/arcgis-rest-request/dist/esm/revoke-token.js
init_crypto_shim();
function revokeToken(requestOptions) {
  const url = `${cleanUrl(requestOptions.portal || "https://www.arcgis.com/sharing/rest")}/oauth2/revokeToken/`;
  const token = requestOptions.token;
  const clientId = requestOptions.clientId;
  delete requestOptions.portal;
  delete requestOptions.clientId;
  delete requestOptions.token;
  const options = Object.assign(Object.assign({}, requestOptions), { httpMethod: "POST", params: {
    client_id: clientId,
    auth_token: token
  } });
  return request(url, options).then((response) => {
    if (!response.success) {
      throw new ArcGISRequestError("Unable to revoke token", 500, response, url, options);
    }
    return response;
  });
}
__name(revokeToken, "revokeToken");

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/generate-code-challenge.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/base-64-url.js
init_crypto_shim();
function base64UrlEncode(value, win = window) {
  if (!win && window) {
    win = window;
  }
  return win.btoa(String.fromCharCode.apply(null, value)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
__name(base64UrlEncode, "base64UrlEncode");

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/generate-code-challenge.js
function generateCodeChallenge(codeVerifier, win = window) {
  if (!win && window) {
    win = window;
  }
  if (codeVerifier && win.isSecureContext && win.crypto && win.crypto.subtle) {
    const encoder = new win.TextEncoder();
    const bytes = encoder.encode(codeVerifier);
    return win.crypto.subtle.digest("SHA-256", bytes).then((buffer) => base64UrlEncode(new Uint8Array(buffer), win));
  }
  return Promise.resolve(null);
}
__name(generateCodeChallenge, "generateCodeChallenge");

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/generate-random-string.js
init_crypto_shim();
function generateRandomString(win) {
  if (!win && window) {
    win = window;
  }
  const randomBytes = win.crypto.getRandomValues(new Uint8Array(32));
  return base64UrlEncode(randomBytes);
}
__name(generateRandomString, "generateRandomString");

// node_modules/@esri/arcgis-rest-request/dist/esm/ArcGISIdentityManager.js
var _ArcGISIdentityManager = class _ArcGISIdentityManager {
  constructor(options) {
    this.clientId = options.clientId;
    this._refreshToken = options.refreshToken;
    this._refreshTokenExpires = options.refreshTokenExpires;
    this._username = options.username;
    this.password = options.password;
    this._token = options.token;
    this._tokenExpires = options.tokenExpires;
    this.portal = options.portal ? cleanUrl(options.portal) : "https://www.arcgis.com/sharing/rest";
    this.ssl = options.ssl;
    this.provider = options.provider || "arcgis";
    this.tokenDuration = options.tokenDuration || 20160;
    this.redirectUri = options.redirectUri;
    this.server = options.server;
    this.referer = options.referer;
    this.federatedServers = {};
    this.trustedDomains = [];
    if (options.server) {
      const root = this.getServerRootUrl(options.server);
      this.federatedServers[root] = {
        token: options.token,
        expires: options.tokenExpires
      };
    }
    this._pendingTokenRequests = {};
  }
  /**
   * The current ArcGIS Online or ArcGIS Enterprise `token`.
   */
  get token() {
    return this._token;
  }
  /**
   * The expiration time of the current `token`.
   */
  get tokenExpires() {
    return this._tokenExpires;
  }
  /**
   * The current token to ArcGIS Online or ArcGIS Enterprise.
   */
  get refreshToken() {
    return this._refreshToken;
  }
  /**
   * The expiration time of the current `refreshToken`.
   */
  get refreshTokenExpires() {
    return this._refreshTokenExpires;
  }
  /**
   * The currently authenticated user.
   */
  get username() {
    if (this._username) {
      return this._username;
    }
    if (this._user && this._user.username) {
      return this._user.username;
    }
  }
  /**
   * Returns `true` if these credentials can be refreshed and `false` if it cannot.
   */
  get canRefresh() {
    if (this.username && this.password) {
      return true;
    }
    if (this.clientId && this.refreshToken && this.redirectUri) {
      return true;
    }
    return false;
  }
  /**
   * Begins a new browser-based OAuth 2.0 sign in. If `options.popup` is `true` the authentication window will open in a new tab/window. Otherwise, the user will be redirected to the authorization page in their current tab/window and the function will return `undefined`.
   *
   * If `popup` is `true` (the default) this method will return a `Promise` that resolves to an `ArcGISIdentityManager` instance and you must call {@linkcode ArcGISIdentityManager.completeOAuth2()} on the page defined in the `redirectUri`. Otherwise it will return undefined and the {@linkcode ArcGISIdentityManager.completeOAuth2()} method will return a `Promise` that resolves to an `ArcGISIdentityManager` instance.
   *
   * A {@linkcode ArcGISAccessDeniedError} error will be thrown if the user denies the request on the authorization screen.
   *
   * @browserOnly
   */
  static beginOAuth2(options, win) {
    if (!win && window) {
      win = window;
    }
    const { portal, provider, clientId, expiration, redirectUri, popup, popupWindowFeatures, locale, params, style, pkce, state } = Object.assign({
      portal: "https://www.arcgis.com/sharing/rest",
      provider: "arcgis",
      expiration: 20160,
      popup: true,
      popupWindowFeatures: "height=400,width=600,menubar=no,location=yes,resizable=yes,scrollbars=yes,status=yes",
      locale: "",
      style: "",
      pkce: true
    }, options);
    const stateId = state || generateRandomString(win);
    const stateStorageKey = `ARCGIS_REST_JS_AUTH_STATE_${clientId}`;
    win.localStorage.setItem(stateStorageKey, stateId);
    let authorizeUrl = `${cleanUrl(portal)}/oauth2/authorize`;
    const authorizeUrlParams = {
      client_id: clientId,
      response_type: pkce ? "code" : "token",
      expiration,
      redirect_uri: redirectUri,
      state: JSON.stringify({
        id: stateId,
        originalUrl: win.location.href
        // this is used to reset the URL back the original URL upon return
      }),
      locale,
      style
    };
    if (provider !== "arcgis") {
      authorizeUrl = `${cleanUrl(portal)}/oauth2/social/authorize`;
      authorizeUrlParams.socialLoginProviderName = provider;
      authorizeUrlParams.autoAccountCreateForSocial = true;
    }
    let setupAuth;
    if (pkce) {
      const codeVerifier = generateRandomString(win);
      const codeVerifierStorageKey = `ARCGIS_REST_JS_CODE_VERIFIER_${clientId}`;
      win.localStorage.setItem(codeVerifierStorageKey, codeVerifier);
      setupAuth = generateCodeChallenge(codeVerifier, win).then(function(codeChallenge) {
        authorizeUrlParams.code_challenge_method = codeChallenge ? "S256" : "plain";
        authorizeUrlParams.code_challenge = codeChallenge ? codeChallenge : codeVerifier;
      });
    } else {
      setupAuth = Promise.resolve();
    }
    return setupAuth.then(() => {
      authorizeUrl = `${authorizeUrl}?${encodeQueryString(authorizeUrlParams)}`;
      if (params) {
        authorizeUrl = `${authorizeUrl}&${encodeQueryString(params)}`;
      }
      if (popup) {
        return new Promise((resolve, reject) => {
          win.addEventListener(`arcgis-rest-js-popup-auth-${clientId}`, (e) => {
            if (e.detail.error === "access_denied") {
              const error = new ArcGISAccessDeniedError();
              reject(error);
              return error;
            }
            if (e.detail.errorMessage) {
              const error = new ArcGISAuthError(e.detail.errorMessage, e.detail.error);
              reject(error);
              return error;
            }
            resolve(new _ArcGISIdentityManager({
              clientId,
              portal,
              ssl: e.detail.ssl,
              token: e.detail.token,
              tokenExpires: e.detail.expires,
              username: e.detail.username,
              refreshToken: e.detail.refreshToken,
              refreshTokenExpires: e.detail.refreshTokenExpires,
              redirectUri
            }));
          }, {
            once: true
          });
          win.open(authorizeUrl, "oauth-window", popupWindowFeatures);
          win.dispatchEvent(new CustomEvent("arcgis-rest-js-popup-auth-start"));
        });
      } else {
        win.location.href = authorizeUrl;
        return void 0;
      }
    });
  }
  /**
   * Completes a browser-based OAuth 2.0 sign in. If `options.popup` is `true` the user
   * will be returned to the previous window and the popup will close. Otherwise a new `ArcGISIdentityManager` will be returned. You must pass the same values for `clientId`, `popup`, `portal`, and `pkce` as you used in `beginOAuth2()`.
   *
   * A {@linkcode ArcGISAccessDeniedError} error will be thrown if the user denies the request on the authorization screen.
   * @browserOnly
   */
  static completeOAuth2(options, win) {
    if (!win && window) {
      win = window;
    }
    const { portal, clientId, popup, pkce, redirectUri } = Object.assign({
      portal: "https://www.arcgis.com/sharing/rest",
      popup: true,
      pkce: true
    }, options);
    const stateStorageKey = `ARCGIS_REST_JS_AUTH_STATE_${clientId}`;
    const stateId = win.localStorage.getItem(stateStorageKey);
    const params = decodeQueryString(pkce ? win.location.search.replace(/^\?/, "") : win.location.hash.replace(/^#/, ""));
    const state = params && params.state ? JSON.parse(params.state) : void 0;
    function reportError(errorMessage, error, originalUrl) {
      win.localStorage.removeItem(stateStorageKey);
      if (popup && win.opener) {
        win.opener.dispatchEvent(new CustomEvent(`arcgis-rest-js-popup-auth-${clientId}`, {
          detail: {
            error,
            errorMessage
          }
        }));
        win.close();
        return;
      }
      if (originalUrl) {
        win.history.replaceState(win.history.state, "", originalUrl);
      }
      if (error === "access_denied") {
        return Promise.reject(new ArcGISAccessDeniedError());
      }
      return Promise.reject(new ArcGISAuthError(errorMessage, error));
    }
    __name(reportError, "reportError");
    function createManager(oauthInfo, originalUrl) {
      win.localStorage.removeItem(stateStorageKey);
      if (popup && win.opener) {
        win.opener.dispatchEvent(new CustomEvent(`arcgis-rest-js-popup-auth-${clientId}`, {
          detail: Object.assign({}, oauthInfo)
        }));
        win.close();
        return;
      }
      win.history.replaceState(win.history.state, "", originalUrl);
      return new _ArcGISIdentityManager({
        clientId,
        portal,
        ssl: oauthInfo.ssl,
        token: oauthInfo.token,
        tokenExpires: oauthInfo.expires,
        username: oauthInfo.username,
        refreshToken: oauthInfo.refreshToken,
        refreshTokenExpires: oauthInfo.refreshTokenExpires,
        // At 4.0.0 it was possible (in JS code) to not pass redirectUri and fallback to win.location.href, however this broke support for redirect URIs with query params.
        // Now similar to 3.x.x you must pass the redirectUri parameter explicitly. See https://github.com/Esri/arcgis-rest-js/issues/995
        redirectUri: redirectUri || /* istanbul ignore next: TypeScript wont compile if we omit redirectUri */
        location.href.replace(location.search, "")
      });
    }
    __name(createManager, "createManager");
    if (!stateId || !state) {
      return reportError("No authentication state was found, call `ArcGISIdentityManager.beginOAuth2(...)` to start the authentication process.", "no-auth-state");
    }
    if (state.id !== stateId) {
      return reportError("Saved client state did not match server sent state.", "mismatched-auth-state");
    }
    if (params.error) {
      const error = params.error;
      const errorMessage = params.error_description || "Unknown error";
      return reportError(errorMessage, error, state.originalUrl);
    }
    if (pkce && params.code) {
      const tokenEndpoint = cleanUrl(`${portal}/oauth2/token/`);
      const codeVerifierStorageKey = `ARCGIS_REST_JS_CODE_VERIFIER_${clientId}`;
      const codeVerifier = win.localStorage.getItem(codeVerifierStorageKey);
      win.localStorage.removeItem(codeVerifierStorageKey);
      return fetchToken(tokenEndpoint, {
        httpMethod: "POST",
        params: {
          client_id: clientId,
          code_verifier: codeVerifier,
          grant_type: "authorization_code",
          // using location.href here does not support query params but shipped with 4.0.0. See https://github.com/Esri/arcgis-rest-js/issues/995
          redirect_uri: redirectUri || location.href.replace(location.search, ""),
          code: params.code
        }
      }).then((tokenResponse) => {
        return createManager(Object.assign(Object.assign({}, tokenResponse), state), state.originalUrl);
      }).catch((e) => {
        return reportError(e.originalMessage, e.code, state.originalUrl);
      });
    }
    if (!pkce && params.access_token) {
      return Promise.resolve(createManager(Object.assign({ token: params.access_token, expires: new Date(Date.now() + parseInt(params.expires_in, 10) * 1e3), ssl: params.ssl === "true", username: params.username }, state), state.originalUrl));
    }
    return reportError("Unknown error", "oauth-error", state.originalUrl);
  }
  /**
   * Request credentials information from the parent application
   *
   * When an application is embedded into another application via an IFrame, the embedded app can
   * use `window.postMessage` to request credentials from the host application. This function wraps
   * that behavior.
   *
   * The ArcGIS API for Javascript has this built into the Identity Manager as of the 4.19 release.
   *
   * Note: The parent application will not respond if the embedded app's origin is not:
   * - the same origin as the parent or *.arcgis.com (JSAPI)
   * - in the list of valid child origins (REST-JS)
   *
   *
   * @param parentOrigin origin of the parent frame. Passed into the embedded application as `parentOrigin` query param
   * @browserOnly
   */
  static fromParent(parentOrigin, win) {
    if (!win && window) {
      win = window;
    }
    let handler;
    return new Promise((resolve, reject) => {
      handler = /* @__PURE__ */ __name((event) => {
        if (event.source === win.parent && event.data) {
          try {
            return resolve(_ArcGISIdentityManager.parentMessageHandler(event));
          } catch (err) {
            return reject(err);
          }
        }
      }, "handler");
      win.addEventListener("message", handler, false);
      win.parent.postMessage({ type: "arcgis:auth:requestCredential" }, parentOrigin);
    }).then((manager) => {
      win.removeEventListener("message", handler, false);
      return manager;
    });
  }
  /**
   * Begins a new server-based OAuth 2.0 sign in. This will redirect the user to
   * the ArcGIS Online or ArcGIS Enterprise authorization page.
   *
   * @nodeOnly
   */
  static authorize(options, response) {
    const { portal, clientId, expiration, redirectUri, state } = Object.assign({ portal: "https://arcgis.com/sharing/rest", expiration: 20160 }, options);
    const queryParams = {
      client_id: clientId,
      expiration,
      response_type: "code",
      redirect_uri: redirectUri
    };
    if (state) {
      queryParams.state = state;
    }
    const url = `${portal}/oauth2/authorize?${encodeQueryString(queryParams)}`;
    response.writeHead(301, {
      Location: url
    });
    response.end();
  }
  /**
   * Completes the server-based OAuth 2.0 sign in process by exchanging the `authorizationCode`
   * for a `access_token`.
   *
   * @nodeOnly
   */
  static exchangeAuthorizationCode(options, authorizationCode) {
    const { portal, clientId, redirectUri } = Object.assign({
      portal: "https://www.arcgis.com/sharing/rest"
    }, options);
    return fetchToken(`${portal}/oauth2/token`, {
      params: {
        grant_type: "authorization_code",
        client_id: clientId,
        redirect_uri: redirectUri,
        code: authorizationCode
      }
    }).then((response) => {
      return new _ArcGISIdentityManager({
        clientId,
        portal,
        ssl: response.ssl,
        redirectUri,
        refreshToken: response.refreshToken,
        refreshTokenExpires: response.refreshTokenExpires,
        token: response.token,
        tokenExpires: response.expires,
        username: response.username
      });
    }).catch((e) => {
      throw new ArcGISTokenRequestError(e.message, ArcGISTokenRequestErrorCodes.REFRESH_TOKEN_EXCHANGE_FAILED, e.response, e.url, e.options);
    });
  }
  static deserialize(str) {
    const options = JSON.parse(str);
    return new _ArcGISIdentityManager({
      clientId: options.clientId,
      refreshToken: options.refreshToken,
      refreshTokenExpires: options.refreshTokenExpires ? new Date(options.refreshTokenExpires) : void 0,
      username: options.username,
      password: options.password,
      token: options.token,
      tokenExpires: options.tokenExpires ? new Date(options.tokenExpires) : void 0,
      portal: options.portal,
      ssl: options.ssl,
      tokenDuration: options.tokenDuration,
      redirectUri: options.redirectUri,
      server: options.server
    });
  }
  /**
   * Translates authentication from the format used in the [`IdentityManager` class in the ArcGIS API for JavaScript](https://developers.arcgis.com/javascript/latest/api-reference/esri-identity-Credential.html).
   *
   * You will need to call both [`IdentityManger.findCredential`](https://developers.arcgis.com/javascript/latest/api-reference/esri-identity-IdentityManager.html#findCredential) and [`IdentityManger.findServerInfo`](https://developers.arcgis.com/javascript/latest/api-reference/esri-identity-IdentityManager.html#findServerInfo) to obtain both parameters for this method.
   *
   * This method can be used with {@linkcode ArcGISIdentityManager.toCredential} to interop with the ArcGIS API for JavaScript.
   *
   * ```js
   * require(["esri/id"], (esriId) => {
   *   const credential = esriId.findCredential("https://www.arcgis.com/sharing/rest");
   *   const serverInfo = esriId.findServerInfo("https://www.arcgis.com/sharing/rest");
   *
   *   const manager = ArcGISIdentityManager.fromCredential(credential, serverInfo);
   * });
   * ```
   *
   * @returns ArcGISIdentityManager
   */
  static fromCredential(credential, serverInfo) {
    const ssl = typeof credential.ssl !== "undefined" ? credential.ssl : true;
    const expires = credential.expires || Date.now() + 72e5;
    if (serverInfo.hasServer) {
      return new _ArcGISIdentityManager({
        server: credential.server,
        ssl,
        token: credential.token,
        username: credential.userId,
        tokenExpires: new Date(expires)
      });
    }
    return new _ArcGISIdentityManager({
      portal: cleanUrl(credential.server.includes("sharing/rest") ? credential.server : credential.server + `/sharing/rest`),
      ssl,
      token: credential.token,
      username: credential.userId,
      tokenExpires: new Date(expires)
    });
  }
  /**
   * Handle the response from the parent
   * @param event DOM Event
   */
  static parentMessageHandler(event) {
    if (event.data.type === "arcgis:auth:credential") {
      return new _ArcGISIdentityManager(event.data.credential);
    }
    if (event.data.type === "arcgis:auth:error") {
      const err = new Error(event.data.error.message);
      err.name = event.data.error.name;
      throw err;
    } else {
      throw new Error("Unknown message type.");
    }
  }
  /**
   * Revokes all active tokens for a provided {@linkcode ArcGISIdentityManager}. The can be considered the equivalent to signing the user out of your application.
   */
  static destroy(manager) {
    return revokeToken({
      clientId: manager.clientId,
      portal: manager.portal,
      token: manager.refreshToken || manager.token
    });
  }
  /**
   * Create a  {@linkcode ArcGISIdentityManager} from an existing token. Useful for when you have a users token from a different authentication system and want to get a  {@linkcode ArcGISIdentityManager}.
   */
  static fromToken(options) {
    const manager = new _ArcGISIdentityManager(options);
    return manager.getUser().then(() => {
      return manager;
    });
  }
  /**
   * Initialize a {@linkcode ArcGISIdentityManager} with a user's `username` and `password`. **This method is intended ONLY for applications without a user interface such as CLI tools.**.
   *
   * If possible you should use {@linkcode ArcGISIdentityManager.beginOAuth2} to authenticate users in a browser or {@linkcode ArcGISIdentityManager.authorize} for authenticating users with a web server.
   */
  static signIn(options) {
    const manager = new _ArcGISIdentityManager(options);
    return manager.getUser().then(() => {
      return manager;
    });
  }
  /**
   * Returns authentication in a format useable in the [`IdentityManager.registerToken()` method in the ArcGIS API for JavaScript](https://developers.arcgis.com/javascript/latest/api-reference/esri-identity-IdentityManager.html#registerToken).
   *
   * This method can be used with {@linkcode ArcGISIdentityManager.fromCredential} to interop with the ArcGIS API for JavaScript.
   *
   * ```js
   * require(["esri/id"], (esriId) => {
   *   esriId.registerToken(manager.toCredential());
   * })
   
   * ```
   *
   * @returns ICredential
   */
  toCredential() {
    return {
      expires: this.tokenExpires.getTime(),
      server: this.server || this.portal,
      ssl: this.ssl,
      token: this.token,
      userId: this.username
    };
  }
  /**
   * Returns information about the currently logged in [user](https://developers.arcgis.com/rest/users-groups-and-items/user.htm). Subsequent calls will *not* result in additional web traffic.
   *
   * ```js
   * manager.getUser()
   *   .then(response => {
   *     console.log(response.role); // "org_admin"
   *   })
   * ```
   *
   * @param requestOptions - Options for the request. NOTE: `rawResponse` is not supported by this operation.
   * @returns A Promise that will resolve with the data from the response.
   */
  getUser(requestOptions) {
    if (this._pendingUserRequest) {
      return this._pendingUserRequest;
    } else if (this._user) {
      return Promise.resolve(this._user);
    } else {
      const url = `${this.portal}/community/self`;
      const options = Object.assign(Object.assign({ httpMethod: "GET", authentication: this }, requestOptions), { rawResponse: false });
      this._pendingUserRequest = request(url, options).then((response) => {
        this._user = response;
        this._pendingUserRequest = null;
        return response;
      });
      return this._pendingUserRequest;
    }
  }
  /**
   * Returns information about the currently logged in user's [portal](https://developers.arcgis.com/rest/users-groups-and-items/portal-self.htm). Subsequent calls will *not* result in additional web traffic.
   *
   * ```js
   * manager.getPortal()
   *   .then(response => {
   *     console.log(portal.name); // "City of ..."
   *   })
   * ```
   *
   * @param requestOptions - Options for the request. NOTE: `rawResponse` is not supported by this operation.
   * @returns A Promise that will resolve with the data from the response.
   */
  getPortal(requestOptions) {
    if (this._pendingPortalRequest) {
      return this._pendingPortalRequest;
    } else if (this._portalInfo) {
      return Promise.resolve(this._portalInfo);
    } else {
      const url = `${this.portal}/portals/self`;
      const options = Object.assign(Object.assign({ httpMethod: "GET", authentication: this }, requestOptions), { rawResponse: false });
      this._pendingPortalRequest = request(url, options).then((response) => {
        this._portalInfo = response;
        this._pendingPortalRequest = null;
        return response;
      });
      return this._pendingPortalRequest;
    }
  }
  /**
   * Returns the username for the currently logged in [user](https://developers.arcgis.com/rest/users-groups-and-items/user.htm). Subsequent calls will *not* result in additional web traffic. This is also used internally when a username is required for some requests but is not present in the options.
   *
   * ```js
   * manager.getUsername()
   *   .then(response => {
   *     console.log(response); // "casey_jones"
   *   })
   * ```
   */
  getUsername() {
    if (this.username) {
      return Promise.resolve(this.username);
    } else {
      return this.getUser().then((user) => {
        return user.username;
      });
    }
  }
  /**
   * Gets an appropriate token for the given URL. If `portal` is ArcGIS Online and
   * the request is to an ArcGIS Online domain `token` will be used. If the request
   * is to the current `portal` the current `token` will also be used. However if
   * the request is to an unknown server we will validate the server with a request
   * to our current `portal`.
   */
  getToken(url, requestOptions) {
    if (canUseOnlineToken(this.portal, url)) {
      return this.getFreshToken(requestOptions);
    } else if (new RegExp(this.portal, "i").test(url)) {
      return this.getFreshToken(requestOptions);
    } else {
      return this.getTokenForServer(url, requestOptions);
    }
  }
  /**
   * Get application access information for the current user
   * see `validateAppAccess` function for details
   *
   * @param clientId application client id
   */
  validateAppAccess(clientId) {
    return this.getToken(this.portal).then((token) => {
      return validateAppAccess(token, clientId);
    });
  }
  toJSON() {
    return {
      clientId: this.clientId,
      refreshToken: this.refreshToken,
      refreshTokenExpires: this.refreshTokenExpires || void 0,
      username: this.username,
      password: this.password,
      token: this.token,
      tokenExpires: this.tokenExpires || void 0,
      portal: this.portal,
      ssl: this.ssl,
      tokenDuration: this.tokenDuration,
      redirectUri: this.redirectUri,
      server: this.server
    };
  }
  serialize() {
    return JSON.stringify(this);
  }
  /**
   * For a "Host" app that embeds other platform apps via iframes, after authenticating the user
   * and creating a ArcGISIdentityManager, the app can then enable "post message" style authentication by calling
   * this method.
   *
   * Internally this adds an event listener on window for the `message` event
   *
   * @param validChildOrigins Array of origins that are allowed to request authentication from the host app
   */
  enablePostMessageAuth(validChildOrigins, win) {
    if (!win && window) {
      win = window;
    }
    this._hostHandler = this.createPostMessageHandler(validChildOrigins);
    win.addEventListener("message", this._hostHandler, false);
  }
  /**
   * For a "Host" app that has embedded other platform apps via iframes, when the host needs
   * to transition routes, it should call `ArcGISIdentityManager.disablePostMessageAuth()` to remove
   * the event listener and prevent memory leaks
   */
  disablePostMessageAuth(win) {
    if (!win && window) {
      win = window;
    }
    win.removeEventListener("message", this._hostHandler, false);
  }
  /**
   * Manually refreshes the current `token` and `tokenExpires`.
   */
  refreshCredentials(requestOptions) {
    this._user = null;
    if (this.username && this.password) {
      return this.refreshWithUsernameAndPassword(requestOptions);
    }
    if (this.clientId && this.refreshToken) {
      return this.refreshWithRefreshToken();
    }
    return Promise.reject(new ArcGISTokenRequestError("Unable to refresh token. No refresh token or password present.", ArcGISTokenRequestErrorCodes.TOKEN_REFRESH_FAILED));
  }
  /**
   * Determines the root of the ArcGIS Server or Portal for a given URL.
   *
   * @param url the URl to determine the root url for.
   */
  getServerRootUrl(url) {
    const [root] = cleanUrl(url).split(/\/rest(\/admin)?\/services(?:\/|#|\?|$)/);
    const [match, protocol, domainAndPath] = root.match(/(https?:\/\/)(.+)/);
    const [domain, ...path] = domainAndPath.split("/");
    return `${protocol}${domain.toLowerCase()}/${path.join("/")}`;
  }
  /**
   * Returns the proper [`credentials`] option for `fetch` for a given domain.
   * See [trusted server](https://enterprise.arcgis.com/en/portal/latest/administer/windows/configure-security.htm#ESRI_SECTION1_70CC159B3540440AB325BE5D89DBE94A).
   * Used internally by underlying request methods to add support for specific security considerations.
   *
   * @param url The url of the request
   * @returns "include" or "same-origin"
   */
  getDomainCredentials(url) {
    if (!this.trustedDomains || !this.trustedDomains.length) {
      return "same-origin";
    }
    return this.trustedDomains.some((domainWithProtocol) => {
      return url.startsWith(domainWithProtocol);
    }) ? "include" : "same-origin";
  }
  /**
   * Convenience method for {@linkcode ArcGISIdentityManager.destroy} for this instance of `ArcGISIdentityManager`
   */
  signOut() {
    return _ArcGISIdentityManager.destroy(this);
  }
  /**
   * Return a function that closes over the validOrigins array and
   * can be used as an event handler for the `message` event
   *
   * @param validOrigins Array of valid origins
   */
  createPostMessageHandler(validOrigins) {
    return (event) => {
      const isValidOrigin = validOrigins.indexOf(event.origin) > -1;
      const isValidType = event.data.type === "arcgis:auth:requestCredential";
      const isTokenValid = this.tokenExpires.getTime() > Date.now();
      if (isValidOrigin && isValidType) {
        let msg = {};
        if (isTokenValid) {
          const credential = this.toJSON();
          msg = {
            type: "arcgis:auth:credential",
            credential
          };
        } else {
          msg = {
            type: "arcgis:auth:error",
            error: {
              name: "tokenExpiredError",
              message: "Token was expired, and not returned to the child application"
            }
          };
        }
        event.source.postMessage(msg, event.origin);
      }
    };
  }
  /**
   * Validates that a given URL is properly federated with our current `portal`.
   * Attempts to use the internal `federatedServers` cache first.
   */
  getTokenForServer(url, requestOptions) {
    const root = this.getServerRootUrl(url);
    const existingToken = this.federatedServers[root];
    if (existingToken && existingToken.expires && existingToken.expires.getTime() > Date.now()) {
      return Promise.resolve(existingToken.token);
    }
    if (this._pendingTokenRequests[root]) {
      return this._pendingTokenRequests[root];
    }
    this._pendingTokenRequests[root] = this.fetchAuthorizedDomains().then(() => {
      return request(`${root}/rest/info`, {
        credentials: this.getDomainCredentials(url)
      }).then((serverInfo) => {
        if (serverInfo.owningSystemUrl) {
          if (!isFederated(serverInfo.owningSystemUrl, this.portal)) {
            throw new ArcGISTokenRequestError(`${url} is not federated with ${this.portal}.`, ArcGISTokenRequestErrorCodes.NOT_FEDERATED);
          } else {
            return request(`${serverInfo.owningSystemUrl}/sharing/rest/info`, requestOptions);
          }
        } else if (serverInfo.authInfo && this.federatedServers[root] !== void 0) {
          return Promise.resolve({
            authInfo: serverInfo.authInfo
          });
        } else {
          throw new ArcGISTokenRequestError(`${url} is not federated with any portal and is not explicitly trusted.`, ArcGISTokenRequestErrorCodes.NOT_FEDERATED);
        }
      }).then((serverInfo) => {
        if (this.token && this.tokenExpires.getTime() < Date.now()) {
          if (this.server) {
            return this.refreshCredentials().then(() => {
              return {
                token: this.token,
                expires: this.tokenExpires
              };
            });
          }
          return this.refreshCredentials().then(() => {
            return this.generateTokenForServer(serverInfo.authInfo.tokenServicesUrl, root);
          });
        } else {
          return this.generateTokenForServer(serverInfo.authInfo.tokenServicesUrl, root);
        }
      }).then((response) => {
        this.federatedServers[root] = response;
        delete this._pendingTokenRequests[root];
        return response.token;
      });
    });
    return this._pendingTokenRequests[root];
  }
  /**
   * Generates a token for a given `serverUrl` using a given `tokenServicesUrl`.
   */
  generateTokenForServer(tokenServicesUrl, serverUrl) {
    return request(tokenServicesUrl, {
      params: {
        token: this.token,
        serverUrl,
        expiration: this.tokenDuration
      }
    }).then((response) => {
      return {
        token: response.token,
        expires: new Date(response.expires - 1e3 * 60 * 5)
      };
    }).catch((e) => {
      throw new ArcGISTokenRequestError(e.message, ArcGISTokenRequestErrorCodes.GENERATE_TOKEN_FOR_SERVER_FAILED, e.response, e.url, e.options);
    });
  }
  /**
   * Returns an unexpired token for the current `portal`.
   */
  getFreshToken(requestOptions) {
    if (this.token && !this.tokenExpires) {
      return Promise.resolve(this.token);
    }
    if (this.token && this.tokenExpires && this.tokenExpires.getTime() > Date.now()) {
      return Promise.resolve(this.token);
    }
    if (!this._pendingTokenRequests[this.portal]) {
      this._pendingTokenRequests[this.portal] = this.refreshCredentials(requestOptions).then(() => {
        this._pendingTokenRequests[this.portal] = null;
        return this.token;
      });
    }
    return this._pendingTokenRequests[this.portal];
  }
  /**
   * Refreshes the current `token` and `tokenExpires` with `username` and
   * `password`.
   */
  refreshWithUsernameAndPassword(requestOptions) {
    const params = {
      username: this.username,
      password: this.password,
      expiration: this.tokenDuration,
      client: "referer",
      referer: this.referer ? this.referer : typeof window !== "undefined" && typeof window.document !== "undefined" && window.location && window.location.origin ? window.location.origin : (
        /* istanbul ignore next */
        NODEJS_DEFAULT_REFERER_HEADER
      )
    };
    return (this.server ? request(`${this.getServerRootUrl(this.server)}/rest/info`).then((response) => {
      return request(response.authInfo.tokenServicesUrl, Object.assign({ params }, requestOptions));
    }) : request(`${this.portal}/generateToken`, Object.assign({ params }, requestOptions))).then((response) => {
      this.updateToken(response.token, new Date(response.expires));
      return this;
    }).catch((e) => {
      throw new ArcGISTokenRequestError(e.message, ArcGISTokenRequestErrorCodes.TOKEN_REFRESH_FAILED, e.response, e.url, e.options);
    });
  }
  /**
   * Refreshes the current `token` and `tokenExpires` with `refreshToken`.
   */
  refreshWithRefreshToken(requestOptions) {
    const ONE_DAY_IN_MILLISECONDS = 1e3 * 60 * 60 * 24;
    if (this.refreshToken && this.refreshTokenExpires && this.refreshTokenExpires.getTime() - ONE_DAY_IN_MILLISECONDS < Date.now()) {
      return this.exchangeRefreshToken(requestOptions);
    }
    const options = Object.assign({ params: {
      client_id: this.clientId,
      refresh_token: this.refreshToken,
      grant_type: "refresh_token"
    } }, requestOptions);
    return fetchToken(`${this.portal}/oauth2/token`, options).then((response) => {
      return this.updateToken(response.token, response.expires);
    }).catch((e) => {
      throw new ArcGISTokenRequestError(e.message, ArcGISTokenRequestErrorCodes.TOKEN_REFRESH_FAILED, e.response, e.url, e.options);
    });
  }
  /**
   * Update the stored {@linkcode ArcGISIdentityManager.token} and {@linkcode ArcGISIdentityManager.tokenExpires} properties. This method is used internally when refreshing tokens.
   * You may need to call this if you want update the token with a new token from an external source.
   *
   * @param newToken The new token to use for this instance of `ArcGISIdentityManager`.
   * @param newTokenExpiration The new expiration date of the token.
   * @returns
   */
  updateToken(newToken, newTokenExpiration) {
    this._token = newToken;
    this._tokenExpires = newTokenExpiration;
    return this;
  }
  /**
   * Exchanges an unexpired `refreshToken` for a new one, also updates `token` and
   * `tokenExpires`.
   */
  exchangeRefreshToken(requestOptions) {
    const options = Object.assign({ params: {
      client_id: this.clientId,
      refresh_token: this.refreshToken,
      redirect_uri: this.redirectUri,
      grant_type: "exchange_refresh_token"
    } }, requestOptions);
    return fetchToken(`${this.portal}/oauth2/token`, options).then((response) => {
      this._token = response.token;
      this._tokenExpires = response.expires;
      this._refreshToken = response.refreshToken;
      this._refreshTokenExpires = response.refreshTokenExpires;
      return this;
    }).catch((e) => {
      throw new ArcGISTokenRequestError(e.message, ArcGISTokenRequestErrorCodes.REFRESH_TOKEN_EXCHANGE_FAILED, e.response, e.url, e.options);
    });
  }
  /**
   * ensures that the authorizedCrossOriginDomains are obtained from the portal and cached
   * so we can check them later.
   *
   * @returns this
   */
  fetchAuthorizedDomains() {
    if (this.server || !this.portal) {
      return Promise.resolve(this);
    }
    return this.getPortal().then((portalInfo) => {
      if (portalInfo.authorizedCrossOriginDomains && portalInfo.authorizedCrossOriginDomains.length) {
        this.trustedDomains = portalInfo.authorizedCrossOriginDomains.filter((d) => !d.startsWith("http://")).map((d) => {
          if (d.startsWith("https://")) {
            return d;
          } else {
            return `https://${d}`;
          }
        });
      }
      return this;
    });
  }
};
__name(_ArcGISIdentityManager, "ArcGISIdentityManager");
var ArcGISIdentityManager = _ArcGISIdentityManager;
function UserSession(options) {
  console.log("DEPRECATED:, 'UserSession' is deprecated. Use 'ArcGISIdentityManager' instead.");
  return new ArcGISIdentityManager(options);
}
__name(UserSession, "UserSession");
UserSession.beginOAuth2 = function(...args) {
  console.warn("DEPRECATED:, 'UserSession.beginOAuth2' is deprecated. Use 'ArcGISIdentityManager.beginOAuth2' instead.");
  return ArcGISIdentityManager.beginOAuth2(...args);
};
UserSession.completeOAuth2 = function(...args) {
  console.warn("DEPRECATED:, 'UserSession.completeOAuth2()' is deprecated. Use 'ArcGISIdentityManager.completeOAuth2()' instead.");
  if (args.length <= 1) {
    console.warn("WARNING:, 'UserSession.completeOAuth2()' is now async and returns a promise the resolves to an instance of `ArcGISIdentityManager`.");
  }
  return ArcGISIdentityManager.completeOAuth2(...args);
};
UserSession.fromParent = function(...args) {
  console.warn("DEPRECATED:, 'UserSession.fromParent' is deprecated. Use 'ArcGISIdentityManager.fromParent' instead.");
  return ArcGISIdentityManager.fromParent(...args);
};
UserSession.authorize = function(...args) {
  console.warn("DEPRECATED:, 'UserSession.authorize' is deprecated. Use 'ArcGISIdentityManager.authorize' instead.");
  return ArcGISIdentityManager.authorize(...args);
};
UserSession.exchangeAuthorizationCode = function(...args) {
  console.warn("DEPRECATED:, 'UserSession.exchangeAuthorizationCode' is deprecated. Use 'ArcGISIdentityManager.exchangeAuthorizationCode' instead.");
  return ArcGISIdentityManager.exchangeAuthorizationCode(...args);
};
UserSession.fromCredential = function(...args) {
  console.log("DEPRECATED:, 'UserSession.fromCredential' is deprecated. Use 'ArcGISIdentityManager.fromCredential' instead.");
  console.warn("WARNING:, 'UserSession.fromCredential' now requires a `ServerInfo` object from the JS API as a second parameter.");
  return ArcGISIdentityManager.fromCredential(...args);
};
UserSession.deserialize = function(...args) {
  console.log("DEPRECATED:, 'UserSession.deserialize' is deprecated. Use 'ArcGISIdentityManager.deserialize' instead.");
  return ArcGISIdentityManager.deserialize(...args);
};

// node_modules/@esri/arcgis-rest-request/dist/esm/authenticated-request-options.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/app-tokens.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/job.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/types/job-statuses.js
init_crypto_shim();
var JOB_STATUSES;
(function(JOB_STATUSES2) {
  JOB_STATUSES2["Success"] = "Succeeded";
  JOB_STATUSES2["Failed"] = "Failed";
  JOB_STATUSES2["Waiting"] = "Waiting";
  JOB_STATUSES2["Cancelled"] = "Cancelled";
  JOB_STATUSES2["Cancelling"] = "Cancelling";
  JOB_STATUSES2["New"] = "New";
  JOB_STATUSES2["Executing"] = "Executing";
  JOB_STATUSES2["Submitted"] = "Submitted";
  JOB_STATUSES2["Failure"] = "Failure";
  JOB_STATUSES2["TimedOut"] = "TimedOut";
  JOB_STATUSES2["Error"] = "Error";
  JOB_STATUSES2["Status"] = "Etatus";
  JOB_STATUSES2["Unknown"] = "Unknown";
})(JOB_STATUSES || (JOB_STATUSES = {}));

// node_modules/mitt/dist/mitt.mjs
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/process-job-params.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/utils/with-options.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/types/feature.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/types/geometry.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/types/symbol.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/types/service.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/types/group.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-request/dist/esm/types/user.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/addAttachment.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/addToServiceDefinition.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/applyEdits.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/createFeatureService.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/index.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/items/add.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/util/get-portal-url.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/items/helpers.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/items/update.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/items/content.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/items/create.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/items/export.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/items/get.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/util/scrub-control-chars.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/items/protect.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/items/reassign.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/sharing/helpers.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/groups/get.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/items/remove.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/items/search.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/util/generic-search.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/util/SearchQueryBuilder.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/items/upload.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/groups/add-users.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/util/array.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/groups/remove-users.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/groups/invite-users.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/groups/create.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/groups/helpers.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/groups/notification.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/groups/protect.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/groups/remove.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/groups/search.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/groups/update.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/groups/update-user-membership.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/groups/join.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/orgs/notification.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/users/get-user.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/users/get-user-tags.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/users/get-user-url.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/users/invitation.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/users/notification.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/users/search-users.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/users/update.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/users/get-user-properties.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/users/set-user-properties.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/sharing/access.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/sharing/share-item-with-group.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/sharing/is-item-shared-with-group.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/sharing/unshare-item-with-group.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/services/get-unique-service-name.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/services/is-service-name-available.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/util/get-portal.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/util/get-portal-settings.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/util/search.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-portal/dist/esm/helpers.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/decodeValues.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/getLayer.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/delete.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/deleteAttachments.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/getAllLayersAndTables.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/helpers.js
init_crypto_shim();
var serviceRegex = new RegExp(/.+(?:map|feature|image)server/i);

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/getAttachments.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/getService.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/getServiceAdminInfo.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/getViewSources.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/query.js
init_crypto_shim();
function queryFeatures(requestOptions) {
  const queryOptions = appendCustomParams(requestOptions, [
    "where",
    "objectIds",
    "relationParam",
    "time",
    "distance",
    "units",
    "outFields",
    "geometry",
    "geometryType",
    "spatialRel",
    "returnGeometry",
    "maxAllowableOffset",
    "geometryPrecision",
    "inSR",
    "outSR",
    "gdbVersion",
    "returnDistinctValues",
    "returnIdsOnly",
    "returnCountOnly",
    "returnExtentOnly",
    "orderByFields",
    "groupByFieldsForStatistics",
    "outStatistics",
    "returnZ",
    "returnM",
    "multipatchOption",
    "resultOffset",
    "resultRecordCount",
    "quantizationParameters",
    "returnCentroid",
    "resultType",
    "historicMoment",
    "returnTrueCurves",
    "sqlFormat",
    "returnExceededLimitFeatures",
    "f"
  ], {
    httpMethod: "GET",
    params: Object.assign({
      // set default query parameters
      where: "1=1",
      outFields: "*"
    }, requestOptions.params)
  });
  return request(`${cleanUrl(requestOptions.url)}/query`, queryOptions);
}
__name(queryFeatures, "queryFeatures");

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/queryRelated.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/update.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/updateAttachment.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-feature-service/dist/esm/updateServiceDefinition.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-geocoding/dist/esm/index.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-geocoding/dist/esm/geocode.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-geocoding/dist/esm/helpers.js
init_crypto_shim();
var ARCGIS_ONLINE_GEOCODING_URL = "https://geocode-api.arcgis.com/arcgis/rest/services/World/GeocodeServer/";

// node_modules/@esri/arcgis-rest-geocoding/dist/esm/geocode.js
var import_arcgis = __toESM(require_t_arcgis_umd(), 1);
function geocode(address) {
  let options = {};
  let endpoint;
  if (typeof address === "string") {
    options.params = { singleLine: address };
    endpoint = ARCGIS_ONLINE_GEOCODING_URL;
  } else {
    endpoint = address.endpoint || ARCGIS_ONLINE_GEOCODING_URL;
    options = appendCustomParams(address, [
      "singleLine",
      "address",
      "address2",
      "address3",
      "neighborhood",
      "city",
      "subregion",
      "region",
      "postal",
      "postalExt",
      "countryCode",
      "outFields",
      "magicKey"
    ], { params: Object.assign({}, address.params) });
    if (options.params.postal && typeof options.params.postal === "number") {
      warn("The postal code should be a string. Issues can arise when using it as a number, especially if they start with zero.");
    }
  }
  return request(`${cleanUrl(endpoint)}/findAddressCandidates`, options).then((response) => {
    if (typeof address !== "string" && address.rawResponse) {
      return response;
    }
    const sr = response.spatialReference;
    response.candidates.forEach(function(candidate) {
      candidate.location.spatialReference = sr;
      if (candidate.extent) {
        candidate.extent.spatialReference = sr;
      }
    });
    if (sr.wkid === 4326) {
      const features = response.candidates.map((candidate) => {
        return {
          type: "Feature",
          geometry: (0, import_arcgis.arcgisToGeoJSON)(candidate.location),
          properties: Object.assign({
            address: candidate.address,
            score: candidate.score
          }, candidate.attributes)
        };
      });
      response.geoJson = {
        type: "FeatureCollection",
        features
      };
    }
    return response;
  });
}
__name(geocode, "geocode");

// node_modules/@esri/arcgis-rest-geocoding/dist/esm/suggest.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-geocoding/dist/esm/reverse.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-geocoding/dist/esm/bulk.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-routing/dist/esm/index.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-routing/dist/esm/solveRoute.js
init_crypto_shim();

// node_modules/@esri/arcgis-rest-routing/dist/esm/helpers.js
init_crypto_shim();
var ARCGIS_ONLINE_ROUTING_URL = "https://route.arcgis.com/arcgis/rest/services/World/Route/NAServer/Route_World";
function decompressGeometry(str) {
  let xDiffPrev = 0;
  let yDiffPrev = 0;
  const points = [];
  let x;
  let y;
  const strings = str.match(/((\+|-)[^+-]+)/g);
  const coefficient = parseInt(strings[0], 32);
  for (let j = 1; j < strings.length; j += 2) {
    x = parseInt(strings[j], 32) + xDiffPrev;
    xDiffPrev = x;
    y = parseInt(strings[j + 1], 32) + yDiffPrev;
    yDiffPrev = y;
    points.push([x / coefficient, y / coefficient]);
  }
  return {
    paths: [points]
  };
}
__name(decompressGeometry, "decompressGeometry");
function isFeatureSet(arg) {
  return Object.prototype.hasOwnProperty.call(arg, "features");
}
__name(isFeatureSet, "isFeatureSet");

// node_modules/@esri/arcgis-rest-routing/dist/esm/solveRoute.js
var import_arcgis2 = __toESM(require_t_arcgis_umd(), 1);
function isLocationArray(coords) {
  return coords.length === 2 || coords.length === 3;
}
__name(isLocationArray, "isLocationArray");
function isLocation(coords) {
  return coords.latitude !== void 0 || coords.lat !== void 0;
}
__name(isLocation, "isLocation");
function solveRoute(requestOptions) {
  const options = Object.assign({ endpoint: requestOptions.endpoint || ARCGIS_ONLINE_ROUTING_URL, params: {} }, requestOptions);
  if (!requestOptions.authentication && options.endpoint === ARCGIS_ONLINE_ROUTING_URL) {
    return Promise.reject("Routing using the ArcGIS service requires authentication");
  }
  if (isFeatureSet(requestOptions.stops)) {
    options.params.stops = requestOptions.stops;
  } else {
    const stops = requestOptions.stops.map((coords) => {
      if (isLocationArray(coords)) {
        return coords.join();
      } else if (isLocation(coords)) {
        if (coords.lat) {
          return coords.long + "," + coords.lat + (coords.z ? "," + coords.z : "");
        } else {
          return coords.longitude + "," + coords.latitude + (coords.z ? "," + coords.z : "");
        }
      } else {
        return coords.x + "," + coords.y + (coords.z ? "," + coords.z : "");
      }
    });
    options.params.stops = stops.join(";");
  }
  return request(`${cleanUrl(options.endpoint)}/solve`, options).then(cleanResponse);
}
__name(solveRoute, "solveRoute");
function cleanResponse(res) {
  if (res.directions && res.directions.length > 0) {
    res.directions = res.directions.map((direction) => {
      direction.features = direction.features.map((feature) => {
        feature.geometry = decompressGeometry(feature.compressedGeometry);
        return feature;
      });
      return direction;
    });
  }
  if (res.routes.spatialReference.wkid === 4326) {
    const features = res.routes.features.map((feature) => {
      return {
        type: "Feature",
        geometry: (0, import_arcgis2.arcgisToGeoJSON)(feature.geometry),
        properties: Object.assign({}, feature.attributes)
      };
    });
    res.routes.geoJson = {
      type: "FeatureCollection",
      features
    };
  }
  return res;
}
__name(cleanResponse, "cleanResponse");

// node_modules/@esri/arcgis-rest-routing/dist/esm/closestFacility.js
init_crypto_shim();
var import_arcgis3 = __toESM(require_t_arcgis_umd(), 1);

// node_modules/@esri/arcgis-rest-routing/dist/esm/serviceArea.js
init_crypto_shim();
var import_arcgis4 = __toESM(require_t_arcgis_umd(), 1);

// node_modules/@esri/arcgis-rest-routing/dist/esm/originDestinationMatrix.js
init_crypto_shim();
var import_arcgis5 = __toESM(require_t_arcgis_umd(), 1);

// src/errors/ApiError.ts
init_crypto_shim();

// src/errors/BaseError.ts
init_crypto_shim();
var _BaseError = class _BaseError extends Error {
  constructor(message) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
};
__name(_BaseError, "BaseError");
var BaseError = _BaseError;

// src/errors/ApiError.ts
var _ApiError = class _ApiError extends BaseError {
  constructor(message, statusCode, details) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.name = "ApiError";
  }
};
__name(_ApiError, "ApiError");
var ApiError = _ApiError;

// src/errors/ValidationError.ts
init_crypto_shim();
var _ValidationError = class _ValidationError extends BaseError {
  constructor(message, field, value) {
    super(message);
    this.field = field;
    this.value = value;
  }
};
__name(_ValidationError, "ValidationError");
var ValidationError = _ValidationError;

// src/helpers/errorHandler.ts
init_crypto_shim();
var coda = __toESM(require_dist());
var _CodaErrorHandler = class _CodaErrorHandler {
  handleError(error) {
    throw new Error("Method not implemented.");
  }
  handle(error) {
    if (error instanceof BaseError) {
      throw error;
    }
    if (error instanceof Error) {
      if (error.name === "ValidationError" || error.message.includes("validation")) {
        throw new ValidationError(error.message);
      }
      if (error.name === "ApiError" || error.message.includes("API") || error.message.includes("HTTP")) {
        throw new ApiError(error.message);
      }
      throw new BaseError(error.message);
    }
    if (typeof error === "string") {
      if (error.toLowerCase().includes("validation")) {
        throw new ValidationError(error);
      }
      if (error.toLowerCase().includes("api") || error.toLowerCase().includes("http")) {
        throw new ApiError(error);
      }
      throw new BaseError(error);
    }
    throw new BaseError("An unexpected error occurred");
  }
  static formatError(error) {
    if (error instanceof BaseError) {
      return `${error.name}: ${error.message}`;
    }
    if (error instanceof Error) {
      return error.message;
    }
    if (typeof error === "string") {
      return error;
    }
    return "An unexpected error occurred";
  }
  static isValidationError(error) {
    return error instanceof ValidationError;
  }
  static isApiError(error) {
    return error instanceof ApiError;
  }
  static isBaseError(error) {
    return error instanceof BaseError;
  }
};
__name(_CodaErrorHandler, "CodaErrorHandler");
var CodaErrorHandler = _CodaErrorHandler;

// src/helpers/arcgis.ts
var _ArcGISHelper = class _ArcGISHelper {
};
__name(_ArcGISHelper, "ArcGISHelper");
/**
 * Normalize ArcGIS service URLs by ensuring correct format and protocol.
 */
_ArcGISHelper.normalizeServiceUrl = /* @__PURE__ */ __name((url) => {
  if (!url) {
    throw new ValidationError("URL is required");
  }
  url = url.replace(/\/+$/, "");
  if (!url.includes("/rest/services")) {
    url = `${url}/rest/services`;
  }
  if (!url.startsWith("http")) {
    url = `https://${url}`;
  }
  return url;
}, "normalizeServiceUrl");
/**
 * Build query parameters for ArcGIS REST API requests.
 */
_ArcGISHelper.buildQueryParams = /* @__PURE__ */ __name((params) => {
  if (!params) {
    throw new ValidationError("Query parameters are required");
  }
  return Object.entries(params).filter(([_, value]) => value !== void 0).map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`).join("&");
}, "buildQueryParams");
/**
 * Handles errors from ArcGIS REST API responses.
 */
_ArcGISHelper.handleArcGISError = /* @__PURE__ */ __name((response) => {
  if (response?.error) {
    throw new ApiError(
      response.error.message || "An unknown ArcGIS error occurred",
      response.error.code,
      response
    );
  }
}, "handleArcGISError");
/**
 * Validates if a given URL is a valid ArcGIS REST service URL.
 */
_ArcGISHelper.validateUrl = /* @__PURE__ */ __name((url) => {
  if (!url) {
    throw new ValidationError("URL is required");
  }
  try {
    const normalizedUrl = _ArcGISHelper.normalizeServiceUrl(url);
    if (!normalizedUrl.includes("/rest/services")) {
      throw new ValidationError("Invalid ArcGIS REST service URL");
    }
    return normalizedUrl;
  } catch (error) {
    if (error instanceof Error) {
      throw new ValidationError(error.message);
    }
    throw new ValidationError("Invalid URL format");
  }
}, "validateUrl");
/**
 * Fetches all pages of data from an ArcGIS service.
 */
_ArcGISHelper.fetchAllPages = /* @__PURE__ */ __name(async (context, url, params, pageSize = 1e3) => {
  if (!url || !context) {
    throw new ValidationError("URL and context are required");
  }
  try {
    const token = await context.fetcher.fetch({
      method: "GET",
      url: `${url}/token`
    }).then((response2) => response2.body?.token);
    const authentication = {
      getToken: () => Promise.resolve(token || ""),
      portal: "https://www.arcgis.com/sharing/rest"
    };
    const queryOptions = {
      url,
      where: params.where,
      outFields: Array.isArray(params.outFields) ? params.outFields : params.outFields || "*",
      returnGeometry: params.returnGeometry,
      geometry: params.geometry ? _ArcGISHelper.parseGeometry(params.geometry) : void 0,
      authentication,
      maxAllowableOffset: pageSize,
      outSpatialReference: params.outSpatialReference,
      f: "json",
      ...params
    };
    const response = await queryFeatures(queryOptions);
    _ArcGISHelper.handleArcGISError(response);
    if (!("features" in response)) {
      throw new ValidationError("Invalid response format: missing features");
    }
    return response.features;
  } catch (error) {
    const errorHandler = new CodaErrorHandler();
    errorHandler.handle(error);
  }
  return [];
}, "fetchAllPages");
/**
 * Formats a date string or timestamp into a readable format.
 */
_ArcGISHelper.formatDate = /* @__PURE__ */ __name((date) => {
  if (!date)
    return "N/A";
  try {
    const dateObj = new Date(date);
    return isNaN(dateObj.getTime()) ? "N/A" : dateObj.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  } catch {
    return "N/A";
  }
}, "formatDate");
/**
 * Parses a geometry string into an ArcGIS geometry object.
 */
_ArcGISHelper.parseGeometry = /* @__PURE__ */ __name((geometry) => {
  if (!geometry)
    return null;
  try {
    const parsed = JSON.parse(geometry);
    if (!parsed || typeof parsed !== "object")
      return null;
    if (parsed.x !== void 0 && parsed.y !== void 0) {
      return { type: "Point", coordinates: [parsed.x, parsed.y] };
    }
    if (Array.isArray(parsed.rings)) {
      return { type: "Polygon", coordinates: parsed.rings };
    }
    if (Array.isArray(parsed.paths)) {
      return { type: "Polyline", coordinates: parsed.paths };
    }
    return null;
  } catch {
    return null;
  }
}, "parseGeometry");
/**
 * Checks if a service requires authentication.
 */
_ArcGISHelper.requiresAuthentication = /* @__PURE__ */ __name((serviceDetails) => {
  return Boolean(serviceDetails?.authenticationRequired);
}, "requiresAuthentication");
/**
 * Geocodes an address to coordinates.
 */
_ArcGISHelper.geocodeAddress = /* @__PURE__ */ __name(async (address, context) => {
  const token = await context.fetcher.fetch({
    method: "GET",
    url: `${context.endpoint}/token`
  }).then((response2) => response2.body?.token);
  const authentication = {
    getToken: () => Promise.resolve(token || ""),
    portal: "https://www.arcgis.com/sharing/rest"
  };
  const response = await geocode({
    address,
    authentication
  });
  return response.candidates?.[0] ? {
    x: response.candidates[0].location.x,
    y: response.candidates[0].location.y
  } : null;
}, "geocodeAddress");
/**
 * Calculates a route between two points.
 */
_ArcGISHelper.calculateRoute = /* @__PURE__ */ __name(async (stops, context) => {
  const token = await context.fetcher.fetch({
    method: "GET",
    url: `${context.endpoint}/token`
  }).then((response) => response.body?.token);
  const authentication = {
    getToken: () => Promise.resolve(token || ""),
    portal: "https://www.arcgis.com/sharing/rest"
  };
  return solveRoute({
    stops,
    authentication
  });
}, "calculateRoute");
var ArcGISHelper = _ArcGISHelper;
var {
  normalizeServiceUrl,
  buildQueryParams,
  handleArcGISError,
  validateUrl,
  fetchAllPages,
  formatDate,
  parseGeometry,
  requiresAuthentication,
  geocodeAddress,
  calculateRoute
} = ArcGISHelper;

// src/helpers/schemaHelper.ts
init_crypto_shim();
function generateResultType(schema) {
  return schema;
}
__name(generateResultType, "generateResultType");

// src/schemas/AllGisServices_Schema.ts
init_crypto_shim();
var coda2 = __toESM(require_dist());
var AllGisServices_Schema = coda2.makeObjectSchema({
  type: coda2.ValueType.Object,
  properties: {
    id: { type: coda2.ValueType.String, required: true },
    name: { type: coda2.ValueType.String, required: true },
    type: { type: coda2.ValueType.String, required: true },
    url: { type: coda2.ValueType.String, required: true },
    description: { type: coda2.ValueType.String },
    status: { type: coda2.ValueType.String },
    lastUpdated: {
      type: coda2.ValueType.String,
      codaType: coda2.ValueHintType.DateTime
    },
    capabilities: {
      type: coda2.ValueType.Array,
      items: { type: coda2.ValueType.String }
    },
    metadata: { type: coda2.ValueType.String },
    authentication: {
      type: coda2.ValueType.Object,
      properties: {
        type: { type: coda2.ValueType.String },
        required: { type: coda2.ValueType.Boolean },
        methods: {
          type: coda2.ValueType.Array,
          items: { type: coda2.ValueType.String }
        }
      }
    }
  },
  displayProperty: "name",
  idProperty: "id",
  featuredProperties: ["name", "type", "url", "status"]
});
var AllGisServicesResult = generateResultType(AllGisServices_Schema);

// src/syncTables/AllGisServices.ts
async function syncAllGisServices(params, context) {
  const [url] = params;
  const normalizedUrl = ArcGISHelper.validateUrl(url);
  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: `${normalizedUrl}?f=json`
    });
    const arcgisResponse = response.body;
    if (!arcgisResponse || !arcgisResponse.services) {
      throw new coda3.UserVisibleError("No services found at this URL.");
    }
    const services = arcgisResponse.services.map((service, index) => {
      return {
        id: `${index}_${service.name}`,
        name: service.name,
        type: service.type,
        url: `${normalizedUrl}/${service.name}`,
        description: service.description || "",
        status: "",
        lastUpdated: "",
        capabilities: [],
        metadata: "",
        authentication: ""
      };
    });
    return {
      result: services
    };
  } catch (error) {
    if (error instanceof coda3.UserVisibleError) {
      throw error;
    }
    throw new coda3.UserVisibleError("Failed to fetch services.");
  }
}
__name(syncAllGisServices, "syncAllGisServices");
var AllGisServices = {
  name: "AllGisServices",
  description: "Lists all services from the specified ArcGIS REST endpoint.",
  identityName: "gisServiceIdentifier",
  schema: AllGisServices_Schema,
  formula: {
    name: "SyncAllGisServices",
    description: "Syncs all services from the specified ArcGIS REST endpoint.",
    parameters: [
      coda3.makeParameter({
        type: coda3.ParameterType.String,
        name: "url",
        description: "URL of the ArcGIS REST endpoint.",
        required: true
      })
    ],
    execute: async (params, context) => {
      const url = params[0];
      return syncAllGisServices([url], context);
    }
  }
};
var AllGisServicesResult2 = generateResultType(AllGisServices_Schema);

// src/syncTables/GisFeatureLayerFeatureAttributes.ts
init_crypto_shim();
var coda5 = __toESM(require_dist());

// src/schemas/GisFeatureLayerFeatureAttributes_Schema.ts
init_crypto_shim();
var coda4 = __toESM(require_dist());
var GisFeatureLayerFeatureAttributes_Schema = coda4.makeObjectSchema({
  type: coda4.ValueType.Object,
  properties: {
    id: { type: coda4.ValueType.String, required: true },
    featureId: { type: coda4.ValueType.Number, required: true },
    objectId: { type: coda4.ValueType.Number, required: true },
    globalId: { type: coda4.ValueType.String },
    attributes: {
      type: coda4.ValueType.Object,
      properties: {},
      allowExtra: true
    },
    lastEditDate: { type: coda4.ValueType.String, codaType: coda4.ValueHintType.DateTime },
    creationDate: { type: coda4.ValueType.String, codaType: coda4.ValueHintType.DateTime },
    editor: { type: coda4.ValueType.String },
    creator: { type: coda4.ValueType.String },
    editSummary: { type: coda4.ValueType.String },
    isEditable: { type: coda4.ValueType.Boolean },
    isDeleted: { type: coda4.ValueType.Boolean },
    domain: {
      type: coda4.ValueType.Object,
      properties: {
        type: { type: coda4.ValueType.String },
        name: { type: coda4.ValueType.String },
        codedValues: {
          type: coda4.ValueType.Array,
          items: {
            type: coda4.ValueType.Object,
            properties: {
              name: { type: coda4.ValueType.String },
              code: { type: coda4.ValueType.String }
            }
          }
        }
      }
    }
  },
  displayProperty: "objectId",
  idProperty: "id",
  featuredProperties: ["objectId", "globalId", "attributes", "lastEditDate"]
});

// src/syncTables/GisFeatureLayerFeatureAttributes.ts
function formatFieldAttribute(field, featureId, value) {
  const {
    name,
    alias = name,
    type,
    domain = {},
    nullable = false,
    editable = false,
    length,
    precision,
    scale,
    defaultValue,
    validationRule = "",
    validationMessage = "",
    isSystemMaintained = false,
    visible = true,
    modelName = "",
    hasGlobalID = false,
    globalIDField = "",
    typeIDField = "",
    relationships = "{}",
    subtypes = "{}"
  } = field;
  return {
    id: `${featureId}_${name}`,
    featureId,
    fieldName: name,
    fieldAlias: alias,
    fieldType: type,
    fieldValue: value,
    domain: JSON.stringify(domain),
    isNullable: nullable,
    isEditable: editable,
    length,
    precision,
    scale,
    defaultValue,
    validationRule,
    validationMessage,
    isSystemMaintained,
    isRequired: false,
    isVisible: visible,
    modelName,
    hasGlobalID,
    globalIDField,
    typeIDField,
    relationships: JSON.stringify(relationships),
    subtypes: JSON.stringify(subtypes),
    objectId: featureId
  };
}
__name(formatFieldAttribute, "formatFieldAttribute");
async function syncGisFeatureLayerFeatureAttributes(params, context) {
  const [layerUrl, whereClause] = params;
  const normalizedUrl = ArcGISHelper.validateUrl(layerUrl);
  try {
    const layerInfoResponse = await context.fetcher.fetch({
      method: "GET",
      url: `${normalizedUrl}?f=json`
    });
    const layerInfo = layerInfoResponse.body;
    const response = await ArcGISHelper.fetchAllPages(
      context,
      `${normalizedUrl}/query`,
      {
        f: "json",
        where: whereClause || "1=1",
        outFields: ["*"],
        returnGeometry: false
      },
      1e3
    );
    if (!response || response.length === 0) {
      throw new coda5.UserVisibleError("No features found in this layer.");
    }
    const attributes = [];
    response.forEach((feature) => {
      const featureId = feature.attributes?.OBJECTID;
      if (featureId) {
        layerInfo.fields?.forEach((field) => {
          attributes.push({
            ...formatFieldAttribute(
              field,
              featureId,
              feature.attributes?.[field.name]
            ),
            objectId: featureId
          });
        });
      }
    });
    return {
      result: attributes
    };
  } catch (error) {
    if (error instanceof coda5.UserVisibleError) {
      throw error;
    }
    throw new coda5.UserVisibleError("Failed to fetch layer attributes.");
  }
}
__name(syncGisFeatureLayerFeatureAttributes, "syncGisFeatureLayerFeatureAttributes");
var GisFeatureLayerFeatureAttributes = {
  name: "GisFeatureLayerFeatureAttributes",
  description: "Lists all attributes of features in the specified feature layer.",
  identityName: "featureAttributeIdentifier",
  schema: GisFeatureLayerFeatureAttributes_Schema,
  formula: {
    name: "SyncGisFeatureLayerFeatureAttributes",
    description: "Syncs all feature attributes from the specified layer.",
    parameters: [
      coda5.makeParameter({
        type: coda5.ParameterType.String,
        name: "layerUrl",
        description: "URL of the feature layer.",
        required: true
      }),
      coda5.makeParameter({
        type: coda5.ParameterType.String,
        name: "whereClause",
        description: "SQL where clause to filter features.",
        required: false
      })
    ],
    execute: async (params, context) => {
      const layerUrl = params[0];
      const whereClause = params[1];
      return syncGisFeatureLayerFeatureAttributes(
        [layerUrl, whereClause],
        context
      );
    }
  }
};

// src/syncTables/GisFeatureLayerFeatureGeometry.ts
init_crypto_shim();
var coda7 = __toESM(require_dist());

// src/schemas/GisFeatureLayerFeatureGeometry_Schema.ts
init_crypto_shim();
var coda6 = __toESM(require_dist());
var GisFeatureLayerFeatureGeometry_Schema = coda6.makeObjectSchema({
  type: coda6.ValueType.Object,
  properties: {
    id: { type: coda6.ValueType.String, required: true },
    featureId: { type: coda6.ValueType.Number, required: true },
    objectId: { type: coda6.ValueType.Number, required: true },
    geometryType: { type: coda6.ValueType.String, required: true },
    hasZ: { type: coda6.ValueType.Boolean },
    hasM: { type: coda6.ValueType.Boolean },
    spatialReference: {
      type: coda6.ValueType.Object,
      properties: {
        wkid: { type: coda6.ValueType.Number },
        latestWkid: { type: coda6.ValueType.Number }
      }
    },
    x: { type: coda6.ValueType.Number },
    y: { type: coda6.ValueType.Number },
    z: { type: coda6.ValueType.Number },
    m: { type: coda6.ValueType.Number },
    rings: {
      type: coda6.ValueType.Array,
      items: {
        type: coda6.ValueType.Array,
        items: {
          type: coda6.ValueType.Array,
          items: { type: coda6.ValueType.Number }
        }
      }
    },
    paths: {
      type: coda6.ValueType.Array,
      items: {
        type: coda6.ValueType.Array,
        items: {
          type: coda6.ValueType.Array,
          items: { type: coda6.ValueType.Number }
        }
      }
    },
    points: {
      type: coda6.ValueType.Array,
      items: {
        type: coda6.ValueType.Array,
        items: { type: coda6.ValueType.Number }
      }
    },
    extent: {
      type: coda6.ValueType.Object,
      properties: {
        xmin: { type: coda6.ValueType.Number },
        ymin: { type: coda6.ValueType.Number },
        xmax: { type: coda6.ValueType.Number },
        ymax: { type: coda6.ValueType.Number }
      }
    },
    maxAllowableOffset: { type: coda6.ValueType.Number }
  },
  displayProperty: "objectId",
  idProperty: "id",
  featuredProperties: ["objectId", "geometryType", "spatialReference"]
});

// src/syncTables/GisFeatureLayerFeatureGeometry.ts
async function syncGisFeatureLayerFeatureGeometry(params, context) {
  const [layerUrl] = params;
  const normalizedUrl = ArcGISHelper.validateUrl(layerUrl);
  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: `${normalizedUrl}?f=json`
    });
    const data = response.body;
    if (!data || !data.geometry || !Array.isArray(data.geometry)) {
      throw new coda7.UserVisibleError("No geometry found in this layer.");
    }
    const geometries = data.geometry.map((geom, index) => ({
      id: `${index}_${layerUrl}`,
      featureId: index,
      objectId: geom.objectId || index,
      geometryType: geom.geometryType,
      hasZ: geom.hasZ || false,
      hasM: geom.hasM || false,
      spatialReference: {
        wkid: geom.spatialReference?.wkid || 0,
        latestWkid: geom.spatialReference?.latestWkid || 0
      },
      x: geom.x || 0,
      y: geom.y || 0,
      z: geom.z || 0,
      m: geom.m || 0,
      maxAllowableOffset: geom.maxAllowableOffset || 0,
      geometry: geom.geometry || null,
      geometryLength: geom.geometryLength || 0,
      geometryArea: geom.geometryArea || 0,
      geometryLengthUnit: geom.geometryLengthUnit || null,
      geometryAreaUnit: geom.geometryAreaUnit || null,
      geometryUnit: geom.geometryUnit || null,
      geometryUnits: geom.geometryUnits || null,
      geometryUnitsPerPixel: geom.geometryUnitsPerPixel || 0,
      geometryUnitsPerPixelY: geom.geometryUnitsPerPixelY || 0,
      geometryUnitsPerPixelX: geom.geometryUnitsPerPixelX || 0,
      geometryUnitsPerPixelZ: geom.geometryUnitsPerPixelZ || 0,
      geometryUnitsPerPixelM: geom.geometryUnitsPerPixelM || 0
    }));
    return {
      result: geometries
    };
  } catch (error) {
    if (error instanceof coda7.UserVisibleError) {
      throw error;
    }
    throw new coda7.UserVisibleError("Failed to fetch feature geometries.");
  }
}
__name(syncGisFeatureLayerFeatureGeometry, "syncGisFeatureLayerFeatureGeometry");
var GisFeatureLayerFeatureGeometry = {
  name: "GisFeatureLayerFeatureGeometry",
  description: "Lists all geometries of features in the specified feature layer.",
  identityName: "featureGeometryIdentifier",
  schema: GisFeatureLayerFeatureGeometry_Schema,
  formula: {
    name: "SyncGisFeatureLayerFeatureGeometry",
    description: "Syncs all feature geometries from the specified layer.",
    parameters: [
      coda7.makeParameter({
        type: coda7.ParameterType.String,
        name: "layerUrl",
        description: "URL of the feature layer.",
        required: true
      })
    ],
    execute: async (params, context) => {
      const layerUrl = params[0];
      return syncGisFeatureLayerFeatureGeometry([layerUrl], context);
    }
  }
};

// src/syncTables/GisFeatureLayerFeatures.ts
init_crypto_shim();
var coda10 = __toESM(require_dist());

// src/schemas/GisFeatureLayerFeatures_Schema.ts
init_crypto_shim();
var coda8 = __toESM(require_dist());
var GisFeatureLayerFeatures_Schema = coda8.makeObjectSchema({
  type: coda8.ValueType.Object,
  properties: {
    id: { type: coda8.ValueType.String, required: true },
    objectId: { type: coda8.ValueType.Number, required: true },
    globalId: { type: coda8.ValueType.String },
    attributes: {
      type: coda8.ValueType.Object,
      properties: {},
      allowExtra: true
    },
    geometry: {
      type: coda8.ValueType.Object,
      properties: {
        x: { type: coda8.ValueType.Number },
        y: { type: coda8.ValueType.Number },
        z: { type: coda8.ValueType.Number },
        m: { type: coda8.ValueType.Number },
        rings: {
          type: coda8.ValueType.Array,
          items: {
            type: coda8.ValueType.Array,
            items: {
              type: coda8.ValueType.Array,
              items: { type: coda8.ValueType.Number }
            }
          }
        },
        paths: {
          type: coda8.ValueType.Array,
          items: {
            type: coda8.ValueType.Array,
            items: {
              type: coda8.ValueType.Array,
              items: { type: coda8.ValueType.Number }
            }
          }
        },
        points: {
          type: coda8.ValueType.Array,
          items: {
            type: coda8.ValueType.Array,
            items: { type: coda8.ValueType.Number }
          }
        },
        spatialReference: {
          type: coda8.ValueType.Object,
          properties: {
            wkid: { type: coda8.ValueType.Number },
            latestWkid: { type: coda8.ValueType.Number }
          }
        }
      }
    },
    lastEditDate: { type: coda8.ValueType.String, codaType: coda8.ValueHintType.DateTime },
    creationDate: { type: coda8.ValueType.String, codaType: coda8.ValueHintType.DateTime },
    canUpdate: { type: coda8.ValueType.Boolean },
    canDelete: { type: coda8.ValueType.Boolean },
    canUpdateGeometry: { type: coda8.ValueType.Boolean }
  },
  displayProperty: "objectId",
  idProperty: "id",
  featuredProperties: ["objectId", "globalId", "attributes", "geometry"]
});

// src/types/schemas.ts
init_crypto_shim();

// src/helpers/schema.ts
init_crypto_shim();
var coda9 = __toESM(require_dist());
function makeObjectSchema6(properties, options = {}) {
  return coda9.makeObjectSchema({
    ...options,
    type: coda9.ValueType.Object,
    properties
  });
}
__name(makeObjectSchema6, "makeObjectSchema");
function makeStringSchema(options = {}) {
  return {
    type: coda9.ValueType.String,
    ...options
  };
}
__name(makeStringSchema, "makeStringSchema");
function makeNumberSchema(options = {}) {
  return {
    type: coda9.ValueType.Number,
    ...options
  };
}
__name(makeNumberSchema, "makeNumberSchema");

// src/types/schemas.ts
var TimeAnalysisSchema = makeObjectSchema6({
  min: makeNumberSchema({ description: "Minimum value" }),
  max: makeNumberSchema({ description: "Maximum value" }),
  average: makeNumberSchema({ description: "Average value" }),
  median: makeNumberSchema({ description: "Median value" }),
  mode: makeNumberSchema({ description: "Mode value" }),
  standardDeviation: makeNumberSchema({ description: "Standard deviation" }),
  variance: makeNumberSchema({ description: "Variance" }),
  count: makeNumberSchema({ description: "Total count" }),
  uniqueCount: makeNumberSchema({ description: "Number of unique values" }),
  nullCount: makeNumberSchema({ description: "Number of null values" }),
  values: makeStringSchema({ description: "All values" })
});
function isArcGISGeometry(geometry) {
  return geometry && ("x" in geometry && "y" in geometry || "rings" in geometry && Array.isArray(geometry.rings) || "paths" in geometry && Array.isArray(geometry.paths));
}
__name(isArcGISGeometry, "isArcGISGeometry");
function isArcGISFeatureAttributes(attributes) {
  return attributes && typeof attributes === "object" && "OBJECTID" in attributes && typeof attributes.OBJECTID === "number";
}
__name(isArcGISFeatureAttributes, "isArcGISFeatureAttributes");
function isArcGISFeature(feature) {
  return feature && typeof feature === "object" && "geometry" in feature && isArcGISGeometry(feature.geometry) && "attributes" in feature && isArcGISFeatureAttributes(feature.attributes);
}
__name(isArcGISFeature, "isArcGISFeature");
function getGeometryType(geometry) {
  if ("x" in geometry && "y" in geometry) {
    return "Point";
  }
  if ("rings" in geometry) {
    return "Polygon";
  }
  if ("paths" in geometry) {
    return "Polyline";
  }
  return "";
}
__name(getGeometryType, "getGeometryType");

// src/syncTables/GisFeatureLayerFeatures.ts
async function syncGisFeatureLayerFeatures(params, context) {
  const [layerUrl, whereClause] = params;
  const normalizedUrl = ArcGISHelper.validateUrl(layerUrl);
  try {
    const response = await ArcGISHelper.fetchAllPages(
      context,
      `${normalizedUrl}/query`,
      {
        f: "json",
        where: whereClause || "1=1",
        outFields: ["*"],
        returnGeometry: true
      },
      1e3
    );
    if (!response || response.length === 0) {
      throw new coda10.UserVisibleError("No features found in this layer.");
    }
    const features = response.filter(isArcGISFeature).map((feature) => {
      const objectId = feature.attributes?.OBJECTID;
      const globalId = feature.attributes?.globalid;
      const geometryType = getGeometryType(feature.geometry);
      const attributes = JSON.stringify(feature.attributes);
      const geometry = JSON.stringify(feature.geometry);
      const hasAttachments = feature.attributes?.hasAttachments || false;
      const attachmentCount = feature.attributes?.attachmentCount || 0;
      const lastEditDate = feature.attributes?.last_edited_date ? new Date(
        feature.attributes.last_edited_date
      ).toISOString() : "";
      const creationDate = feature.attributes?.creation_date ? new Date(feature.attributes.creation_date).toISOString() : "";
      const creator = feature.attributes?.creator || "";
      const editor = feature.attributes?.editor || "";
      return {
        id: `${objectId}`,
        objectId,
        globalId,
        geometryType,
        attributes,
        geometry,
        hasAttachments,
        attachmentCount,
        lastEditDate,
        creationDate,
        creator,
        editor
      };
    });
    return {
      result: features
    };
  } catch (error) {
    if (error instanceof coda10.UserVisibleError) {
      throw error;
    }
    throw new coda10.UserVisibleError("Failed to fetch layer features.");
  }
}
__name(syncGisFeatureLayerFeatures, "syncGisFeatureLayerFeatures");
var GisFeatureLayerFeatures = {
  name: "GisFeatureLayerFeatures",
  description: "Lists all features in the specified feature layer.",
  identityName: "featureIdentifier",
  schema: GisFeatureLayerFeatures_Schema,
  formula: {
    name: "SyncGisFeatureLayerFeatures",
    description: "Syncs all features from the specified layer.",
    parameters: [
      coda10.makeParameter({
        type: coda10.ParameterType.String,
        name: "layerUrl",
        description: "URL of the feature layer.",
        required: true
      }),
      coda10.makeParameter({
        type: coda10.ParameterType.String,
        name: "whereClause",
        description: "SQL where clause to filter features.",
        required: false
      })
    ],
    execute: async (params, context) => {
      const layerUrl = params[0];
      const whereClause = params[1];
      return syncGisFeatureLayerFeatures([layerUrl, whereClause], context);
    }
  }
};

// src/syncTables/GisFeatureLayerFields.ts
init_crypto_shim();
var coda12 = __toESM(require_dist());

// src/schemas/GisFeatureLayerFields_Schema.ts
init_crypto_shim();
var coda11 = __toESM(require_dist());
var GisFeatureLayerFields_Schema = coda11.makeObjectSchema({
  type: coda11.ValueType.Object,
  properties: {
    id: { type: coda11.ValueType.String, required: true },
    featureId: { type: coda11.ValueType.Number, required: true },
    fieldName: { type: coda11.ValueType.String, required: true },
    alias: { type: coda11.ValueType.String },
    type: { type: coda11.ValueType.String, required: true },
    length: { type: coda11.ValueType.Number },
    precision: { type: coda11.ValueType.Number },
    scale: { type: coda11.ValueType.Number },
    nullable: { type: coda11.ValueType.Boolean },
    editable: { type: coda11.ValueType.Boolean },
    domain: {
      type: coda11.ValueType.Object,
      properties: {
        type: { type: coda11.ValueType.String },
        name: { type: coda11.ValueType.String },
        description: { type: coda11.ValueType.String },
        codedValues: {
          type: coda11.ValueType.Array,
          items: {
            type: coda11.ValueType.Object,
            properties: {
              name: { type: coda11.ValueType.String },
              code: { type: coda11.ValueType.String }
            }
          }
        },
        range: {
          type: coda11.ValueType.Object,
          properties: {
            min: { type: coda11.ValueType.Number },
            max: { type: coda11.ValueType.Number }
          }
        }
      }
    },
    defaultValue: { type: coda11.ValueType.String },
    subtypes: {
      type: coda11.ValueType.Array,
      items: {
        type: coda11.ValueType.Object,
        properties: {
          code: { type: coda11.ValueType.Number },
          name: { type: coda11.ValueType.String },
          defaultValue: { type: coda11.ValueType.String }
        }
      }
    }
  },
  displayProperty: "fieldName",
  idProperty: "id",
  featuredProperties: ["fieldName", "type", "alias", "nullable", "editable"]
});

// src/syncTables/GisFeatureLayerFields.ts
async function syncGisFeatureLayerFields(params, context) {
  const [layerUrl] = params;
  const normalizedUrl = ArcGISHelper.validateUrl(layerUrl);
  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: `${normalizedUrl}?f=json`
    });
    const data = response.body;
    if (!data || !data.fields || !Array.isArray(data.fields)) {
      throw new coda12.UserVisibleError("No fields found in this layer.");
    }
    const fields = data.fields.map((field, index) => {
      return {
        id: field.name,
        featureId: index,
        fieldName: field.name,
        name: field.name,
        type: field.type,
        alias: field.alias || field.name,
        isSystemMaintained: field.isSystemMaintained === true,
        isAutoGenerated: field.autoGenerated === true,
        isAutoUpdated: field.autoUpdated === true,
        isGlobalId: field.globalIdField === true,
        isRasterField: field.rasterField === true,
        isGeometryField: field.geometryField === true,
        isTimeField: field.timeField === true,
        isTypeIdField: field.typeIdField === true,
        isSubtypeField: field.subtypeField === true,
        isRelationshipField: field.relationshipField === true
      };
    });
    return {
      result: fields
    };
  } catch (error) {
    if (error instanceof coda12.UserVisibleError) {
      throw error;
    }
    throw new coda12.UserVisibleError("Failed to fetch layer fields.");
  }
}
__name(syncGisFeatureLayerFields, "syncGisFeatureLayerFields");
var GisFeatureLayerFields = {
  name: "GisFeatureLayerFields",
  description: "Lists all fields in the specified feature layer.",
  identityName: "fieldIdentifier",
  schema: GisFeatureLayerFields_Schema,
  formula: {
    name: "SyncGisFeatureLayerFields",
    description: "Syncs all fields from the specified layer.",
    parameters: [
      coda12.makeParameter({
        type: coda12.ParameterType.String,
        name: "layerUrl",
        description: "URL of the feature layer.",
        required: true
      })
    ],
    execute: async (params, context) => {
      const layerUrl = params[0];
      return syncGisFeatureLayerFields([layerUrl], context);
    }
  }
};

// src/syncTables/GisFeatureLayers.ts
init_crypto_shim();
var coda14 = __toESM(require_dist());

// src/schemas/GisFeatureLayers_Schema.ts
init_crypto_shim();
var coda13 = __toESM(require_dist());
var GisFeatureLayers_Schema = coda13.makeObjectSchema({
  type: coda13.ValueType.Object,
  properties: {
    id: { type: coda13.ValueType.String, required: true },
    layerId: { type: coda13.ValueType.Number, required: true },
    name: { type: coda13.ValueType.String, required: true },
    type: { type: coda13.ValueType.String, required: true },
    description: { type: coda13.ValueType.String },
    geometryType: { type: coda13.ValueType.String },
    hasZ: { type: coda13.ValueType.Boolean },
    hasM: { type: coda13.ValueType.Boolean },
    capabilities: {
      type: coda13.ValueType.Array,
      items: { type: coda13.ValueType.String }
    },
    defaultVisibility: { type: coda13.ValueType.Boolean },
    minScale: { type: coda13.ValueType.Number },
    maxScale: { type: coda13.ValueType.Number },
    extent: { type: coda13.ValueType.String },
    drawingInfo: { type: coda13.ValueType.String },
    relationships: {
      type: coda13.ValueType.Array,
      items: {
        type: coda13.ValueType.Object,
        properties: {
          id: { type: coda13.ValueType.Number },
          name: { type: coda13.ValueType.String },
          relatedTableId: { type: coda13.ValueType.Number },
          cardinality: { type: coda13.ValueType.String },
          role: { type: coda13.ValueType.String }
        }
      }
    },
    metadata: { type: coda13.ValueType.String }
  },
  displayProperty: "name",
  idProperty: "id",
  featuredProperties: ["name", "type", "geometryType", "description"]
});

// src/syncTables/GisFeatureLayers.ts
function formatLayer(layer, index) {
  return {
    id: `${layer.id}`,
    layerId: layer.id,
    name: layer.name,
    type: layer.type,
    geometryType: layer.geometryType,
    capabilities: layer.capabilities.split(", "),
    supportedQueryFormats: layer.supportedQueryFormats,
    supportedOperations: layer.supportedOperations
  };
}
__name(formatLayer, "formatLayer");
async function syncGisFeatureLayers(params, context) {
  const [serviceUrl] = params;
  const normalizedUrl = ArcGISHelper.validateUrl(serviceUrl);
  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: `${normalizedUrl}?f=json`
    });
    const data = response.body;
    if (!data.layers || !Array.isArray(data.layers)) {
      throw new coda14.UserVisibleError("No layers found in this service.");
    }
    const result = data.layers.map(
      (layer, index) => formatLayer(layer, index)
    );
    return {
      result
    };
  } catch (error) {
    if (error instanceof coda14.UserVisibleError) {
      throw error;
    }
    throw new coda14.UserVisibleError("Failed to fetch feature layers.");
  }
}
__name(syncGisFeatureLayers, "syncGisFeatureLayers");
var GisFeatureLayers = {
  name: "GisFeatureLayers",
  description: "Lists all feature layers in the specified service.",
  identityName: "layerIdentifier",
  schema: GisFeatureLayers_Schema,
  formula: {
    name: "SyncGisFeatureLayers",
    description: "Syncs all feature layers from the specified service.",
    parameters: [
      coda14.makeParameter({
        type: coda14.ParameterType.String,
        name: "serviceUrl",
        description: "URL of the feature service.",
        required: true
      })
    ],
    execute: async (params, context) => {
      const serviceUrl = params[0];
      return syncGisFeatureLayers([serviceUrl], context);
    }
  }
};

// src/syncTables/GisRestServicesAggregator.ts
init_crypto_shim();
var coda16 = __toESM(require_dist());

// src/schemas/GisRestServicesAggregator_Schema.ts
init_crypto_shim();
var coda15 = __toESM(require_dist());
var GisRestServicesAggregator_Schema = coda15.makeObjectSchema({
  type: coda15.ValueType.Object,
  properties: {
    id: { type: coda15.ValueType.String, required: true },
    name: { type: coda15.ValueType.String, required: true },
    type: { type: coda15.ValueType.String, required: true },
    url: { type: coda15.ValueType.String, required: true },
    provider: { type: coda15.ValueType.String },
    description: { type: coda15.ValueType.String },
    status: { type: coda15.ValueType.String },
    lastUpdated: { type: coda15.ValueType.String, codaType: coda15.ValueHintType.DateTime },
    totalServices: { type: coda15.ValueType.Number },
    activeServices: { type: coda15.ValueType.Number },
    inactiveServices: { type: coda15.ValueType.Number },
    serviceTypes: {
      type: coda15.ValueType.Array,
      items: { type: coda15.ValueType.String }
    },
    categories: {
      type: coda15.ValueType.Array,
      items: { type: coda15.ValueType.String }
    },
    tags: {
      type: coda15.ValueType.Array,
      items: { type: coda15.ValueType.String }
    },
    metadata: { type: coda15.ValueType.String },
    authentication: {
      type: coda15.ValueType.Object,
      properties: {
        type: { type: coda15.ValueType.String },
        required: { type: coda15.ValueType.Boolean },
        methods: {
          type: coda15.ValueType.Array,
          items: { type: coda15.ValueType.String }
        }
      }
    },
    usage: {
      type: coda15.ValueType.Object,
      properties: {
        totalRequests: { type: coda15.ValueType.Number },
        averageResponseTime: { type: coda15.ValueType.Number },
        lastAccessDate: { type: coda15.ValueType.String, codaType: coda15.ValueHintType.DateTime },
        activeUsers: { type: coda15.ValueType.Number }
      }
    },
    settings: {
      type: coda15.ValueType.Object,
      properties: {
        maxRecordCount: { type: coda15.ValueType.Number },
        supportedFormats: {
          type: coda15.ValueType.Array,
          items: { type: coda15.ValueType.String }
        },
        defaultFormat: { type: coda15.ValueType.String },
        cacheEnabled: { type: coda15.ValueType.Boolean },
        cacheDuration: { type: coda15.ValueType.Number }
      }
    },
    contact: {
      type: coda15.ValueType.Object,
      properties: {
        name: { type: coda15.ValueType.String },
        email: { type: coda15.ValueType.String },
        phone: { type: coda15.ValueType.String },
        organization: { type: coda15.ValueType.String }
      }
    }
  },
  displayProperty: "name",
  idProperty: "id",
  featuredProperties: ["name", "type", "url", "status", "totalServices", "activeServices"]
});

// src/syncTables/GisRestServicesAggregator.ts
function formatAggregator(data, baseUrl) {
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const services = data.services || [];
  const serviceCounts = services.reduce(
    (acc, service) => {
      acc.totalServices++;
      if (service.type) {
        acc.serviceTypes.add(service.type);
      }
      return acc;
    },
    {
      totalServices: 0,
      serviceTypes: /* @__PURE__ */ new Set()
    }
  );
  return {
    id: baseUrl,
    name: data.name || "ArcGIS Services",
    type: "ArcGIS Services",
    provider: data.provider || "",
    lastUpdated: now,
    totalServices: serviceCounts.totalServices,
    activeServices: serviceCounts.totalServices,
    inactiveServices: 0,
    serviceTypes: Array.from(serviceCounts.serviceTypes),
    url: baseUrl
  };
}
__name(formatAggregator, "formatAggregator");
async function syncGisRestServicesAggregator(params, context) {
  const [baseUrl] = params;
  const normalizedUrl = ArcGISHelper.validateUrl(baseUrl);
  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: `${normalizedUrl}?f=json`
    });
    const data = response.body;
    if (!data) {
      throw new coda16.UserVisibleError("Invalid response from ArcGIS server.");
    }
    const result = [
      formatAggregator(data, normalizedUrl)
    ];
    return {
      result
    };
  } catch (error) {
    if (error instanceof coda16.UserVisibleError) {
      throw error;
    }
    throw new coda16.UserVisibleError("Failed to fetch services.");
  }
}
__name(syncGisRestServicesAggregator, "syncGisRestServicesAggregator");
var GisRestServicesAggregator = {
  name: "GisRestServicesAggregator",
  description: "Aggregates information about all ArcGIS REST services in a directory.",
  identityName: "aggregatorIdentifier",
  schema: GisRestServicesAggregator_Schema,
  formula: {
    name: "SyncGisRestServicesAggregator",
    description: "Syncs aggregated information about ArcGIS REST services.",
    parameters: [
      coda16.makeParameter({
        type: coda16.ParameterType.String,
        name: "baseUrl",
        description: "Base URL of the ArcGIS REST services directory.",
        required: true
      })
    ],
    execute: async (params, context) => {
      const baseUrl = params[0];
      return syncGisRestServicesAggregator([baseUrl], context);
    }
  }
};

// src/syncTables/GisRestServicesDirectory.ts
init_crypto_shim();
var coda18 = __toESM(require_dist());

// src/schemas/GisRestServicesDirectory_Schema.ts
init_crypto_shim();
var coda17 = __toESM(require_dist());
var GisRestServicesDirectory_Schema = coda17.makeObjectSchema({
  type: coda17.ValueType.Object,
  properties: {
    id: { type: coda17.ValueType.String, required: true },
    name: { type: coda17.ValueType.String, required: true },
    type: { type: coda17.ValueType.String, required: true },
    url: { type: coda17.ValueType.String, required: true },
    description: { type: coda17.ValueType.String },
    status: { type: coda17.ValueType.String },
    lastUpdated: { type: coda17.ValueType.String, codaType: coda17.ValueHintType.DateTime },
    totalServices: { type: coda17.ValueType.Number },
    activeServices: { type: coda17.ValueType.Number },
    inactiveServices: { type: coda17.ValueType.Number },
    serviceTypes: {
      type: coda17.ValueType.Array,
      items: { type: coda17.ValueType.String }
    },
    categories: {
      type: coda17.ValueType.Array,
      items: { type: coda17.ValueType.String }
    },
    tags: {
      type: coda17.ValueType.Array,
      items: { type: coda17.ValueType.String }
    },
    metadata: { type: coda17.ValueType.String },
    authentication: {
      type: coda17.ValueType.Object,
      properties: {
        type: { type: coda17.ValueType.String },
        required: { type: coda17.ValueType.Boolean },
        methods: {
          type: coda17.ValueType.Array,
          items: { type: coda17.ValueType.String }
        }
      }
    },
    usage: {
      type: coda17.ValueType.Object,
      properties: {
        totalRequests: { type: coda17.ValueType.Number },
        averageResponseTime: { type: coda17.ValueType.Number },
        lastAccessDate: { type: coda17.ValueType.String, codaType: coda17.ValueHintType.DateTime },
        activeUsers: { type: coda17.ValueType.Number }
      }
    },
    settings: {
      type: coda17.ValueType.Object,
      properties: {
        maxRecordCount: { type: coda17.ValueType.Number },
        supportedFormats: {
          type: coda17.ValueType.Array,
          items: { type: coda17.ValueType.String }
        },
        defaultFormat: { type: coda17.ValueType.String },
        cacheEnabled: { type: coda17.ValueType.Boolean },
        cacheDuration: { type: coda17.ValueType.Number }
      }
    },
    contact: {
      type: coda17.ValueType.Object,
      properties: {
        name: { type: coda17.ValueType.String },
        email: { type: coda17.ValueType.String },
        phone: { type: coda17.ValueType.String },
        organization: { type: coda17.ValueType.String }
      }
    }
  },
  displayProperty: "name",
  idProperty: "id",
  featuredProperties: ["name", "type", "url", "status", "totalServices", "activeServices"]
});

// src/syncTables/GisRestServicesDirectory.ts
function formatDirectory(data, baseUrl) {
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const services = data.services || [];
  const serviceCounts = services.reduce(
    (acc, service) => {
      acc.serviceCount++;
      switch (service.type) {
        case "FeatureServer":
          acc.featureServiceCount++;
          break;
        case "MapServer":
          acc.mapServiceCount++;
          break;
        case "ImageServer":
          acc.imageServiceCount++;
          break;
        case "GeometryServer":
          acc.geometryServiceCount++;
          break;
        case "GeoprocessingServer":
          acc.geoprocessingServiceCount++;
          break;
        case "NetworkServer":
          acc.networkServiceCount++;
          break;
        case "GeocodingServer":
          acc.geocodingServiceCount++;
          break;
        case "StreamServer":
          acc.streamServiceCount++;
          break;
        case "VectorTileServer":
          acc.vectorTileServiceCount++;
          break;
        case "SceneServer":
          acc.sceneServiceCount++;
          break;
      }
      return acc;
    },
    {
      serviceCount: 0,
      featureServiceCount: 0,
      mapServiceCount: 0,
      imageServiceCount: 0,
      geometryServiceCount: 0,
      geoprocessingServiceCount: 0,
      networkServiceCount: 0,
      geocodingServiceCount: 0,
      streamServiceCount: 0,
      vectorTileServiceCount: 0,
      sceneServiceCount: 0
    }
  );
  return {
    id: baseUrl,
    name: data.name || "ArcGIS Services Directory",
    type: "ArcGIS Services Directory",
    url: baseUrl,
    description: data.description || "",
    version: data.currentVersion?.toString() || data.fullVersion || "Unknown",
    serviceCount: serviceCounts.serviceCount,
    featureServiceCount: serviceCounts.featureServiceCount,
    mapServiceCount: serviceCounts.mapServiceCount,
    imageServiceCount: serviceCounts.imageServiceCount,
    geometryServiceCount: serviceCounts.geometryServiceCount,
    geoprocessingServiceCount: serviceCounts.geoprocessingServiceCount,
    networkServiceCount: serviceCounts.networkServiceCount,
    geocodingServiceCount: serviceCounts.geocodingServiceCount,
    streamServiceCount: serviceCounts.streamServiceCount,
    vectorTileServiceCount: serviceCounts.vectorTileServiceCount,
    sceneServiceCount: serviceCounts.sceneServiceCount
  };
}
__name(formatDirectory, "formatDirectory");
async function syncGisRestServicesDirectory(params, context) {
  const [baseUrl] = params;
  const normalizedUrl = ArcGISHelper.validateUrl(baseUrl);
  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: `${normalizedUrl}?f=json`
    });
    const data = response.body;
    if (!data) {
      throw new coda18.UserVisibleError("Invalid response from ArcGIS server.");
    }
    const result = [
      formatDirectory(data, normalizedUrl)
    ];
    return {
      result
    };
  } catch (error) {
    if (error instanceof coda18.UserVisibleError) {
      throw error;
    }
    throw new coda18.UserVisibleError("Failed to fetch services directory.");
  }
}
__name(syncGisRestServicesDirectory, "syncGisRestServicesDirectory");
var GisRestServicesDirectory = {
  name: "GisRestServicesDirectory",
  description: "Lists information about an ArcGIS REST services directory.",
  identityName: "directoryIdentifier",
  schema: GisRestServicesDirectory_Schema,
  formula: {
    name: "SyncGisRestServicesDirectory",
    description: "Syncs information about an ArcGIS REST services directory.",
    parameters: [
      coda18.makeParameter({
        type: coda18.ParameterType.String,
        name: "baseUrl",
        description: "Base URL of the ArcGIS REST services directory.",
        required: true
      })
    ],
    execute: async (params, context) => {
      const baseUrl = params[0];
      return syncGisRestServicesDirectory([baseUrl], context);
    }
  }
};

// src/syncTables/ListAllArcGISServices.ts
init_crypto_shim();
var coda20 = __toESM(require_dist());

// src/schemas/ListAllArcGISServices_Schema.ts
init_crypto_shim();
var coda19 = __toESM(require_dist());
var ListAllArcGISServices_Schema = coda19.makeObjectSchema({
  properties: {
    SERVICE_NAME: { type: coda19.ValueType.String },
    SERVICE_TYPE: { type: coda19.ValueType.String },
    SERVICE_URL: { type: coda19.ValueType.String },
    DESCRIPTION: { type: coda19.ValueType.String },
    VERSION: { type: coda19.ValueType.String }
  },
  displayProperty: "SERVICE_NAME"
});

// src/syncTables/ListAllArcGISServices.ts
function formatService(service, index) {
  return {
    id: `${index}_${service.name}`,
    serviceName: service.name,
    serviceType: service.type,
    serviceUrl: service.url,
    description: service.description || "",
    version: String(service.currentVersion || "")
  };
}
__name(formatService, "formatService");
async function syncListAllArcGISServices(params, context) {
  const [baseUrl, serviceType] = params;
  const normalizedUrl = ArcGISHelper.validateUrl(baseUrl);
  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: `${normalizedUrl}/rest/services?f=json`
    });
    const data = response.body;
    if (!data.services || !Array.isArray(data.services)) {
      throw new coda20.UserVisibleError(
        "No services found or invalid response from ArcGIS server."
      );
    }
    let services = data.services;
    if (serviceType) {
      services = services.filter(
        (service) => service.type?.toLowerCase().includes(serviceType.toLowerCase()) ?? false
      );
    }
    if (services.length === 0) {
      throw new coda20.UserVisibleError(
        serviceType ? `No services found matching type "${serviceType}".` : "No services found on the specified server."
      );
    }
    const result = services.map(
      (service, index) => formatService(service, index)
    );
    return {
      result
    };
  } catch (error) {
    if (error instanceof coda20.UserVisibleError) {
      throw error;
    }
    throw new coda20.UserVisibleError("Failed to fetch ArcGIS services.");
  }
}
__name(syncListAllArcGISServices, "syncListAllArcGISServices");
var ListAllArcGISServices = {
  name: "ListAllArcGISServices",
  description: "Lists all available ArcGIS services.",
  identityName: "serviceIdentifier",
  schema: ListAllArcGISServices_Schema,
  formula: {
    name: "SyncListAllArcGISServices",
    description: "Synchronizes all available ArcGIS services.",
    parameters: [
      coda20.makeParameter({
        type: coda20.ParameterType.String,
        name: "baseUrl",
        description: "Base URL of the ArcGIS server.",
        required: true
      }),
      coda20.makeParameter({
        type: coda20.ParameterType.String,
        name: "serviceType",
        description: "Type of service to filter by (e.g., FeatureServer, MapServer).",
        required: false
      })
    ],
    execute: async (params, context) => {
      const baseUrl = params[0];
      const serviceType = params[1];
      const serviceTypeParam = serviceType || "";
      return syncListAllArcGISServices([baseUrl, serviceTypeParam], context);
    }
  }
};

// src/formulas/AnalyzeRanges.ts
init_crypto_shim();
var coda23 = __toESM(require_dist());

// src/functions/analyzeRanges.ts
init_crypto_shim();
var coda21 = __toESM(require_dist());
async function analyzeRanges([tableName, valueField, numberOfRanges, whereClause], context) {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
    const queryParams = buildQueryParams({
      f: "json",
      where: whereClause || "1=1",
      outStatistics: `[{"statisticType":"min","onStatisticField":"${valueField}","outStatisticFieldName":"min_${valueField}"},{"statisticType":"max","onStatisticField":"${valueField}","outStatisticFieldName":"max_${valueField}"},{"statisticType":"count","onStatisticField":"${valueField}","outStatisticFieldName":"total_count"}]`,
      returnGeometry: false
    });
    const statsResponse = await context.fetcher.fetch({
      method: "GET",
      url: coda21.withQueryParams(url, queryParams)
    });
    const statsData = statsResponse.body;
    if (!statsData.features || statsData.features.length === 0) {
      throw new coda21.UserVisibleError("No data found in the specified table.");
    }
    const min = statsData.features[0].attributes[`min_${valueField}`];
    const max = statsData.features[0].attributes[`max_${valueField}`];
    const totalCount = statsData.features[0].attributes.total_count;
    const rangeSize = (max - min) / numberOfRanges;
    const results = [];
    for (let i = 0; i < numberOfRanges; i++) {
      const rangeStart = min + rangeSize * i;
      const rangeEnd = min + rangeSize * (i + 1);
      const where = `${valueField} >= ${rangeStart} AND ${valueField} < ${rangeEnd}`;
      const countQueryParams = buildQueryParams({
        f: "json",
        where,
        returnCountOnly: true,
        returnGeometry: false
      });
      const countResponse = await context.fetcher.fetch({
        method: "GET",
        url: coda21.withQueryParams(url, countQueryParams)
      });
      const countData = countResponse.body;
      const count = countData.count;
      const rangeLabel = `${rangeStart.toFixed(2)} - ${rangeEnd.toFixed(2)}`;
      const percentage = totalCount > 0 ? count / totalCount : 0;
      results.push({
        rangeLabel,
        count,
        percentage: Number(percentage.toFixed(2))
      });
    }
    return results;
  } catch (error) {
    throw handleArcGISError(error);
  }
}
__name(analyzeRanges, "analyzeRanges");

// src/schemas/RangeResult_Schema.ts
init_crypto_shim();
var coda22 = __toESM(require_dist());
var RangeResult_Schema = coda22.makeObjectSchema({
  properties: {
    rangeLabel: {
      type: coda22.ValueType.String,
      description: "The range interval in format 'start - end'"
    },
    count: {
      type: coda22.ValueType.Number,
      description: "Number of values falling within this range"
    },
    percentage: {
      type: coda22.ValueType.Number,
      description: "Percentage of total values falling within this range"
    }
  },
  displayProperty: "rangeLabel"
});

// src/formulas/AnalyzeRanges.ts
var AnalyzeRanges = {
  name: "AnalyzeRanges",
  description: "Analyzes a numeric field by grouping values into ranges.",
  parameters: [
    coda23.makeParameter({
      type: coda23.ParameterType.String,
      name: "tableName",
      description: "Name of the table to query.",
      required: true
    }),
    coda23.makeParameter({
      type: coda23.ParameterType.String,
      name: "valueField",
      description: "Name of the numeric field to analyze.",
      required: true
    }),
    coda23.makeParameter({
      type: coda23.ParameterType.Number,
      name: "numberOfRanges",
      description: "Number of ranges to create.",
      required: true
    }),
    coda23.makeParameter({
      type: coda23.ParameterType.String,
      name: "whereClause",
      description: "Optional SQL WHERE clause to filter records.",
      required: false
    })
  ],
  resultType: coda23.ValueType.Object,
  schema: coda23.makeSchema({
    type: coda23.ValueType.Array,
    items: RangeResult_Schema
  }),
  execute: async function(params, context) {
    return analyzeRanges(params, context);
  }
};

// src/formulas/AnalyzeTimeField.ts
init_crypto_shim();
var coda27 = __toESM(require_dist());

// src/functions/analyzeTimeField.ts
init_crypto_shim();
var coda24 = __toESM(require_dist());
async function analyzeTimeField(tableName, fieldName, whereClause, context) {
  try {
    const queryParams = {
      f: "json",
      where: whereClause || "1=1",
      outFields: fieldName,
      returnGeometry: false
    };
    const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
    const response = await context.fetcher.fetch({
      url,
      method: "GET",
      qs: queryParams
    });
    if (response.status !== 200) {
      throw new coda24.UserVisibleError(
        `Failed to fetch data: ${response.status} ${response.body}`
      );
    }
    const featureResponse = response.body;
    if (!featureResponse.features) {
      return null;
    }
    const values = featureResponse.features.map(
      (feature) => feature.attributes[fieldName]
    );
    const validDates = values.filter(
      (value) => value !== null && !isNaN(new Date(value).getTime())
    );
    const minDate = validDates.length > 0 ? new Date(
      Math.min(...validDates.map((d) => new Date(d).getTime()))
    ) : void 0;
    const maxDate = validDates.length > 0 ? new Date(Math.max(...validDates.map((d) => new Date(d).getTime()))) : void 0;
    return {
      totalCount: values.length,
      validDateCount: validDates.length,
      invalidDateCount: values.length - validDates.length,
      minDate: minDate?.toISOString(),
      maxDate: maxDate?.toISOString()
    };
  } catch (error) {
    if (error instanceof coda24.UserVisibleError) {
      throw error;
    } else {
      throw new coda24.UserVisibleError(`Failed to analyze time field: ${error}`);
    }
  }
}
__name(analyzeTimeField, "analyzeTimeField");

// src/helpers/formula.ts
init_crypto_shim();
var coda25 = __toESM(require_dist());
function makeParameter12(type, name, description, options = {}) {
  return coda25.makeParameter({
    type,
    name,
    description,
    ...options
  });
}
__name(makeParameter12, "makeParameter");
function makeStringParameter(name, description, options = {}) {
  return makeParameter12(coda25.ParameterType.String, name, description, options);
}
__name(makeStringParameter, "makeStringParameter");
function makeNumberParameter(name, description, options = {}) {
  return makeParameter12(coda25.ParameterType.Number, name, description, options);
}
__name(makeNumberParameter, "makeNumberParameter");

// src/schemas/AnalyzeTimeField_Schema.ts
init_crypto_shim();
var coda26 = __toESM(require_dist());
var AnalyzeTimeField_Schema = coda26.makeObjectSchema({
  properties: {
    MIN_TIME: { type: coda26.ValueType.String },
    MAX_TIME: { type: coda26.ValueType.String },
    COUNT: { type: coda26.ValueType.Number }
  }
});

// src/formulas/AnalyzeTimeField.ts
var AnalyzeTimeField = {
  name: "AnalyzeTimeField",
  description: "Analyzes a time field in an ArcGIS Feature Layer to find the minimum and maximum time values.",
  parameters: [
    makeStringParameter("tableName", "The name of the ArcGIS Feature Layer."),
    makeStringParameter(
      "timeFieldName",
      "The name of the time field to analyze."
    ),
    makeStringParameter(
      "whereClause",
      "A where clause to filter the features. Optional.",
      { optional: true }
    )
  ],
  resultType: coda27.ValueType.Object,
  schema: AnalyzeTimeField_Schema,
  execute: async function(params, context) {
    const [tableName, timeFieldName, whereClause] = params;
    return analyzeTimeField(tableName, timeFieldName, whereClause, context);
  }
};

// src/formulas/AvailableServices.ts
init_crypto_shim();
var coda30 = __toESM(require_dist());

// src/functions/availableServices.ts
init_crypto_shim();
var coda28 = __toESM(require_dist());
async function availableServices([baseUrl], context) {
  try {
    const url = `${baseUrl}?f=json`;
    const params = {
      f: "json",
      where: "1=1",
      outFields: "*",
      returnGeometry: false
    };
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda28.withQueryParams(url, params)
    });
    const data = response.body;
    if (!data.services || data.services.length === 0) {
      throw new coda28.UserVisibleError(
        "No services found in the specified directory."
      );
    }
    return data.services.map((service) => {
      const serviceType = service.type || "";
      const serviceTypeShort = serviceType.split("/").pop() || "";
      return {
        SERVICE_NAME: service.name,
        SERVICE_TYPE: serviceTypeShort,
        SERVICE_URL: service.url,
        DESCRIPTION: service.description || ""
      };
    });
  } catch (error) {
    throw handleArcGISError(error);
  }
}
__name(availableServices, "availableServices");

// src/schemas/ServiceResult_Schema.ts
init_crypto_shim();
var coda29 = __toESM(require_dist());
var ServiceResult_Schema = coda29.makeObjectSchema({
  properties: {
    SERVICE_NAME: { type: coda29.ValueType.String },
    SERVICE_TYPE: { type: coda29.ValueType.String },
    SERVICE_URL: { type: coda29.ValueType.String },
    DESCRIPTION: { type: coda29.ValueType.String }
  },
  displayProperty: "SERVICE_NAME"
});

// src/formulas/AvailableServices.ts
var AvailableServices = {
  name: "AvailableServices",
  description: "Lists available services from an ArcGIS server.",
  parameters: [
    coda30.makeParameter({
      type: coda30.ParameterType.String,
      name: "baseUrl",
      description: "Base URL of the ArcGIS server",
      required: true
    })
  ],
  resultType: coda30.ValueType.Object,
  schema: ServiceResult_Schema,
  execute: async function(params, context) {
    return availableServices(params, context);
  }
};

// src/formulas/CalculateAverage.ts
init_crypto_shim();
var coda32 = __toESM(require_dist());

// src/functions/calculateAverage.ts
init_crypto_shim();
var coda31 = __toESM(require_dist());
async function calculateAverage([serviceName, fieldName], context) {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${serviceName}/FeatureServer/0/query`;
    const params = buildQueryParams({
      f: "json",
      outStatistics: `[{"statisticType":"avg","onStatisticField":"${fieldName}","outStatisticFieldName":"average"}]`,
      returnGeometry: false
    });
    const response = await context.fetcher.fetch({
      method: "GET",
      url: `${serviceName}/query?${params}`
    });
    const data = response.body;
    handleArcGISError(data);
    if (!data.features || data.features.length === 0) {
      throw new coda31.UserVisibleError("No data found to calculate average.");
    }
    const average = data.features[0].attributes.average;
    return average;
  } catch (error) {
    if (error instanceof Error) {
      throw new coda31.UserVisibleError(error.message);
    }
    throw new coda31.UserVisibleError(
      "An unknown error occurred while calculating average."
    );
  }
}
__name(calculateAverage, "calculateAverage");

// src/formulas/CalculateAverage.ts
var CalculateAverage = {
  name: "CalculateAverage",
  description: "Calculate average values for a numeric field, optionally grouped by another field.",
  parameters: [
    makeStringParameter("serviceName", "Name of the ArcGIS service"),
    makeStringParameter("fieldName", "Name of the numeric field to average")
  ],
  resultType: coda32.ValueType.Number,
  execute: async function(params, context) {
    return calculateAverage(params, context);
  }
};

// src/formulas/CalculateStats.ts
init_crypto_shim();
var coda35 = __toESM(require_dist());

// src/functions/calculateStats.ts
init_crypto_shim();
var coda33 = __toESM(require_dist());
async function calculateStats([tableName, fieldToCalculate, whereClause, groupByField], context) {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
    const queryParams = {
      f: "json",
      where: whereClause || "1=1",
      outFields: [fieldToCalculate],
      returnGeometry: false,
      statistics: `AVG(${fieldToCalculate}) avg, MIN(${fieldToCalculate}) min, MAX(${fieldToCalculate}) max, SUM(${fieldToCalculate}) total`,
      groupByFieldsForStatistics: groupByField,
      orderByFields: groupByField
    };
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda33.withQueryParams(url, queryParams)
    });
    const data = response.body;
    handleArcGISError(data);
    const result = {};
    const groupStats = data.features || [];
    if (data.statistics && data.statistics.length > 0) {
      result.AVERAGE = data.statistics[0].avg;
      result.MINIMUM = data.statistics[0].min;
      result.MAXIMUM = data.statistics[0].max;
      result.TOTAL = data.statistics[0].total;
    }
    if (groupByField && groupStats.length > 0) {
      result.GROUP_STATS = groupStats.map((group) => ({
        GROUP: String(group.attributes[groupByField] ?? ""),
        AVERAGE: group.attributes.avg ?? 0,
        MINIMUM: group.attributes.min ?? 0,
        MAXIMUM: group.attributes.max ?? 0,
        TOTAL: group.attributes.total ?? 0
      }));
    }
    return result;
  } catch (error) {
    handleArcGISError(error);
  }
}
__name(calculateStats, "calculateStats");

// src/schemas/CalculateStats_Schema.ts
init_crypto_shim();
var coda34 = __toESM(require_dist());
var CalculateStats_Schema = coda34.makeObjectSchema({
  properties: {
    AVERAGE: { type: coda34.ValueType.Number },
    MINIMUM: { type: coda34.ValueType.Number },
    MAXIMUM: { type: coda34.ValueType.Number },
    TOTAL: { type: coda34.ValueType.Number },
    GROUP_STATS: {
      type: coda34.ValueType.Array,
      items: coda34.makeObjectSchema({
        properties: {
          GROUP: { type: coda34.ValueType.String },
          AVERAGE: { type: coda34.ValueType.Number },
          MINIMUM: { type: coda34.ValueType.Number },
          MAXIMUM: { type: coda34.ValueType.Number },
          TOTAL: { type: coda34.ValueType.Number }
        }
      })
    }
  }
});

// src/formulas/CalculateStats.ts
var CalculateStats = {
  name: "CalculateStats",
  description: "Calculates statistics for a field with optional filtering and grouping.",
  parameters: [
    coda35.makeParameter({
      type: coda35.ParameterType.String,
      name: "Table Name",
      description: "Name of the table to query.",
      required: true
    }),
    coda35.makeParameter({
      type: coda35.ParameterType.String,
      name: "Field to Calculate",
      description: "The field to calculate statistics for.",
      required: true
    }),
    coda35.makeParameter({
      type: coda35.ParameterType.String,
      name: "Where Clause",
      description: "SQL WHERE clause to filter features.",
      required: false
    }),
    coda35.makeParameter({
      type: coda35.ParameterType.String,
      name: "Group By Field",
      description: "The field to group by (e.g., ZONING).",
      required: false
    })
  ],
  resultType: coda35.ValueType.Object,
  schema: CalculateStats_Schema,
  execute: async function(params, context) {
    return calculateStats(
      params,
      context
    );
  }
};

// src/formulas/CountFieldValues.ts
init_crypto_shim();
var coda38 = __toESM(require_dist());

// src/functions/countFieldValues.ts
init_crypto_shim();
var coda36 = __toESM(require_dist());
async function countFieldValues([tableName, fieldName], context) {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${tableName}/FeatureServer/0/query`;
    const params = {
      f: "json",
      returnGeometry: false,
      where: "1=1",
      outFields: [fieldName ?? ""],
      orderByFields: [fieldName ?? ""],
      groupByFieldsForStatistics: fieldName ?? "",
      statistics: `COUNT(${fieldName}) as count_${fieldName}`
    };
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda36.withQueryParams(url, params)
    });
    const responseBody = response.body;
    const statistics = responseBody.features || [];
    if (!statistics.length) {
      throw new coda36.UserVisibleError(
        "No values found for the specified field."
      );
    }
    return statistics.map((stat) => ({
      FIELD_VALUE: String(
        stat.attributes[fieldName] ?? ""
      ),
      COUNT: Number(stat.attributes[`count_${fieldName}`] ?? 0)
    }));
  } catch (error) {
    handleArcGISError(error);
    throw error;
  }
}
__name(countFieldValues, "countFieldValues");

// src/schemas/CountFieldValues_Schema.ts
init_crypto_shim();
var coda37 = __toESM(require_dist());
var CountFieldValues_Schema = coda37.makeObjectSchema({
  properties: {
    FIELD_VALUE: { type: coda37.ValueType.String },
    COUNT: { type: coda37.ValueType.Number }
  },
  items: coda37.makeObjectSchema({
    properties: {
      FIELD_VALUE: { type: coda37.ValueType.String },
      COUNT: { type: coda37.ValueType.Number }
    }
  })
});

// src/formulas/CountFieldValues.ts
var CountFieldValues = {
  name: "CountFieldValues",
  description: "Counts the number of unique values for a specified field.",
  parameters: [
    coda38.makeParameter({
      type: coda38.ParameterType.String,
      name: "TableName",
      description: "The name of the table to count unique values for.",
      required: true
    }),
    coda38.makeParameter({
      type: coda38.ParameterType.String,
      name: "FieldName",
      description: "The name of the field to count unique values for.",
      required: true
    })
  ],
  resultType: coda38.ValueType.Object,
  schema: CountFieldValues_Schema,
  execute: async function(params, context) {
    return countFieldValues(params, context);
  }
};

// src/formulas/FindNearest.ts
init_crypto_shim();
var coda41 = __toESM(require_dist());

// src/functions/findNearest.ts
init_crypto_shim();
var coda39 = __toESM(require_dist());

// src/functions/isDateValue.ts
init_crypto_shim();
function isDateValue(value) {
  return !isNaN(new Date(value).getTime());
}
__name(isDateValue, "isDateValue");

// src/functions/findNearest.ts
async function findNearest(params, context) {
  try {
    const [latitude, longitude] = params;
    const url = "https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query";
    const queryParams = {
      f: "json",
      geometry: `${longitude},${latitude}`,
      geometryType: "esriGeometryPoint",
      spatialRel: "esriSpatialRelIntersects",
      outFields: ["*"],
      returnGeometry: false
    };
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda39.withQueryParams(url, queryParams)
    });
    const data = response.body;
    handleArcGISError(data);
    if (!data.features || data.features.length === 0) {
      throw new coda39.UserVisibleError(
        "No parcel found near the specified coordinates."
      );
    }
    const feature = data.features[0];
    const attributes = feature.attributes;
    const parcelId = attributes.OBJECTID;
    return {
      PARCEL_ID: attributes.PARCEL_ID,
      ADDRESS: attributes.ADDRESS,
      OWNER: attributes.OWNER_NAME,
      VALUE: attributes.VALUE,
      ACRES: attributes.ACRES,
      ZONING: attributes.ZONING,
      SALE_DATE: isDateValue(attributes.SALE_DATE) ? formatDate(attributes.SALE_DATE) : "N/A",
      URL: `https://arcgis.com/apps/webappviewer/index.html?id=parcel&objectid=${parcelId}`
    };
  } catch (error) {
    handleArcGISError(error);
  }
}
__name(findNearest, "findNearest");

// src/schemas/FindNearest_Schema.ts
init_crypto_shim();
var coda40 = __toESM(require_dist());
var FindNearest_Schema = coda40.makeObjectSchema({
  properties: {
    PARCEL_ID: { type: coda40.ValueType.String },
    ADDRESS: { type: coda40.ValueType.String },
    OWNER: { type: coda40.ValueType.String },
    VALUE: { type: coda40.ValueType.Number },
    ACRES: { type: coda40.ValueType.Number },
    ZONING: { type: coda40.ValueType.String },
    SALE_DATE: { type: coda40.ValueType.String },
    URL: { type: coda40.ValueType.String }
  }
});

// src/formulas/FindNearest.ts
var FindNearest = {
  name: "FindNearest",
  description: "Finds the nearest parcel to a given location.",
  parameters: [
    coda41.makeParameter({
      type: coda41.ParameterType.Number,
      name: "latitude",
      description: "Latitude of the location.",
      required: true
    }),
    coda41.makeParameter({
      type: coda41.ParameterType.Number,
      name: "longitude",
      description: "Longitude of the location.",
      required: true
    })
  ],
  resultType: coda41.ValueType.Object,
  schema: FindNearest_Schema,
  execute: async function(params, context) {
    return findNearest(params, context);
  }
};

// src/formulas/GetFeatureLayers.ts
init_crypto_shim();
var coda43 = __toESM(require_dist());

// src/functions/getFeatureLayers.ts
init_crypto_shim();
async function getFeatureLayers(context) {
  const executor = new GetFeatureLayers();
  return executor.execute(context);
}
__name(getFeatureLayers, "getFeatureLayers");

// src/schemas/GetFeatureLayers_Schema.ts
init_crypto_shim();
var coda42 = __toESM(require_dist());
var GetFeatureLayers_Schema = coda42.makeObjectSchema({
  properties: {
    name: { type: coda42.ValueType.String }
  }
});

// src/formulas/GetFeatureLayers.ts
var GetFeatureLayers2 = {
  name: "GetFeatureLayers",
  description: "Retrieves all feature layers from an ArcGIS REST service.",
  parameters: [],
  resultType: coda43.ValueType.Array,
  items: GetFeatureLayers_Schema,
  execute: async function(params, context) {
    return getFeatureLayers(context);
  }
};

// src/formulas/GetFieldValues.ts
init_crypto_shim();
var coda46 = __toESM(require_dist());

// src/functions/getFieldValues.ts
init_crypto_shim();
var coda44 = __toESM(require_dist());
async function getFieldValues([fieldName], context) {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${fieldName}/FeatureServer/0/query`;
    const params = {
      f: "json",
      returnGeometry: false,
      outFields: [fieldName],
      orderByFields: [fieldName],
      distinct: true
    };
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda44.withQueryParams(url, params)
    });
    const responseBody = response.body;
    const features = responseBody.features || [];
    const values = features.map((feature) => feature.attributes[fieldName]);
    return values.map((value) => ({ VALUE: String(value), COUNT: 1 }));
  } catch (error) {
    handleArcGISError(error);
  }
}
__name(getFieldValues, "getFieldValues");

// src/schemas/GetFieldValues_Schema.ts
init_crypto_shim();
var coda45 = __toESM(require_dist());
var GetFieldValues_Schema = coda45.makeObjectSchema({
  properties: {
    VALUE: { type: coda45.ValueType.String },
    COUNT: { type: coda45.ValueType.Number }
  }
});

// src/formulas/GetFieldValues.ts
var GetFieldValues = {
  name: "GetFieldValues",
  description: "Retrieves all unique values for a specified field.",
  parameters: [
    coda46.makeParameter({
      type: coda46.ParameterType.String,
      name: "FieldName",
      description: "The name of the field to retrieve values for.",
      required: true
    })
  ],
  resultType: coda46.ValueType.Array,
  items: GetFieldValues_Schema,
  execute: async function(params, context) {
    const result = await getFieldValues(params, context);
    return result || [];
  }
};

// src/formulas/GetParcels.ts
init_crypto_shim();
var coda48 = __toESM(require_dist());

// src/functions/getParcels.ts
init_crypto_shim();
async function getParcels([searchQuery], context) {
  try {
    const response = await context.fetcher.fetch({
      method: "GET",
      url: "https://arcgis.com/sharing/rest/search",
      params: {
        f: "json",
        q: searchQuery,
        type: "Feature Service"
      }
    });
    const data = response.body;
    const results = data.results || [];
    return results.map((item) => ({
      name: item.title || "",
      description: item.description || "",
      address: item.address || "",
      value: item.value || 0,
      acres: item.acres || 0,
      zoning: item.zoning || "",
      saleDate: item.saleDate || "",
      url: `https://arcgis.com/apps/webappviewer/index.html?id=${item.id}`
    }));
  } catch (error) {
    throw handleArcGISError(error);
  }
}
__name(getParcels, "getParcels");

// src/schemas/GetParcels_Schema.ts
init_crypto_shim();
var coda47 = __toESM(require_dist());
var GetParcels_Schema = coda47.makeObjectSchema({
  properties: {
    name: { type: coda47.ValueType.String },
    description: { type: coda47.ValueType.String },
    address: { type: coda47.ValueType.String },
    value: { type: coda47.ValueType.Number },
    acres: { type: coda47.ValueType.Number },
    zoning: { type: coda47.ValueType.String },
    saleDate: { type: coda47.ValueType.String },
    url: { type: coda47.ValueType.String }
  }
});

// src/formulas/GetParcels.ts
var GetParcels = {
  name: "GetParcels",
  description: "Retrieves multiple parcels based on search criteria.",
  parameters: [
    coda48.makeParameter({
      type: coda48.ParameterType.String,
      name: "searchQuery",
      description: "Search query to filter parcels.",
      required: true
    })
  ],
  resultType: coda48.ValueType.Array,
  items: GetParcels_Schema,
  execute: async function(params, context) {
    return getParcels(params, context);
  }
};

// src/formulas/GetRecordCount.ts
init_crypto_shim();
var coda51 = __toESM(require_dist());

// src/functions/getRecordCount.ts
init_crypto_shim();
var coda49 = __toESM(require_dist());
async function getRecordCount([layerUrl, whereClause], context) {
  try {
    const queryParams = {
      f: "json",
      where: whereClause || "1=1",
      returnCountOnly: true
    };
    const url = `${layerUrl}/query?${buildQueryParams(queryParams)}`;
    const response = await context.fetcher.fetch({
      url,
      method: "GET"
    });
    if (response.status !== 200) {
      throw new coda49.UserVisibleError(
        `Failed to fetch record count: ${response.status} ${response.statusText}`
      );
    }
    const data = response.body;
    return data.count;
  } catch (error) {
    throw handleArcGISError(error);
  }
}
__name(getRecordCount, "getRecordCount");

// src/schemas/CountResponse_Schema.ts
init_crypto_shim();
var coda50 = __toESM(require_dist());
var CountResponse_Schema = coda50.makeObjectSchema({
  properties: {
    count: { type: coda50.ValueType.Number }
  },
  displayProperty: "count"
});

// src/formulas/GetRecordCount.ts
var GetRecordCount = {
  name: "GetRecordCount",
  description: "Returns the total number of records in the specified feature layer.",
  parameters: [
    coda51.makeParameter({
      type: coda51.ParameterType.String,
      name: "layerUrl",
      description: "URL of the feature layer.",
      required: true
    }),
    coda51.makeParameter({
      type: coda51.ParameterType.String,
      name: "whereClause",
      description: "SQL where clause to filter features.",
      required: false
    })
  ],
  resultType: coda51.ValueType.Number,
  schema: CountResponse_Schema,
  execute: async function(params, context) {
    return getRecordCount(params, context);
  }
};

// src/formulas/IncrementalServiceFeatures.ts
init_crypto_shim();
var coda54 = __toESM(require_dist());

// src/functions/incrementalServiceFeatures.ts
init_crypto_shim();
var coda52 = __toESM(require_dist());
async function incrementalServiceFeatures([serviceName, layerName, timeField, lastSyncTime], context) {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${serviceName}/${layerName}/FeatureServer/0/query`;
    const params = {
      f: "json",
      where: `${timeField} >= '${lastSyncTime}'`,
      outFields: [timeField],
      returnGeometry: false,
      orderByFields: `${timeField} ASC`
    };
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda52.withQueryParams(url, params)
    });
    const features = response.body.features || [];
    return features.map((feature) => ({
      OBJECTID: feature.attributes.OBJECTID,
      ATTRIBUTES: JSON.stringify(feature.attributes),
      UPDATED: feature.attributes[timeField]
    }));
  } catch (error) {
    handleArcGISError(error);
  }
}
__name(incrementalServiceFeatures, "incrementalServiceFeatures");

// src/schemas/IncrementalServiceFeatures_Schema.ts
init_crypto_shim();
var coda53 = __toESM(require_dist());
var IncrementalServiceFeatures_Schema = coda53.makeSchema({
  type: coda53.ValueType.Array,
  items: coda53.makeObjectSchema({
    properties: {
      OBJECTID: { type: coda53.ValueType.Number },
      ATTRIBUTES: { type: coda53.ValueType.String },
      UPDATED: { type: coda53.ValueType.String }
    },
    displayProperty: "OBJECTID"
  })
});

// src/formulas/IncrementalServiceFeatures.ts
var IncrementalServiceFeatures = {
  name: "IncrementalServiceFeatures",
  description: "Incrementally syncs features from an ArcGIS service based on a timestamp.",
  parameters: [
    coda54.makeParameter({
      type: coda54.ParameterType.String,
      name: "Service Name",
      description: "Name of the ArcGIS service.",
      required: true
    }),
    coda54.makeParameter({
      type: coda54.ParameterType.String,
      name: "Layer Name",
      description: "Name of the layer within the service.",
      required: true
    }),
    coda54.makeParameter({
      type: coda54.ParameterType.String,
      name: "Time Field",
      description: "Name of the timestamp field to use for incremental sync.",
      required: true
    }),
    coda54.makeParameter({
      type: coda54.ParameterType.String,
      name: "Last Sync Time",
      description: "Timestamp of the last sync (ISO format).",
      required: true
    })
  ],
  resultType: coda54.ValueType.Object,
  schema: IncrementalServiceFeatures_Schema,
  execute: async function(params, context) {
    return incrementalServiceFeatures(
      params,
      context
    );
  }
};

// src/formulas/InspectService.ts
init_crypto_shim();
var coda57 = __toESM(require_dist());

// src/functions/inspectService.ts
init_crypto_shim();
var coda55 = __toESM(require_dist());
async function inspectService([serviceName], context) {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${serviceName}/FeatureServer/0?f=json`;
    const response = await context.fetcher.fetch({
      method: "GET",
      url
    });
    const metadata = response.body;
    if (metadata.error) {
      throw new coda55.UserVisibleError(
        `ArcGIS Error: ${metadata.error.message}`
      );
    }
    if (!metadata.name) {
      throw new coda55.UserVisibleError("Service metadata not found or invalid.");
    }
    return {
      NAME: metadata.name,
      TYPE: metadata.type || "Unknown",
      DESCRIPTION: metadata.description || "",
      FIELDS: (metadata.fields || []).map((field) => ({
        NAME: field.name,
        TYPE: field.type,
        ALIAS: field.alias || "",
        NULLABLE: field.nullable ?? false,
        EDITABLE: field.editable ?? false
      })),
      CAPABILITIES: metadata.capabilities ? metadata.capabilities.split(",").map((cap) => cap.trim()) : [],
      MAX_RECORD_COUNT: metadata.maxRecordCount || 1e3,
      SUPPORTED_QUERIES: metadata.supportedQueryFormats ? metadata.supportedQueryFormats.split(",").map((fmt) => fmt.trim()) : []
    };
  } catch (error) {
    throw handleArcGISError(error);
  }
}
__name(inspectService, "inspectService");

// src/schemas/InspectService_Schema.ts
init_crypto_shim();
var coda56 = __toESM(require_dist());
var InspectService_Schema = coda56.makeObjectSchema({
  properties: {
    NAME: { type: coda56.ValueType.String },
    TYPE: { type: coda56.ValueType.String },
    DESCRIPTION: { type: coda56.ValueType.String },
    FIELDS: {
      type: coda56.ValueType.Array,
      items: coda56.makeObjectSchema({
        properties: {
          NAME: { type: coda56.ValueType.String },
          TYPE: { type: coda56.ValueType.String },
          ALIAS: { type: coda56.ValueType.String },
          NULLABLE: { type: coda56.ValueType.Boolean },
          EDITABLE: { type: coda56.ValueType.Boolean }
        }
      })
    },
    CAPABILITIES: {
      type: coda56.ValueType.Array,
      items: { type: coda56.ValueType.String }
    },
    MAX_RECORD_COUNT: { type: coda56.ValueType.Number },
    SUPPORTED_QUERIES: {
      type: coda56.ValueType.Array,
      items: { type: coda56.ValueType.String }
    }
  },
  displayProperty: "NAME"
});

// src/formulas/InspectService.ts
var InspectService = {
  name: "InspectService",
  description: "Inspects the details of an ArcGIS service.",
  parameters: [
    coda57.makeParameter({
      type: coda57.ParameterType.String,
      name: "serviceName",
      description: "Name of the ArcGIS service to inspect.",
      required: true
    })
  ],
  resultType: coda57.ValueType.Object,
  schema: InspectService_Schema,
  execute: async function(params, context) {
    return inspectService(params, context);
  }
};

// src/formulas/ListFeatureLayers.ts
init_crypto_shim();
var coda60 = __toESM(require_dist());

// src/functions/listFeatureLayers.ts
init_crypto_shim();
var coda58 = __toESM(require_dist());
async function listFeatureLayers([serviceName], context) {
  try {
    const url = `https://arcgis.com/arcgis/rest/services/${serviceName}/FeatureServer?f=json`;
    const response = await context.fetcher.fetch({
      method: "GET",
      url
    });
    const data = response.body;
    if (data.error) {
      throw new coda58.UserVisibleError(`ArcGIS Error: ${data.error.message}`);
    }
    if (!data.layers || !Array.isArray(data.layers)) {
      throw new coda58.UserVisibleError(
        "No feature layers found or invalid response from ArcGIS server."
      );
    }
    return data.layers.map((layer) => ({
      LAYER_ID: layer.id,
      LAYER_NAME: layer.name,
      DESCRIPTION: layer.description || "",
      GEOMETRY_TYPE: layer.geometryType || "",
      HAS_Z: layer.hasZ || false,
      HAS_M: layer.hasM || false
    }));
  } catch (error) {
    throw handleArcGISError(error);
  }
}
__name(listFeatureLayers, "listFeatureLayers");

// src/schemas/ListFeatureLayers_Schema.ts
init_crypto_shim();
var coda59 = __toESM(require_dist());
var ListFeatureLayers_Schema = coda59.makeObjectSchema({
  properties: {
    LAYER_ID: { type: coda59.ValueType.Number },
    LAYER_NAME: { type: coda59.ValueType.String },
    DESCRIPTION: { type: coda59.ValueType.String },
    GEOMETRY_TYPE: { type: coda59.ValueType.String },
    HAS_Z: { type: coda59.ValueType.Boolean },
    HAS_M: { type: coda59.ValueType.Boolean }
  },
  displayProperty: "LAYER_NAME"
});

// src/formulas/ListFeatureLayers.ts
var ListFeatureLayers = {
  name: "ListFeatureLayers",
  description: "Lists all feature layers in an ArcGIS service.",
  parameters: [
    coda60.makeParameter({
      type: coda60.ParameterType.String,
      name: "Service Name",
      description: "Name of the ArcGIS service.",
      required: true
    })
  ],
  resultType: coda60.ValueType.Array,
  items: ListFeatureLayers_Schema,
  execute: async function(params, context) {
    return listFeatureLayers(params, context);
  }
};

// src/formulas/LookupParcelByAddress.ts
init_crypto_shim();
var coda63 = __toESM(require_dist());

// src/functions/lookupParcelByAddress.ts
init_crypto_shim();
var coda61 = __toESM(require_dist());
async function lookupParcelByAddress([address], context) {
  try {
    const url = "https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query";
    const params = {
      f: "json",
      where: `ADDRESS='${address}'`,
      outFields: ["*"],
      returnGeometry: false
    };
    const queryParams = buildQueryParams(params);
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda61.withQueryParams(url, queryParams)
    });
    const features = response.body.features || [];
    if (features.length === 0) {
      throw new coda61.UserVisibleError(
        "No parcel found with the provided address."
      );
    }
    const attributes = features[0].attributes;
    return {
      PARCEL_ID: attributes.PARCEL_ID,
      APN: attributes.APN,
      OWNER: attributes.OWNER_NAME,
      VALUE: attributes.VALUE,
      ACRES: attributes.ACRES,
      ZONING: attributes.ZONING
    };
  } catch (error) {
    handleArcGISError(error);
  }
}
__name(lookupParcelByAddress, "lookupParcelByAddress");

// src/schemas/LookupParcel_Schema.ts
init_crypto_shim();
var coda62 = __toESM(require_dist());
var LookupParcel_Schema = coda62.makeObjectSchema({
  properties: {
    PARCEL_ID: { type: coda62.ValueType.String },
    ADDRESS: { type: coda62.ValueType.String },
    OWNER: { type: coda62.ValueType.String },
    VALUE: { type: coda62.ValueType.Number },
    ACRES: { type: coda62.ValueType.Number },
    ZONING: { type: coda62.ValueType.String }
  }
});

// src/formulas/LookupParcelByAddress.ts
var LookupParcelByAddress = {
  name: "LookupParcelByAddress",
  description: "Looks up a parcel by its address.",
  parameters: [
    coda63.makeParameter({
      type: coda63.ParameterType.String,
      name: "Address",
      description: "Street address of the parcel.",
      required: true
    })
  ],
  resultType: coda63.ValueType.Object,
  schema: LookupParcel_Schema,
  execute: async function(params, context) {
    return lookupParcelByAddress(params, context);
  }
};

// src/formulas/LookupParcelByAPN.ts
init_crypto_shim();
var coda65 = __toESM(require_dist());

// src/functions/lookupParcelByAPN.ts
init_crypto_shim();
var coda64 = __toESM(require_dist());
async function lookupParcelByAPN([apn], context) {
  try {
    const url = "https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query";
    const params = {
      f: "json",
      where: `APN='${apn}'`,
      outFields: ["*"],
      returnGeometry: false
    };
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda64.withQueryParams(url, params)
    });
    const features = response.body.features || [];
    if (features.length === 0) {
      throw new coda64.UserVisibleError("No parcel found with the provided APN.");
    }
    const attributes = features[0].attributes;
    return {
      PARCEL_ID: attributes.PARCEL_ID,
      ADDRESS: attributes.ADDRESS,
      OWNER: attributes.OWNER_NAME,
      VALUE: attributes.VALUE,
      ACRES: attributes.ACRES,
      ZONING: attributes.ZONING
    };
  } catch (error) {
    handleArcGISError(error);
  }
}
__name(lookupParcelByAPN, "lookupParcelByAPN");

// src/formulas/LookupParcelByAPN.ts
var LookupParcelByAPN = {
  name: "LookupParcelByAPN",
  description: "Looks up a parcel by its Assessor Parcel Number (APN).",
  parameters: [
    coda65.makeParameter({
      type: coda65.ParameterType.String,
      name: "APN",
      description: "Assessor Parcel Number.",
      required: true
    })
  ],
  resultType: coda65.ValueType.Object,
  schema: LookupParcel_Schema,
  execute: async function(params, context) {
    return lookupParcelByAPN(params, context);
  }
};

// src/formulas/LookupParcelByOwner.ts
init_crypto_shim();
var coda68 = __toESM(require_dist());

// src/functions/lookupParcelByOwner.ts
init_crypto_shim();
var coda66 = __toESM(require_dist());
async function lookupParcelByOwner([ownerName], context) {
  try {
    const url = "https://arcgis.com/arcgis/rest/services/Parcels/FeatureServer/0/query";
    const params = {
      f: "json",
      where: `OWNER_NAME LIKE '%${ownerName}%'`,
      outFields: ["*"],
      returnGeometry: false
    };
    const queryParams = buildQueryParams(params);
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda66.withQueryParams(url, queryParams)
    });
    const features = response.body.features || [];
    if (features.length === 0) {
      throw new coda66.UserVisibleError(
        "No parcels found for the provided owner name."
      );
    }
    return features.map((feature) => ({
      PARCEL_ID: feature.attributes.PARCEL_ID,
      APN: feature.attributes.APN,
      ADDRESS: feature.attributes.ADDRESS,
      VALUE: feature.attributes.VALUE,
      ACRES: feature.attributes.ACRES,
      ZONING: feature.attributes.ZONING
    }));
  } catch (error) {
    handleArcGISError(error);
  }
}
__name(lookupParcelByOwner, "lookupParcelByOwner");

// src/schemas/LookupParcels_Schema.ts
init_crypto_shim();
var coda67 = __toESM(require_dist());
var LookupParcels_Schema = coda67.makeSchema({
  type: coda67.ValueType.Array,
  items: coda67.makeObjectSchema({
    properties: {
      PARCEL_ID: { type: coda67.ValueType.String },
      APN: { type: coda67.ValueType.String },
      ADDRESS: { type: coda67.ValueType.String },
      VALUE: { type: coda67.ValueType.Number },
      ACRES: { type: coda67.ValueType.Number },
      ZONING: { type: coda67.ValueType.String }
    },
    displayProperty: "PARCEL_ID"
  })
});

// src/formulas/LookupParcelByOwner.ts
var LookupParcelByOwner = {
  name: "LookupParcelByOwner",
  description: "Looks up parcels by owner name.",
  parameters: [
    coda68.makeParameter({
      type: coda68.ParameterType.String,
      name: "Owner Name",
      description: "Name of the property owner.",
      required: true
    })
  ],
  resultType: coda68.ValueType.Object,
  schema: LookupParcels_Schema,
  execute: async function(params, context) {
    return lookupParcelByOwner(params, context);
  }
};

// src/formulas/QueryFeatures.ts
init_crypto_shim();
var coda71 = __toESM(require_dist());

// src/functions/queryFeatures.ts
init_crypto_shim();
var coda69 = __toESM(require_dist());
async function queryFeatures2([serviceName, fields, where, maxRecords], context) {
  try {
    const params = {
      f: "json",
      outFields: fields?.split(",").map((f) => f.trim()) || ["*"],
      where: where || "1=1",
      resultRecordCount: maxRecords || 1e3
    };
    const response = await context.fetcher.fetch({
      method: "GET",
      url: coda69.withQueryParams(`${serviceName}/query`, params)
    });
    const data = response.body;
    handleArcGISError(data);
    if (!data.features || data.features.length === 0) {
      throw new coda69.UserVisibleError("No features found for the given query.");
    }
    return data.features.map((feature) => ({
      objectId: feature.attributes.OBJECTID,
      attributes: feature.attributes
    }));
  } catch (error) {
    handleArcGISError(error);
    throw new coda69.UserVisibleError("Failed to execute QueryFeatures.");
  }
}
__name(queryFeatures2, "queryFeatures");

// src/schemas/QueryFeatures_Schema.ts
init_crypto_shim();
var coda70 = __toESM(require_dist());
var QueryFeatures_Schema = coda70.makeObjectSchema({
  properties: {
    objectId: { type: coda70.ValueType.Number },
    attributes: { type: coda70.ValueType.Object, properties: {} }
  }
});

// src/formulas/QueryFeatures.ts
var QueryFeatures = {
  name: "QueryFeatures",
  description: "Queries features from an ArcGIS service with specified fields and conditions.",
  parameters: [
    makeStringParameter("serviceName", "Name of the ArcGIS service"),
    makeStringParameter("fields", "Comma-separated list of fields to return", {
      optional: true
    }),
    makeStringParameter("where", "SQL where clause for filtering", {
      optional: true
    }),
    makeNumberParameter("maxRecords", "Maximum number of records to return", {
      optional: true
    })
  ],
  resultType: coda71.ValueType.Array,
  items: QueryFeatures_Schema,
  execute: async function(params, context) {
    return queryFeatures2(
      params,
      context
    );
  }
};

// src/formulas/ServiceFeatures.ts
init_crypto_shim();
var coda74 = __toESM(require_dist());

// src/functions/getServiceFeatures.ts
init_crypto_shim();
var coda72 = __toESM(require_dist());
async function getServiceFeatures([layerUrl, whereClause, outFields], context) {
  try {
    const params = {
      f: "json",
      where: whereClause || "1=1",
      outFields: outFields?.join(",") || "*",
      returnGeometry: true
    };
    const features = await fetchAllPages(
      context,
      `${layerUrl}/query`,
      params
    );
    if (!features.features) {
      throw new coda72.UserVisibleError("No features found in this layer.");
    }
    return features.features.map((feature) => ({
      OBJECTID: feature.attributes.OBJECTID,
      ATTRIBUTES: feature.attributes,
      GEOMETRY: feature.geometry
    }));
  } catch (error) {
    throw handleArcGISError(error);
  }
}
__name(getServiceFeatures, "getServiceFeatures");

// src/schemas/ServiceFeature_Schema.ts
init_crypto_shim();
var coda73 = __toESM(require_dist());
var ServiceFeature_Schema = coda73.makeSchema({
  type: coda73.ValueType.Array,
  items: coda73.makeObjectSchema({
    properties: {
      OBJECTID: { type: coda73.ValueType.Number },
      ATTRIBUTES: coda73.makeObjectSchema({
        properties: {}
      }),
      GEOMETRY: { type: coda73.ValueType.String }
    }
  })
});

// src/formulas/ServiceFeatures.ts
var GetServiceFeatures = {
  name: "GetServiceFeatures",
  description: "Retrieves features from an ArcGIS service.",
  parameters: [
    coda74.makeParameter({
      type: coda74.ParameterType.String,
      name: "layerUrl",
      description: "URL of the ArcGIS service layer.",
      required: true
    }),
    coda74.makeParameter({
      type: coda74.ParameterType.String,
      name: "whereClause",
      description: "SQL where clause to filter features.",
      required: false
    }),
    coda74.makeParameter({
      type: coda74.ParameterType.StringArray,
      name: "outFields",
      description: "Array of fields to include in the output.",
      required: false
    })
  ],
  resultType: coda74.ValueType.Array,
  items: ServiceFeature_Schema,
  execute: async function(params, context) {
    return getServiceFeatures(
      params,
      context
    );
  }
};

// src/formulas/SpatialQuery.ts
init_crypto_shim();
var coda77 = __toESM(require_dist());

// src/functions/spatialQuery.ts
init_crypto_shim();
var coda75 = __toESM(require_dist());
async function spatialQuery([layerUrl, geometry, spatialRel, distance, units, outFields], context) {
  try {
    const parsedGeometry = parseGeometry(geometry);
    if (!parsedGeometry) {
      throw new coda75.UserVisibleError("Invalid geometry JSON.");
    }
    const params = {
      f: "json",
      geometry: JSON.stringify(parsedGeometry),
      geometryType: parsedGeometry.type === "Point" ? "esriGeometryPoint" : "esriGeometryPolygon",
      spatialRel,
      outFields: outFields?.split(",").map((f) => f.trim()) || "*",
      inSR: 4326,
      outSR: 4326,
      returnGeometry: true
    };
    if (distance) {
      params.distance = distance;
      params.units = units || "meters";
    }
    const queryParams = buildQueryParams(params);
    const response = await context.fetcher.fetch({
      method: "POST",
      url: `${layerUrl}/query`,
      body: queryParams,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      }
    });
    const responseBody = response.body;
    handleArcGISError(responseBody);
    if (!responseBody.features || responseBody.features.length === 0) {
      throw new coda75.UserVisibleError(
        "No features found within the specified distance."
      );
    }
    return responseBody.features.map((feature) => ({
      OBJECTID: feature.attributes.OBJECTID,
      DISTANCE: feature.distance ?? 0,
      ATTRIBUTES: feature.attributes,
      GEOMETRY: parseGeometry(feature.geometry) ?? {}
    }));
  } catch (error) {
    throw handleArcGISError(error);
  }
}
__name(spatialQuery, "spatialQuery");

// src/schemas/SpatialFeature_Schema.ts
init_crypto_shim();
var coda76 = __toESM(require_dist());
var SpatialFeature_Schema = coda76.makeObjectSchema({
  properties: {
    OBJECTID: { type: coda76.ValueType.Number },
    DISTANCE: { type: coda76.ValueType.Number },
    ATTRIBUTES: { type: coda76.ValueType.Object, properties: {} },
    GEOMETRY: { type: coda76.ValueType.Object, properties: {} }
  }
});

// src/formulas/SpatialQuery.ts
var SpatialQuery = {
  name: "SpatialQuery",
  description: "Performs a spatial query on an ArcGIS feature layer.",
  parameters: [
    coda77.makeParameter({
      type: coda77.ParameterType.String,
      name: "layerUrl",
      description: "URL of the ArcGIS feature layer.",
      required: true
    }),
    coda77.makeParameter({
      type: coda77.ParameterType.String,
      name: "geometry",
      description: "JSON representation of the geometry to query against.",
      required: true
    }),
    coda77.makeParameter({
      type: coda77.ParameterType.String,
      name: "spatialRel",
      description: "Spatial relationship (e.g., esriSpatialRelIntersects).",
      required: true
    }),
    coda77.makeParameter({
      type: coda77.ParameterType.Number,
      name: "distance",
      description: "Distance for the spatial relationship.",
      required: false
    }),
    coda77.makeParameter({
      type: coda77.ParameterType.String,
      name: "units",
      description: "Units for the distance (e.g., meters).",
      required: false
    }),
    coda77.makeParameter({
      type: coda77.ParameterType.String,
      name: "outFields",
      description: "Comma-separated list of fields to include in the output.",
      required: false
    })
  ],
  resultType: coda77.ValueType.Array,
  items: SpatialFeature_Schema,
  execute: async function(params, context) {
    return spatialQuery(
      params,
      context
    );
  }
};

// src/pack.ts
var pack = coda78.newPack();
pack.addNetworkDomain("arcgis.com");
pack.addFormula(AnalyzeRanges);
pack.addFormula(AnalyzeTimeField);
pack.addFormula(AvailableServices);
pack.addFormula(CalculateAverage);
pack.addFormula(CalculateStats);
pack.addFormula(CountFieldValues);
pack.addFormula(FindNearest);
pack.addFormula(GetFeatureLayers2);
pack.addFormula(GetFieldValues);
pack.addFormula(GetParcels);
pack.addFormula(GetRecordCount);
pack.addFormula(IncrementalServiceFeatures);
pack.addFormula(InspectService);
pack.addFormula(ListFeatureLayers);
pack.addFormula(LookupParcelByAddress);
pack.addFormula(LookupParcelByAPN);
pack.addFormula(LookupParcelByOwner);
pack.addFormula(QueryFeatures);
pack.addFormula(GetServiceFeatures);
pack.addFormula(SpatialQuery);
pack.addSyncTable(AllGisServices);
pack.addSyncTable(GisRestServicesDirectory);
pack.addSyncTable(GisFeatureLayerFeatureAttributes);
pack.addSyncTable(GisFeatureLayerFeatureGeometry);
pack.addSyncTable(GisFeatureLayerFeatures);
pack.addSyncTable(GisFeatureLayerFields);
pack.addSyncTable(GisFeatureLayers);
pack.addSyncTable(GisRestServicesAggregator);
pack.addSyncTable(ListAllArcGISServices);
var pack_default = pack;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  pack
});
/*! Bundled license information:

pascalcase/index.js:
  (*!
   * pascalcase <https://github.com/jonschlinkert/pascalcase>
   *
   * Copyright (c) 2015-present, Jon ("Schlink") Schlinkert.
   * Licensed under the MIT License.
   *)

@terraformer/arcgis/dist/t-arcgis.umd.js:
  (* @preserve
  * @terraformer/arcgis - v2.1.1 - MIT
  * Copyright (c) 2012-2022 Environmental Systems Research Institute, Inc.
  * Tue Aug 02 2022 14:23:46 GMT-0700 (Pacific Daylight Time)
  *)
*/


}).call(this)}).call(this,typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {},require("buffer").Buffer)

},{"buffer":4,"util":51}],2:[function(require,module,exports){
(function (global){(function (){
'use strict';

var possibleNames = require('possible-typed-array-names');

var g = typeof globalThis === 'undefined' ? global : globalThis;

/** @type {import('.')} */
module.exports = function availableTypedArrays() {
	var /** @type {ReturnType<typeof availableTypedArrays>} */ out = [];
	for (var i = 0; i < possibleNames.length; i++) {
		if (typeof g[possibleNames[i]] === 'function') {
			// @ts-expect-error
			out[out.length] = possibleNames[i];
		}
	}
	return out;
};

}).call(this)}).call(this,typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})

},{"possible-typed-array-names":46}],3:[function(require,module,exports){
'use strict'

exports.byteLength = byteLength
exports.toByteArray = toByteArray
exports.fromByteArray = fromByteArray

var lookup = []
var revLookup = []
var Arr = typeof Uint8Array !== 'undefined' ? Uint8Array : Array

var code = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
for (var i = 0, len = code.length; i < len; ++i) {
  lookup[i] = code[i]
  revLookup[code.charCodeAt(i)] = i
}

// Support decoding URL-safe base64 strings, as Node.js does.
// See: https://en.wikipedia.org/wiki/Base64#URL_applications
revLookup['-'.charCodeAt(0)] = 62
revLookup['_'.charCodeAt(0)] = 63

function getLens (b64) {
  var len = b64.length

  if (len % 4 > 0) {
    throw new Error('Invalid string. Length must be a multiple of 4')
  }

  // Trim off extra bytes after placeholder bytes are found
  // See: https://github.com/beatgammit/base64-js/issues/42
  var validLen = b64.indexOf('=')
  if (validLen === -1) validLen = len

  var placeHoldersLen = validLen === len
    ? 0
    : 4 - (validLen % 4)

  return [validLen, placeHoldersLen]
}

// base64 is 4/3 + up to two characters of the original data
function byteLength (b64) {
  var lens = getLens(b64)
  var validLen = lens[0]
  var placeHoldersLen = lens[1]
  return ((validLen + placeHoldersLen) * 3 / 4) - placeHoldersLen
}

function _byteLength (b64, validLen, placeHoldersLen) {
  return ((validLen + placeHoldersLen) * 3 / 4) - placeHoldersLen
}

function toByteArray (b64) {
  var tmp
  var lens = getLens(b64)
  var validLen = lens[0]
  var placeHoldersLen = lens[1]

  var arr = new Arr(_byteLength(b64, validLen, placeHoldersLen))

  var curByte = 0

  // if there are placeholders, only get up to the last complete 4 chars
  var len = placeHoldersLen > 0
    ? validLen - 4
    : validLen

  var i
  for (i = 0; i < len; i += 4) {
    tmp =
      (revLookup[b64.charCodeAt(i)] << 18) |
      (revLookup[b64.charCodeAt(i + 1)] << 12) |
      (revLookup[b64.charCodeAt(i + 2)] << 6) |
      revLookup[b64.charCodeAt(i + 3)]
    arr[curByte++] = (tmp >> 16) & 0xFF
    arr[curByte++] = (tmp >> 8) & 0xFF
    arr[curByte++] = tmp & 0xFF
  }

  if (placeHoldersLen === 2) {
    tmp =
      (revLookup[b64.charCodeAt(i)] << 2) |
      (revLookup[b64.charCodeAt(i + 1)] >> 4)
    arr[curByte++] = tmp & 0xFF
  }

  if (placeHoldersLen === 1) {
    tmp =
      (revLookup[b64.charCodeAt(i)] << 10) |
      (revLookup[b64.charCodeAt(i + 1)] << 4) |
      (revLookup[b64.charCodeAt(i + 2)] >> 2)
    arr[curByte++] = (tmp >> 8) & 0xFF
    arr[curByte++] = tmp & 0xFF
  }

  return arr
}

function tripletToBase64 (num) {
  return lookup[num >> 18 & 0x3F] +
    lookup[num >> 12 & 0x3F] +
    lookup[num >> 6 & 0x3F] +
    lookup[num & 0x3F]
}

function encodeChunk (uint8, start, end) {
  var tmp
  var output = []
  for (var i = start; i < end; i += 3) {
    tmp =
      ((uint8[i] << 16) & 0xFF0000) +
      ((uint8[i + 1] << 8) & 0xFF00) +
      (uint8[i + 2] & 0xFF)
    output.push(tripletToBase64(tmp))
  }
  return output.join('')
}

function fromByteArray (uint8) {
  var tmp
  var len = uint8.length
  var extraBytes = len % 3 // if we have 1 byte left, pad 2 bytes
  var parts = []
  var maxChunkLength = 16383 // must be multiple of 3

  // go through the array every three bytes, we'll deal with trailing stuff later
  for (var i = 0, len2 = len - extraBytes; i < len2; i += maxChunkLength) {
    parts.push(encodeChunk(uint8, i, (i + maxChunkLength) > len2 ? len2 : (i + maxChunkLength)))
  }

  // pad the end with zeros, but make sure to not forget the extra bytes
  if (extraBytes === 1) {
    tmp = uint8[len - 1]
    parts.push(
      lookup[tmp >> 2] +
      lookup[(tmp << 4) & 0x3F] +
      '=='
    )
  } else if (extraBytes === 2) {
    tmp = (uint8[len - 2] << 8) + uint8[len - 1]
    parts.push(
      lookup[tmp >> 10] +
      lookup[(tmp >> 4) & 0x3F] +
      lookup[(tmp << 2) & 0x3F] +
      '='
    )
  }

  return parts.join('')
}

},{}],4:[function(require,module,exports){
(function (Buffer){(function (){
/*!
 * The buffer module from node.js, for the browser.
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */
/* eslint-disable no-proto */

'use strict'

var base64 = require('base64-js')
var ieee754 = require('ieee754')

exports.Buffer = Buffer
exports.SlowBuffer = SlowBuffer
exports.INSPECT_MAX_BYTES = 50

var K_MAX_LENGTH = 0x7fffffff
exports.kMaxLength = K_MAX_LENGTH

/**
 * If `Buffer.TYPED_ARRAY_SUPPORT`:
 *   === true    Use Uint8Array implementation (fastest)
 *   === false   Print warning and recommend using `buffer` v4.x which has an Object
 *               implementation (most compatible, even IE6)
 *
 * Browsers that support typed arrays are IE 10+, Firefox 4+, Chrome 7+, Safari 5.1+,
 * Opera 11.6+, iOS 4.2+.
 *
 * We report that the browser does not support typed arrays if the are not subclassable
 * using __proto__. Firefox 4-29 lacks support for adding new properties to `Uint8Array`
 * (See: https://bugzilla.mozilla.org/show_bug.cgi?id=695438). IE 10 lacks support
 * for __proto__ and has a buggy typed array implementation.
 */
Buffer.TYPED_ARRAY_SUPPORT = typedArraySupport()

if (!Buffer.TYPED_ARRAY_SUPPORT && typeof console !== 'undefined' &&
    typeof console.error === 'function') {
  console.error(
    'This browser lacks typed array (Uint8Array) support which is required by ' +
    '`buffer` v5.x. Use `buffer` v4.x if you require old browser support.'
  )
}

function typedArraySupport () {
  // Can typed array instances can be augmented?
  try {
    var arr = new Uint8Array(1)
    arr.__proto__ = { __proto__: Uint8Array.prototype, foo: function () { return 42 } }
    return arr.foo() === 42
  } catch (e) {
    return false
  }
}

Object.defineProperty(Buffer.prototype, 'parent', {
  enumerable: true,
  get: function () {
    if (!Buffer.isBuffer(this)) return undefined
    return this.buffer
  }
})

Object.defineProperty(Buffer.prototype, 'offset', {
  enumerable: true,
  get: function () {
    if (!Buffer.isBuffer(this)) return undefined
    return this.byteOffset
  }
})

function createBuffer (length) {
  if (length > K_MAX_LENGTH) {
    throw new RangeError('The value "' + length + '" is invalid for option "size"')
  }
  // Return an augmented `Uint8Array` instance
  var buf = new Uint8Array(length)
  buf.__proto__ = Buffer.prototype
  return buf
}

/**
 * The Buffer constructor returns instances of `Uint8Array` that have their
 * prototype changed to `Buffer.prototype`. Furthermore, `Buffer` is a subclass of
 * `Uint8Array`, so the returned instances will have all the node `Buffer` methods
 * and the `Uint8Array` methods. Square bracket notation works as expected -- it
 * returns a single octet.
 *
 * The `Uint8Array` prototype remains unmodified.
 */

function Buffer (arg, encodingOrOffset, length) {
  // Common case.
  if (typeof arg === 'number') {
    if (typeof encodingOrOffset === 'string') {
      throw new TypeError(
        'The "string" argument must be of type string. Received type number'
      )
    }
    return allocUnsafe(arg)
  }
  return from(arg, encodingOrOffset, length)
}

// Fix subarray() in ES2016. See: https://github.com/feross/buffer/pull/97
if (typeof Symbol !== 'undefined' && Symbol.species != null &&
    Buffer[Symbol.species] === Buffer) {
  Object.defineProperty(Buffer, Symbol.species, {
    value: null,
    configurable: true,
    enumerable: false,
    writable: false
  })
}

Buffer.poolSize = 8192 // not used by this implementation

function from (value, encodingOrOffset, length) {
  if (typeof value === 'string') {
    return fromString(value, encodingOrOffset)
  }

  if (ArrayBuffer.isView(value)) {
    return fromArrayLike(value)
  }

  if (value == null) {
    throw TypeError(
      'The first argument must be one of type string, Buffer, ArrayBuffer, Array, ' +
      'or Array-like Object. Received type ' + (typeof value)
    )
  }

  if (isInstance(value, ArrayBuffer) ||
      (value && isInstance(value.buffer, ArrayBuffer))) {
    return fromArrayBuffer(value, encodingOrOffset, length)
  }

  if (typeof value === 'number') {
    throw new TypeError(
      'The "value" argument must not be of type number. Received type number'
    )
  }

  var valueOf = value.valueOf && value.valueOf()
  if (valueOf != null && valueOf !== value) {
    return Buffer.from(valueOf, encodingOrOffset, length)
  }

  var b = fromObject(value)
  if (b) return b

  if (typeof Symbol !== 'undefined' && Symbol.toPrimitive != null &&
      typeof value[Symbol.toPrimitive] === 'function') {
    return Buffer.from(
      value[Symbol.toPrimitive]('string'), encodingOrOffset, length
    )
  }

  throw new TypeError(
    'The first argument must be one of type string, Buffer, ArrayBuffer, Array, ' +
    'or Array-like Object. Received type ' + (typeof value)
  )
}

/**
 * Functionally equivalent to Buffer(arg, encoding) but throws a TypeError
 * if value is a number.
 * Buffer.from(str[, encoding])
 * Buffer.from(array)
 * Buffer.from(buffer)
 * Buffer.from(arrayBuffer[, byteOffset[, length]])
 **/
Buffer.from = function (value, encodingOrOffset, length) {
  return from(value, encodingOrOffset, length)
}

// Note: Change prototype *after* Buffer.from is defined to workaround Chrome bug:
// https://github.com/feross/buffer/pull/148
Buffer.prototype.__proto__ = Uint8Array.prototype
Buffer.__proto__ = Uint8Array

function assertSize (size) {
  if (typeof size !== 'number') {
    throw new TypeError('"size" argument must be of type number')
  } else if (size < 0) {
    throw new RangeError('The value "' + size + '" is invalid for option "size"')
  }
}

function alloc (size, fill, encoding) {
  assertSize(size)
  if (size <= 0) {
    return createBuffer(size)
  }
  if (fill !== undefined) {
    // Only pay attention to encoding if it's a string. This
    // prevents accidentally sending in a number that would
    // be interpretted as a start offset.
    return typeof encoding === 'string'
      ? createBuffer(size).fill(fill, encoding)
      : createBuffer(size).fill(fill)
  }
  return createBuffer(size)
}

/**
 * Creates a new filled Buffer instance.
 * alloc(size[, fill[, encoding]])
 **/
Buffer.alloc = function (size, fill, encoding) {
  return alloc(size, fill, encoding)
}

function allocUnsafe (size) {
  assertSize(size)
  return createBuffer(size < 0 ? 0 : checked(size) | 0)
}

/**
 * Equivalent to Buffer(num), by default creates a non-zero-filled Buffer instance.
 * */
Buffer.allocUnsafe = function (size) {
  return allocUnsafe(size)
}
/**
 * Equivalent to SlowBuffer(num), by default creates a non-zero-filled Buffer instance.
 */
Buffer.allocUnsafeSlow = function (size) {
  return allocUnsafe(size)
}

function fromString (string, encoding) {
  if (typeof encoding !== 'string' || encoding === '') {
    encoding = 'utf8'
  }

  if (!Buffer.isEncoding(encoding)) {
    throw new TypeError('Unknown encoding: ' + encoding)
  }

  var length = byteLength(string, encoding) | 0
  var buf = createBuffer(length)

  var actual = buf.write(string, encoding)

  if (actual !== length) {
    // Writing a hex string, for example, that contains invalid characters will
    // cause everything after the first invalid character to be ignored. (e.g.
    // 'abxxcd' will be treated as 'ab')
    buf = buf.slice(0, actual)
  }

  return buf
}

function fromArrayLike (array) {
  var length = array.length < 0 ? 0 : checked(array.length) | 0
  var buf = createBuffer(length)
  for (var i = 0; i < length; i += 1) {
    buf[i] = array[i] & 255
  }
  return buf
}

function fromArrayBuffer (array, byteOffset, length) {
  if (byteOffset < 0 || array.byteLength < byteOffset) {
    throw new RangeError('"offset" is outside of buffer bounds')
  }

  if (array.byteLength < byteOffset + (length || 0)) {
    throw new RangeError('"length" is outside of buffer bounds')
  }

  var buf
  if (byteOffset === undefined && length === undefined) {
    buf = new Uint8Array(array)
  } else if (length === undefined) {
    buf = new Uint8Array(array, byteOffset)
  } else {
    buf = new Uint8Array(array, byteOffset, length)
  }

  // Return an augmented `Uint8Array` instance
  buf.__proto__ = Buffer.prototype
  return buf
}

function fromObject (obj) {
  if (Buffer.isBuffer(obj)) {
    var len = checked(obj.length) | 0
    var buf = createBuffer(len)

    if (buf.length === 0) {
      return buf
    }

    obj.copy(buf, 0, 0, len)
    return buf
  }

  if (obj.length !== undefined) {
    if (typeof obj.length !== 'number' || numberIsNaN(obj.length)) {
      return createBuffer(0)
    }
    return fromArrayLike(obj)
  }

  if (obj.type === 'Buffer' && Array.isArray(obj.data)) {
    return fromArrayLike(obj.data)
  }
}

function checked (length) {
  // Note: cannot use `length < K_MAX_LENGTH` here because that fails when
  // length is NaN (which is otherwise coerced to zero.)
  if (length >= K_MAX_LENGTH) {
    throw new RangeError('Attempt to allocate Buffer larger than maximum ' +
                         'size: 0x' + K_MAX_LENGTH.toString(16) + ' bytes')
  }
  return length | 0
}

function SlowBuffer (length) {
  if (+length != length) { // eslint-disable-line eqeqeq
    length = 0
  }
  return Buffer.alloc(+length)
}

Buffer.isBuffer = function isBuffer (b) {
  return b != null && b._isBuffer === true &&
    b !== Buffer.prototype // so Buffer.isBuffer(Buffer.prototype) will be false
}

Buffer.compare = function compare (a, b) {
  if (isInstance(a, Uint8Array)) a = Buffer.from(a, a.offset, a.byteLength)
  if (isInstance(b, Uint8Array)) b = Buffer.from(b, b.offset, b.byteLength)
  if (!Buffer.isBuffer(a) || !Buffer.isBuffer(b)) {
    throw new TypeError(
      'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
    )
  }

  if (a === b) return 0

  var x = a.length
  var y = b.length

  for (var i = 0, len = Math.min(x, y); i < len; ++i) {
    if (a[i] !== b[i]) {
      x = a[i]
      y = b[i]
      break
    }
  }

  if (x < y) return -1
  if (y < x) return 1
  return 0
}

Buffer.isEncoding = function isEncoding (encoding) {
  switch (String(encoding).toLowerCase()) {
    case 'hex':
    case 'utf8':
    case 'utf-8':
    case 'ascii':
    case 'latin1':
    case 'binary':
    case 'base64':
    case 'ucs2':
    case 'ucs-2':
    case 'utf16le':
    case 'utf-16le':
      return true
    default:
      return false
  }
}

Buffer.concat = function concat (list, length) {
  if (!Array.isArray(list)) {
    throw new TypeError('"list" argument must be an Array of Buffers')
  }

  if (list.length === 0) {
    return Buffer.alloc(0)
  }

  var i
  if (length === undefined) {
    length = 0
    for (i = 0; i < list.length; ++i) {
      length += list[i].length
    }
  }

  var buffer = Buffer.allocUnsafe(length)
  var pos = 0
  for (i = 0; i < list.length; ++i) {
    var buf = list[i]
    if (isInstance(buf, Uint8Array)) {
      buf = Buffer.from(buf)
    }
    if (!Buffer.isBuffer(buf)) {
      throw new TypeError('"list" argument must be an Array of Buffers')
    }
    buf.copy(buffer, pos)
    pos += buf.length
  }
  return buffer
}

function byteLength (string, encoding) {
  if (Buffer.isBuffer(string)) {
    return string.length
  }
  if (ArrayBuffer.isView(string) || isInstance(string, ArrayBuffer)) {
    return string.byteLength
  }
  if (typeof string !== 'string') {
    throw new TypeError(
      'The "string" argument must be one of type string, Buffer, or ArrayBuffer. ' +
      'Received type ' + typeof string
    )
  }

  var len = string.length
  var mustMatch = (arguments.length > 2 && arguments[2] === true)
  if (!mustMatch && len === 0) return 0

  // Use a for loop to avoid recursion
  var loweredCase = false
  for (;;) {
    switch (encoding) {
      case 'ascii':
      case 'latin1':
      case 'binary':
        return len
      case 'utf8':
      case 'utf-8':
        return utf8ToBytes(string).length
      case 'ucs2':
      case 'ucs-2':
      case 'utf16le':
      case 'utf-16le':
        return len * 2
      case 'hex':
        return len >>> 1
      case 'base64':
        return base64ToBytes(string).length
      default:
        if (loweredCase) {
          return mustMatch ? -1 : utf8ToBytes(string).length // assume utf8
        }
        encoding = ('' + encoding).toLowerCase()
        loweredCase = true
    }
  }
}
Buffer.byteLength = byteLength

function slowToString (encoding, start, end) {
  var loweredCase = false

  // No need to verify that "this.length <= MAX_UINT32" since it's a read-only
  // property of a typed array.

  // This behaves neither like String nor Uint8Array in that we set start/end
  // to their upper/lower bounds if the value passed is out of range.
  // undefined is handled specially as per ECMA-262 6th Edition,
  // Section 13.3.3.7 Runtime Semantics: KeyedBindingInitialization.
  if (start === undefined || start < 0) {
    start = 0
  }
  // Return early if start > this.length. Done here to prevent potential uint32
  // coercion fail below.
  if (start > this.length) {
    return ''
  }

  if (end === undefined || end > this.length) {
    end = this.length
  }

  if (end <= 0) {
    return ''
  }

  // Force coersion to uint32. This will also coerce falsey/NaN values to 0.
  end >>>= 0
  start >>>= 0

  if (end <= start) {
    return ''
  }

  if (!encoding) encoding = 'utf8'

  while (true) {
    switch (encoding) {
      case 'hex':
        return hexSlice(this, start, end)

      case 'utf8':
      case 'utf-8':
        return utf8Slice(this, start, end)

      case 'ascii':
        return asciiSlice(this, start, end)

      case 'latin1':
      case 'binary':
        return latin1Slice(this, start, end)

      case 'base64':
        return base64Slice(this, start, end)

      case 'ucs2':
      case 'ucs-2':
      case 'utf16le':
      case 'utf-16le':
        return utf16leSlice(this, start, end)

      default:
        if (loweredCase) throw new TypeError('Unknown encoding: ' + encoding)
        encoding = (encoding + '').toLowerCase()
        loweredCase = true
    }
  }
}

// This property is used by `Buffer.isBuffer` (and the `is-buffer` npm package)
// to detect a Buffer instance. It's not possible to use `instanceof Buffer`
// reliably in a browserify context because there could be multiple different
// copies of the 'buffer' package in use. This method works even for Buffer
// instances that were created from another copy of the `buffer` package.
// See: https://github.com/feross/buffer/issues/154
Buffer.prototype._isBuffer = true

function swap (b, n, m) {
  var i = b[n]
  b[n] = b[m]
  b[m] = i
}

Buffer.prototype.swap16 = function swap16 () {
  var len = this.length
  if (len % 2 !== 0) {
    throw new RangeError('Buffer size must be a multiple of 16-bits')
  }
  for (var i = 0; i < len; i += 2) {
    swap(this, i, i + 1)
  }
  return this
}

Buffer.prototype.swap32 = function swap32 () {
  var len = this.length
  if (len % 4 !== 0) {
    throw new RangeError('Buffer size must be a multiple of 32-bits')
  }
  for (var i = 0; i < len; i += 4) {
    swap(this, i, i + 3)
    swap(this, i + 1, i + 2)
  }
  return this
}

Buffer.prototype.swap64 = function swap64 () {
  var len = this.length
  if (len % 8 !== 0) {
    throw new RangeError('Buffer size must be a multiple of 64-bits')
  }
  for (var i = 0; i < len; i += 8) {
    swap(this, i, i + 7)
    swap(this, i + 1, i + 6)
    swap(this, i + 2, i + 5)
    swap(this, i + 3, i + 4)
  }
  return this
}

Buffer.prototype.toString = function toString () {
  var length = this.length
  if (length === 0) return ''
  if (arguments.length === 0) return utf8Slice(this, 0, length)
  return slowToString.apply(this, arguments)
}

Buffer.prototype.toLocaleString = Buffer.prototype.toString

Buffer.prototype.equals = function equals (b) {
  if (!Buffer.isBuffer(b)) throw new TypeError('Argument must be a Buffer')
  if (this === b) return true
  return Buffer.compare(this, b) === 0
}

Buffer.prototype.inspect = function inspect () {
  var str = ''
  var max = exports.INSPECT_MAX_BYTES
  str = this.toString('hex', 0, max).replace(/(.{2})/g, '$1 ').trim()
  if (this.length > max) str += ' ... '
  return '<Buffer ' + str + '>'
}

Buffer.prototype.compare = function compare (target, start, end, thisStart, thisEnd) {
  if (isInstance(target, Uint8Array)) {
    target = Buffer.from(target, target.offset, target.byteLength)
  }
  if (!Buffer.isBuffer(target)) {
    throw new TypeError(
      'The "target" argument must be one of type Buffer or Uint8Array. ' +
      'Received type ' + (typeof target)
    )
  }

  if (start === undefined) {
    start = 0
  }
  if (end === undefined) {
    end = target ? target.length : 0
  }
  if (thisStart === undefined) {
    thisStart = 0
  }
  if (thisEnd === undefined) {
    thisEnd = this.length
  }

  if (start < 0 || end > target.length || thisStart < 0 || thisEnd > this.length) {
    throw new RangeError('out of range index')
  }

  if (thisStart >= thisEnd && start >= end) {
    return 0
  }
  if (thisStart >= thisEnd) {
    return -1
  }
  if (start >= end) {
    return 1
  }

  start >>>= 0
  end >>>= 0
  thisStart >>>= 0
  thisEnd >>>= 0

  if (this === target) return 0

  var x = thisEnd - thisStart
  var y = end - start
  var len = Math.min(x, y)

  var thisCopy = this.slice(thisStart, thisEnd)
  var targetCopy = target.slice(start, end)

  for (var i = 0; i < len; ++i) {
    if (thisCopy[i] !== targetCopy[i]) {
      x = thisCopy[i]
      y = targetCopy[i]
      break
    }
  }

  if (x < y) return -1
  if (y < x) return 1
  return 0
}

// Finds either the first index of `val` in `buffer` at offset >= `byteOffset`,
// OR the last index of `val` in `buffer` at offset <= `byteOffset`.
//
// Arguments:
// - buffer - a Buffer to search
// - val - a string, Buffer, or number
// - byteOffset - an index into `buffer`; will be clamped to an int32
// - encoding - an optional encoding, relevant is val is a string
// - dir - true for indexOf, false for lastIndexOf
function bidirectionalIndexOf (buffer, val, byteOffset, encoding, dir) {
  // Empty buffer means no match
  if (buffer.length === 0) return -1

  // Normalize byteOffset
  if (typeof byteOffset === 'string') {
    encoding = byteOffset
    byteOffset = 0
  } else if (byteOffset > 0x7fffffff) {
    byteOffset = 0x7fffffff
  } else if (byteOffset < -0x80000000) {
    byteOffset = -0x80000000
  }
  byteOffset = +byteOffset // Coerce to Number.
  if (numberIsNaN(byteOffset)) {
    // byteOffset: it it's undefined, null, NaN, "foo", etc, search whole buffer
    byteOffset = dir ? 0 : (buffer.length - 1)
  }

  // Normalize byteOffset: negative offsets start from the end of the buffer
  if (byteOffset < 0) byteOffset = buffer.length + byteOffset
  if (byteOffset >= buffer.length) {
    if (dir) return -1
    else byteOffset = buffer.length - 1
  } else if (byteOffset < 0) {
    if (dir) byteOffset = 0
    else return -1
  }

  // Normalize val
  if (typeof val === 'string') {
    val = Buffer.from(val, encoding)
  }

  // Finally, search either indexOf (if dir is true) or lastIndexOf
  if (Buffer.isBuffer(val)) {
    // Special case: looking for empty string/buffer always fails
    if (val.length === 0) {
      return -1
    }
    return arrayIndexOf(buffer, val, byteOffset, encoding, dir)
  } else if (typeof val === 'number') {
    val = val & 0xFF // Search for a byte value [0-255]
    if (typeof Uint8Array.prototype.indexOf === 'function') {
      if (dir) {
        return Uint8Array.prototype.indexOf.call(buffer, val, byteOffset)
      } else {
        return Uint8Array.prototype.lastIndexOf.call(buffer, val, byteOffset)
      }
    }
    return arrayIndexOf(buffer, [ val ], byteOffset, encoding, dir)
  }

  throw new TypeError('val must be string, number or Buffer')
}

function arrayIndexOf (arr, val, byteOffset, encoding, dir) {
  var indexSize = 1
  var arrLength = arr.length
  var valLength = val.length

  if (encoding !== undefined) {
    encoding = String(encoding).toLowerCase()
    if (encoding === 'ucs2' || encoding === 'ucs-2' ||
        encoding === 'utf16le' || encoding === 'utf-16le') {
      if (arr.length < 2 || val.length < 2) {
        return -1
      }
      indexSize = 2
      arrLength /= 2
      valLength /= 2
      byteOffset /= 2
    }
  }

  function read (buf, i) {
    if (indexSize === 1) {
      return buf[i]
    } else {
      return buf.readUInt16BE(i * indexSize)
    }
  }

  var i
  if (dir) {
    var foundIndex = -1
    for (i = byteOffset; i < arrLength; i++) {
      if (read(arr, i) === read(val, foundIndex === -1 ? 0 : i - foundIndex)) {
        if (foundIndex === -1) foundIndex = i
        if (i - foundIndex + 1 === valLength) return foundIndex * indexSize
      } else {
        if (foundIndex !== -1) i -= i - foundIndex
        foundIndex = -1
      }
    }
  } else {
    if (byteOffset + valLength > arrLength) byteOffset = arrLength - valLength
    for (i = byteOffset; i >= 0; i--) {
      var found = true
      for (var j = 0; j < valLength; j++) {
        if (read(arr, i + j) !== read(val, j)) {
          found = false
          break
        }
      }
      if (found) return i
    }
  }

  return -1
}

Buffer.prototype.includes = function includes (val, byteOffset, encoding) {
  return this.indexOf(val, byteOffset, encoding) !== -1
}

Buffer.prototype.indexOf = function indexOf (val, byteOffset, encoding) {
  return bidirectionalIndexOf(this, val, byteOffset, encoding, true)
}

Buffer.prototype.lastIndexOf = function lastIndexOf (val, byteOffset, encoding) {
  return bidirectionalIndexOf(this, val, byteOffset, encoding, false)
}

function hexWrite (buf, string, offset, length) {
  offset = Number(offset) || 0
  var remaining = buf.length - offset
  if (!length) {
    length = remaining
  } else {
    length = Number(length)
    if (length > remaining) {
      length = remaining
    }
  }

  var strLen = string.length

  if (length > strLen / 2) {
    length = strLen / 2
  }
  for (var i = 0; i < length; ++i) {
    var parsed = parseInt(string.substr(i * 2, 2), 16)
    if (numberIsNaN(parsed)) return i
    buf[offset + i] = parsed
  }
  return i
}

function utf8Write (buf, string, offset, length) {
  return blitBuffer(utf8ToBytes(string, buf.length - offset), buf, offset, length)
}

function asciiWrite (buf, string, offset, length) {
  return blitBuffer(asciiToBytes(string), buf, offset, length)
}

function latin1Write (buf, string, offset, length) {
  return asciiWrite(buf, string, offset, length)
}

function base64Write (buf, string, offset, length) {
  return blitBuffer(base64ToBytes(string), buf, offset, length)
}

function ucs2Write (buf, string, offset, length) {
  return blitBuffer(utf16leToBytes(string, buf.length - offset), buf, offset, length)
}

Buffer.prototype.write = function write (string, offset, length, encoding) {
  // Buffer#write(string)
  if (offset === undefined) {
    encoding = 'utf8'
    length = this.length
    offset = 0
  // Buffer#write(string, encoding)
  } else if (length === undefined && typeof offset === 'string') {
    encoding = offset
    length = this.length
    offset = 0
  // Buffer#write(string, offset[, length][, encoding])
  } else if (isFinite(offset)) {
    offset = offset >>> 0
    if (isFinite(length)) {
      length = length >>> 0
      if (encoding === undefined) encoding = 'utf8'
    } else {
      encoding = length
      length = undefined
    }
  } else {
    throw new Error(
      'Buffer.write(string, encoding, offset[, length]) is no longer supported'
    )
  }

  var remaining = this.length - offset
  if (length === undefined || length > remaining) length = remaining

  if ((string.length > 0 && (length < 0 || offset < 0)) || offset > this.length) {
    throw new RangeError('Attempt to write outside buffer bounds')
  }

  if (!encoding) encoding = 'utf8'

  var loweredCase = false
  for (;;) {
    switch (encoding) {
      case 'hex':
        return hexWrite(this, string, offset, length)

      case 'utf8':
      case 'utf-8':
        return utf8Write(this, string, offset, length)

      case 'ascii':
        return asciiWrite(this, string, offset, length)

      case 'latin1':
      case 'binary':
        return latin1Write(this, string, offset, length)

      case 'base64':
        // Warning: maxLength not taken into account in base64Write
        return base64Write(this, string, offset, length)

      case 'ucs2':
      case 'ucs-2':
      case 'utf16le':
      case 'utf-16le':
        return ucs2Write(this, string, offset, length)

      default:
        if (loweredCase) throw new TypeError('Unknown encoding: ' + encoding)
        encoding = ('' + encoding).toLowerCase()
        loweredCase = true
    }
  }
}

Buffer.prototype.toJSON = function toJSON () {
  return {
    type: 'Buffer',
    data: Array.prototype.slice.call(this._arr || this, 0)
  }
}

function base64Slice (buf, start, end) {
  if (start === 0 && end === buf.length) {
    return base64.fromByteArray(buf)
  } else {
    return base64.fromByteArray(buf.slice(start, end))
  }
}

function utf8Slice (buf, start, end) {
  end = Math.min(buf.length, end)
  var res = []

  var i = start
  while (i < end) {
    var firstByte = buf[i]
    var codePoint = null
    var bytesPerSequence = (firstByte > 0xEF) ? 4
      : (firstByte > 0xDF) ? 3
        : (firstByte > 0xBF) ? 2
          : 1

    if (i + bytesPerSequence <= end) {
      var secondByte, thirdByte, fourthByte, tempCodePoint

      switch (bytesPerSequence) {
        case 1:
          if (firstByte < 0x80) {
            codePoint = firstByte
          }
          break
        case 2:
          secondByte = buf[i + 1]
          if ((secondByte & 0xC0) === 0x80) {
            tempCodePoint = (firstByte & 0x1F) << 0x6 | (secondByte & 0x3F)
            if (tempCodePoint > 0x7F) {
              codePoint = tempCodePoint
            }
          }
          break
        case 3:
          secondByte = buf[i + 1]
          thirdByte = buf[i + 2]
          if ((secondByte & 0xC0) === 0x80 && (thirdByte & 0xC0) === 0x80) {
            tempCodePoint = (firstByte & 0xF) << 0xC | (secondByte & 0x3F) << 0x6 | (thirdByte & 0x3F)
            if (tempCodePoint > 0x7FF && (tempCodePoint < 0xD800 || tempCodePoint > 0xDFFF)) {
              codePoint = tempCodePoint
            }
          }
          break
        case 4:
          secondByte = buf[i + 1]
          thirdByte = buf[i + 2]
          fourthByte = buf[i + 3]
          if ((secondByte & 0xC0) === 0x80 && (thirdByte & 0xC0) === 0x80 && (fourthByte & 0xC0) === 0x80) {
            tempCodePoint = (firstByte & 0xF) << 0x12 | (secondByte & 0x3F) << 0xC | (thirdByte & 0x3F) << 0x6 | (fourthByte & 0x3F)
            if (tempCodePoint > 0xFFFF && tempCodePoint < 0x110000) {
              codePoint = tempCodePoint
            }
          }
      }
    }

    if (codePoint === null) {
      // we did not generate a valid codePoint so insert a
      // replacement char (U+FFFD) and advance only 1 byte
      codePoint = 0xFFFD
      bytesPerSequence = 1
    } else if (codePoint > 0xFFFF) {
      // encode to utf16 (surrogate pair dance)
      codePoint -= 0x10000
      res.push(codePoint >>> 10 & 0x3FF | 0xD800)
      codePoint = 0xDC00 | codePoint & 0x3FF
    }

    res.push(codePoint)
    i += bytesPerSequence
  }

  return decodeCodePointsArray(res)
}

// Based on http://stackoverflow.com/a/22747272/680742, the browser with
// the lowest limit is Chrome, with 0x10000 args.
// We go 1 magnitude less, for safety
var MAX_ARGUMENTS_LENGTH = 0x1000

function decodeCodePointsArray (codePoints) {
  var len = codePoints.length
  if (len <= MAX_ARGUMENTS_LENGTH) {
    return String.fromCharCode.apply(String, codePoints) // avoid extra slice()
  }

  // Decode in chunks to avoid "call stack size exceeded".
  var res = ''
  var i = 0
  while (i < len) {
    res += String.fromCharCode.apply(
      String,
      codePoints.slice(i, i += MAX_ARGUMENTS_LENGTH)
    )
  }
  return res
}

function asciiSlice (buf, start, end) {
  var ret = ''
  end = Math.min(buf.length, end)

  for (var i = start; i < end; ++i) {
    ret += String.fromCharCode(buf[i] & 0x7F)
  }
  return ret
}

function latin1Slice (buf, start, end) {
  var ret = ''
  end = Math.min(buf.length, end)

  for (var i = start; i < end; ++i) {
    ret += String.fromCharCode(buf[i])
  }
  return ret
}

function hexSlice (buf, start, end) {
  var len = buf.length

  if (!start || start < 0) start = 0
  if (!end || end < 0 || end > len) end = len

  var out = ''
  for (var i = start; i < end; ++i) {
    out += toHex(buf[i])
  }
  return out
}

function utf16leSlice (buf, start, end) {
  var bytes = buf.slice(start, end)
  var res = ''
  for (var i = 0; i < bytes.length; i += 2) {
    res += String.fromCharCode(bytes[i] + (bytes[i + 1] * 256))
  }
  return res
}

Buffer.prototype.slice = function slice (start, end) {
  var len = this.length
  start = ~~start
  end = end === undefined ? len : ~~end

  if (start < 0) {
    start += len
    if (start < 0) start = 0
  } else if (start > len) {
    start = len
  }

  if (end < 0) {
    end += len
    if (end < 0) end = 0
  } else if (end > len) {
    end = len
  }

  if (end < start) end = start

  var newBuf = this.subarray(start, end)
  // Return an augmented `Uint8Array` instance
  newBuf.__proto__ = Buffer.prototype
  return newBuf
}

/*
 * Need to make sure that buffer isn't trying to write out of bounds.
 */
function checkOffset (offset, ext, length) {
  if ((offset % 1) !== 0 || offset < 0) throw new RangeError('offset is not uint')
  if (offset + ext > length) throw new RangeError('Trying to access beyond buffer length')
}

Buffer.prototype.readUIntLE = function readUIntLE (offset, byteLength, noAssert) {
  offset = offset >>> 0
  byteLength = byteLength >>> 0
  if (!noAssert) checkOffset(offset, byteLength, this.length)

  var val = this[offset]
  var mul = 1
  var i = 0
  while (++i < byteLength && (mul *= 0x100)) {
    val += this[offset + i] * mul
  }

  return val
}

Buffer.prototype.readUIntBE = function readUIntBE (offset, byteLength, noAssert) {
  offset = offset >>> 0
  byteLength = byteLength >>> 0
  if (!noAssert) {
    checkOffset(offset, byteLength, this.length)
  }

  var val = this[offset + --byteLength]
  var mul = 1
  while (byteLength > 0 && (mul *= 0x100)) {
    val += this[offset + --byteLength] * mul
  }

  return val
}

Buffer.prototype.readUInt8 = function readUInt8 (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 1, this.length)
  return this[offset]
}

Buffer.prototype.readUInt16LE = function readUInt16LE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 2, this.length)
  return this[offset] | (this[offset + 1] << 8)
}

Buffer.prototype.readUInt16BE = function readUInt16BE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 2, this.length)
  return (this[offset] << 8) | this[offset + 1]
}

Buffer.prototype.readUInt32LE = function readUInt32LE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 4, this.length)

  return ((this[offset]) |
      (this[offset + 1] << 8) |
      (this[offset + 2] << 16)) +
      (this[offset + 3] * 0x1000000)
}

Buffer.prototype.readUInt32BE = function readUInt32BE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 4, this.length)

  return (this[offset] * 0x1000000) +
    ((this[offset + 1] << 16) |
    (this[offset + 2] << 8) |
    this[offset + 3])
}

Buffer.prototype.readIntLE = function readIntLE (offset, byteLength, noAssert) {
  offset = offset >>> 0
  byteLength = byteLength >>> 0
  if (!noAssert) checkOffset(offset, byteLength, this.length)

  var val = this[offset]
  var mul = 1
  var i = 0
  while (++i < byteLength && (mul *= 0x100)) {
    val += this[offset + i] * mul
  }
  mul *= 0x80

  if (val >= mul) val -= Math.pow(2, 8 * byteLength)

  return val
}

Buffer.prototype.readIntBE = function readIntBE (offset, byteLength, noAssert) {
  offset = offset >>> 0
  byteLength = byteLength >>> 0
  if (!noAssert) checkOffset(offset, byteLength, this.length)

  var i = byteLength
  var mul = 1
  var val = this[offset + --i]
  while (i > 0 && (mul *= 0x100)) {
    val += this[offset + --i] * mul
  }
  mul *= 0x80

  if (val >= mul) val -= Math.pow(2, 8 * byteLength)

  return val
}

Buffer.prototype.readInt8 = function readInt8 (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 1, this.length)
  if (!(this[offset] & 0x80)) return (this[offset])
  return ((0xff - this[offset] + 1) * -1)
}

Buffer.prototype.readInt16LE = function readInt16LE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 2, this.length)
  var val = this[offset] | (this[offset + 1] << 8)
  return (val & 0x8000) ? val | 0xFFFF0000 : val
}

Buffer.prototype.readInt16BE = function readInt16BE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 2, this.length)
  var val = this[offset + 1] | (this[offset] << 8)
  return (val & 0x8000) ? val | 0xFFFF0000 : val
}

Buffer.prototype.readInt32LE = function readInt32LE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 4, this.length)

  return (this[offset]) |
    (this[offset + 1] << 8) |
    (this[offset + 2] << 16) |
    (this[offset + 3] << 24)
}

Buffer.prototype.readInt32BE = function readInt32BE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 4, this.length)

  return (this[offset] << 24) |
    (this[offset + 1] << 16) |
    (this[offset + 2] << 8) |
    (this[offset + 3])
}

Buffer.prototype.readFloatLE = function readFloatLE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 4, this.length)
  return ieee754.read(this, offset, true, 23, 4)
}

Buffer.prototype.readFloatBE = function readFloatBE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 4, this.length)
  return ieee754.read(this, offset, false, 23, 4)
}

Buffer.prototype.readDoubleLE = function readDoubleLE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 8, this.length)
  return ieee754.read(this, offset, true, 52, 8)
}

Buffer.prototype.readDoubleBE = function readDoubleBE (offset, noAssert) {
  offset = offset >>> 0
  if (!noAssert) checkOffset(offset, 8, this.length)
  return ieee754.read(this, offset, false, 52, 8)
}

function checkInt (buf, value, offset, ext, max, min) {
  if (!Buffer.isBuffer(buf)) throw new TypeError('"buffer" argument must be a Buffer instance')
  if (value > max || value < min) throw new RangeError('"value" argument is out of bounds')
  if (offset + ext > buf.length) throw new RangeError('Index out of range')
}

Buffer.prototype.writeUIntLE = function writeUIntLE (value, offset, byteLength, noAssert) {
  value = +value
  offset = offset >>> 0
  byteLength = byteLength >>> 0
  if (!noAssert) {
    var maxBytes = Math.pow(2, 8 * byteLength) - 1
    checkInt(this, value, offset, byteLength, maxBytes, 0)
  }

  var mul = 1
  var i = 0
  this[offset] = value & 0xFF
  while (++i < byteLength && (mul *= 0x100)) {
    this[offset + i] = (value / mul) & 0xFF
  }

  return offset + byteLength
}

Buffer.prototype.writeUIntBE = function writeUIntBE (value, offset, byteLength, noAssert) {
  value = +value
  offset = offset >>> 0
  byteLength = byteLength >>> 0
  if (!noAssert) {
    var maxBytes = Math.pow(2, 8 * byteLength) - 1
    checkInt(this, value, offset, byteLength, maxBytes, 0)
  }

  var i = byteLength - 1
  var mul = 1
  this[offset + i] = value & 0xFF
  while (--i >= 0 && (mul *= 0x100)) {
    this[offset + i] = (value / mul) & 0xFF
  }

  return offset + byteLength
}

Buffer.prototype.writeUInt8 = function writeUInt8 (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 1, 0xff, 0)
  this[offset] = (value & 0xff)
  return offset + 1
}

Buffer.prototype.writeUInt16LE = function writeUInt16LE (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 2, 0xffff, 0)
  this[offset] = (value & 0xff)
  this[offset + 1] = (value >>> 8)
  return offset + 2
}

Buffer.prototype.writeUInt16BE = function writeUInt16BE (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 2, 0xffff, 0)
  this[offset] = (value >>> 8)
  this[offset + 1] = (value & 0xff)
  return offset + 2
}

Buffer.prototype.writeUInt32LE = function writeUInt32LE (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 4, 0xffffffff, 0)
  this[offset + 3] = (value >>> 24)
  this[offset + 2] = (value >>> 16)
  this[offset + 1] = (value >>> 8)
  this[offset] = (value & 0xff)
  return offset + 4
}

Buffer.prototype.writeUInt32BE = function writeUInt32BE (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 4, 0xffffffff, 0)
  this[offset] = (value >>> 24)
  this[offset + 1] = (value >>> 16)
  this[offset + 2] = (value >>> 8)
  this[offset + 3] = (value & 0xff)
  return offset + 4
}

Buffer.prototype.writeIntLE = function writeIntLE (value, offset, byteLength, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) {
    var limit = Math.pow(2, (8 * byteLength) - 1)

    checkInt(this, value, offset, byteLength, limit - 1, -limit)
  }

  var i = 0
  var mul = 1
  var sub = 0
  this[offset] = value & 0xFF
  while (++i < byteLength && (mul *= 0x100)) {
    if (value < 0 && sub === 0 && this[offset + i - 1] !== 0) {
      sub = 1
    }
    this[offset + i] = ((value / mul) >> 0) - sub & 0xFF
  }

  return offset + byteLength
}

Buffer.prototype.writeIntBE = function writeIntBE (value, offset, byteLength, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) {
    var limit = Math.pow(2, (8 * byteLength) - 1)

    checkInt(this, value, offset, byteLength, limit - 1, -limit)
  }

  var i = byteLength - 1
  var mul = 1
  var sub = 0
  this[offset + i] = value & 0xFF
  while (--i >= 0 && (mul *= 0x100)) {
    if (value < 0 && sub === 0 && this[offset + i + 1] !== 0) {
      sub = 1
    }
    this[offset + i] = ((value / mul) >> 0) - sub & 0xFF
  }

  return offset + byteLength
}

Buffer.prototype.writeInt8 = function writeInt8 (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 1, 0x7f, -0x80)
  if (value < 0) value = 0xff + value + 1
  this[offset] = (value & 0xff)
  return offset + 1
}

Buffer.prototype.writeInt16LE = function writeInt16LE (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 2, 0x7fff, -0x8000)
  this[offset] = (value & 0xff)
  this[offset + 1] = (value >>> 8)
  return offset + 2
}

Buffer.prototype.writeInt16BE = function writeInt16BE (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 2, 0x7fff, -0x8000)
  this[offset] = (value >>> 8)
  this[offset + 1] = (value & 0xff)
  return offset + 2
}

Buffer.prototype.writeInt32LE = function writeInt32LE (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 4, 0x7fffffff, -0x80000000)
  this[offset] = (value & 0xff)
  this[offset + 1] = (value >>> 8)
  this[offset + 2] = (value >>> 16)
  this[offset + 3] = (value >>> 24)
  return offset + 4
}

Buffer.prototype.writeInt32BE = function writeInt32BE (value, offset, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) checkInt(this, value, offset, 4, 0x7fffffff, -0x80000000)
  if (value < 0) value = 0xffffffff + value + 1
  this[offset] = (value >>> 24)
  this[offset + 1] = (value >>> 16)
  this[offset + 2] = (value >>> 8)
  this[offset + 3] = (value & 0xff)
  return offset + 4
}

function checkIEEE754 (buf, value, offset, ext, max, min) {
  if (offset + ext > buf.length) throw new RangeError('Index out of range')
  if (offset < 0) throw new RangeError('Index out of range')
}

function writeFloat (buf, value, offset, littleEndian, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) {
    checkIEEE754(buf, value, offset, 4, 3.4028234663852886e+38, -3.4028234663852886e+38)
  }
  ieee754.write(buf, value, offset, littleEndian, 23, 4)
  return offset + 4
}

Buffer.prototype.writeFloatLE = function writeFloatLE (value, offset, noAssert) {
  return writeFloat(this, value, offset, true, noAssert)
}

Buffer.prototype.writeFloatBE = function writeFloatBE (value, offset, noAssert) {
  return writeFloat(this, value, offset, false, noAssert)
}

function writeDouble (buf, value, offset, littleEndian, noAssert) {
  value = +value
  offset = offset >>> 0
  if (!noAssert) {
    checkIEEE754(buf, value, offset, 8, 1.7976931348623157E+308, -1.7976931348623157E+308)
  }
  ieee754.write(buf, value, offset, littleEndian, 52, 8)
  return offset + 8
}

Buffer.prototype.writeDoubleLE = function writeDoubleLE (value, offset, noAssert) {
  return writeDouble(this, value, offset, true, noAssert)
}

Buffer.prototype.writeDoubleBE = function writeDoubleBE (value, offset, noAssert) {
  return writeDouble(this, value, offset, false, noAssert)
}

// copy(targetBuffer, targetStart=0, sourceStart=0, sourceEnd=buffer.length)
Buffer.prototype.copy = function copy (target, targetStart, start, end) {
  if (!Buffer.isBuffer(target)) throw new TypeError('argument should be a Buffer')
  if (!start) start = 0
  if (!end && end !== 0) end = this.length
  if (targetStart >= target.length) targetStart = target.length
  if (!targetStart) targetStart = 0
  if (end > 0 && end < start) end = start

  // Copy 0 bytes; we're done
  if (end === start) return 0
  if (target.length === 0 || this.length === 0) return 0

  // Fatal error conditions
  if (targetStart < 0) {
    throw new RangeError('targetStart out of bounds')
  }
  if (start < 0 || start >= this.length) throw new RangeError('Index out of range')
  if (end < 0) throw new RangeError('sourceEnd out of bounds')

  // Are we oob?
  if (end > this.length) end = this.length
  if (target.length - targetStart < end - start) {
    end = target.length - targetStart + start
  }

  var len = end - start

  if (this === target && typeof Uint8Array.prototype.copyWithin === 'function') {
    // Use built-in when available, missing from IE11
    this.copyWithin(targetStart, start, end)
  } else if (this === target && start < targetStart && targetStart < end) {
    // descending copy from end
    for (var i = len - 1; i >= 0; --i) {
      target[i + targetStart] = this[i + start]
    }
  } else {
    Uint8Array.prototype.set.call(
      target,
      this.subarray(start, end),
      targetStart
    )
  }

  return len
}

// Usage:
//    buffer.fill(number[, offset[, end]])
//    buffer.fill(buffer[, offset[, end]])
//    buffer.fill(string[, offset[, end]][, encoding])
Buffer.prototype.fill = function fill (val, start, end, encoding) {
  // Handle string cases:
  if (typeof val === 'string') {
    if (typeof start === 'string') {
      encoding = start
      start = 0
      end = this.length
    } else if (typeof end === 'string') {
      encoding = end
      end = this.length
    }
    if (encoding !== undefined && typeof encoding !== 'string') {
      throw new TypeError('encoding must be a string')
    }
    if (typeof encoding === 'string' && !Buffer.isEncoding(encoding)) {
      throw new TypeError('Unknown encoding: ' + encoding)
    }
    if (val.length === 1) {
      var code = val.charCodeAt(0)
      if ((encoding === 'utf8' && code < 128) ||
          encoding === 'latin1') {
        // Fast path: If `val` fits into a single byte, use that numeric value.
        val = code
      }
    }
  } else if (typeof val === 'number') {
    val = val & 255
  }

  // Invalid ranges are not set to a default, so can range check early.
  if (start < 0 || this.length < start || this.length < end) {
    throw new RangeError('Out of range index')
  }

  if (end <= start) {
    return this
  }

  start = start >>> 0
  end = end === undefined ? this.length : end >>> 0

  if (!val) val = 0

  var i
  if (typeof val === 'number') {
    for (i = start; i < end; ++i) {
      this[i] = val
    }
  } else {
    var bytes = Buffer.isBuffer(val)
      ? val
      : Buffer.from(val, encoding)
    var len = bytes.length
    if (len === 0) {
      throw new TypeError('The value "' + val +
        '" is invalid for argument "value"')
    }
    for (i = 0; i < end - start; ++i) {
      this[i + start] = bytes[i % len]
    }
  }

  return this
}

// HELPER FUNCTIONS
// ================

var INVALID_BASE64_RE = /[^+/0-9A-Za-z-_]/g

function base64clean (str) {
  // Node takes equal signs as end of the Base64 encoding
  str = str.split('=')[0]
  // Node strips out invalid characters like \n and \t from the string, base64-js does not
  str = str.trim().replace(INVALID_BASE64_RE, '')
  // Node converts strings with length < 2 to ''
  if (str.length < 2) return ''
  // Node allows for non-padded base64 strings (missing trailing ===), base64-js does not
  while (str.length % 4 !== 0) {
    str = str + '='
  }
  return str
}

function toHex (n) {
  if (n < 16) return '0' + n.toString(16)
  return n.toString(16)
}

function utf8ToBytes (string, units) {
  units = units || Infinity
  var codePoint
  var length = string.length
  var leadSurrogate = null
  var bytes = []

  for (var i = 0; i < length; ++i) {
    codePoint = string.charCodeAt(i)

    // is surrogate component
    if (codePoint > 0xD7FF && codePoint < 0xE000) {
      // last char was a lead
      if (!leadSurrogate) {
        // no lead yet
        if (codePoint > 0xDBFF) {
          // unexpected trail
          if ((units -= 3) > -1) bytes.push(0xEF, 0xBF, 0xBD)
          continue
        } else if (i + 1 === length) {
          // unpaired lead
          if ((units -= 3) > -1) bytes.push(0xEF, 0xBF, 0xBD)
          continue
        }

        // valid lead
        leadSurrogate = codePoint

        continue
      }

      // 2 leads in a row
      if (codePoint < 0xDC00) {
        if ((units -= 3) > -1) bytes.push(0xEF, 0xBF, 0xBD)
        leadSurrogate = codePoint
        continue
      }

      // valid surrogate pair
      codePoint = (leadSurrogate - 0xD800 << 10 | codePoint - 0xDC00) + 0x10000
    } else if (leadSurrogate) {
      // valid bmp char, but last char was a lead
      if ((units -= 3) > -1) bytes.push(0xEF, 0xBF, 0xBD)
    }

    leadSurrogate = null

    // encode utf8
    if (codePoint < 0x80) {
      if ((units -= 1) < 0) break
      bytes.push(codePoint)
    } else if (codePoint < 0x800) {
      if ((units -= 2) < 0) break
      bytes.push(
        codePoint >> 0x6 | 0xC0,
        codePoint & 0x3F | 0x80
      )
    } else if (codePoint < 0x10000) {
      if ((units -= 3) < 0) break
      bytes.push(
        codePoint >> 0xC | 0xE0,
        codePoint >> 0x6 & 0x3F | 0x80,
        codePoint & 0x3F | 0x80
      )
    } else if (codePoint < 0x110000) {
      if ((units -= 4) < 0) break
      bytes.push(
        codePoint >> 0x12 | 0xF0,
        codePoint >> 0xC & 0x3F | 0x80,
        codePoint >> 0x6 & 0x3F | 0x80,
        codePoint & 0x3F | 0x80
      )
    } else {
      throw new Error('Invalid code point')
    }
  }

  return bytes
}

function asciiToBytes (str) {
  var byteArray = []
  for (var i = 0; i < str.length; ++i) {
    // Node's code seems to be doing this and not & 0x7F..
    byteArray.push(str.charCodeAt(i) & 0xFF)
  }
  return byteArray
}

function utf16leToBytes (str, units) {
  var c, hi, lo
  var byteArray = []
  for (var i = 0; i < str.length; ++i) {
    if ((units -= 2) < 0) break

    c = str.charCodeAt(i)
    hi = c >> 8
    lo = c % 256
    byteArray.push(lo)
    byteArray.push(hi)
  }

  return byteArray
}

function base64ToBytes (str) {
  return base64.toByteArray(base64clean(str))
}

function blitBuffer (src, dst, offset, length) {
  for (var i = 0; i < length; ++i) {
    if ((i + offset >= dst.length) || (i >= src.length)) break
    dst[i + offset] = src[i]
  }
  return i
}

// ArrayBuffer or Uint8Array objects from other contexts (i.e. iframes) do not pass
// the `instanceof` check but they should be treated as of that type.
// See: https://github.com/feross/buffer/issues/166
function isInstance (obj, type) {
  return obj instanceof type ||
    (obj != null && obj.constructor != null && obj.constructor.name != null &&
      obj.constructor.name === type.name)
}
function numberIsNaN (obj) {
  // For IE11 support
  return obj !== obj // eslint-disable-line no-self-compare
}

}).call(this)}).call(this,require("buffer").Buffer)

},{"base64-js":3,"buffer":4,"ieee754":35}],5:[function(require,module,exports){
'use strict';

var bind = require('function-bind');

var $apply = require('./functionApply');
var $call = require('./functionCall');
var $reflectApply = require('./reflectApply');

/** @type {import('./actualApply')} */
module.exports = $reflectApply || bind.call($call, $apply);

},{"./functionApply":7,"./functionCall":8,"./reflectApply":10,"function-bind":26}],6:[function(require,module,exports){
'use strict';

var bind = require('function-bind');
var $apply = require('./functionApply');
var actualApply = require('./actualApply');

/** @type {import('./applyBind')} */
module.exports = function applyBind() {
	return actualApply(bind, $apply, arguments);
};

},{"./actualApply":5,"./functionApply":7,"function-bind":26}],7:[function(require,module,exports){
'use strict';

/** @type {import('./functionApply')} */
module.exports = Function.prototype.apply;

},{}],8:[function(require,module,exports){
'use strict';

/** @type {import('./functionCall')} */
module.exports = Function.prototype.call;

},{}],9:[function(require,module,exports){
'use strict';

var bind = require('function-bind');
var $TypeError = require('es-errors/type');

var $call = require('./functionCall');
var $actualApply = require('./actualApply');

/** @type {import('.')} */
module.exports = function callBindBasic(args) {
	if (args.length < 1 || typeof args[0] !== 'function') {
		throw new $TypeError('a function is required');
	}
	return $actualApply(bind, $call, args);
};

},{"./actualApply":5,"./functionCall":8,"es-errors/type":21,"function-bind":26}],10:[function(require,module,exports){
'use strict';

/** @type {import('./reflectApply')} */
module.exports = typeof Reflect !== 'undefined' && Reflect && Reflect.apply;

},{}],11:[function(require,module,exports){
'use strict';

var setFunctionLength = require('set-function-length');

var $defineProperty = require('es-define-property');

var callBindBasic = require('call-bind-apply-helpers');
var applyBind = require('call-bind-apply-helpers/applyBind');

module.exports = function callBind(originalFunction) {
	var func = callBindBasic(arguments);
	var adjustedLength = originalFunction.length - (arguments.length - 1);
	return setFunctionLength(
		func,
		1 + (adjustedLength > 0 ? adjustedLength : 0),
		true
	);
};

if ($defineProperty) {
	$defineProperty(module.exports, 'apply', { value: applyBind });
} else {
	module.exports.apply = applyBind;
}

},{"call-bind-apply-helpers":9,"call-bind-apply-helpers/applyBind":6,"es-define-property":15,"set-function-length":48}],12:[function(require,module,exports){
'use strict';

var GetIntrinsic = require('get-intrinsic');

var callBindBasic = require('call-bind-apply-helpers');

/** @type {(thisArg: string, searchString: string, position?: number) => number} */
var $indexOf = callBindBasic([GetIntrinsic('%String.prototype.indexOf%')]);

/** @type {import('.')} */
module.exports = function callBoundIntrinsic(name, allowMissing) {
	// eslint-disable-next-line no-extra-parens
	var intrinsic = /** @type {Parameters<typeof callBindBasic>[0][0]} */ (GetIntrinsic(name, !!allowMissing));
	if (typeof intrinsic === 'function' && $indexOf(name, '.prototype.') > -1) {
		return callBindBasic([intrinsic]);
	}
	return intrinsic;
};

},{"call-bind-apply-helpers":9,"get-intrinsic":27}],13:[function(require,module,exports){
'use strict';

var $defineProperty = require('es-define-property');

var $SyntaxError = require('es-errors/syntax');
var $TypeError = require('es-errors/type');

var gopd = require('gopd');

/** @type {import('.')} */
module.exports = function defineDataProperty(
	obj,
	property,
	value
) {
	if (!obj || (typeof obj !== 'object' && typeof obj !== 'function')) {
		throw new $TypeError('`obj` must be an object or a function`');
	}
	if (typeof property !== 'string' && typeof property !== 'symbol') {
		throw new $TypeError('`property` must be a string or a symbol`');
	}
	if (arguments.length > 3 && typeof arguments[3] !== 'boolean' && arguments[3] !== null) {
		throw new $TypeError('`nonEnumerable`, if provided, must be a boolean or null');
	}
	if (arguments.length > 4 && typeof arguments[4] !== 'boolean' && arguments[4] !== null) {
		throw new $TypeError('`nonWritable`, if provided, must be a boolean or null');
	}
	if (arguments.length > 5 && typeof arguments[5] !== 'boolean' && arguments[5] !== null) {
		throw new $TypeError('`nonConfigurable`, if provided, must be a boolean or null');
	}
	if (arguments.length > 6 && typeof arguments[6] !== 'boolean') {
		throw new $TypeError('`loose`, if provided, must be a boolean');
	}

	var nonEnumerable = arguments.length > 3 ? arguments[3] : null;
	var nonWritable = arguments.length > 4 ? arguments[4] : null;
	var nonConfigurable = arguments.length > 5 ? arguments[5] : null;
	var loose = arguments.length > 6 ? arguments[6] : false;

	/* @type {false | TypedPropertyDescriptor<unknown>} */
	var desc = !!gopd && gopd(obj, property);

	if ($defineProperty) {
		$defineProperty(obj, property, {
			configurable: nonConfigurable === null && desc ? desc.configurable : !nonConfigurable,
			enumerable: nonEnumerable === null && desc ? desc.enumerable : !nonEnumerable,
			value: value,
			writable: nonWritable === null && desc ? desc.writable : !nonWritable
		});
	} else if (loose || (!nonEnumerable && !nonWritable && !nonConfigurable)) {
		// must fall back to [[Set]], and was not explicitly asked to make non-enumerable, non-writable, or non-configurable
		obj[property] = value; // eslint-disable-line no-param-reassign
	} else {
		throw new $SyntaxError('This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.');
	}
};

},{"es-define-property":15,"es-errors/syntax":20,"es-errors/type":21,"gopd":29}],14:[function(require,module,exports){
'use strict';

var callBind = require('call-bind-apply-helpers');
var gOPD = require('gopd');

var hasProtoAccessor;
try {
	// eslint-disable-next-line no-extra-parens, no-proto
	hasProtoAccessor = /** @type {{ __proto__?: typeof Array.prototype }} */ ([]).__proto__ === Array.prototype;
} catch (e) {
	if (!e || typeof e !== 'object' || !('code' in e) || e.code !== 'ERR_PROTO_ACCESS') {
		throw e;
	}
}

// eslint-disable-next-line no-extra-parens
var desc = !!hasProtoAccessor && gOPD && gOPD(Object.prototype, /** @type {keyof typeof Object.prototype} */ ('__proto__'));

var $Object = Object;
var $getPrototypeOf = $Object.getPrototypeOf;

/** @type {import('./get')} */
module.exports = desc && typeof desc.get === 'function'
	? callBind([desc.get])
	: typeof $getPrototypeOf === 'function'
		? /** @type {import('./get')} */ function getDunder(value) {
			// eslint-disable-next-line eqeqeq
			return $getPrototypeOf(value == null ? value : $Object(value));
		}
		: false;

},{"call-bind-apply-helpers":9,"gopd":29}],15:[function(require,module,exports){
'use strict';

/** @type {import('.')} */
var $defineProperty = Object.defineProperty || false;
if ($defineProperty) {
	try {
		$defineProperty({}, 'a', { value: 1 });
	} catch (e) {
		// IE 8 has a broken defineProperty
		$defineProperty = false;
	}
}

module.exports = $defineProperty;

},{}],16:[function(require,module,exports){
'use strict';

/** @type {import('./eval')} */
module.exports = EvalError;

},{}],17:[function(require,module,exports){
'use strict';

/** @type {import('.')} */
module.exports = Error;

},{}],18:[function(require,module,exports){
'use strict';

/** @type {import('./range')} */
module.exports = RangeError;

},{}],19:[function(require,module,exports){
'use strict';

/** @type {import('./ref')} */
module.exports = ReferenceError;

},{}],20:[function(require,module,exports){
'use strict';

/** @type {import('./syntax')} */
module.exports = SyntaxError;

},{}],21:[function(require,module,exports){
'use strict';

/** @type {import('./type')} */
module.exports = TypeError;

},{}],22:[function(require,module,exports){
'use strict';

/** @type {import('./uri')} */
module.exports = URIError;

},{}],23:[function(require,module,exports){
'use strict';

/** @type {import('.')} */
module.exports = Object;

},{}],24:[function(require,module,exports){
'use strict';

var isCallable = require('is-callable');

var toStr = Object.prototype.toString;
var hasOwnProperty = Object.prototype.hasOwnProperty;

var forEachArray = function forEachArray(array, iterator, receiver) {
    for (var i = 0, len = array.length; i < len; i++) {
        if (hasOwnProperty.call(array, i)) {
            if (receiver == null) {
                iterator(array[i], i, array);
            } else {
                iterator.call(receiver, array[i], i, array);
            }
        }
    }
};

var forEachString = function forEachString(string, iterator, receiver) {
    for (var i = 0, len = string.length; i < len; i++) {
        // no such thing as a sparse string.
        if (receiver == null) {
            iterator(string.charAt(i), i, string);
        } else {
            iterator.call(receiver, string.charAt(i), i, string);
        }
    }
};

var forEachObject = function forEachObject(object, iterator, receiver) {
    for (var k in object) {
        if (hasOwnProperty.call(object, k)) {
            if (receiver == null) {
                iterator(object[k], k, object);
            } else {
                iterator.call(receiver, object[k], k, object);
            }
        }
    }
};

var forEach = function forEach(list, iterator, thisArg) {
    if (!isCallable(iterator)) {
        throw new TypeError('iterator must be a function');
    }

    var receiver;
    if (arguments.length >= 3) {
        receiver = thisArg;
    }

    if (toStr.call(list) === '[object Array]') {
        forEachArray(list, iterator, receiver);
    } else if (typeof list === 'string') {
        forEachString(list, iterator, receiver);
    } else {
        forEachObject(list, iterator, receiver);
    }
};

module.exports = forEach;

},{"is-callable":38}],25:[function(require,module,exports){
'use strict';

/* eslint no-invalid-this: 1 */

var ERROR_MESSAGE = 'Function.prototype.bind called on incompatible ';
var toStr = Object.prototype.toString;
var max = Math.max;
var funcType = '[object Function]';

var concatty = function concatty(a, b) {
    var arr = [];

    for (var i = 0; i < a.length; i += 1) {
        arr[i] = a[i];
    }
    for (var j = 0; j < b.length; j += 1) {
        arr[j + a.length] = b[j];
    }

    return arr;
};

var slicy = function slicy(arrLike, offset) {
    var arr = [];
    for (var i = offset || 0, j = 0; i < arrLike.length; i += 1, j += 1) {
        arr[j] = arrLike[i];
    }
    return arr;
};

var joiny = function (arr, joiner) {
    var str = '';
    for (var i = 0; i < arr.length; i += 1) {
        str += arr[i];
        if (i + 1 < arr.length) {
            str += joiner;
        }
    }
    return str;
};

module.exports = function bind(that) {
    var target = this;
    if (typeof target !== 'function' || toStr.apply(target) !== funcType) {
        throw new TypeError(ERROR_MESSAGE + target);
    }
    var args = slicy(arguments, 1);

    var bound;
    var binder = function () {
        if (this instanceof bound) {
            var result = target.apply(
                this,
                concatty(args, arguments)
            );
            if (Object(result) === result) {
                return result;
            }
            return this;
        }
        return target.apply(
            that,
            concatty(args, arguments)
        );

    };

    var boundLength = max(0, target.length - args.length);
    var boundArgs = [];
    for (var i = 0; i < boundLength; i++) {
        boundArgs[i] = '$' + i;
    }

    bound = Function('binder', 'return function (' + joiny(boundArgs, ',') + '){ return binder.apply(this,arguments); }')(binder);

    if (target.prototype) {
        var Empty = function Empty() {};
        Empty.prototype = target.prototype;
        bound.prototype = new Empty();
        Empty.prototype = null;
    }

    return bound;
};

},{}],26:[function(require,module,exports){
'use strict';

var implementation = require('./implementation');

module.exports = Function.prototype.bind || implementation;

},{"./implementation":25}],27:[function(require,module,exports){
'use strict';

var undefined;

var $Object = require('es-object-atoms');

var $Error = require('es-errors');
var $EvalError = require('es-errors/eval');
var $RangeError = require('es-errors/range');
var $ReferenceError = require('es-errors/ref');
var $SyntaxError = require('es-errors/syntax');
var $TypeError = require('es-errors/type');
var $URIError = require('es-errors/uri');

var abs = require('math-intrinsics/abs');
var floor = require('math-intrinsics/floor');
var max = require('math-intrinsics/max');
var min = require('math-intrinsics/min');
var pow = require('math-intrinsics/pow');

var $Function = Function;

// eslint-disable-next-line consistent-return
var getEvalledConstructor = function (expressionSyntax) {
	try {
		return $Function('"use strict"; return (' + expressionSyntax + ').constructor;')();
	} catch (e) {}
};

var $gOPD = require('gopd');
var $defineProperty = require('es-define-property');

var throwTypeError = function () {
	throw new $TypeError();
};
var ThrowTypeError = $gOPD
	? (function () {
		try {
			// eslint-disable-next-line no-unused-expressions, no-caller, no-restricted-properties
			arguments.callee; // IE 8 does not throw here
			return throwTypeError;
		} catch (calleeThrows) {
			try {
				// IE 8 throws on Object.getOwnPropertyDescriptor(arguments, '')
				return $gOPD(arguments, 'callee').get;
			} catch (gOPDthrows) {
				return throwTypeError;
			}
		}
	}())
	: throwTypeError;

var hasSymbols = require('has-symbols')();
var getDunderProto = require('dunder-proto/get');

var getProto = (typeof Reflect === 'function' && Reflect.getPrototypeOf)
	|| $Object.getPrototypeOf
	|| getDunderProto;

var $apply = require('call-bind-apply-helpers/functionApply');
var $call = require('call-bind-apply-helpers/functionCall');

var needsEval = {};

var TypedArray = typeof Uint8Array === 'undefined' || !getProto ? undefined : getProto(Uint8Array);

var INTRINSICS = {
	__proto__: null,
	'%AggregateError%': typeof AggregateError === 'undefined' ? undefined : AggregateError,
	'%Array%': Array,
	'%ArrayBuffer%': typeof ArrayBuffer === 'undefined' ? undefined : ArrayBuffer,
	'%ArrayIteratorPrototype%': hasSymbols && getProto ? getProto([][Symbol.iterator]()) : undefined,
	'%AsyncFromSyncIteratorPrototype%': undefined,
	'%AsyncFunction%': needsEval,
	'%AsyncGenerator%': needsEval,
	'%AsyncGeneratorFunction%': needsEval,
	'%AsyncIteratorPrototype%': needsEval,
	'%Atomics%': typeof Atomics === 'undefined' ? undefined : Atomics,
	'%BigInt%': typeof BigInt === 'undefined' ? undefined : BigInt,
	'%BigInt64Array%': typeof BigInt64Array === 'undefined' ? undefined : BigInt64Array,
	'%BigUint64Array%': typeof BigUint64Array === 'undefined' ? undefined : BigUint64Array,
	'%Boolean%': Boolean,
	'%DataView%': typeof DataView === 'undefined' ? undefined : DataView,
	'%Date%': Date,
	'%decodeURI%': decodeURI,
	'%decodeURIComponent%': decodeURIComponent,
	'%encodeURI%': encodeURI,
	'%encodeURIComponent%': encodeURIComponent,
	'%Error%': $Error,
	'%eval%': eval, // eslint-disable-line no-eval
	'%EvalError%': $EvalError,
	'%Float32Array%': typeof Float32Array === 'undefined' ? undefined : Float32Array,
	'%Float64Array%': typeof Float64Array === 'undefined' ? undefined : Float64Array,
	'%FinalizationRegistry%': typeof FinalizationRegistry === 'undefined' ? undefined : FinalizationRegistry,
	'%Function%': $Function,
	'%GeneratorFunction%': needsEval,
	'%Int8Array%': typeof Int8Array === 'undefined' ? undefined : Int8Array,
	'%Int16Array%': typeof Int16Array === 'undefined' ? undefined : Int16Array,
	'%Int32Array%': typeof Int32Array === 'undefined' ? undefined : Int32Array,
	'%isFinite%': isFinite,
	'%isNaN%': isNaN,
	'%IteratorPrototype%': hasSymbols && getProto ? getProto(getProto([][Symbol.iterator]())) : undefined,
	'%JSON%': typeof JSON === 'object' ? JSON : undefined,
	'%Map%': typeof Map === 'undefined' ? undefined : Map,
	'%MapIteratorPrototype%': typeof Map === 'undefined' || !hasSymbols || !getProto ? undefined : getProto(new Map()[Symbol.iterator]()),
	'%Math%': Math,
	'%Number%': Number,
	'%Object%': $Object,
	'%Object.getOwnPropertyDescriptor%': $gOPD,
	'%parseFloat%': parseFloat,
	'%parseInt%': parseInt,
	'%Promise%': typeof Promise === 'undefined' ? undefined : Promise,
	'%Proxy%': typeof Proxy === 'undefined' ? undefined : Proxy,
	'%RangeError%': $RangeError,
	'%ReferenceError%': $ReferenceError,
	'%Reflect%': typeof Reflect === 'undefined' ? undefined : Reflect,
	'%RegExp%': RegExp,
	'%Set%': typeof Set === 'undefined' ? undefined : Set,
	'%SetIteratorPrototype%': typeof Set === 'undefined' || !hasSymbols || !getProto ? undefined : getProto(new Set()[Symbol.iterator]()),
	'%SharedArrayBuffer%': typeof SharedArrayBuffer === 'undefined' ? undefined : SharedArrayBuffer,
	'%String%': String,
	'%StringIteratorPrototype%': hasSymbols && getProto ? getProto(''[Symbol.iterator]()) : undefined,
	'%Symbol%': hasSymbols ? Symbol : undefined,
	'%SyntaxError%': $SyntaxError,
	'%ThrowTypeError%': ThrowTypeError,
	'%TypedArray%': TypedArray,
	'%TypeError%': $TypeError,
	'%Uint8Array%': typeof Uint8Array === 'undefined' ? undefined : Uint8Array,
	'%Uint8ClampedArray%': typeof Uint8ClampedArray === 'undefined' ? undefined : Uint8ClampedArray,
	'%Uint16Array%': typeof Uint16Array === 'undefined' ? undefined : Uint16Array,
	'%Uint32Array%': typeof Uint32Array === 'undefined' ? undefined : Uint32Array,
	'%URIError%': $URIError,
	'%WeakMap%': typeof WeakMap === 'undefined' ? undefined : WeakMap,
	'%WeakRef%': typeof WeakRef === 'undefined' ? undefined : WeakRef,
	'%WeakSet%': typeof WeakSet === 'undefined' ? undefined : WeakSet,

	'%Function.prototype.call%': $call,
	'%Function.prototype.apply%': $apply,
	'%Object.defineProperty%': $defineProperty,
	'%Math.abs%': abs,
	'%Math.floor%': floor,
	'%Math.max%': max,
	'%Math.min%': min,
	'%Math.pow%': pow
};

if (getProto) {
	try {
		null.error; // eslint-disable-line no-unused-expressions
	} catch (e) {
		// https://github.com/tc39/proposal-shadowrealm/pull/384#issuecomment-1364264229
		var errorProto = getProto(getProto(e));
		INTRINSICS['%Error.prototype%'] = errorProto;
	}
}

var doEval = function doEval(name) {
	var value;
	if (name === '%AsyncFunction%') {
		value = getEvalledConstructor('async function () {}');
	} else if (name === '%GeneratorFunction%') {
		value = getEvalledConstructor('function* () {}');
	} else if (name === '%AsyncGeneratorFunction%') {
		value = getEvalledConstructor('async function* () {}');
	} else if (name === '%AsyncGenerator%') {
		var fn = doEval('%AsyncGeneratorFunction%');
		if (fn) {
			value = fn.prototype;
		}
	} else if (name === '%AsyncIteratorPrototype%') {
		var gen = doEval('%AsyncGenerator%');
		if (gen && getProto) {
			value = getProto(gen.prototype);
		}
	}

	INTRINSICS[name] = value;

	return value;
};

var LEGACY_ALIASES = {
	__proto__: null,
	'%ArrayBufferPrototype%': ['ArrayBuffer', 'prototype'],
	'%ArrayPrototype%': ['Array', 'prototype'],
	'%ArrayProto_entries%': ['Array', 'prototype', 'entries'],
	'%ArrayProto_forEach%': ['Array', 'prototype', 'forEach'],
	'%ArrayProto_keys%': ['Array', 'prototype', 'keys'],
	'%ArrayProto_values%': ['Array', 'prototype', 'values'],
	'%AsyncFunctionPrototype%': ['AsyncFunction', 'prototype'],
	'%AsyncGenerator%': ['AsyncGeneratorFunction', 'prototype'],
	'%AsyncGeneratorPrototype%': ['AsyncGeneratorFunction', 'prototype', 'prototype'],
	'%BooleanPrototype%': ['Boolean', 'prototype'],
	'%DataViewPrototype%': ['DataView', 'prototype'],
	'%DatePrototype%': ['Date', 'prototype'],
	'%ErrorPrototype%': ['Error', 'prototype'],
	'%EvalErrorPrototype%': ['EvalError', 'prototype'],
	'%Float32ArrayPrototype%': ['Float32Array', 'prototype'],
	'%Float64ArrayPrototype%': ['Float64Array', 'prototype'],
	'%FunctionPrototype%': ['Function', 'prototype'],
	'%Generator%': ['GeneratorFunction', 'prototype'],
	'%GeneratorPrototype%': ['GeneratorFunction', 'prototype', 'prototype'],
	'%Int8ArrayPrototype%': ['Int8Array', 'prototype'],
	'%Int16ArrayPrototype%': ['Int16Array', 'prototype'],
	'%Int32ArrayPrototype%': ['Int32Array', 'prototype'],
	'%JSONParse%': ['JSON', 'parse'],
	'%JSONStringify%': ['JSON', 'stringify'],
	'%MapPrototype%': ['Map', 'prototype'],
	'%NumberPrototype%': ['Number', 'prototype'],
	'%ObjectPrototype%': ['Object', 'prototype'],
	'%ObjProto_toString%': ['Object', 'prototype', 'toString'],
	'%ObjProto_valueOf%': ['Object', 'prototype', 'valueOf'],
	'%PromisePrototype%': ['Promise', 'prototype'],
	'%PromiseProto_then%': ['Promise', 'prototype', 'then'],
	'%Promise_all%': ['Promise', 'all'],
	'%Promise_reject%': ['Promise', 'reject'],
	'%Promise_resolve%': ['Promise', 'resolve'],
	'%RangeErrorPrototype%': ['RangeError', 'prototype'],
	'%ReferenceErrorPrototype%': ['ReferenceError', 'prototype'],
	'%RegExpPrototype%': ['RegExp', 'prototype'],
	'%SetPrototype%': ['Set', 'prototype'],
	'%SharedArrayBufferPrototype%': ['SharedArrayBuffer', 'prototype'],
	'%StringPrototype%': ['String', 'prototype'],
	'%SymbolPrototype%': ['Symbol', 'prototype'],
	'%SyntaxErrorPrototype%': ['SyntaxError', 'prototype'],
	'%TypedArrayPrototype%': ['TypedArray', 'prototype'],
	'%TypeErrorPrototype%': ['TypeError', 'prototype'],
	'%Uint8ArrayPrototype%': ['Uint8Array', 'prototype'],
	'%Uint8ClampedArrayPrototype%': ['Uint8ClampedArray', 'prototype'],
	'%Uint16ArrayPrototype%': ['Uint16Array', 'prototype'],
	'%Uint32ArrayPrototype%': ['Uint32Array', 'prototype'],
	'%URIErrorPrototype%': ['URIError', 'prototype'],
	'%WeakMapPrototype%': ['WeakMap', 'prototype'],
	'%WeakSetPrototype%': ['WeakSet', 'prototype']
};

var bind = require('function-bind');
var hasOwn = require('hasown');
var $concat = bind.call($call, Array.prototype.concat);
var $spliceApply = bind.call($apply, Array.prototype.splice);
var $replace = bind.call($call, String.prototype.replace);
var $strSlice = bind.call($call, String.prototype.slice);
var $exec = bind.call($call, RegExp.prototype.exec);

/* adapted from https://github.com/lodash/lodash/blob/4.17.15/dist/lodash.js#L6735-L6744 */
var rePropName = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g;
var reEscapeChar = /\\(\\)?/g; /** Used to match backslashes in property paths. */
var stringToPath = function stringToPath(string) {
	var first = $strSlice(string, 0, 1);
	var last = $strSlice(string, -1);
	if (first === '%' && last !== '%') {
		throw new $SyntaxError('invalid intrinsic syntax, expected closing `%`');
	} else if (last === '%' && first !== '%') {
		throw new $SyntaxError('invalid intrinsic syntax, expected opening `%`');
	}
	var result = [];
	$replace(string, rePropName, function (match, number, quote, subString) {
		result[result.length] = quote ? $replace(subString, reEscapeChar, '$1') : number || match;
	});
	return result;
};
/* end adaptation */

var getBaseIntrinsic = function getBaseIntrinsic(name, allowMissing) {
	var intrinsicName = name;
	var alias;
	if (hasOwn(LEGACY_ALIASES, intrinsicName)) {
		alias = LEGACY_ALIASES[intrinsicName];
		intrinsicName = '%' + alias[0] + '%';
	}

	if (hasOwn(INTRINSICS, intrinsicName)) {
		var value = INTRINSICS[intrinsicName];
		if (value === needsEval) {
			value = doEval(intrinsicName);
		}
		if (typeof value === 'undefined' && !allowMissing) {
			throw new $TypeError('intrinsic ' + name + ' exists, but is not available. Please file an issue!');
		}

		return {
			alias: alias,
			name: intrinsicName,
			value: value
		};
	}

	throw new $SyntaxError('intrinsic ' + name + ' does not exist!');
};

module.exports = function GetIntrinsic(name, allowMissing) {
	if (typeof name !== 'string' || name.length === 0) {
		throw new $TypeError('intrinsic name must be a non-empty string');
	}
	if (arguments.length > 1 && typeof allowMissing !== 'boolean') {
		throw new $TypeError('"allowMissing" argument must be a boolean');
	}

	if ($exec(/^%?[^%]*%?$/, name) === null) {
		throw new $SyntaxError('`%` may not be present anywhere but at the beginning and end of the intrinsic name');
	}
	var parts = stringToPath(name);
	var intrinsicBaseName = parts.length > 0 ? parts[0] : '';

	var intrinsic = getBaseIntrinsic('%' + intrinsicBaseName + '%', allowMissing);
	var intrinsicRealName = intrinsic.name;
	var value = intrinsic.value;
	var skipFurtherCaching = false;

	var alias = intrinsic.alias;
	if (alias) {
		intrinsicBaseName = alias[0];
		$spliceApply(parts, $concat([0, 1], alias));
	}

	for (var i = 1, isOwn = true; i < parts.length; i += 1) {
		var part = parts[i];
		var first = $strSlice(part, 0, 1);
		var last = $strSlice(part, -1);
		if (
			(
				(first === '"' || first === "'" || first === '`')
				|| (last === '"' || last === "'" || last === '`')
			)
			&& first !== last
		) {
			throw new $SyntaxError('property names with quotes must have matching quotes');
		}
		if (part === 'constructor' || !isOwn) {
			skipFurtherCaching = true;
		}

		intrinsicBaseName += '.' + part;
		intrinsicRealName = '%' + intrinsicBaseName + '%';

		if (hasOwn(INTRINSICS, intrinsicRealName)) {
			value = INTRINSICS[intrinsicRealName];
		} else if (value != null) {
			if (!(part in value)) {
				if (!allowMissing) {
					throw new $TypeError('base intrinsic for ' + name + ' exists, but the property is not available.');
				}
				return void undefined;
			}
			if ($gOPD && (i + 1) >= parts.length) {
				var desc = $gOPD(value, part);
				isOwn = !!desc;

				// By convention, when a data property is converted to an accessor
				// property to emulate a data property that does not suffer from
				// the override mistake, that accessor's getter is marked with
				// an `originalValue` property. Here, when we detect this, we
				// uphold the illusion by pretending to see that original data
				// property, i.e., returning the value rather than the getter
				// itself.
				if (isOwn && 'get' in desc && !('originalValue' in desc.get)) {
					value = desc.get;
				} else {
					value = value[part];
				}
			} else {
				isOwn = hasOwn(value, part);
				value = value[part];
			}

			if (isOwn && !skipFurtherCaching) {
				INTRINSICS[intrinsicRealName] = value;
			}
		}
	}
	return value;
};

},{"call-bind-apply-helpers/functionApply":7,"call-bind-apply-helpers/functionCall":8,"dunder-proto/get":14,"es-define-property":15,"es-errors":17,"es-errors/eval":16,"es-errors/range":18,"es-errors/ref":19,"es-errors/syntax":20,"es-errors/type":21,"es-errors/uri":22,"es-object-atoms":23,"function-bind":26,"gopd":29,"has-symbols":31,"hasown":34,"math-intrinsics/abs":41,"math-intrinsics/floor":42,"math-intrinsics/max":43,"math-intrinsics/min":44,"math-intrinsics/pow":45}],28:[function(require,module,exports){
'use strict';

/** @type {import('./gOPD')} */
module.exports = Object.getOwnPropertyDescriptor;

},{}],29:[function(require,module,exports){
'use strict';

/** @type {import('.')} */
var $gOPD = require('./gOPD');

if ($gOPD) {
	try {
		$gOPD([], 'length');
	} catch (e) {
		// IE 8 has a broken gOPD
		$gOPD = null;
	}
}

module.exports = $gOPD;

},{"./gOPD":28}],30:[function(require,module,exports){
'use strict';

var $defineProperty = require('es-define-property');

var hasPropertyDescriptors = function hasPropertyDescriptors() {
	return !!$defineProperty;
};

hasPropertyDescriptors.hasArrayLengthDefineBug = function hasArrayLengthDefineBug() {
	// node v0.6 has a bug where array lengths can be Set but not Defined
	if (!$defineProperty) {
		return null;
	}
	try {
		return $defineProperty([], 'length', { value: 1 }).length !== 1;
	} catch (e) {
		// In Firefox 4-22, defining length on an array throws an exception.
		return true;
	}
};

module.exports = hasPropertyDescriptors;

},{"es-define-property":15}],31:[function(require,module,exports){
'use strict';

var origSymbol = typeof Symbol !== 'undefined' && Symbol;
var hasSymbolSham = require('./shams');

/** @type {import('.')} */
module.exports = function hasNativeSymbols() {
	if (typeof origSymbol !== 'function') { return false; }
	if (typeof Symbol !== 'function') { return false; }
	if (typeof origSymbol('foo') !== 'symbol') { return false; }
	if (typeof Symbol('bar') !== 'symbol') { return false; }

	return hasSymbolSham();
};

},{"./shams":32}],32:[function(require,module,exports){
'use strict';

/** @type {import('./shams')} */
/* eslint complexity: [2, 18], max-statements: [2, 33] */
module.exports = function hasSymbols() {
	if (typeof Symbol !== 'function' || typeof Object.getOwnPropertySymbols !== 'function') { return false; }
	if (typeof Symbol.iterator === 'symbol') { return true; }

	/** @type {{ [k in symbol]?: unknown }} */
	var obj = {};
	var sym = Symbol('test');
	var symObj = Object(sym);
	if (typeof sym === 'string') { return false; }

	if (Object.prototype.toString.call(sym) !== '[object Symbol]') { return false; }
	if (Object.prototype.toString.call(symObj) !== '[object Symbol]') { return false; }

	// temp disabled per https://github.com/ljharb/object.assign/issues/17
	// if (sym instanceof Symbol) { return false; }
	// temp disabled per https://github.com/WebReflection/get-own-property-symbols/issues/4
	// if (!(symObj instanceof Symbol)) { return false; }

	// if (typeof Symbol.prototype.toString !== 'function') { return false; }
	// if (String(sym) !== Symbol.prototype.toString.call(sym)) { return false; }

	var symVal = 42;
	obj[sym] = symVal;
	for (var _ in obj) { return false; } // eslint-disable-line no-restricted-syntax, no-unreachable-loop
	if (typeof Object.keys === 'function' && Object.keys(obj).length !== 0) { return false; }

	if (typeof Object.getOwnPropertyNames === 'function' && Object.getOwnPropertyNames(obj).length !== 0) { return false; }

	var syms = Object.getOwnPropertySymbols(obj);
	if (syms.length !== 1 || syms[0] !== sym) { return false; }

	if (!Object.prototype.propertyIsEnumerable.call(obj, sym)) { return false; }

	if (typeof Object.getOwnPropertyDescriptor === 'function') {
		// eslint-disable-next-line no-extra-parens
		var descriptor = /** @type {PropertyDescriptor} */ (Object.getOwnPropertyDescriptor(obj, sym));
		if (descriptor.value !== symVal || descriptor.enumerable !== true) { return false; }
	}

	return true;
};

},{}],33:[function(require,module,exports){
'use strict';

var hasSymbols = require('has-symbols/shams');

/** @type {import('.')} */
module.exports = function hasToStringTagShams() {
	return hasSymbols() && !!Symbol.toStringTag;
};

},{"has-symbols/shams":32}],34:[function(require,module,exports){
'use strict';

var call = Function.prototype.call;
var $hasOwn = Object.prototype.hasOwnProperty;
var bind = require('function-bind');

/** @type {import('.')} */
module.exports = bind.call(call, $hasOwn);

},{"function-bind":26}],35:[function(require,module,exports){
/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */
exports.read = function (buffer, offset, isLE, mLen, nBytes) {
  var e, m
  var eLen = (nBytes * 8) - mLen - 1
  var eMax = (1 << eLen) - 1
  var eBias = eMax >> 1
  var nBits = -7
  var i = isLE ? (nBytes - 1) : 0
  var d = isLE ? -1 : 1
  var s = buffer[offset + i]

  i += d

  e = s & ((1 << (-nBits)) - 1)
  s >>= (-nBits)
  nBits += eLen
  for (; nBits > 0; e = (e * 256) + buffer[offset + i], i += d, nBits -= 8) {}

  m = e & ((1 << (-nBits)) - 1)
  e >>= (-nBits)
  nBits += mLen
  for (; nBits > 0; m = (m * 256) + buffer[offset + i], i += d, nBits -= 8) {}

  if (e === 0) {
    e = 1 - eBias
  } else if (e === eMax) {
    return m ? NaN : ((s ? -1 : 1) * Infinity)
  } else {
    m = m + Math.pow(2, mLen)
    e = e - eBias
  }
  return (s ? -1 : 1) * m * Math.pow(2, e - mLen)
}

exports.write = function (buffer, value, offset, isLE, mLen, nBytes) {
  var e, m, c
  var eLen = (nBytes * 8) - mLen - 1
  var eMax = (1 << eLen) - 1
  var eBias = eMax >> 1
  var rt = (mLen === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0)
  var i = isLE ? 0 : (nBytes - 1)
  var d = isLE ? 1 : -1
  var s = value < 0 || (value === 0 && 1 / value < 0) ? 1 : 0

  value = Math.abs(value)

  if (isNaN(value) || value === Infinity) {
    m = isNaN(value) ? 1 : 0
    e = eMax
  } else {
    e = Math.floor(Math.log(value) / Math.LN2)
    if (value * (c = Math.pow(2, -e)) < 1) {
      e--
      c *= 2
    }
    if (e + eBias >= 1) {
      value += rt / c
    } else {
      value += rt * Math.pow(2, 1 - eBias)
    }
    if (value * c >= 2) {
      e++
      c /= 2
    }

    if (e + eBias >= eMax) {
      m = 0
      e = eMax
    } else if (e + eBias >= 1) {
      m = ((value * c) - 1) * Math.pow(2, mLen)
      e = e + eBias
    } else {
      m = value * Math.pow(2, eBias - 1) * Math.pow(2, mLen)
      e = 0
    }
  }

  for (; mLen >= 8; buffer[offset + i] = m & 0xff, i += d, m /= 256, mLen -= 8) {}

  e = (e << mLen) | m
  eLen += mLen
  for (; eLen > 0; buffer[offset + i] = e & 0xff, i += d, e /= 256, eLen -= 8) {}

  buffer[offset + i - d] |= s * 128
}

},{}],36:[function(require,module,exports){
if (typeof Object.create === 'function') {
  // implementation from standard node.js 'util' module
  module.exports = function inherits(ctor, superCtor) {
    if (superCtor) {
      ctor.super_ = superCtor
      ctor.prototype = Object.create(superCtor.prototype, {
        constructor: {
          value: ctor,
          enumerable: false,
          writable: true,
          configurable: true
        }
      })
    }
  };
} else {
  // old school shim for old browsers
  module.exports = function inherits(ctor, superCtor) {
    if (superCtor) {
      ctor.super_ = superCtor
      var TempCtor = function () {}
      TempCtor.prototype = superCtor.prototype
      ctor.prototype = new TempCtor()
      ctor.prototype.constructor = ctor
    }
  }
}

},{}],37:[function(require,module,exports){
'use strict';

var hasToStringTag = require('has-tostringtag/shams')();
var callBound = require('call-bound');

var $toString = callBound('Object.prototype.toString');

/** @type {import('.')} */
var isStandardArguments = function isArguments(value) {
	if (
		hasToStringTag
		&& value
		&& typeof value === 'object'
		&& Symbol.toStringTag in value
	) {
		return false;
	}
	return $toString(value) === '[object Arguments]';
};

/** @type {import('.')} */
var isLegacyArguments = function isArguments(value) {
	if (isStandardArguments(value)) {
		return true;
	}
	return value !== null
		&& typeof value === 'object'
		&& 'length' in value
		&& typeof value.length === 'number'
		&& value.length >= 0
		&& $toString(value) !== '[object Array]'
		&& 'callee' in value
		&& $toString(value.callee) === '[object Function]';
};

var supportsStandardArguments = (function () {
	return isStandardArguments(arguments);
}());

// @ts-expect-error TODO make this not error
isStandardArguments.isLegacyArguments = isLegacyArguments; // for tests

/** @type {import('.')} */
module.exports = supportsStandardArguments ? isStandardArguments : isLegacyArguments;

},{"call-bound":12,"has-tostringtag/shams":33}],38:[function(require,module,exports){
'use strict';

var fnToStr = Function.prototype.toString;
var reflectApply = typeof Reflect === 'object' && Reflect !== null && Reflect.apply;
var badArrayLike;
var isCallableMarker;
if (typeof reflectApply === 'function' && typeof Object.defineProperty === 'function') {
	try {
		badArrayLike = Object.defineProperty({}, 'length', {
			get: function () {
				throw isCallableMarker;
			}
		});
		isCallableMarker = {};
		// eslint-disable-next-line no-throw-literal
		reflectApply(function () { throw 42; }, null, badArrayLike);
	} catch (_) {
		if (_ !== isCallableMarker) {
			reflectApply = null;
		}
	}
} else {
	reflectApply = null;
}

var constructorRegex = /^\s*class\b/;
var isES6ClassFn = function isES6ClassFunction(value) {
	try {
		var fnStr = fnToStr.call(value);
		return constructorRegex.test(fnStr);
	} catch (e) {
		return false; // not a function
	}
};

var tryFunctionObject = function tryFunctionToStr(value) {
	try {
		if (isES6ClassFn(value)) { return false; }
		fnToStr.call(value);
		return true;
	} catch (e) {
		return false;
	}
};
var toStr = Object.prototype.toString;
var objectClass = '[object Object]';
var fnClass = '[object Function]';
var genClass = '[object GeneratorFunction]';
var ddaClass = '[object HTMLAllCollection]'; // IE 11
var ddaClass2 = '[object HTML document.all class]';
var ddaClass3 = '[object HTMLCollection]'; // IE 9-10
var hasToStringTag = typeof Symbol === 'function' && !!Symbol.toStringTag; // better: use `has-tostringtag`

var isIE68 = !(0 in [,]); // eslint-disable-line no-sparse-arrays, comma-spacing

var isDDA = function isDocumentDotAll() { return false; };
if (typeof document === 'object') {
	// Firefox 3 canonicalizes DDA to undefined when it's not accessed directly
	var all = document.all;
	if (toStr.call(all) === toStr.call(document.all)) {
		isDDA = function isDocumentDotAll(value) {
			/* globals document: false */
			// in IE 6-8, typeof document.all is "object" and it's truthy
			if ((isIE68 || !value) && (typeof value === 'undefined' || typeof value === 'object')) {
				try {
					var str = toStr.call(value);
					return (
						str === ddaClass
						|| str === ddaClass2
						|| str === ddaClass3 // opera 12.16
						|| str === objectClass // IE 6-8
					) && value('') == null; // eslint-disable-line eqeqeq
				} catch (e) { /**/ }
			}
			return false;
		};
	}
}

module.exports = reflectApply
	? function isCallable(value) {
		if (isDDA(value)) { return true; }
		if (!value) { return false; }
		if (typeof value !== 'function' && typeof value !== 'object') { return false; }
		try {
			reflectApply(value, null, badArrayLike);
		} catch (e) {
			if (e !== isCallableMarker) { return false; }
		}
		return !isES6ClassFn(value) && tryFunctionObject(value);
	}
	: function isCallable(value) {
		if (isDDA(value)) { return true; }
		if (!value) { return false; }
		if (typeof value !== 'function' && typeof value !== 'object') { return false; }
		if (hasToStringTag) { return tryFunctionObject(value); }
		if (isES6ClassFn(value)) { return false; }
		var strClass = toStr.call(value);
		if (strClass !== fnClass && strClass !== genClass && !(/^\[object HTML/).test(strClass)) { return false; }
		return tryFunctionObject(value);
	};

},{}],39:[function(require,module,exports){
'use strict';

var toStr = Object.prototype.toString;
var fnToStr = Function.prototype.toString;
var isFnRegex = /^\s*(?:function)?\*/;
var hasToStringTag = require('has-tostringtag/shams')();
var getProto = Object.getPrototypeOf;
var getGeneratorFunc = function () { // eslint-disable-line consistent-return
	if (!hasToStringTag) {
		return false;
	}
	try {
		return Function('return function*() {}')();
	} catch (e) {
	}
};
var GeneratorFunction;

module.exports = function isGeneratorFunction(fn) {
	if (typeof fn !== 'function') {
		return false;
	}
	if (isFnRegex.test(fnToStr.call(fn))) {
		return true;
	}
	if (!hasToStringTag) {
		var str = toStr.call(fn);
		return str === '[object GeneratorFunction]';
	}
	if (!getProto) {
		return false;
	}
	if (typeof GeneratorFunction === 'undefined') {
		var generatorFunc = getGeneratorFunc();
		GeneratorFunction = generatorFunc ? getProto(generatorFunc) : false;
	}
	return getProto(fn) === GeneratorFunction;
};

},{"has-tostringtag/shams":33}],40:[function(require,module,exports){
'use strict';

var whichTypedArray = require('which-typed-array');

/** @type {import('.')} */
module.exports = function isTypedArray(value) {
	return !!whichTypedArray(value);
};

},{"which-typed-array":52}],41:[function(require,module,exports){
'use strict';

/** @type {import('./abs')} */
module.exports = Math.abs;

},{}],42:[function(require,module,exports){
'use strict';

/** @type {import('./floor')} */
module.exports = Math.floor;

},{}],43:[function(require,module,exports){
'use strict';

/** @type {import('./max')} */
module.exports = Math.max;

},{}],44:[function(require,module,exports){
'use strict';

/** @type {import('./min')} */
module.exports = Math.min;

},{}],45:[function(require,module,exports){
'use strict';

/** @type {import('./pow')} */
module.exports = Math.pow;

},{}],46:[function(require,module,exports){
'use strict';

/** @type {import('.')} */
module.exports = [
	'Float32Array',
	'Float64Array',
	'Int8Array',
	'Int16Array',
	'Int32Array',
	'Uint8Array',
	'Uint8ClampedArray',
	'Uint16Array',
	'Uint32Array',
	'BigInt64Array',
	'BigUint64Array'
];

},{}],47:[function(require,module,exports){
// shim for using process in browser
var process = module.exports = {};

// cached from whatever global is present so that test runners that stub it
// don't break things.  But we need to wrap it in a try catch in case it is
// wrapped in strict mode code which doesn't define any globals.  It's inside a
// function because try/catches deoptimize in certain engines.

var cachedSetTimeout;
var cachedClearTimeout;

function defaultSetTimout() {
    throw new Error('setTimeout has not been defined');
}
function defaultClearTimeout () {
    throw new Error('clearTimeout has not been defined');
}
(function () {
    try {
        if (typeof setTimeout === 'function') {
            cachedSetTimeout = setTimeout;
        } else {
            cachedSetTimeout = defaultSetTimout;
        }
    } catch (e) {
        cachedSetTimeout = defaultSetTimout;
    }
    try {
        if (typeof clearTimeout === 'function') {
            cachedClearTimeout = clearTimeout;
        } else {
            cachedClearTimeout = defaultClearTimeout;
        }
    } catch (e) {
        cachedClearTimeout = defaultClearTimeout;
    }
} ())
function runTimeout(fun) {
    if (cachedSetTimeout === setTimeout) {
        //normal enviroments in sane situations
        return setTimeout(fun, 0);
    }
    // if setTimeout wasn't available but was latter defined
    if ((cachedSetTimeout === defaultSetTimout || !cachedSetTimeout) && setTimeout) {
        cachedSetTimeout = setTimeout;
        return setTimeout(fun, 0);
    }
    try {
        // when when somebody has screwed with setTimeout but no I.E. maddness
        return cachedSetTimeout(fun, 0);
    } catch(e){
        try {
            // When we are in I.E. but the script has been evaled so I.E. doesn't trust the global object when called normally
            return cachedSetTimeout.call(null, fun, 0);
        } catch(e){
            // same as above but when it's a version of I.E. that must have the global object for 'this', hopfully our context correct otherwise it will throw a global error
            return cachedSetTimeout.call(this, fun, 0);
        }
    }


}
function runClearTimeout(marker) {
    if (cachedClearTimeout === clearTimeout) {
        //normal enviroments in sane situations
        return clearTimeout(marker);
    }
    // if clearTimeout wasn't available but was latter defined
    if ((cachedClearTimeout === defaultClearTimeout || !cachedClearTimeout) && clearTimeout) {
        cachedClearTimeout = clearTimeout;
        return clearTimeout(marker);
    }
    try {
        // when when somebody has screwed with setTimeout but no I.E. maddness
        return cachedClearTimeout(marker);
    } catch (e){
        try {
            // When we are in I.E. but the script has been evaled so I.E. doesn't  trust the global object when called normally
            return cachedClearTimeout.call(null, marker);
        } catch (e){
            // same as above but when it's a version of I.E. that must have the global object for 'this', hopfully our context correct otherwise it will throw a global error.
            // Some versions of I.E. have different rules for clearTimeout vs setTimeout
            return cachedClearTimeout.call(this, marker);
        }
    }



}
var queue = [];
var draining = false;
var currentQueue;
var queueIndex = -1;

function cleanUpNextTick() {
    if (!draining || !currentQueue) {
        return;
    }
    draining = false;
    if (currentQueue.length) {
        queue = currentQueue.concat(queue);
    } else {
        queueIndex = -1;
    }
    if (queue.length) {
        drainQueue();
    }
}

function drainQueue() {
    if (draining) {
        return;
    }
    var timeout = runTimeout(cleanUpNextTick);
    draining = true;

    var len = queue.length;
    while(len) {
        currentQueue = queue;
        queue = [];
        while (++queueIndex < len) {
            if (currentQueue) {
                currentQueue[queueIndex].run();
            }
        }
        queueIndex = -1;
        len = queue.length;
    }
    currentQueue = null;
    draining = false;
    runClearTimeout(timeout);
}

process.nextTick = function (fun) {
    var args = new Array(arguments.length - 1);
    if (arguments.length > 1) {
        for (var i = 1; i < arguments.length; i++) {
            args[i - 1] = arguments[i];
        }
    }
    queue.push(new Item(fun, args));
    if (queue.length === 1 && !draining) {
        runTimeout(drainQueue);
    }
};

// v8 likes predictible objects
function Item(fun, array) {
    this.fun = fun;
    this.array = array;
}
Item.prototype.run = function () {
    this.fun.apply(null, this.array);
};
process.title = 'browser';
process.browser = true;
process.env = {};
process.argv = [];
process.version = ''; // empty string to avoid regexp issues
process.versions = {};

function noop() {}

process.on = noop;
process.addListener = noop;
process.once = noop;
process.off = noop;
process.removeListener = noop;
process.removeAllListeners = noop;
process.emit = noop;
process.prependListener = noop;
process.prependOnceListener = noop;

process.listeners = function (name) { return [] }

process.binding = function (name) {
    throw new Error('process.binding is not supported');
};

process.cwd = function () { return '/' };
process.chdir = function (dir) {
    throw new Error('process.chdir is not supported');
};
process.umask = function() { return 0; };

},{}],48:[function(require,module,exports){
'use strict';

var GetIntrinsic = require('get-intrinsic');
var define = require('define-data-property');
var hasDescriptors = require('has-property-descriptors')();
var gOPD = require('gopd');

var $TypeError = require('es-errors/type');
var $floor = GetIntrinsic('%Math.floor%');

/** @type {import('.')} */
module.exports = function setFunctionLength(fn, length) {
	if (typeof fn !== 'function') {
		throw new $TypeError('`fn` is not a function');
	}
	if (typeof length !== 'number' || length < 0 || length > 0xFFFFFFFF || $floor(length) !== length) {
		throw new $TypeError('`length` must be a positive 32-bit integer');
	}

	var loose = arguments.length > 2 && !!arguments[2];

	var functionLengthIsConfigurable = true;
	var functionLengthIsWritable = true;
	if ('length' in fn && gOPD) {
		var desc = gOPD(fn, 'length');
		if (desc && !desc.configurable) {
			functionLengthIsConfigurable = false;
		}
		if (desc && !desc.writable) {
			functionLengthIsWritable = false;
		}
	}

	if (functionLengthIsConfigurable || functionLengthIsWritable || !loose) {
		if (hasDescriptors) {
			define(/** @type {Parameters<define>[0]} */ (fn), 'length', length, true, true);
		} else {
			define(/** @type {Parameters<define>[0]} */ (fn), 'length', length);
		}
	}
	return fn;
};

},{"define-data-property":13,"es-errors/type":21,"get-intrinsic":27,"gopd":29,"has-property-descriptors":30}],49:[function(require,module,exports){
module.exports = function isBuffer(arg) {
  return arg && typeof arg === 'object'
    && typeof arg.copy === 'function'
    && typeof arg.fill === 'function'
    && typeof arg.readUInt8 === 'function';
}
},{}],50:[function(require,module,exports){
// Currently in sync with Node.js lib/internal/util/types.js
// https://github.com/nodejs/node/commit/112cc7c27551254aa2b17098fb774867f05ed0d9

'use strict';

var isArgumentsObject = require('is-arguments');
var isGeneratorFunction = require('is-generator-function');
var whichTypedArray = require('which-typed-array');
var isTypedArray = require('is-typed-array');

function uncurryThis(f) {
  return f.call.bind(f);
}

var BigIntSupported = typeof BigInt !== 'undefined';
var SymbolSupported = typeof Symbol !== 'undefined';

var ObjectToString = uncurryThis(Object.prototype.toString);

var numberValue = uncurryThis(Number.prototype.valueOf);
var stringValue = uncurryThis(String.prototype.valueOf);
var booleanValue = uncurryThis(Boolean.prototype.valueOf);

if (BigIntSupported) {
  var bigIntValue = uncurryThis(BigInt.prototype.valueOf);
}

if (SymbolSupported) {
  var symbolValue = uncurryThis(Symbol.prototype.valueOf);
}

function checkBoxedPrimitive(value, prototypeValueOf) {
  if (typeof value !== 'object') {
    return false;
  }
  try {
    prototypeValueOf(value);
    return true;
  } catch(e) {
    return false;
  }
}

exports.isArgumentsObject = isArgumentsObject;
exports.isGeneratorFunction = isGeneratorFunction;
exports.isTypedArray = isTypedArray;

// Taken from here and modified for better browser support
// https://github.com/sindresorhus/p-is-promise/blob/cda35a513bda03f977ad5cde3a079d237e82d7ef/index.js
function isPromise(input) {
	return (
		(
			typeof Promise !== 'undefined' &&
			input instanceof Promise
		) ||
		(
			input !== null &&
			typeof input === 'object' &&
			typeof input.then === 'function' &&
			typeof input.catch === 'function'
		)
	);
}
exports.isPromise = isPromise;

function isArrayBufferView(value) {
  if (typeof ArrayBuffer !== 'undefined' && ArrayBuffer.isView) {
    return ArrayBuffer.isView(value);
  }

  return (
    isTypedArray(value) ||
    isDataView(value)
  );
}
exports.isArrayBufferView = isArrayBufferView;


function isUint8Array(value) {
  return whichTypedArray(value) === 'Uint8Array';
}
exports.isUint8Array = isUint8Array;

function isUint8ClampedArray(value) {
  return whichTypedArray(value) === 'Uint8ClampedArray';
}
exports.isUint8ClampedArray = isUint8ClampedArray;

function isUint16Array(value) {
  return whichTypedArray(value) === 'Uint16Array';
}
exports.isUint16Array = isUint16Array;

function isUint32Array(value) {
  return whichTypedArray(value) === 'Uint32Array';
}
exports.isUint32Array = isUint32Array;

function isInt8Array(value) {
  return whichTypedArray(value) === 'Int8Array';
}
exports.isInt8Array = isInt8Array;

function isInt16Array(value) {
  return whichTypedArray(value) === 'Int16Array';
}
exports.isInt16Array = isInt16Array;

function isInt32Array(value) {
  return whichTypedArray(value) === 'Int32Array';
}
exports.isInt32Array = isInt32Array;

function isFloat32Array(value) {
  return whichTypedArray(value) === 'Float32Array';
}
exports.isFloat32Array = isFloat32Array;

function isFloat64Array(value) {
  return whichTypedArray(value) === 'Float64Array';
}
exports.isFloat64Array = isFloat64Array;

function isBigInt64Array(value) {
  return whichTypedArray(value) === 'BigInt64Array';
}
exports.isBigInt64Array = isBigInt64Array;

function isBigUint64Array(value) {
  return whichTypedArray(value) === 'BigUint64Array';
}
exports.isBigUint64Array = isBigUint64Array;

function isMapToString(value) {
  return ObjectToString(value) === '[object Map]';
}
isMapToString.working = (
  typeof Map !== 'undefined' &&
  isMapToString(new Map())
);

function isMap(value) {
  if (typeof Map === 'undefined') {
    return false;
  }

  return isMapToString.working
    ? isMapToString(value)
    : value instanceof Map;
}
exports.isMap = isMap;

function isSetToString(value) {
  return ObjectToString(value) === '[object Set]';
}
isSetToString.working = (
  typeof Set !== 'undefined' &&
  isSetToString(new Set())
);
function isSet(value) {
  if (typeof Set === 'undefined') {
    return false;
  }

  return isSetToString.working
    ? isSetToString(value)
    : value instanceof Set;
}
exports.isSet = isSet;

function isWeakMapToString(value) {
  return ObjectToString(value) === '[object WeakMap]';
}
isWeakMapToString.working = (
  typeof WeakMap !== 'undefined' &&
  isWeakMapToString(new WeakMap())
);
function isWeakMap(value) {
  if (typeof WeakMap === 'undefined') {
    return false;
  }

  return isWeakMapToString.working
    ? isWeakMapToString(value)
    : value instanceof WeakMap;
}
exports.isWeakMap = isWeakMap;

function isWeakSetToString(value) {
  return ObjectToString(value) === '[object WeakSet]';
}
isWeakSetToString.working = (
  typeof WeakSet !== 'undefined' &&
  isWeakSetToString(new WeakSet())
);
function isWeakSet(value) {
  return isWeakSetToString(value);
}
exports.isWeakSet = isWeakSet;

function isArrayBufferToString(value) {
  return ObjectToString(value) === '[object ArrayBuffer]';
}
isArrayBufferToString.working = (
  typeof ArrayBuffer !== 'undefined' &&
  isArrayBufferToString(new ArrayBuffer())
);
function isArrayBuffer(value) {
  if (typeof ArrayBuffer === 'undefined') {
    return false;
  }

  return isArrayBufferToString.working
    ? isArrayBufferToString(value)
    : value instanceof ArrayBuffer;
}
exports.isArrayBuffer = isArrayBuffer;

function isDataViewToString(value) {
  return ObjectToString(value) === '[object DataView]';
}
isDataViewToString.working = (
  typeof ArrayBuffer !== 'undefined' &&
  typeof DataView !== 'undefined' &&
  isDataViewToString(new DataView(new ArrayBuffer(1), 0, 1))
);
function isDataView(value) {
  if (typeof DataView === 'undefined') {
    return false;
  }

  return isDataViewToString.working
    ? isDataViewToString(value)
    : value instanceof DataView;
}
exports.isDataView = isDataView;

// Store a copy of SharedArrayBuffer in case it's deleted elsewhere
var SharedArrayBufferCopy = typeof SharedArrayBuffer !== 'undefined' ? SharedArrayBuffer : undefined;
function isSharedArrayBufferToString(value) {
  return ObjectToString(value) === '[object SharedArrayBuffer]';
}
function isSharedArrayBuffer(value) {
  if (typeof SharedArrayBufferCopy === 'undefined') {
    return false;
  }

  if (typeof isSharedArrayBufferToString.working === 'undefined') {
    isSharedArrayBufferToString.working = isSharedArrayBufferToString(new SharedArrayBufferCopy());
  }

  return isSharedArrayBufferToString.working
    ? isSharedArrayBufferToString(value)
    : value instanceof SharedArrayBufferCopy;
}
exports.isSharedArrayBuffer = isSharedArrayBuffer;

function isAsyncFunction(value) {
  return ObjectToString(value) === '[object AsyncFunction]';
}
exports.isAsyncFunction = isAsyncFunction;

function isMapIterator(value) {
  return ObjectToString(value) === '[object Map Iterator]';
}
exports.isMapIterator = isMapIterator;

function isSetIterator(value) {
  return ObjectToString(value) === '[object Set Iterator]';
}
exports.isSetIterator = isSetIterator;

function isGeneratorObject(value) {
  return ObjectToString(value) === '[object Generator]';
}
exports.isGeneratorObject = isGeneratorObject;

function isWebAssemblyCompiledModule(value) {
  return ObjectToString(value) === '[object WebAssembly.Module]';
}
exports.isWebAssemblyCompiledModule = isWebAssemblyCompiledModule;

function isNumberObject(value) {
  return checkBoxedPrimitive(value, numberValue);
}
exports.isNumberObject = isNumberObject;

function isStringObject(value) {
  return checkBoxedPrimitive(value, stringValue);
}
exports.isStringObject = isStringObject;

function isBooleanObject(value) {
  return checkBoxedPrimitive(value, booleanValue);
}
exports.isBooleanObject = isBooleanObject;

function isBigIntObject(value) {
  return BigIntSupported && checkBoxedPrimitive(value, bigIntValue);
}
exports.isBigIntObject = isBigIntObject;

function isSymbolObject(value) {
  return SymbolSupported && checkBoxedPrimitive(value, symbolValue);
}
exports.isSymbolObject = isSymbolObject;

function isBoxedPrimitive(value) {
  return (
    isNumberObject(value) ||
    isStringObject(value) ||
    isBooleanObject(value) ||
    isBigIntObject(value) ||
    isSymbolObject(value)
  );
}
exports.isBoxedPrimitive = isBoxedPrimitive;

function isAnyArrayBuffer(value) {
  return typeof Uint8Array !== 'undefined' && (
    isArrayBuffer(value) ||
    isSharedArrayBuffer(value)
  );
}
exports.isAnyArrayBuffer = isAnyArrayBuffer;

['isProxy', 'isExternal', 'isModuleNamespaceObject'].forEach(function(method) {
  Object.defineProperty(exports, method, {
    enumerable: false,
    value: function() {
      throw new Error(method + ' is not supported in userland');
    }
  });
});

},{"is-arguments":37,"is-generator-function":39,"is-typed-array":40,"which-typed-array":52}],51:[function(require,module,exports){
(function (process){(function (){
// Copyright Joyent, Inc. and other Node contributors.
//
// Permission is hereby granted, free of charge, to any person obtaining a
// copy of this software and associated documentation files (the
// "Software"), to deal in the Software without restriction, including
// without limitation the rights to use, copy, modify, merge, publish,
// distribute, sublicense, and/or sell copies of the Software, and to permit
// persons to whom the Software is furnished to do so, subject to the
// following conditions:
//
// The above copyright notice and this permission notice shall be included
// in all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
// OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
// NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
// DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
// OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
// USE OR OTHER DEALINGS IN THE SOFTWARE.

var getOwnPropertyDescriptors = Object.getOwnPropertyDescriptors ||
  function getOwnPropertyDescriptors(obj) {
    var keys = Object.keys(obj);
    var descriptors = {};
    for (var i = 0; i < keys.length; i++) {
      descriptors[keys[i]] = Object.getOwnPropertyDescriptor(obj, keys[i]);
    }
    return descriptors;
  };

var formatRegExp = /%[sdj%]/g;
exports.format = function(f) {
  if (!isString(f)) {
    var objects = [];
    for (var i = 0; i < arguments.length; i++) {
      objects.push(inspect(arguments[i]));
    }
    return objects.join(' ');
  }

  var i = 1;
  var args = arguments;
  var len = args.length;
  var str = String(f).replace(formatRegExp, function(x) {
    if (x === '%%') return '%';
    if (i >= len) return x;
    switch (x) {
      case '%s': return String(args[i++]);
      case '%d': return Number(args[i++]);
      case '%j':
        try {
          return JSON.stringify(args[i++]);
        } catch (_) {
          return '[Circular]';
        }
      default:
        return x;
    }
  });
  for (var x = args[i]; i < len; x = args[++i]) {
    if (isNull(x) || !isObject(x)) {
      str += ' ' + x;
    } else {
      str += ' ' + inspect(x);
    }
  }
  return str;
};


// Mark that a method should not be used.
// Returns a modified function which warns once by default.
// If --no-deprecation is set, then it is a no-op.
exports.deprecate = function(fn, msg) {
  if (typeof process !== 'undefined' && process.noDeprecation === true) {
    return fn;
  }

  // Allow for deprecating things in the process of starting up.
  if (typeof process === 'undefined') {
    return function() {
      return exports.deprecate(fn, msg).apply(this, arguments);
    };
  }

  var warned = false;
  function deprecated() {
    if (!warned) {
      if (process.throwDeprecation) {
        throw new Error(msg);
      } else if (process.traceDeprecation) {
        console.trace(msg);
      } else {
        console.error(msg);
      }
      warned = true;
    }
    return fn.apply(this, arguments);
  }

  return deprecated;
};


var debugs = {};
var debugEnvRegex = /^$/;

if (process.env.NODE_DEBUG) {
  var debugEnv = process.env.NODE_DEBUG;
  debugEnv = debugEnv.replace(/[|\\{}()[\]^$+?.]/g, '\\$&')
    .replace(/\*/g, '.*')
    .replace(/,/g, '$|^')
    .toUpperCase();
  debugEnvRegex = new RegExp('^' + debugEnv + '$', 'i');
}
exports.debuglog = function(set) {
  set = set.toUpperCase();
  if (!debugs[set]) {
    if (debugEnvRegex.test(set)) {
      var pid = process.pid;
      debugs[set] = function() {
        var msg = exports.format.apply(exports, arguments);
        console.error('%s %d: %s', set, pid, msg);
      };
    } else {
      debugs[set] = function() {};
    }
  }
  return debugs[set];
};


/**
 * Echos the value of a value. Trys to print the value out
 * in the best way possible given the different types.
 *
 * @param {Object} obj The object to print out.
 * @param {Object} opts Optional options object that alters the output.
 */
/* legacy: obj, showHidden, depth, colors*/
function inspect(obj, opts) {
  // default options
  var ctx = {
    seen: [],
    stylize: stylizeNoColor
  };
  // legacy...
  if (arguments.length >= 3) ctx.depth = arguments[2];
  if (arguments.length >= 4) ctx.colors = arguments[3];
  if (isBoolean(opts)) {
    // legacy...
    ctx.showHidden = opts;
  } else if (opts) {
    // got an "options" object
    exports._extend(ctx, opts);
  }
  // set default options
  if (isUndefined(ctx.showHidden)) ctx.showHidden = false;
  if (isUndefined(ctx.depth)) ctx.depth = 2;
  if (isUndefined(ctx.colors)) ctx.colors = false;
  if (isUndefined(ctx.customInspect)) ctx.customInspect = true;
  if (ctx.colors) ctx.stylize = stylizeWithColor;
  return formatValue(ctx, obj, ctx.depth);
}
exports.inspect = inspect;


// http://en.wikipedia.org/wiki/ANSI_escape_code#graphics
inspect.colors = {
  'bold' : [1, 22],
  'italic' : [3, 23],
  'underline' : [4, 24],
  'inverse' : [7, 27],
  'white' : [37, 39],
  'grey' : [90, 39],
  'black' : [30, 39],
  'blue' : [34, 39],
  'cyan' : [36, 39],
  'green' : [32, 39],
  'magenta' : [35, 39],
  'red' : [31, 39],
  'yellow' : [33, 39]
};

// Don't use 'blue' not visible on cmd.exe
inspect.styles = {
  'special': 'cyan',
  'number': 'yellow',
  'boolean': 'yellow',
  'undefined': 'grey',
  'null': 'bold',
  'string': 'green',
  'date': 'magenta',
  // "name": intentionally not styling
  'regexp': 'red'
};


function stylizeWithColor(str, styleType) {
  var style = inspect.styles[styleType];

  if (style) {
    return '\u001b[' + inspect.colors[style][0] + 'm' + str +
           '\u001b[' + inspect.colors[style][1] + 'm';
  } else {
    return str;
  }
}


function stylizeNoColor(str, styleType) {
  return str;
}


function arrayToHash(array) {
  var hash = {};

  array.forEach(function(val, idx) {
    hash[val] = true;
  });

  return hash;
}


function formatValue(ctx, value, recurseTimes) {
  // Provide a hook for user-specified inspect functions.
  // Check that value is an object with an inspect function on it
  if (ctx.customInspect &&
      value &&
      isFunction(value.inspect) &&
      // Filter out the util module, it's inspect function is special
      value.inspect !== exports.inspect &&
      // Also filter out any prototype objects using the circular check.
      !(value.constructor && value.constructor.prototype === value)) {
    var ret = value.inspect(recurseTimes, ctx);
    if (!isString(ret)) {
      ret = formatValue(ctx, ret, recurseTimes);
    }
    return ret;
  }

  // Primitive types cannot have properties
  var primitive = formatPrimitive(ctx, value);
  if (primitive) {
    return primitive;
  }

  // Look up the keys of the object.
  var keys = Object.keys(value);
  var visibleKeys = arrayToHash(keys);

  if (ctx.showHidden) {
    keys = Object.getOwnPropertyNames(value);
  }

  // IE doesn't make error fields non-enumerable
  // http://msdn.microsoft.com/en-us/library/ie/dww52sbt(v=vs.94).aspx
  if (isError(value)
      && (keys.indexOf('message') >= 0 || keys.indexOf('description') >= 0)) {
    return formatError(value);
  }

  // Some type of object without properties can be shortcutted.
  if (keys.length === 0) {
    if (isFunction(value)) {
      var name = value.name ? ': ' + value.name : '';
      return ctx.stylize('[Function' + name + ']', 'special');
    }
    if (isRegExp(value)) {
      return ctx.stylize(RegExp.prototype.toString.call(value), 'regexp');
    }
    if (isDate(value)) {
      return ctx.stylize(Date.prototype.toString.call(value), 'date');
    }
    if (isError(value)) {
      return formatError(value);
    }
  }

  var base = '', array = false, braces = ['{', '}'];

  // Make Array say that they are Array
  if (isArray(value)) {
    array = true;
    braces = ['[', ']'];
  }

  // Make functions say that they are functions
  if (isFunction(value)) {
    var n = value.name ? ': ' + value.name : '';
    base = ' [Function' + n + ']';
  }

  // Make RegExps say that they are RegExps
  if (isRegExp(value)) {
    base = ' ' + RegExp.prototype.toString.call(value);
  }

  // Make dates with properties first say the date
  if (isDate(value)) {
    base = ' ' + Date.prototype.toUTCString.call(value);
  }

  // Make error with message first say the error
  if (isError(value)) {
    base = ' ' + formatError(value);
  }

  if (keys.length === 0 && (!array || value.length == 0)) {
    return braces[0] + base + braces[1];
  }

  if (recurseTimes < 0) {
    if (isRegExp(value)) {
      return ctx.stylize(RegExp.prototype.toString.call(value), 'regexp');
    } else {
      return ctx.stylize('[Object]', 'special');
    }
  }

  ctx.seen.push(value);

  var output;
  if (array) {
    output = formatArray(ctx, value, recurseTimes, visibleKeys, keys);
  } else {
    output = keys.map(function(key) {
      return formatProperty(ctx, value, recurseTimes, visibleKeys, key, array);
    });
  }

  ctx.seen.pop();

  return reduceToSingleString(output, base, braces);
}


function formatPrimitive(ctx, value) {
  if (isUndefined(value))
    return ctx.stylize('undefined', 'undefined');
  if (isString(value)) {
    var simple = '\'' + JSON.stringify(value).replace(/^"|"$/g, '')
                                             .replace(/'/g, "\\'")
                                             .replace(/\\"/g, '"') + '\'';
    return ctx.stylize(simple, 'string');
  }
  if (isNumber(value))
    return ctx.stylize('' + value, 'number');
  if (isBoolean(value))
    return ctx.stylize('' + value, 'boolean');
  // For some reason typeof null is "object", so special case here.
  if (isNull(value))
    return ctx.stylize('null', 'null');
}


function formatError(value) {
  return '[' + Error.prototype.toString.call(value) + ']';
}


function formatArray(ctx, value, recurseTimes, visibleKeys, keys) {
  var output = [];
  for (var i = 0, l = value.length; i < l; ++i) {
    if (hasOwnProperty(value, String(i))) {
      output.push(formatProperty(ctx, value, recurseTimes, visibleKeys,
          String(i), true));
    } else {
      output.push('');
    }
  }
  keys.forEach(function(key) {
    if (!key.match(/^\d+$/)) {
      output.push(formatProperty(ctx, value, recurseTimes, visibleKeys,
          key, true));
    }
  });
  return output;
}


function formatProperty(ctx, value, recurseTimes, visibleKeys, key, array) {
  var name, str, desc;
  desc = Object.getOwnPropertyDescriptor(value, key) || { value: value[key] };
  if (desc.get) {
    if (desc.set) {
      str = ctx.stylize('[Getter/Setter]', 'special');
    } else {
      str = ctx.stylize('[Getter]', 'special');
    }
  } else {
    if (desc.set) {
      str = ctx.stylize('[Setter]', 'special');
    }
  }
  if (!hasOwnProperty(visibleKeys, key)) {
    name = '[' + key + ']';
  }
  if (!str) {
    if (ctx.seen.indexOf(desc.value) < 0) {
      if (isNull(recurseTimes)) {
        str = formatValue(ctx, desc.value, null);
      } else {
        str = formatValue(ctx, desc.value, recurseTimes - 1);
      }
      if (str.indexOf('\n') > -1) {
        if (array) {
          str = str.split('\n').map(function(line) {
            return '  ' + line;
          }).join('\n').slice(2);
        } else {
          str = '\n' + str.split('\n').map(function(line) {
            return '   ' + line;
          }).join('\n');
        }
      }
    } else {
      str = ctx.stylize('[Circular]', 'special');
    }
  }
  if (isUndefined(name)) {
    if (array && key.match(/^\d+$/)) {
      return str;
    }
    name = JSON.stringify('' + key);
    if (name.match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/)) {
      name = name.slice(1, -1);
      name = ctx.stylize(name, 'name');
    } else {
      name = name.replace(/'/g, "\\'")
                 .replace(/\\"/g, '"')
                 .replace(/(^"|"$)/g, "'");
      name = ctx.stylize(name, 'string');
    }
  }

  return name + ': ' + str;
}


function reduceToSingleString(output, base, braces) {
  var numLinesEst = 0;
  var length = output.reduce(function(prev, cur) {
    numLinesEst++;
    if (cur.indexOf('\n') >= 0) numLinesEst++;
    return prev + cur.replace(/\u001b\[\d\d?m/g, '').length + 1;
  }, 0);

  if (length > 60) {
    return braces[0] +
           (base === '' ? '' : base + '\n ') +
           ' ' +
           output.join(',\n  ') +
           ' ' +
           braces[1];
  }

  return braces[0] + base + ' ' + output.join(', ') + ' ' + braces[1];
}


// NOTE: These type checking functions intentionally don't use `instanceof`
// because it is fragile and can be easily faked with `Object.create()`.
exports.types = require('./support/types');

function isArray(ar) {
  return Array.isArray(ar);
}
exports.isArray = isArray;

function isBoolean(arg) {
  return typeof arg === 'boolean';
}
exports.isBoolean = isBoolean;

function isNull(arg) {
  return arg === null;
}
exports.isNull = isNull;

function isNullOrUndefined(arg) {
  return arg == null;
}
exports.isNullOrUndefined = isNullOrUndefined;

function isNumber(arg) {
  return typeof arg === 'number';
}
exports.isNumber = isNumber;

function isString(arg) {
  return typeof arg === 'string';
}
exports.isString = isString;

function isSymbol(arg) {
  return typeof arg === 'symbol';
}
exports.isSymbol = isSymbol;

function isUndefined(arg) {
  return arg === void 0;
}
exports.isUndefined = isUndefined;

function isRegExp(re) {
  return isObject(re) && objectToString(re) === '[object RegExp]';
}
exports.isRegExp = isRegExp;
exports.types.isRegExp = isRegExp;

function isObject(arg) {
  return typeof arg === 'object' && arg !== null;
}
exports.isObject = isObject;

function isDate(d) {
  return isObject(d) && objectToString(d) === '[object Date]';
}
exports.isDate = isDate;
exports.types.isDate = isDate;

function isError(e) {
  return isObject(e) &&
      (objectToString(e) === '[object Error]' || e instanceof Error);
}
exports.isError = isError;
exports.types.isNativeError = isError;

function isFunction(arg) {
  return typeof arg === 'function';
}
exports.isFunction = isFunction;

function isPrimitive(arg) {
  return arg === null ||
         typeof arg === 'boolean' ||
         typeof arg === 'number' ||
         typeof arg === 'string' ||
         typeof arg === 'symbol' ||  // ES6 symbol
         typeof arg === 'undefined';
}
exports.isPrimitive = isPrimitive;

exports.isBuffer = require('./support/isBuffer');

function objectToString(o) {
  return Object.prototype.toString.call(o);
}


function pad(n) {
  return n < 10 ? '0' + n.toString(10) : n.toString(10);
}


var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep',
              'Oct', 'Nov', 'Dec'];

// 26 Feb 16:19:34
function timestamp() {
  var d = new Date();
  var time = [pad(d.getHours()),
              pad(d.getMinutes()),
              pad(d.getSeconds())].join(':');
  return [d.getDate(), months[d.getMonth()], time].join(' ');
}


// log is just a thin wrapper to console.log that prepends a timestamp
exports.log = function() {
  console.log('%s - %s', timestamp(), exports.format.apply(exports, arguments));
};


/**
 * Inherit the prototype methods from one constructor into another.
 *
 * The Function.prototype.inherits from lang.js rewritten as a standalone
 * function (not on Function.prototype). NOTE: If this file is to be loaded
 * during bootstrapping this function needs to be rewritten using some native
 * functions as prototype setup using normal JavaScript does not work as
 * expected during bootstrapping (see mirror.js in r114903).
 *
 * @param {function} ctor Constructor function which needs to inherit the
 *     prototype.
 * @param {function} superCtor Constructor function to inherit prototype from.
 */
exports.inherits = require('inherits');

exports._extend = function(origin, add) {
  // Don't do anything if add isn't an object
  if (!add || !isObject(add)) return origin;

  var keys = Object.keys(add);
  var i = keys.length;
  while (i--) {
    origin[keys[i]] = add[keys[i]];
  }
  return origin;
};

function hasOwnProperty(obj, prop) {
  return Object.prototype.hasOwnProperty.call(obj, prop);
}

var kCustomPromisifiedSymbol = typeof Symbol !== 'undefined' ? Symbol('util.promisify.custom') : undefined;

exports.promisify = function promisify(original) {
  if (typeof original !== 'function')
    throw new TypeError('The "original" argument must be of type Function');

  if (kCustomPromisifiedSymbol && original[kCustomPromisifiedSymbol]) {
    var fn = original[kCustomPromisifiedSymbol];
    if (typeof fn !== 'function') {
      throw new TypeError('The "util.promisify.custom" argument must be of type Function');
    }
    Object.defineProperty(fn, kCustomPromisifiedSymbol, {
      value: fn, enumerable: false, writable: false, configurable: true
    });
    return fn;
  }

  function fn() {
    var promiseResolve, promiseReject;
    var promise = new Promise(function (resolve, reject) {
      promiseResolve = resolve;
      promiseReject = reject;
    });

    var args = [];
    for (var i = 0; i < arguments.length; i++) {
      args.push(arguments[i]);
    }
    args.push(function (err, value) {
      if (err) {
        promiseReject(err);
      } else {
        promiseResolve(value);
      }
    });

    try {
      original.apply(this, args);
    } catch (err) {
      promiseReject(err);
    }

    return promise;
  }

  Object.setPrototypeOf(fn, Object.getPrototypeOf(original));

  if (kCustomPromisifiedSymbol) Object.defineProperty(fn, kCustomPromisifiedSymbol, {
    value: fn, enumerable: false, writable: false, configurable: true
  });
  return Object.defineProperties(
    fn,
    getOwnPropertyDescriptors(original)
  );
}

exports.promisify.custom = kCustomPromisifiedSymbol

function callbackifyOnRejected(reason, cb) {
  // `!reason` guard inspired by bluebird (Ref: https://goo.gl/t5IS6M).
  // Because `null` is a special error value in callbacks which means "no error
  // occurred", we error-wrap so the callback consumer can distinguish between
  // "the promise rejected with null" or "the promise fulfilled with undefined".
  if (!reason) {
    var newReason = new Error('Promise was rejected with a falsy value');
    newReason.reason = reason;
    reason = newReason;
  }
  return cb(reason);
}

function callbackify(original) {
  if (typeof original !== 'function') {
    throw new TypeError('The "original" argument must be of type Function');
  }

  // We DO NOT return the promise as it gives the user a false sense that
  // the promise is actually somehow related to the callback's execution
  // and that the callback throwing will reject the promise.
  function callbackified() {
    var args = [];
    for (var i = 0; i < arguments.length; i++) {
      args.push(arguments[i]);
    }

    var maybeCb = args.pop();
    if (typeof maybeCb !== 'function') {
      throw new TypeError('The last argument must be of type Function');
    }
    var self = this;
    var cb = function() {
      return maybeCb.apply(self, arguments);
    };
    // In true node style we process the callback on `nextTick` with all the
    // implications (stack, `uncaughtException`, `async_hooks`)
    original.apply(this, args)
      .then(function(ret) { process.nextTick(cb.bind(null, null, ret)) },
            function(rej) { process.nextTick(callbackifyOnRejected.bind(null, rej, cb)) });
  }

  Object.setPrototypeOf(callbackified, Object.getPrototypeOf(original));
  Object.defineProperties(callbackified,
                          getOwnPropertyDescriptors(original));
  return callbackified;
}
exports.callbackify = callbackify;

}).call(this)}).call(this,require('_process'))

},{"./support/isBuffer":49,"./support/types":50,"_process":47,"inherits":36}],52:[function(require,module,exports){
(function (global){(function (){
'use strict';

var forEach = require('for-each');
var availableTypedArrays = require('available-typed-arrays');
var callBind = require('call-bind');
var callBound = require('call-bound');
var gOPD = require('gopd');

/** @type {(O: object) => string} */
var $toString = callBound('Object.prototype.toString');
var hasToStringTag = require('has-tostringtag/shams')();

var g = typeof globalThis === 'undefined' ? global : globalThis;
var typedArrays = availableTypedArrays();

var $slice = callBound('String.prototype.slice');
var getPrototypeOf = Object.getPrototypeOf; // require('getprototypeof');

/** @type {<T = unknown>(array: readonly T[], value: unknown) => number} */
var $indexOf = callBound('Array.prototype.indexOf', true) || function indexOf(array, value) {
	for (var i = 0; i < array.length; i += 1) {
		if (array[i] === value) {
			return i;
		}
	}
	return -1;
};

/** @typedef {(receiver: import('.').TypedArray) => string | typeof Uint8Array.prototype.slice.call | typeof Uint8Array.prototype.set.call} Getter */
/** @type {{ [k in `\$${import('.').TypedArrayName}`]?: Getter } & { __proto__: null }} */
var cache = { __proto__: null };
if (hasToStringTag && gOPD && getPrototypeOf) {
	forEach(typedArrays, function (typedArray) {
		var arr = new g[typedArray]();
		if (Symbol.toStringTag in arr) {
			var proto = getPrototypeOf(arr);
			// @ts-expect-error TS won't narrow inside a closure
			var descriptor = gOPD(proto, Symbol.toStringTag);
			if (!descriptor) {
				var superProto = getPrototypeOf(proto);
				// @ts-expect-error TS won't narrow inside a closure
				descriptor = gOPD(superProto, Symbol.toStringTag);
			}
			// @ts-expect-error TODO: fix
			cache['$' + typedArray] = callBind(descriptor.get);
		}
	});
} else {
	forEach(typedArrays, function (typedArray) {
		var arr = new g[typedArray]();
		var fn = arr.slice || arr.set;
		if (fn) {
			// @ts-expect-error TODO: fix
			cache['$' + typedArray] = callBind(fn);
		}
	});
}

/** @type {(value: object) => false | import('.').TypedArrayName} */
var tryTypedArrays = function tryAllTypedArrays(value) {
	/** @type {ReturnType<typeof tryAllTypedArrays>} */ var found = false;
	forEach(
		// eslint-disable-next-line no-extra-parens
		/** @type {Record<`\$${TypedArrayName}`, Getter>} */ /** @type {any} */ (cache),
		/** @type {(getter: Getter, name: `\$${import('.').TypedArrayName}`) => void} */
		function (getter, typedArray) {
			if (!found) {
				try {
				// @ts-expect-error TODO: fix
					if ('$' + getter(value) === typedArray) {
						found = $slice(typedArray, 1);
					}
				} catch (e) { /**/ }
			}
		}
	);
	return found;
};

/** @type {(value: object) => false | import('.').TypedArrayName} */
var trySlices = function tryAllSlices(value) {
	/** @type {ReturnType<typeof tryAllSlices>} */ var found = false;
	forEach(
		// eslint-disable-next-line no-extra-parens
		/** @type {Record<`\$${TypedArrayName}`, Getter>} */ /** @type {any} */ (cache),
		/** @type {(getter: typeof cache, name: `\$${import('.').TypedArrayName}`) => void} */ function (getter, name) {
			if (!found) {
				try {
					// @ts-expect-error TODO: fix
					getter(value);
					found = $slice(name, 1);
				} catch (e) { /**/ }
			}
		}
	);
	return found;
};

/** @type {import('.')} */
module.exports = function whichTypedArray(value) {
	if (!value || typeof value !== 'object') { return false; }
	if (!hasToStringTag) {
		/** @type {string} */
		var tag = $slice($toString(value), 8, -1);
		if ($indexOf(typedArrays, tag) > -1) {
			return tag;
		}
		if (tag !== 'Object') {
			return false;
		}
		// node < 0.6 hits here on real Typed Arrays
		return trySlices(value);
	}
	if (!gOPD) { return null; } // unknown engine
	return tryTypedArrays(value);
};

}).call(this)}).call(this,typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})

},{"available-typed-arrays":2,"call-bind":11,"call-bound":12,"for-each":24,"gopd":29,"has-tostringtag/shams":33}]},{},[1])(1)
});
//# sourceMappingURL=browserify-bundle.js.map
