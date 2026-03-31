import { M as MaxNorm, U as UnitNorm, N as NonNeg, b as MinMaxNorm, Z as Zeros, O as Ones, C as Constant, R as RandomUniform, e as RandomNormal, T as TruncatedNormal, I as Identity, V as VarianceScaling, G as GlorotUniform, f as GlorotNormal, H as HeNormal, h as HeUniform, L as LeCunNormal, i as LeCunUniform, j as Orthogonal, k as binaryAccuracy$1, l as binaryCrossentropy$1, s as sparseCategoricalAccuracy$1, m as categoricalAccuracy$1, n as categoricalCrossentropy$1, p as precision$1, r as recall$1, o as cosineProximity$1, q as meanAbsoluteError$1, t as meanAbsolutePercentageError$1, u as meanSquaredError$1, v as r2Score$1, w as modelFromJSON, x as L1L2, y as l1$1, z as l2$1, B as BaseCallback, A as LayersModel, D as NotImplementedError, E as resolveScalarsInLogs, F as Dataset, J as assert, K as LazyIterator, P as env, Q as sizeFromShape, S as tensor, W as tensor1d, X as tensor2d, Y as fromPixels, _ as tidy, $ as expandDims, a0 as cast, a1 as image, a2 as reshape, a3 as OneToManyIterator, a4 as fetch, a5 as iteratorFromFunction, a6 as datasetFromIteratorFn, a7 as array, a8 as zip, a9 as version$5, aa as version$7 } from "./index-CVK3xdga.js";
import { eA, eB, eC, ap, aq, ar, as, eD, eE, eF, eG, eH, eI, eJ, eK, eL, eN, eM, eO, eQ, eR, eP, eS, eT, eU, eV, eX, eW, hp, eY, eZ, e_, e$, f0, f1, f2, f3, f4, f5, f6, f7, f8, f9, fc, fa, fb, hq, aP, fd, fe, ff, fg, fh, fi, fj, fl, fk, fm, aM, fo, fp, fq, aL, fs, fr, ft, fu, fv, fw, fx, fy, fz, fA, hj, fB, hm, hn, hK, fD, fC, fE, fF, hr, fH, fG, fI, hs, fJ, fK, fL, aO, fY, fZ, hB, fM, fN, fO, fP, fQ, fR, fW, fS, fT, fU, fV, fX, hD, hI, f_, f$, g1, g3, g4, g2, g5, g0, g6, g7, g8, g9, ga, at, gb, gc, gd, gf, gg, gh, ge, dW, gj, gi, au, av, gk, gl, gm, gn, go, gp, aw, hz, gq, gr, gs, gt, aB, gu, fn, gv, aE, gw, gC, gx, gA, gB, gy, gz, gD, hk, gE, gF, ax, gG, gI, gJ, gK, hA, gP, gO, gM, gN, gL, gV, gQ, gT, gW, gX, gY, gZ, g_, gU, gR, h0, g$, h1, hi, h2, h3, h4, h5, h6, gS, ht, h7, h8, ay, az, gH, h9, ha, hb, hc, hd, he, hf, hg, aA, hh, hl, aX, aY, aZ, a_, a$, b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, ba, eq, ah, bb, bd, be, bf, bg, bc, bh, bi, dX, bj, bk, ai, ab, bl, bm, bn, bo, bp, bq, br, bs, bt, bu, bv, bw, bx, by, bz, ez, bA, bB, e5, bC, bD, aF, bE, eb, bF, bG, an, bH, bI, ea, eg, ec, bJ, bK, bL, e3, bM, bN, e9, e8, e4, ed, bO, bP, bQ, bR, bS, bT, bU, dn, bV, en, eo, bW, bX, hH, aT, bY, e2, al, el, et, es, eu, hF, aG, aH, bZ, b_, dp, b$, e6, hu, ac, dq, c0, c1, c2, eh, ao, ho, c3, c4, c5, aQ, c6, hv, c7, c8, c9, ca, cb, cc, cd, ce, cf, cg, aR, ch, ci, ad, cj, ck, cl, cm, cn, co, ee, cp, cq, cr, cs, ct, hw, cu, d_, cv, cw, cx, cy, aN, dZ, cz, cA, cB, cC, dV, cD, cE, cF, cG, cH, cI, cJ, cK, cL, cM, cN, ef, cO, cP, cQ, cR, cS, cT, cU, cV, cW, cX, ek, cY, cZ, ep, hx, ew, ev, c_, c$, em, d0, d1, d2, d3, d4, dr, d5, d6, d7, d$, am, e0, d8, d9, hy, ae, ej, er, hJ, da, hC, db, dc, aU, dd, de, df, dg, dh, di, dj, ak, dk, dl, dm, aV, e1, aS, ds, dt, du, dv, dw, dx, dy, dz, aW, dA, dB, aC, dC, dD, dE, dF, dG, dH, dI, aj, af, dJ, ei, dK, e7, dY, dL, dM, ey, ex, dN, dO, aD, dP, ag, aI, aJ, dQ, aK, hE, hG, dR, dS, dT, dU } from "./index-CVK3xdga.js";
import { G, d, l, a, r } from "./graph_model-BIovISZ6.js";
import { v as version$4 } from "./version-DgfxW62d.js";
import { version_webgl as version$6 } from "./index-CMPMe6Id.js";
/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */
function maxNorm(args) {
  return new MaxNorm(args);
}
function unitNorm(args) {
  return new UnitNorm(args);
}
function nonNeg() {
  return new NonNeg();
}
function minMaxNorm(config) {
  return new MinMaxNorm(config);
}
const exports_constraints = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  maxNorm,
  minMaxNorm,
  nonNeg,
  unitNorm
}, Symbol.toStringTag, { value: "Module" }));
/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */
function zeros() {
  return new Zeros();
}
function ones() {
  return new Ones();
}
function constant(args) {
  return new Constant(args);
}
function randomUniform(args) {
  return new RandomUniform(args);
}
function randomNormal(args) {
  return new RandomNormal(args);
}
function truncatedNormal(args) {
  return new TruncatedNormal(args);
}
function identity(args) {
  return new Identity(args);
}
function varianceScaling(config) {
  return new VarianceScaling(config);
}
function glorotUniform(args) {
  return new GlorotUniform(args);
}
function glorotNormal(args) {
  return new GlorotNormal(args);
}
function heNormal(args) {
  return new HeNormal(args);
}
function heUniform(args) {
  return new HeUniform(args);
}
function leCunNormal(args) {
  return new LeCunNormal(args);
}
function leCunUniform(args) {
  return new LeCunUniform(args);
}
function orthogonal(args) {
  return new Orthogonal(args);
}
const exports_initializers = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  constant,
  glorotNormal,
  glorotUniform,
  heNormal,
  heUniform,
  identity,
  leCunNormal,
  leCunUniform,
  ones,
  orthogonal,
  randomNormal,
  randomUniform,
  truncatedNormal,
  varianceScaling,
  zeros
}, Symbol.toStringTag, { value: "Module" }));
function binaryAccuracy(yTrue, yPred) {
  return binaryAccuracy$1(yTrue, yPred);
}
function binaryCrossentropy(yTrue, yPred) {
  return binaryCrossentropy$1(yTrue, yPred);
}
function sparseCategoricalAccuracy(yTrue, yPred) {
  return sparseCategoricalAccuracy$1(yTrue, yPred);
}
function categoricalAccuracy(yTrue, yPred) {
  return categoricalAccuracy$1(yTrue, yPred);
}
function categoricalCrossentropy(yTrue, yPred) {
  return categoricalCrossentropy$1(yTrue, yPred);
}
function precision(yTrue, yPred) {
  return precision$1(yTrue, yPred);
}
function recall(yTrue, yPred) {
  return recall$1(yTrue, yPred);
}
function cosineProximity(yTrue, yPred) {
  return cosineProximity$1(yTrue, yPred);
}
function meanAbsoluteError(yTrue, yPred) {
  return meanAbsoluteError$1(yTrue, yPred);
}
function meanAbsolutePercentageError(yTrue, yPred) {
  return meanAbsolutePercentageError$1(yTrue, yPred);
}
function MAPE(yTrue, yPred) {
  return meanAbsolutePercentageError$1(yTrue, yPred);
}
function mape(yTrue, yPred) {
  return meanAbsolutePercentageError$1(yTrue, yPred);
}
function meanSquaredError(yTrue, yPred) {
  return meanSquaredError$1(yTrue, yPred);
}
function MSE(yTrue, yPred) {
  return meanSquaredError$1(yTrue, yPred);
}
function mse(yTrue, yPred) {
  return meanSquaredError$1(yTrue, yPred);
}
function r2Score(yTrue, yPred) {
  return r2Score$1(yTrue, yPred);
}
const exports_metrics = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  MAPE,
  MSE,
  binaryAccuracy,
  binaryCrossentropy,
  categoricalAccuracy,
  categoricalCrossentropy,
  cosineProximity,
  mape,
  meanAbsoluteError,
  meanAbsolutePercentageError,
  meanSquaredError,
  mse,
  precision,
  r2Score,
  recall,
  sparseCategoricalAccuracy
}, Symbol.toStringTag, { value: "Module" }));
/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */
const exports_models = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  modelFromJSON
}, Symbol.toStringTag, { value: "Module" }));
/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */
function l1l2(config) {
  return new L1L2(config);
}
function l1(config) {
  return l1$1(config);
}
function l2(config) {
  return l2$1(config);
}
const exports_regularizers = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  l1,
  l1l2,
  l2
}, Symbol.toStringTag, { value: "Module" }));
/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */
class Callback extends BaseCallback {
  constructor() {
    super(...arguments);
    this.model = null;
  }
  setModel(model) {
    if (!(model instanceof LayersModel)) {
      throw new Error("model must be a LayersModel, not some other Container");
    }
    this.model = model;
  }
}
function less(currVal, prevVal) {
  return currVal < prevVal;
}
function greater(currVal, prevVal) {
  return currVal > prevVal;
}
class EarlyStopping extends Callback {
  constructor(args) {
    super();
    if (args == null) {
      args = {};
    }
    if (args.restoreBestWeights) {
      throw new NotImplementedError("restoreBestWeights = True is not implemented in EarlyStopping yet.");
    }
    this.monitor = args.monitor || "val_loss";
    this.minDelta = Math.abs(args.minDelta || 0);
    this.patience = args.patience || 0;
    this.verbose = args.verbose || 0;
    this.mode = args.mode || "auto";
    this.baseline = args.baseline;
    if (["auto", "min", "max"].indexOf(this.mode) === -1) {
      console.warn(`EarlyStopping mode '${this.mode}' is invalid. Falling back to mode 'auto'.`);
      this.mode = "auto";
    }
    if (this.mode === "min") {
      this.monitorFunc = less;
    } else if (this.mode === "max") {
      this.monitorFunc = greater;
    } else {
      if (this.monitor.indexOf("acc") !== -1) {
        this.monitorFunc = greater;
      } else {
        this.monitorFunc = less;
      }
    }
    if (this.monitorFunc === less) {
      this.minDelta *= -1;
    }
  }
  async onTrainBegin(logs) {
    this.wait = 0;
    this.stoppedEpoch = 0;
    if (this.baseline != null) {
      this.best = this.baseline;
    } else {
      this.best = this.monitorFunc === less ? Infinity : -Infinity;
    }
  }
  async onEpochEnd(epoch, logs) {
    await resolveScalarsInLogs(logs);
    const current = this.getMonitorValue(logs);
    if (current == null) {
      return;
    }
    if (this.monitorFunc(current - this.minDelta, this.best)) {
      this.best = current;
      this.wait = 0;
    } else {
      this.wait++;
      if (this.wait >= this.patience) {
        this.stoppedEpoch = epoch;
        this.model.stopTraining = true;
      }
    }
  }
  async onTrainEnd(logs) {
    if (this.stoppedEpoch > 0 && this.verbose) {
      console.log(`Epoch ${this.stoppedEpoch}: early stopping.`);
    }
  }
  getMonitorValue(logs) {
    if (logs == null) {
      logs = {};
    }
    const monitorValue = logs[this.monitor];
    if (monitorValue == null) {
      console.warn(`Metric for EarlyStopping ${this.monitor} is not available. Available metrics are: ${Object.keys(logs)}`);
    }
    return monitorValue;
  }
}
function earlyStopping(args) {
  return new EarlyStopping(args);
}
const callbacks = { earlyStopping };
/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * =============================================================================
 */
class TextLineDataset extends Dataset {
  /**
   * Create a `TextLineDataset`.
   *
   * @param input A `DataSource` providing a chunked, UTF8-encoded byte stream.
   */
  constructor(input) {
    super();
    this.input = input;
  }
  async iterator() {
    const inputIterator = await this.input.iterator();
    const utf8Iterator = inputIterator.decodeUTF8();
    const lineIterator = utf8Iterator.split("\n").map((line) => {
      if (line.endsWith("\r")) {
        line = line.slice(0, -1);
      }
      return line;
    });
    return lineIterator;
  }
}
/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * =============================================================================
 */
const CODE_QUOTE = '"';
const STATE_OUT = Symbol("out");
const STATE_FIELD = Symbol("field");
const STATE_QUOTE = Symbol("quote");
const STATE_QUOTE_AFTER_QUOTE = Symbol("quoteafterquote");
const STATE_WITHIN_QUOTE_IN_QUOTE = Symbol("quoteinquote");
class CSVDataset extends Dataset {
  /**
   * Returns column names of the csv dataset. If `configuredColumnsOnly` is
   * true, return column names in `columnConfigs`. If `configuredColumnsOnly` is
   * false and `columnNames` is provided, `columnNames`. If
   * `configuredColumnsOnly` is false and `columnNames` is not provided, return
   * all column names parsed from the csv file. For example usage please go to
   * `tf.data.csv`.
   *
   * @doc {heading: 'Data', subheading: 'Classes'}
   */
  async columnNames() {
    if (!this.columnNamesValidated) {
      await this.setColumnNames();
    }
    return this.configuredColumnsOnly ? Object.keys(this.columnConfigs) : this.fullColumnNames;
  }
  /* 1) If `columnNames` is provided as string[], use this string[] as output
   * keys in corresponding order. The length must match the number of inferred
   * columns if `hasHeader` is true .
   * 2) If `columnNames` is not provided, parse header line as `columnNames` if
   * hasHeader is true. If `hasHeader` is false, throw an error.
   * 3) If `columnConfigs` is provided, all the keys in `columnConfigs` must
   * exist in parsed `columnNames`.
   */
  async setColumnNames() {
    const columnNamesFromFile = await this.maybeReadHeaderLine();
    if (!this.fullColumnNames && !columnNamesFromFile) {
      throw new Error("Column names must be provided if there is no header line.");
    } else if (this.fullColumnNames && columnNamesFromFile) {
      assert(columnNamesFromFile.length === this.fullColumnNames.length, () => "The length of provided columnNames (" + this.fullColumnNames.length.toString() + ") does not match the length of the header line read from file (" + columnNamesFromFile.length.toString() + ").");
    }
    if (!this.fullColumnNames) {
      this.fullColumnNames = columnNamesFromFile;
    }
    const counts = this.fullColumnNames.reduce((countAcc, name) => {
      countAcc[name] = countAcc[name] + 1 || 1;
      return countAcc;
    }, {});
    const duplicateNames = Object.keys(counts).filter((name) => counts[name] > 1);
    assert(duplicateNames.length === 0, () => "Duplicate column names found: " + duplicateNames.toString());
    if (this.columnConfigs) {
      for (const key of Object.keys(this.columnConfigs)) {
        const index2 = this.fullColumnNames.indexOf(key);
        if (index2 === -1) {
          throw new Error('The key "' + key + '" provided in columnConfigs does not match any of the column names (' + this.fullColumnNames.toString() + ").");
        }
      }
    }
    this.columnNamesValidated = true;
  }
  async maybeReadHeaderLine() {
    if (this.hasHeader) {
      const iter = await this.base.iterator();
      const firstElement = await iter.next();
      if (firstElement.done) {
        throw new Error("No data was found for CSV parsing.");
      }
      const firstLine = firstElement.value;
      const headers = this.parseRow(firstLine, false);
      return headers;
    } else {
      return null;
    }
  }
  /**
   * Create a `CSVDataset`.
   *
   * @param input A `DataSource` providing a chunked, UTF8-encoded byte stream.
   * @param csvConfig (Optional) A CSVConfig object that contains configurations
   *     of reading and decoding from CSV file(s).
   *
   *     hasHeader: (Optional) A boolean value that indicates whether the first
   *     row of provided CSV file is a header line with column names, and should
   *     not be included in the data. Defaults to `true`.
   *
   *     columnNames: (Optional) A list of strings that corresponds to
   *     the CSV column names, in order. If provided, it ignores the column
   *     names inferred from the header row. If not provided, infers the column
   *     names from the first row of the records. If hasHeader is false and
   *     columnNames is not provided, this method throws an error.
   *
   *     columnConfigs: (Optional) A dictionary whose key is column names, value
   *     is an object stating if this column is required, column's data type,
   *     default value, and if this column is label. If provided, keys must
   *     correspond to names provided in columnNames or inferred from the file
   *     header lines. If isLabel is true any column, returns an array of two
   *     items: the first item is a dict of features key/value pairs, the second
   *     item is a dict of labels key/value pairs. If no feature is marked as
   *     label, returns a dict of features only.
   *
   *     configuredColumnsOnly (Optional) If true, only columns provided in
   *     columnConfigs will be parsed and provided during iteration.
   *
   *     delimiter (Optional) The string used to parse each line of the input
   *     file. Defaults to `,`.
   */
  constructor(input, csvConfig) {
    super();
    this.input = input;
    this.hasHeader = true;
    this.fullColumnNames = null;
    this.columnNamesValidated = false;
    this.columnConfigs = null;
    this.configuredColumnsOnly = false;
    this.delimiter = ",";
    this.delimWhitespace = false;
    this.base = new TextLineDataset(input);
    if (!csvConfig) {
      csvConfig = {};
    }
    this.hasHeader = csvConfig.hasHeader === false ? false : true;
    this.fullColumnNames = csvConfig.columnNames;
    this.columnConfigs = csvConfig.columnConfigs;
    this.configuredColumnsOnly = csvConfig.configuredColumnsOnly;
    if (csvConfig.delimWhitespace) {
      assert(csvConfig.delimiter == null, () => "Delimiter should not be provided when delimWhitespace is true.");
      this.delimWhitespace = true;
      this.delimiter = " ";
    } else {
      this.delimiter = csvConfig.delimiter ? csvConfig.delimiter : ",";
    }
  }
  async iterator() {
    if (!this.columnNamesValidated) {
      await this.setColumnNames();
    }
    let lines = await this.base.iterator();
    if (this.hasHeader) {
      lines = lines.skip(1);
    }
    return lines.map((x) => this.makeDataElement(x));
  }
  makeDataElement(line) {
    const values = this.parseRow(line);
    const features = {};
    const labels = {};
    for (let i = 0; i < this.fullColumnNames.length; i++) {
      const key = this.fullColumnNames[i];
      const config = this.columnConfigs ? this.columnConfigs[key] : null;
      if (this.configuredColumnsOnly && !config) {
        continue;
      } else {
        const value = values[i];
        let parsedValue = null;
        if (value === "") {
          if (config && config.default !== void 0) {
            parsedValue = config.default;
          } else if (config && (config.required || config.isLabel)) {
            throw new Error(`Required column ${key} is empty in this line: ${line}`);
          } else {
            parsedValue = void 0;
          }
        } else {
          const valueAsNum = Number(value);
          if (isNaN(valueAsNum)) {
            if (config && config.dtype === "bool") {
              parsedValue = this.getBoolean(value);
            } else {
              parsedValue = value;
            }
          } else if (!config || !config.dtype) {
            parsedValue = valueAsNum;
          } else {
            switch (config.dtype) {
              case "float32":
                parsedValue = valueAsNum;
                break;
              case "int32":
                parsedValue = Math.floor(valueAsNum);
                break;
              case "bool":
                parsedValue = this.getBoolean(value);
                break;
              default:
                parsedValue = valueAsNum;
            }
          }
        }
        config && config.isLabel ? labels[key] = parsedValue : features[key] = parsedValue;
      }
    }
    if (Object.keys(labels).length === 0) {
      return features;
    } else {
      return { xs: features, ys: labels };
    }
  }
  getBoolean(value) {
    if (value === "1" || value.toLowerCase() === "true") {
      return 1;
    } else {
      return 0;
    }
  }
  // adapted from https://beta.observablehq.com/@mbostock/streaming-csv
  parseRow(line, validateElementCount = true) {
    const result = [];
    let readOffset = 0;
    const readLength = line.length;
    let currentState = STATE_OUT;
    for (let i = 0; i < readLength; i++) {
      switch (currentState) {
        case STATE_OUT:
          switch (line.charAt(i)) {
            case CODE_QUOTE:
              readOffset = i + 1;
              currentState = STATE_QUOTE;
              break;
            case this.delimiter:
              readOffset = i + 1;
              if (this.delimiter === " " && this.delimWhitespace) {
                break;
              }
              result.push("");
              currentState = STATE_OUT;
              break;
            default:
              currentState = STATE_FIELD;
              readOffset = i;
              break;
          }
          break;
        case STATE_FIELD:
          switch (line.charAt(i)) {
            case this.delimiter:
              result.push(line.substring(readOffset, i));
              currentState = STATE_OUT;
              readOffset = i + 1;
              break;
          }
          break;
        case STATE_QUOTE:
          switch (line.charAt(i)) {
            case CODE_QUOTE:
              currentState = STATE_QUOTE_AFTER_QUOTE;
              break;
          }
          break;
        case STATE_QUOTE_AFTER_QUOTE:
          switch (line.charAt(i)) {
            case this.delimiter:
              result.push(line.substring(readOffset, i - 1));
              currentState = STATE_OUT;
              readOffset = i + 1;
              break;
            case CODE_QUOTE:
              currentState = STATE_QUOTE;
              break;
            default:
              currentState = STATE_WITHIN_QUOTE_IN_QUOTE;
              break;
          }
          break;
        case STATE_WITHIN_QUOTE_IN_QUOTE:
          switch (line.charAt(i)) {
            case CODE_QUOTE:
              currentState = STATE_QUOTE;
              break;
          }
          break;
      }
    }
    if (currentState === STATE_QUOTE_AFTER_QUOTE) {
      result.push(line.substring(readOffset, readLength - 1));
    } else {
      result.push(line.substring(readOffset));
    }
    if (validateElementCount && result.length !== this.fullColumnNames.length) {
      throw new Error(`Invalid row in csv file. Should have ${this.fullColumnNames.length} elements in a row, but got ${result}`);
    }
    return result;
  }
}
/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * =============================================================================
 */
class MicrophoneIterator extends LazyIterator {
  constructor(microphoneConfig) {
    super();
    this.microphoneConfig = microphoneConfig;
    this.isClosed = false;
    this.fftSize = microphoneConfig.fftSize || 1024;
    const fftSizeLog2 = Math.log2(this.fftSize);
    if (this.fftSize < 0 || fftSizeLog2 < 4 || fftSizeLog2 > 14 || !Number.isInteger(fftSizeLog2)) {
      throw new Error(`Invalid fftSize: it must be a power of 2 between 2 to 4 and 2 to 14, but got ${this.fftSize}`);
    }
    this.numFrames = microphoneConfig.numFramesPerSpectrogram || 43;
    this.sampleRateHz = microphoneConfig.sampleRateHz;
    this.columnTruncateLength = microphoneConfig.columnTruncateLength || this.fftSize;
    this.audioTrackConstraints = microphoneConfig.audioTrackConstraints;
    this.smoothingTimeConstant = microphoneConfig.smoothingTimeConstant || 0;
    this.includeSpectrogram = microphoneConfig.includeSpectrogram === false ? false : true;
    this.includeWaveform = microphoneConfig.includeWaveform === true ? true : false;
    if (!this.includeSpectrogram && !this.includeWaveform) {
      throw new Error("Both includeSpectrogram and includeWaveform are false. At least one type of data should be returned.");
    }
  }
  summary() {
    return `microphone`;
  }
  // Construct a MicrophoneIterator and start the audio stream.
  static async create(microphoneConfig = {}) {
    if (!env().get("IS_BROWSER")) {
      throw new Error("microphone API is only supported in browser environment.");
    }
    const microphoneIterator = new MicrophoneIterator(microphoneConfig);
    await microphoneIterator.start();
    return microphoneIterator;
  }
  // Start the audio stream and FFT.
  async start() {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: this.audioTrackConstraints == null ? true : this.audioTrackConstraints,
        video: false
      });
    } catch (e) {
      throw new Error(`Error thrown while initializing video stream: ${e.message}`);
    }
    if (!this.stream) {
      throw new Error("Could not obtain audio from microphone.");
    }
    const ctxConstructor = (
      // tslint:disable-next-line:no-any
      window.AudioContext || window.webkitAudioContext
    );
    this.audioContext = new ctxConstructor();
    if (!this.sampleRateHz) {
      this.sampleRateHz = this.audioContext.sampleRate;
    } else if (this.audioContext.sampleRate !== this.sampleRateHz) {
      throw new Error(`Mismatch in sampling rate: Expected: ${this.sampleRateHz}; Actual: ${this.audioContext.sampleRate}`);
    }
    const streamSource = this.audioContext.createMediaStreamSource(this.stream);
    this.analyser = this.audioContext.createAnalyser();
    this.analyser.fftSize = this.fftSize * 2;
    this.analyser.smoothingTimeConstant = this.smoothingTimeConstant;
    streamSource.connect(this.analyser);
    this.freqData = new Float32Array(this.fftSize);
    this.timeData = new Float32Array(this.fftSize);
    return;
  }
  async next() {
    if (this.isClosed) {
      return { value: null, done: true };
    }
    let spectrogramTensor;
    let waveformTensor;
    const audioDataQueue = await this.getAudioData();
    if (this.includeSpectrogram) {
      const freqData = this.flattenQueue(audioDataQueue.freqDataQueue);
      spectrogramTensor = this.getTensorFromAudioDataArray(freqData, [this.numFrames, this.columnTruncateLength, 1]);
    }
    if (this.includeWaveform) {
      const timeData = this.flattenQueue(audioDataQueue.timeDataQueue);
      waveformTensor = this.getTensorFromAudioDataArray(timeData, [this.numFrames * this.fftSize, 1]);
    }
    return {
      value: { "spectrogram": spectrogramTensor, "waveform": waveformTensor },
      done: false
    };
  }
  // Capture one result from the audio stream, and extract the value from
  // iterator.next() result.
  async capture() {
    return (await this.next()).value;
  }
  async getAudioData() {
    const freqDataQueue = [];
    const timeDataQueue = [];
    let currentFrames = 0;
    return new Promise((resolve) => {
      const intervalID = setInterval(() => {
        if (this.includeSpectrogram) {
          this.analyser.getFloatFrequencyData(this.freqData);
          if (this.freqData[0] === -Infinity) {
            resolve({ freqDataQueue, timeDataQueue });
          }
          freqDataQueue.push(this.freqData.slice(0, this.columnTruncateLength));
        }
        if (this.includeWaveform) {
          this.analyser.getFloatTimeDomainData(this.timeData);
          timeDataQueue.push(this.timeData.slice());
        }
        if (++currentFrames === this.numFrames) {
          clearInterval(intervalID);
          resolve({ freqDataQueue, timeDataQueue });
        }
      }, this.fftSize / this.sampleRateHz * 1e3);
    });
  }
  // Stop the audio stream and pause the iterator.
  stop() {
    if (!this.isClosed) {
      this.isClosed = true;
      this.analyser.disconnect();
      this.audioContext.close();
      if (this.stream != null && this.stream.getTracks().length > 0) {
        this.stream.getTracks()[0].stop();
      }
    }
  }
  // Override toArray() function to prevent collecting.
  toArray() {
    throw new Error("Can not convert infinite audio stream to array.");
  }
  // Return audio sampling rate in Hz
  getSampleRate() {
    return this.sampleRateHz;
  }
  flattenQueue(queue) {
    const frameSize = queue[0].length;
    const freqData = new Float32Array(queue.length * frameSize);
    queue.forEach((data, i) => freqData.set(data, i * frameSize));
    return freqData;
  }
  getTensorFromAudioDataArray(freqData, shape) {
    const vals = new Float32Array(sizeFromShape(shape));
    vals.set(freqData, vals.length - freqData.length);
    return tensor(vals, shape);
  }
}
/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * =============================================================================
 */
class WebcamIterator extends LazyIterator {
  constructor(webcamVideoElement, webcamConfig) {
    super();
    this.webcamVideoElement = webcamVideoElement;
    this.webcamConfig = webcamConfig;
    this.isClosed = true;
    this.resize = false;
    if (this.needToResize()) {
      this.resize = true;
      this.cropSize = [this.webcamConfig.resizeHeight, this.webcamConfig.resizeWidth];
      this.cropBoxInd = tensor1d([0], "int32");
      if (this.webcamConfig.centerCrop) {
        const widthCroppingRatio = this.webcamConfig.resizeWidth * 1 / this.webcamVideoElement.width;
        const heightCroppingRatio = this.webcamConfig.resizeHeight * 1 / this.webcamVideoElement.height;
        const widthCropStart = (1 - widthCroppingRatio) / 2;
        const heightCropStart = (1 - heightCroppingRatio) / 2;
        const widthCropEnd = widthCropStart + widthCroppingRatio;
        const heightCropEnd = heightCroppingRatio + heightCropStart;
        this.cropBox = tensor2d([heightCropStart, widthCropStart, heightCropEnd, widthCropEnd], [1, 4]);
      } else {
        this.cropBox = tensor2d([0, 0, 1, 1], [1, 4]);
      }
    }
  }
  summary() {
    return `webcam`;
  }
  // Construct a WebcamIterator and start it's video stream.
  static async create(webcamVideoElement, webcamConfig = {}) {
    if (!env().get("IS_BROWSER")) {
      throw new Error("tf.data.webcam is only supported in browser environment.");
    }
    if (!webcamVideoElement) {
      webcamVideoElement = document.createElement("video");
      if (!webcamConfig.resizeWidth || !webcamConfig.resizeHeight) {
        throw new Error("Please provide webcam video element, or resizeWidth and resizeHeight to create a hidden video element.");
      }
      webcamVideoElement.width = webcamConfig.resizeWidth;
      webcamVideoElement.height = webcamConfig.resizeHeight;
    }
    const webcamIterator = new WebcamIterator(webcamVideoElement, webcamConfig);
    await webcamIterator.start();
    return webcamIterator;
  }
  // Async function to start video stream.
  async start() {
    if (this.webcamConfig.facingMode) {
      assert(this.webcamConfig.facingMode === "user" || this.webcamConfig.facingMode === "environment", () => `Invalid webcam facing mode: ${this.webcamConfig.facingMode}. Please provide 'user' or 'environment'`);
    }
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          deviceId: this.webcamConfig.deviceId,
          facingMode: this.webcamConfig.facingMode ? this.webcamConfig.facingMode : "user",
          width: this.webcamVideoElement.width,
          height: this.webcamVideoElement.height
        }
      });
    } catch (e) {
      e.message = `Error thrown while initializing video stream: ${e.message}`;
      throw e;
    }
    if (!this.stream) {
      throw new Error("Could not obtain video from webcam.");
    }
    try {
      this.webcamVideoElement.srcObject = this.stream;
    } catch (error) {
      console.log(error);
      this.webcamVideoElement.src = window.URL.createObjectURL(this.stream);
    }
    this.webcamVideoElement.play();
    this.isClosed = false;
    return new Promise((resolve) => {
      this.webcamVideoElement.onloadedmetadata = () => {
        resolve();
      };
    });
  }
  async next() {
    if (this.isClosed) {
      return { value: null, done: true };
    }
    let img;
    try {
      img = fromPixels(this.webcamVideoElement);
    } catch (e) {
      throw new Error(`Error thrown converting video to pixels: ${JSON.stringify(e)}`);
    }
    if (this.resize) {
      try {
        return { value: this.cropAndResizeFrame(img), done: false };
      } catch (e) {
        throw new Error(`Error thrown cropping the video: ${e.message}`);
      } finally {
        img.dispose();
      }
    } else {
      return { value: img, done: false };
    }
  }
  needToResize() {
    if (this.webcamConfig.resizeWidth && this.webcamConfig.resizeHeight && (this.webcamVideoElement.width !== this.webcamConfig.resizeWidth || this.webcamVideoElement.height !== this.webcamConfig.resizeHeight)) {
      return true;
    }
    return false;
  }
  // Cropping and resizing each frame based on config
  cropAndResizeFrame(img) {
    return tidy(() => {
      const expandedImage = expandDims(cast(img, "float32"), 0);
      let resizedImage;
      resizedImage = image.cropAndResize(expandedImage, this.cropBox, this.cropBoxInd, this.cropSize, "bilinear");
      const shape = resizedImage.shape;
      return reshape(resizedImage, shape.slice(1));
    });
  }
  // Capture one frame from the video stream, and extract the value from
  // iterator.next() result.
  async capture() {
    return (await this.next()).value;
  }
  // Stop the video stream and pause webcam iterator.
  stop() {
    const tracks = this.stream.getTracks();
    tracks.forEach((track) => track.stop());
    try {
      this.webcamVideoElement.srcObject = null;
    } catch (error) {
      console.log(error);
      this.webcamVideoElement.src = null;
    }
    this.isClosed = true;
  }
  // Override toArray() function to prevent collecting.
  toArray() {
    throw new Error("Can not convert infinite video stream to array.");
  }
}
/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * =============================================================================
 */
class DataSource {
}
/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * =============================================================================
 */
class StringIterator extends LazyIterator {
  /**
   * Splits a string stream on a given separator.
   *
   * It is assumed that the incoming chunk boundaries have no semantic meaning,
   * so conceptually the incoming stream is treated simply as the concatenation
   * of its elements.
   *
   * The outgoing stream provides chunks corresponding to the results of the
   * standard string split() operation (even if such a chunk spanned incoming
   * chunks).  The separators are not included.
   *
   * A typical usage is to split a text file (represented as a stream with
   * arbitrary chunk boundaries) into lines.
   *
   * @param upstream A readable stream of strings that can be treated as
   *   concatenated.
   * @param separator A character to split on.
   */
  split(separator) {
    return new SplitIterator(this, separator);
  }
}
class SplitIterator extends StringIterator {
  constructor(upstream, separator) {
    super();
    this.upstream = upstream;
    this.impl = new SplitIteratorImpl(upstream, separator);
  }
  summary() {
    return this.impl.summary();
  }
  async next() {
    return this.impl.next();
  }
}
class SplitIteratorImpl extends OneToManyIterator {
  constructor(upstream, separator) {
    super();
    this.upstream = upstream;
    this.separator = separator;
    this.carryover = "";
  }
  summary() {
    return `${this.upstream.summary()} -> Split('${this.separator}')`;
  }
  async pump() {
    const chunkResult = await this.upstream.next();
    if (chunkResult.done) {
      if (this.carryover === "") {
        return false;
      }
      this.outputQueue.push(this.carryover);
      this.carryover = "";
      return true;
    }
    const lines = chunkResult.value.split(this.separator);
    lines[0] = this.carryover + lines[0];
    for (const line of lines.slice(0, -1)) {
      this.outputQueue.push(line);
    }
    this.carryover = lines[lines.length - 1];
    return true;
  }
}
/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * =============================================================================
 */
class ByteChunkIterator extends LazyIterator {
  /**
   * Decode a stream of UTF8-encoded byte arrays to a stream of strings.
   *
   * The byte arrays producetd from the ByteChunkIterator on which this is
   * called will be interpreted as concatenated.  No assumptions are made about
   * the boundaries of the incoming chunks, so a multi-byte UTF8 encoding of a
   * character may span the boundary between chunks.  This naturally happens,
   * for instance, when reading fixed-size byte arrays from a file.
   */
  decodeUTF8() {
    return new Utf8Iterator(this);
  }
}
class Utf8Iterator extends StringIterator {
  constructor(upstream) {
    super();
    this.upstream = upstream;
    this.impl = new Utf8IteratorImpl(upstream);
  }
  summary() {
    return this.impl.summary();
  }
  async next() {
    return this.impl.next();
  }
}
class Utf8IteratorImpl extends OneToManyIterator {
  constructor(upstream) {
    super();
    this.upstream = upstream;
    if (env().get("IS_BROWSER")) {
      this.decoder = new TextDecoder("utf-8");
    } else {
      const { StringDecoder } = require("string_decoder");
      this.decoder = new StringDecoder("utf8");
    }
  }
  summary() {
    return `${this.upstream.summary()} -> Utf8`;
  }
  async pump() {
    const chunkResult = await this.upstream.next();
    let chunk;
    if (chunkResult.done) {
      return false;
    } else {
      chunk = chunkResult.value;
    }
    let text;
    if (env().get("IS_BROWSER")) {
      text = this.decoder.decode(chunk, { stream: true });
    } else {
      text = this.decoder.write(Buffer.from(chunk.buffer));
    }
    this.outputQueue.push(text);
    return true;
  }
}
/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * =============================================================================
 */
class FileChunkIterator extends ByteChunkIterator {
  constructor(file, options = {}) {
    super();
    this.file = file;
    this.options = options;
    assert(file instanceof Uint8Array || (env().get("IS_BROWSER") ? file instanceof File || file instanceof Blob : false), () => "FileChunkIterator only supports File, Blob and Uint8Array right now.");
    this.offset = options.offset || 0;
    this.chunkSize = options.chunkSize || 1024 * 1024;
  }
  summary() {
    return `FileChunks ${this.file}`;
  }
  async next() {
    if (this.offset >= (this.file instanceof Uint8Array ? this.file.byteLength : this.file.size)) {
      return { value: null, done: true };
    }
    const chunk = new Promise((resolve, reject) => {
      const end = this.offset + this.chunkSize;
      if (this.file instanceof Uint8Array) {
        resolve(new Uint8Array(this.file.slice(this.offset, end)));
      } else {
        const fileReader = new FileReader();
        fileReader.onload = (event) => {
          let data = fileReader.result;
          if (data instanceof ArrayBuffer) {
            data = new Uint8Array(data);
          }
          if (!(data instanceof Uint8Array)) {
            return reject(new TypeError("FileReader returned unknown type."));
          }
          resolve(data);
        };
        fileReader.onabort = (event) => {
          return reject(new Error("Aborted"));
        };
        fileReader.onerror = (event) => {
          return reject(new Error(event.type));
        };
        const slice = this.file.slice(this.offset, end);
        fileReader.readAsArrayBuffer(slice);
      }
      this.offset = end;
    });
    return { value: await chunk, done: false };
  }
}
/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * =============================================================================
 */
async function urlChunkIterator(url, options = {}, fetchFunc) {
  let urlString;
  let requestInit;
  if (typeof url === "string") {
    urlString = url;
  } else {
    urlString = url.url;
    requestInit = getRequestInitFromRequest(url);
  }
  const response = await (0, fetch)(urlString, requestInit);
  if (response.ok) {
    const uint8Array = new Uint8Array(await response.arrayBuffer());
    return new FileChunkIterator(uint8Array, options);
  } else {
    throw new Error(response.statusText);
  }
}
const getRequestInitFromRequest = (request) => {
  const init = {
    method: request.method,
    headers: request.headers,
    body: request.body,
    mode: request.mode,
    credentials: request.credentials,
    cache: request.cache,
    redirect: request.redirect,
    referrer: request.referrer,
    integrity: request.integrity
  };
  return init;
};
/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * =============================================================================
 */
function isLocalPath(source) {
  return typeof source === "string" && source.slice(0, 7) === "file://";
}
/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * =============================================================================
 */
class FileDataSource extends DataSource {
  /**
   * Create a `FileDataSource`.
   *
   * @param input Local file path, or `File`/`Blob`/`Uint8Array` object to
   *     read. Local file only works in node environment.
   * @param options Options passed to the underlying `FileChunkIterator`s,
   *   such as {chunksize: 1024}.
   */
  constructor(input, options = {}) {
    super();
    this.input = input;
    this.options = options;
  }
  async iterator() {
    if (isLocalPath(this.input) && env().get("IS_NODE")) {
      const fs2 = require("fs");
      this.input = fs2.readFileSync(this.input.slice(7));
    }
    return new FileChunkIterator(this.input, this.options);
  }
}
/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * =============================================================================
 */
class URLDataSource extends DataSource {
  /**
   * Create a `URLDataSource`.
   *
   * @param url A source URL string, or a `Request` object.
   * @param options Options passed to the underlying `FileChunkIterator`s,
   *   such as {chunksize: 1024}.
   */
  constructor(url, fileOptions = {}) {
    super();
    this.url = url;
    this.fileOptions = fileOptions;
  }
  // TODO(soergel): provide appropriate caching options.  Currently this
  // will download the URL anew for each call to iterator().  Since we have
  // to treat the downloaded file as a blob/buffer anyway, we may as well retain
  // it-- but that raises GC issues.  Also we may want a persistent disk cache.
  async iterator() {
    if (isLocalPath(this.url)) {
      return new FileDataSource(this.url, this.fileOptions).iterator();
    } else {
      return urlChunkIterator(this.url, this.fileOptions);
    }
  }
}
/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * =============================================================================
 */
function csv(source, csvConfig = {}) {
  return new CSVDataset(new URLDataSource(source), csvConfig);
}
function func(f) {
  const iter = iteratorFromFunction(f);
  return datasetFromIteratorFn(async () => iter);
}
function generator(generator2) {
  return datasetFromIteratorFn(async () => {
    const gen = await generator2();
    return iteratorFromFunction(() => gen.next());
  });
}
async function webcam(webcamVideoElement, webcamConfig) {
  return WebcamIterator.create(webcamVideoElement, webcamConfig);
}
async function microphone(microphoneConfig) {
  return MicrophoneIterator.create(microphoneConfig);
}
/** @license See the LICENSE file. */
const version$3 = "4.22.0";
/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */
const index = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CSVDataset,
  Dataset,
  FileDataSource,
  TextLineDataset,
  URLDataSource,
  array,
  csv,
  func,
  generator,
  microphone,
  version_data: version$3,
  webcam,
  zip
}, Symbol.toStringTag, { value: "Module" }));
/** @license See the LICENSE file. */
const version$2 = "4.22.0";
/** @license See the LICENSE file. */
const version$1 = "4.22.0";
/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */
const version = {
  "tfjs-core": version$7,
  "tfjs-backend-cpu": version$2,
  "tfjs-backend-webgl": version$6,
  "tfjs-data": version$3,
  "tfjs-layers": version$5,
  "tfjs-converter": version$4,
  "tfjs": version$1
};
export {
  eA as Abs,
  eB as Acos,
  eC as Acosh,
  ap as AdadeltaOptimizer,
  aq as AdagradOptimizer,
  ar as AdamOptimizer,
  as as AdamaxOptimizer,
  eD as Add,
  eE as AddN,
  eF as All,
  eG as Any,
  eH as ArgMax,
  eI as ArgMin,
  eJ as Asin,
  eK as Asinh,
  eL as Atan,
  eN as Atan2,
  eM as Atanh,
  eO as AvgPool,
  eQ as AvgPool3D,
  eR as AvgPool3DGrad,
  eP as AvgPoolGrad,
  eS as BatchMatMul,
  eT as BatchToSpaceND,
  eU as Bincount,
  eV as BitwiseAnd,
  eX as BroadcastArgs,
  eW as BroadcastTo,
  Callback,
  hp as CallbackList,
  eY as Cast,
  eZ as Ceil,
  e_ as ClipByValue,
  e$ as Complex,
  f0 as ComplexAbs,
  f1 as Concat,
  f2 as Conv2D,
  f3 as Conv2DBackpropFilter,
  f4 as Conv2DBackpropInput,
  f5 as Conv3D,
  f6 as Conv3DBackpropFilterV2,
  f7 as Conv3DBackpropInputV2,
  f8 as Cos,
  f9 as Cosh,
  fc as CropAndResize,
  fa as Cumprod,
  fb as Cumsum,
  hq as CustomCallback,
  aP as DataStorage,
  fd as DenseBincount,
  fe as DepthToSpace,
  ff as DepthwiseConv2dNative,
  fg as DepthwiseConv2dNativeBackpropFilter,
  fh as DepthwiseConv2dNativeBackpropInput,
  fi as Diag,
  fj as Dilation2D,
  fl as Dilation2DBackpropFilter,
  fk as Dilation2DBackpropInput,
  fm as Draw,
  aM as ENV,
  EarlyStopping,
  fo as Einsum,
  fp as Elu,
  fq as EluGrad,
  aL as Environment,
  fs as Equal,
  fr as Erf,
  ft as Exp,
  fu as ExpandDims,
  fv as Expm1,
  fw as FFT,
  fx as Fill,
  fy as FlipLeftRight,
  fz as Floor,
  fA as FloorDiv,
  hj as FromPixels,
  fB as FusedBatchNorm,
  hm as FusedConv2D,
  hn as FusedDepthwiseConv2D,
  hK as GPGPUContext,
  fD as GatherNd,
  fC as GatherV2,
  G as GraphModel,
  fE as Greater,
  fF as GreaterEqual,
  hr as History,
  fH as IFFT,
  fG as Identity,
  fI as Imag,
  hs as InputSpec,
  fJ as IsFinite,
  fK as IsInf,
  fL as IsNan,
  aO as KernelBackend,
  fY as LRN,
  fZ as LRNGrad,
  hB as LayerVariable,
  LayersModel,
  fM as LeakyRelu,
  fN as Less,
  fO as LessEqual,
  fP as LinSpace,
  fQ as Log,
  fR as Log1p,
  fW as LogSoftmax,
  fS as LogicalAnd,
  fT as LogicalNot,
  fU as LogicalOr,
  fV as LogicalXor,
  fX as LowerBound,
  hD as MathBackendCPU,
  hI as MathBackendWebGL,
  f_ as MatrixBandPart,
  f$ as Max,
  g1 as MaxPool,
  g3 as MaxPool3D,
  g4 as MaxPool3DGrad,
  g2 as MaxPoolGrad,
  g5 as MaxPoolWithArgmax,
  g0 as Maximum,
  g6 as Mean,
  g7 as Min,
  g8 as Minimum,
  g9 as MirrorPad,
  ga as Mod,
  at as MomentumOptimizer,
  gb as Multinomial,
  gc as Multiply,
  gd as Neg,
  gf as NonMaxSuppressionV3,
  gg as NonMaxSuppressionV4,
  gh as NonMaxSuppressionV5,
  ge as NotEqual,
  dW as OP_SCOPE_SUFFIX,
  gj as OneHot,
  gi as OnesLike,
  au as Optimizer,
  av as OptimizerConstructors,
  gk as Pack,
  gl as PadV2,
  gm as Pool,
  gn as Pow,
  go as Prelu,
  gp as Prod,
  aw as RMSPropOptimizer,
  hz as RNN,
  gq as RaggedGather,
  gr as RaggedRange,
  gs as RaggedTensorToTensor,
  gt as Range,
  aB as Rank,
  gu as Real,
  fn as RealDiv,
  gv as Reciprocal,
  aE as Reduction,
  gw as Relu,
  gC as Relu6,
  gx as Reshape,
  gA as ResizeBilinear,
  gB as ResizeBilinearGrad,
  gy as ResizeNearestNeighbor,
  gz as ResizeNearestNeighborGrad,
  gD as Reverse,
  hk as RotateWithOffset,
  gE as Round,
  gF as Rsqrt,
  ax as SGDOptimizer,
  gG as ScatterNd,
  gI as SearchSorted,
  gJ as Select,
  gK as Selu,
  hA as Sequential,
  gP as Sigmoid,
  gO as Sign,
  gM as Sin,
  gN as Sinh,
  gL as Slice,
  gV as Softmax,
  gQ as Softplus,
  gT as SpaceToBatchND,
  gW as SparseFillEmptyRows,
  gX as SparseReshape,
  gY as SparseSegmentMean,
  gZ as SparseSegmentSum,
  g_ as SparseToDense,
  gU as SplitV,
  gR as Sqrt,
  h0 as Square,
  g$ as SquaredDifference,
  h1 as StaticRegexReplace,
  hi as Step,
  h2 as StridedSlice,
  h3 as StringNGrams,
  h4 as StringSplit,
  h5 as StringToHashBucketFast,
  h6 as Sub,
  gS as Sum,
  ht as SymbolicTensor,
  h7 as Tan,
  h8 as Tanh,
  ay as Tensor,
  az as TensorBuffer,
  gH as TensorScatterUpdate,
  h9 as Tile,
  ha as TopK,
  hb as Transform,
  hc as Transpose,
  hd as Unique,
  he as Unpack,
  hf as UnsortedSegmentSum,
  hg as UpperBound,
  aA as Variable,
  hh as ZerosLike,
  hl as _FusedMatMul,
  aX as abs,
  aY as acos,
  aZ as acosh,
  a_ as add,
  a$ as addN,
  b0 as all,
  b1 as any,
  b2 as argMax,
  b3 as argMin,
  b4 as asin,
  b5 as asinh,
  b6 as atan,
  b7 as atan2,
  b8 as atanh,
  b9 as avgPool,
  ba as avgPool3d,
  eq as backend,
  ah as backend_util,
  bb as basicLSTMCell,
  bd as batchNorm,
  be as batchNorm2d,
  bf as batchNorm3d,
  bg as batchNorm4d,
  bc as batchToSpaceND,
  bh as bincount,
  bi as bitwiseAnd,
  dX as booleanMaskAsync,
  bj as broadcastArgs,
  bk as broadcastTo,
  ai as broadcast_util,
  ab as browser,
  bl as buffer,
  callbacks,
  cast,
  bm as ceil,
  bn as clipByValue,
  bo as clone,
  bp as complex,
  bq as concat,
  br as concat1d,
  bs as concat2d,
  bt as concat3d,
  bu as concat4d,
  exports_constraints as constraints,
  bv as conv1d,
  bw as conv2d,
  bx as conv2dTranspose,
  by as conv3d,
  bz as conv3dTranspose,
  ez as copyRegisteredKernels,
  bA as cos,
  bB as cosh,
  e5 as cosineWindow,
  bC as cumprod,
  bD as cumsum,
  aF as customGrad,
  index as data,
  bE as denseBincount,
  eb as deprecationWarn,
  bF as depthToSpace,
  bG as depthwiseConv2d,
  d as deregisterOp,
  an as device_util,
  bH as diag,
  bI as dilation2d,
  ea as disableDeprecationWarnings,
  eg as dispose,
  ec as disposeVariables,
  bJ as div,
  bK as divNoNan,
  bL as dot,
  e3 as dropout,
  bM as einsum,
  bN as elu,
  e9 as enableDebugMode,
  e8 as enableProdMode,
  e4 as enclosingPowerOfTwo,
  ed as engine,
  bO as ensureShape,
  env,
  bP as equal,
  bQ as erf,
  bR as euclideanNorm,
  bS as exp,
  expandDims,
  bT as expm1,
  bU as eye,
  dn as fft,
  bV as fill,
  en as findBackend,
  eo as findBackendFactory,
  bW as floor,
  bX as floorDiv,
  hH as forceHalfFloat,
  aT as fused,
  bY as gather,
  e2 as gatherND,
  al as gather_util,
  el as getBackend,
  et as getGradient,
  es as getKernel,
  eu as getKernelsForBackend,
  hF as gpgpu_util,
  aG as grad,
  aH as grads,
  bZ as greater,
  b_ as greaterEqual,
  dp as ifft,
  b$ as imag,
  image,
  e6 as inTopKAsync,
  exports_initializers as initializers,
  hu as input,
  ac as io,
  dq as irfft,
  c0 as isFinite,
  c1 as isInf,
  c2 as isNaN,
  eh as keep,
  ao as kernel_impls,
  ho as layers,
  c3 as leakyRelu,
  c4 as less,
  c5 as lessEqual,
  aQ as linalg,
  c6 as linspace,
  l as loadGraphModel,
  a as loadGraphModelSync,
  hv as loadLayersModel,
  c7 as localResponseNormalization,
  c8 as log,
  c9 as log1p,
  ca as logSigmoid,
  cb as logSoftmax,
  cc as logSumExp,
  cd as logicalAnd,
  ce as logicalNot,
  cf as logicalOr,
  cg as logicalXor,
  aR as losses,
  ch as lowerBound,
  ci as matMul,
  ad as math,
  cj as max,
  ck as maxPool,
  cl as maxPool3d,
  cm as maxPoolWithArgmax,
  cn as maximum,
  co as mean,
  ee as memory,
  cp as meshgrid,
  exports_metrics as metrics,
  cq as min,
  cr as minimum,
  cs as mirrorPad,
  ct as mod,
  hw as model,
  exports_models as models,
  cu as moments,
  d_ as movingAverage,
  cv as mul,
  cw as multiRNNCell,
  cx as multinomial,
  cy as neg,
  aN as nextFrame,
  dZ as norm,
  cz as notEqual,
  cA as oneHot,
  cB as ones,
  cC as onesLike,
  dV as op,
  cD as outerProduct,
  cE as pad,
  cF as pad1d,
  cG as pad2d,
  cH as pad3d,
  cI as pad4d,
  cJ as pool,
  cK as pow,
  cL as prelu,
  cM as print,
  cN as prod,
  ef as profile,
  cO as raggedGather,
  cP as raggedRange,
  cQ as raggedTensorToTensor,
  cR as rand,
  cS as randomGamma,
  cT as randomNormal,
  cU as randomStandardNormal,
  cV as randomUniform,
  cW as randomUniformInt,
  cX as range,
  ek as ready,
  cY as real,
  cZ as reciprocal,
  ep as registerBackend,
  hx as registerCallbackConstructor,
  ew as registerGradient,
  ev as registerKernel,
  r as registerOp,
  exports_regularizers as regularizers,
  c_ as relu,
  c$ as relu6,
  em as removeBackend,
  reshape,
  d0 as reverse,
  d1 as reverse1d,
  d2 as reverse2d,
  d3 as reverse3d,
  d4 as reverse4d,
  dr as rfft,
  d5 as round,
  d6 as rsqrt,
  d7 as scalar,
  d$ as scatterND,
  am as scatter_util,
  e0 as searchSorted,
  d8 as selu,
  d9 as separableConv2d,
  hy as sequential,
  ae as serialization,
  ej as setBackend,
  er as setPlatform,
  hJ as setWebGLContext,
  da as setdiff1dAsync,
  hC as shared,
  db as sigmoid,
  dc as sign,
  aU as signal,
  dd as sin,
  de as sinh,
  df as slice,
  dg as slice1d,
  dh as slice2d,
  di as slice3d,
  dj as slice4d,
  ak as slice_util,
  dk as softmax,
  dl as softplus,
  dm as spaceToBatchND,
  aV as sparse,
  e1 as sparseToDense,
  aS as spectral,
  ds as split,
  dt as sqrt,
  du as square,
  dv as squaredDifference,
  dw as squeeze,
  dx as stack,
  dy as step,
  dz as stridedSlice,
  aW as string,
  dA as sub,
  dB as sum,
  aC as sumOutType,
  dC as tan,
  dD as tanh,
  tensor,
  tensor1d,
  tensor2d,
  dE as tensor3d,
  dF as tensor4d,
  dG as tensor5d,
  dH as tensor6d,
  dI as tensorScatterUpdate,
  aj as tensor_util,
  af as test_util,
  tidy,
  dJ as tile,
  ei as time,
  dK as topk,
  e7 as train,
  dY as transpose,
  dL as truncatedNormal,
  dM as unique,
  ey as unregisterGradient,
  ex as unregisterKernel,
  dN as unsortedSegmentSum,
  dO as unstack,
  aD as upcastType,
  dP as upperBound,
  ag as util,
  aI as valueAndGrad,
  aJ as valueAndGrads,
  dQ as variable,
  aK as variableGrads,
  version,
  version$4 as version_converter,
  version$7 as version_core,
  version$2 as version_cpu,
  version$5 as version_layers,
  version$6 as version_webgl,
  hE as webgl,
  hG as webgl_util,
  dR as where,
  dS as whereAsync,
  dT as zeros,
  dU as zerosLike
};
