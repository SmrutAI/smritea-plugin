var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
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

// ../smritea-mcp/dist/config.js
var require_config = __commonJS({
  "../smritea-mcp/dist/config.js"(exports, module) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var config_exports = {};
    __export(config_exports, {
      MCP_TRACE_ORIGIN: () => MCP_TRACE_ORIGIN,
      buildMcpTraceId: () => buildMcpTraceId,
      buildTraceId: () => buildTraceId2,
      ensureSettingsFile: () => ensureSettingsFile,
      getAuthFilePath: () => getAuthFilePath,
      getSettingsPathForScope: () => getSettingsPathForScope,
      isDevConfigEnabled: () => isDevConfigEnabled,
      loadConfig: () => loadConfig2,
      readSettingsFile: () => readSettingsFile,
      readSettingsFileAt: () => readSettingsFileAt,
      verifyUserSetup: () => verifyUserSetup,
      writeSettingsFile: () => writeSettingsFile,
      writeSettingsFileAt: () => writeSettingsFileAt
    });
    module.exports = __toCommonJS(config_exports);
    var import_node_fs = __require("fs");
    var import_node_os = __require("os");
    var import_node_path = __require("path");
    var DEFAULT_MEMORY_BASE_URL = "https://api-us.smritea.ai";
    var DEFAULT_STUDIO_BASE_URL = "https://api.smritea.ai";
    var AUTH_CONFIG_PATH = (0, import_node_path.join)((0, import_node_os.homedir)(), ".smritea", "auth.json");
    function isDevConfigEnabled() {
      const v = process.env["SMRITEA_DEV_CONFIG"];
      return v !== void 0 && v !== "" && v !== "0" && v.toLowerCase() !== "false";
    }
    function settingsFileName() {
      return isDevConfigEnabled() ? "settings.dev.json" : "settings.json";
    }
    function resolveSettingsPath() {
      const fileName = settingsFileName();
      const projectPath = (0, import_node_path.join)(process.cwd(), ".smritea", fileName);
      if ((0, import_node_fs.existsSync)(projectPath)) {
        return projectPath;
      }
      return (0, import_node_path.join)((0, import_node_os.homedir)(), ".smritea", fileName);
    }
    function readJsonFile(path) {
      if (!(0, import_node_fs.existsSync)(path)) return null;
      const raw = (0, import_node_fs.readFileSync)(path, "utf-8");
      return JSON.parse(raw);
    }
    function writeJsonFile(path, value) {
      (0, import_node_fs.writeFileSync)(path, JSON.stringify(value, null, 2) + "\n", "utf-8");
    }
    function ensureSettingsFile() {
      const path = resolveSettingsPath();
      if ((0, import_node_fs.existsSync)(path)) {
        return;
      }
      const defaults = {
        studio_base_url: DEFAULT_STUDIO_BASE_URL,
        memory_base_url: DEFAULT_MEMORY_BASE_URL
      };
      (0, import_node_fs.mkdirSync)((0, import_node_path.join)(path, ".."), { recursive: true });
      writeJsonFile(path, defaults);
    }
    function readSettingsFile() {
      return readJsonFile(resolveSettingsPath());
    }
    function writeSettingsFile(value) {
      writeJsonFile(resolveSettingsPath(), value);
    }
    function getSettingsPathForScope(scope) {
      const fileName = settingsFileName();
      return scope === "user" ? (0, import_node_path.join)((0, import_node_os.homedir)(), ".smritea", fileName) : (0, import_node_path.join)(process.cwd(), ".smritea", fileName);
    }
    function readSettingsFileAt(path) {
      return readJsonFile(path);
    }
    function writeSettingsFileAt(path, value) {
      writeJsonFile(path, value);
    }
    function readAuthFile() {
      return readJsonFile(getAuthFilePath());
    }
    var MCP_TRACE_ORIGIN = "smritea-mcp";
    function buildTraceId2(now, origin) {
      const runId = now.toISOString().slice(0, 19).replace(/[-:]/g, "");
      return `${runId}.${origin}`;
    }
    function buildMcpTraceId(now) {
      return buildTraceId2(now, MCP_TRACE_ORIGIN);
    }
    function getAuthFilePath() {
      const settings = readSettingsFile();
      if (settings?.auth_file_path) {
        return settings.auth_file_path;
      }
      return AUTH_CONFIG_PATH;
    }
    function loadConfig2() {
      const auth = readAuthFile();
      const settings = readSettingsFile();
      const selectedAppId = settings?.selected_app_id;
      const selectedAppAPIKey = selectedAppId ? auth?.apps?.[selectedAppId]?.api_key : void 0;
      const memoryBaseUrl = settings?.memory_base_url ?? DEFAULT_MEMORY_BASE_URL;
      const studioBaseUrl = settings?.studio_base_url ?? DEFAULT_STUDIO_BASE_URL;
      const firstPersonUserId = auth?.user_id ?? (selectedAppId ? auth?.apps?.[selectedAppId]?.first_person_user_id : void 0);
      const firstPersonEmail = auth?.email;
      const actorName = settings?.actor_name;
      return {
        studioAccessToken: auth?.access_token,
        studioRefreshToken: auth?.refresh_token,
        selectedAppId,
        selectedAppAPIKey,
        memoryBaseUrl,
        studioBaseUrl,
        projectName: settings?.project_name,
        actorName,
        firstPersonUserId,
        firstPersonEmail,
        apiKey: selectedAppAPIKey,
        appId: selectedAppId
      };
    }
    function verifyUserSetup() {
      const userSettingsPath = getSettingsPathForScope("user");
      const settings = readSettingsFileAt(userSettingsPath);
      const userAuthPath = settings?.auth_file_path ?? AUTH_CONFIG_PATH;
      const auth = readJsonFile(userAuthPath);
      const loggedIn = auth?.access_token !== void 0 && auth.access_token.length > 0 && auth.email !== void 0;
      const selectedAppId = settings?.selected_app_id;
      const hasApiKey = selectedAppId !== void 0 && auth?.apps?.[selectedAppId]?.api_key !== void 0;
      const actorName = settings?.actor_name !== void 0 && settings.actor_name.trim().length > 0 ? settings.actor_name : void 0;
      const projectName = settings?.project_name !== void 0 && settings.project_name.trim().length > 0 ? settings.project_name : void 0;
      const missing = [];
      if (!loggedIn) missing.push("Not logged in \u2014 run `smritea-mcp login`.");
      if (selectedAppId === void 0) missing.push("No app selected \u2014 run `smritea-mcp configure`.");
      else if (!hasApiKey) missing.push("Selected app has no API key \u2014 re-run `smritea-mcp configure`.");
      if (actorName === void 0) missing.push("Your name is not set \u2014 run `smritea-mcp configure`.");
      if (projectName === void 0) missing.push("Project name is not set \u2014 run `smritea-mcp configure`.");
      const canOperate = loggedIn && selectedAppId !== void 0 && hasApiKey;
      return {
        ok: missing.length === 0,
        canOperate,
        loggedIn,
        email: auth?.email,
        selectedAppId,
        hasApiKey,
        actorName,
        projectName,
        missing,
        userSettingsPath,
        userAuthPath
      };
    }
  }
});

// scripts/context-hook.js
var import_config2 = __toESM(require_config(), 1);

// scripts/lib/settings.js
var import_config = __toESM(require_config(), 1);
function resolveConfig() {
  try {
    return (0, import_config.loadConfig)();
  } catch {
    return {
      selectedAppId: void 0,
      selectedAppAPIKey: void 0,
      projectName: void 0,
      memoryBaseUrl: "https://api-us.smritea.ai",
      studioBaseUrl: "https://api.smritea.ai"
    };
  }
}

// scripts/lib/format-context.js
function formatContext(results, options = {}) {
  const maxItems = options.maxItems ?? 10;
  if (!results || results.length === 0) {
    return "";
  }
  const sorted = [...results].sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
  const lines = [];
  let count = 0;
  for (const result of sorted) {
    if (count >= maxItems) break;
    const content = result?.memory?.content;
    if (!content) continue;
    const actor = result.memory?.scope?.actorType;
    const actorTag = actor ? ` [${actor}]` : "";
    const score = result.score != null ? `${Math.round(result.score * 100)}%` : "?%";
    lines.push(`${actorTag} ${content} [${score}]`);
    count++;
  }
  if (lines.length === 0) {
    return "";
  }
  return [
    "<smritea-context>",
    "--- Relevant Memories ---",
    ...lines,
    "",
    "Use these memories naturally \u2014 don't force them into the conversation.",
    "</smritea-context>"
  ].join("\n");
}

// ../../polyglot/smritea-sdk/typescript/dist/index.mjs
var BASE_PATH = "http://api.smritea.ai/api/v1".replace(/\/+$/, "");
var Configuration = class {
  constructor(configuration = {}) {
    this.configuration = configuration;
  }
  set config(configuration) {
    this.configuration = configuration;
  }
  get basePath() {
    return this.configuration.basePath != null ? this.configuration.basePath : BASE_PATH;
  }
  get fetchApi() {
    return this.configuration.fetchApi;
  }
  get middleware() {
    return this.configuration.middleware || [];
  }
  get queryParamsStringify() {
    return this.configuration.queryParamsStringify || querystring;
  }
  get username() {
    return this.configuration.username;
  }
  get password() {
    return this.configuration.password;
  }
  get apiKey() {
    const apiKey = this.configuration.apiKey;
    if (apiKey) {
      return typeof apiKey === "function" ? apiKey : () => apiKey;
    }
    return void 0;
  }
  get accessToken() {
    const accessToken = this.configuration.accessToken;
    if (accessToken) {
      return typeof accessToken === "function" ? accessToken : async () => accessToken;
    }
    return void 0;
  }
  get headers() {
    return this.configuration.headers;
  }
  get credentials() {
    return this.configuration.credentials;
  }
};
var DefaultConfig = new Configuration();
var BaseAPI = class _BaseAPI {
  constructor(configuration = DefaultConfig) {
    this.configuration = configuration;
    this.middleware = configuration.middleware;
  }
  static jsonRegex = new RegExp("^(:?application/json|[^;/ 	]+/[^;/ 	]+[+]json)[ 	]*(:?;.*)?$", "i");
  middleware;
  withMiddleware(...middlewares) {
    const next = this.clone();
    next.middleware = next.middleware.concat(...middlewares);
    return next;
  }
  withPreMiddleware(...preMiddlewares) {
    const middlewares = preMiddlewares.map((pre) => ({ pre }));
    return this.withMiddleware(...middlewares);
  }
  withPostMiddleware(...postMiddlewares) {
    const middlewares = postMiddlewares.map((post) => ({ post }));
    return this.withMiddleware(...middlewares);
  }
  /**
   * Check if the given MIME is a JSON MIME.
   * JSON MIME examples:
   *   application/json
   *   application/json; charset=UTF8
   *   APPLICATION/JSON
   *   application/vnd.company+json
   * @param mime - MIME (Multipurpose Internet Mail Extensions)
   * @return True if the given MIME is JSON, false otherwise.
   */
  isJsonMime(mime) {
    if (!mime) {
      return false;
    }
    return _BaseAPI.jsonRegex.test(mime);
  }
  async request(context, initOverrides) {
    const { url, init } = await this.createFetchParams(context, initOverrides);
    const response = await this.fetchApi(url, init);
    if (response && (response.status >= 200 && response.status < 300)) {
      return response;
    }
    throw new ResponseError(response, "Response returned an error code");
  }
  async createFetchParams(context, initOverrides) {
    let url = this.configuration.basePath + context.path;
    if (context.query !== void 0 && Object.keys(context.query).length !== 0) {
      url += "?" + this.configuration.queryParamsStringify(context.query);
    }
    const headers = Object.assign({}, this.configuration.headers, context.headers);
    Object.keys(headers).forEach((key) => headers[key] === void 0 ? delete headers[key] : {});
    const initOverrideFn = typeof initOverrides === "function" ? initOverrides : async () => initOverrides;
    const initParams = {
      method: context.method,
      headers,
      body: context.body,
      credentials: this.configuration.credentials
    };
    const overriddenInit = {
      ...initParams,
      ...await initOverrideFn({
        init: initParams,
        context
      })
    };
    let body;
    if (isFormData(overriddenInit.body) || overriddenInit.body instanceof URLSearchParams || isBlob(overriddenInit.body)) {
      body = overriddenInit.body;
    } else if (this.isJsonMime(headers["Content-Type"])) {
      body = JSON.stringify(overriddenInit.body);
    } else {
      body = overriddenInit.body;
    }
    const init = {
      ...overriddenInit,
      body
    };
    return { url, init };
  }
  fetchApi = async (url, init) => {
    let fetchParams = { url, init };
    for (const middleware of this.middleware) {
      if (middleware.pre) {
        fetchParams = await middleware.pre({
          fetch: this.fetchApi,
          ...fetchParams
        }) || fetchParams;
      }
    }
    let response = void 0;
    try {
      response = await (this.configuration.fetchApi || fetch)(fetchParams.url, fetchParams.init);
    } catch (e) {
      for (const middleware of this.middleware) {
        if (middleware.onError) {
          response = await middleware.onError({
            fetch: this.fetchApi,
            url: fetchParams.url,
            init: fetchParams.init,
            error: e,
            response: response ? response.clone() : void 0
          }) || response;
        }
      }
      if (response === void 0) {
        if (e instanceof Error) {
          throw new FetchError(e, "The request failed and the interceptors did not return an alternative response");
        } else {
          throw e;
        }
      }
    }
    for (const middleware of this.middleware) {
      if (middleware.post) {
        response = await middleware.post({
          fetch: this.fetchApi,
          url: fetchParams.url,
          init: fetchParams.init,
          response: response.clone()
        }) || response;
      }
    }
    return response;
  };
  /**
   * Create a shallow clone of `this` by constructing a new instance
   * and then shallow cloning data members.
   */
  clone() {
    const constructor = this.constructor;
    const next = new constructor(this.configuration);
    next.middleware = this.middleware.slice();
    return next;
  }
};
function isBlob(value) {
  return typeof Blob !== "undefined" && value instanceof Blob;
}
function isFormData(value) {
  return typeof FormData !== "undefined" && value instanceof FormData;
}
var ResponseError = class extends Error {
  constructor(response, msg) {
    super(msg);
    this.response = response;
  }
  name = "ResponseError";
};
var FetchError = class extends Error {
  constructor(cause, msg) {
    super(msg);
    this.cause = cause;
  }
  name = "FetchError";
};
var RequiredError = class extends Error {
  constructor(field, msg) {
    super(msg);
    this.field = field;
  }
  name = "RequiredError";
};
function querystring(params, prefix = "") {
  return Object.keys(params).map((key) => querystringSingleKey(key, params[key], prefix)).filter((part) => part.length > 0).join("&");
}
function querystringSingleKey(key, value, keyPrefix = "") {
  const fullKey = keyPrefix + (keyPrefix.length ? `[${key}]` : key);
  if (value instanceof Array) {
    const multiValue = value.map((singleValue) => encodeURIComponent(String(singleValue))).join(`&${encodeURIComponent(fullKey)}=`);
    return `${encodeURIComponent(fullKey)}=${multiValue}`;
  }
  if (value instanceof Set) {
    const valueAsArray = Array.from(value);
    return querystringSingleKey(key, valueAsArray, keyPrefix);
  }
  if (value instanceof Date) {
    return `${encodeURIComponent(fullKey)}=${encodeURIComponent(value.toISOString())}`;
  }
  if (value instanceof Object) {
    return querystring(value, fullKey);
  }
  return `${encodeURIComponent(fullKey)}=${encodeURIComponent(String(value))}`;
}
var JSONApiResponse = class {
  constructor(raw, transformer = (jsonValue) => jsonValue) {
    this.raw = raw;
    this.transformer = transformer;
  }
  async value() {
    return this.transformer(await this.raw.json());
  }
};
var VoidApiResponse = class {
  constructor(raw) {
    this.raw = raw;
  }
  async value() {
    return void 0;
  }
};
function MemoryMessageInputToJSON(json) {
  return MemoryMessageInputToJSONTyped(json, false);
}
function MemoryMessageInputToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "actor_id": value["actorId"],
    "actor_name": value["actorName"],
    "actor_type": value["actorType"],
    "content": value["content"],
    "event_occurred_at": value["eventOccurredAt"]
  };
}
function PersonaDomainConfigToJSON(json) {
  return PersonaDomainConfigToJSONTyped(json, false);
}
function PersonaDomainConfigToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "description": value["description"],
    "is_default": value["isDefault"],
    "name": value["name"],
    "traits": value["traits"]
  };
}
function PersonaExtractionConfigToJSON(json) {
  return PersonaExtractionConfigToJSONTyped(json, false);
}
function PersonaExtractionConfigToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "actor_types": value["actorTypes"],
    "domains": value["domains"] == null ? void 0 : value["domains"].map(PersonaDomainConfigToJSON),
    "enabled": value["enabled"],
    "model": value["model"]
  };
}
var DecayConfigFunctionEnum = {
  None: "none",
  Exponential: "exponential",
  Linear: "linear",
  Gaussian: "gaussian"
};
function DecayConfigFromJSON(json) {
  return DecayConfigFromJSONTyped(json, false);
}
function DecayConfigFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "_function": json["function"],
    "ratePerDay": json["rate_per_day"] == null ? void 0 : json["rate_per_day"],
    "scaleDays": json["scale_days"] == null ? void 0 : json["scale_days"],
    "zeroAfterDays": json["zero_after_days"] == null ? void 0 : json["zero_after_days"]
  };
}
function DecayConfigToJSON(json) {
  return DecayConfigToJSONTyped(json, false);
}
function DecayConfigToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "function": value["_function"],
    "rate_per_day": value["ratePerDay"],
    "scale_days": value["scaleDays"],
    "zero_after_days": value["zeroAfterDays"]
  };
}
function RelativeStandingConfigFromJSON(json) {
  return RelativeStandingConfigFromJSONTyped(json, false);
}
function RelativeStandingConfigFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "decay": json["decay"] == null ? void 0 : DecayConfigFromJSON(json["decay"]),
    "importance": json["importance"] == null ? void 0 : json["importance"]
  };
}
function RelativeStandingConfigToJSON(json) {
  return RelativeStandingConfigToJSONTyped(json, false);
}
function RelativeStandingConfigToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "decay": DecayConfigToJSON(value["decay"]),
    "importance": value["importance"]
  };
}
function EntityExtractionOverridesToJSON(json) {
  return EntityExtractionOverridesToJSONTyped(json, false);
}
function EntityExtractionOverridesToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "context_window": value["contextWindow"],
    "enable_context": value["enableContext"],
    "entity_types": value["entityTypes"],
    "fallback_messages": value["fallbackMessages"],
    "min_confidence": value["minConfidence"],
    "model": value["model"]
  };
}
function FactExtractionOverridesToJSON(json) {
  return FactExtractionOverridesToJSONTyped(json, false);
}
function FactExtractionOverridesToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "min_importance": value["minImportance"],
    "model": value["model"],
    "strategy": value["strategy"]
  };
}
function MemoryCreateScopeToJSON(json) {
  return MemoryCreateScopeToJSONTyped(json, false);
}
function MemoryCreateScopeToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "document_identifier": value["documentIdentifier"]
  };
}
function CreateMemoryRequestToJSON(json) {
  return CreateMemoryRequestToJSONTyped(json, false);
}
function CreateMemoryRequestToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "entity_extraction_overrides": EntityExtractionOverridesToJSON(value["entityExtractionOverrides"]),
    "fact_extraction_overrides": FactExtractionOverridesToJSON(value["factExtractionOverrides"]),
    "messages": value["messages"].map(MemoryMessageInputToJSON),
    "metadata": value["metadata"],
    "persona_extraction_overrides": PersonaExtractionConfigToJSON(value["personaExtractionOverrides"]),
    "relative_standing": RelativeStandingConfigToJSON(value["relativeStanding"]),
    "scope": MemoryCreateScopeToJSON(value["scope"])
  };
}
function MemoryResponseScopeFromJSON(json) {
  return MemoryResponseScopeFromJSONTyped(json, false);
}
function MemoryResponseScopeFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "actorId": json["actor_id"] == null ? void 0 : json["actor_id"],
    "actorName": json["actor_name"] == null ? void 0 : json["actor_name"],
    "actorType": json["actor_type"] == null ? void 0 : json["actor_type"],
    "chunkId": json["chunk_id"] == null ? void 0 : json["chunk_id"],
    "documentId": json["document_id"] == null ? void 0 : json["document_id"],
    "sourceType": json["source_type"] == null ? void 0 : json["source_type"]
  };
}
function MemoryResponseFromJSON(json) {
  return MemoryResponseFromJSONTyped(json, false);
}
function MemoryResponseFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "activeFrom": json["active_from"] == null ? void 0 : json["active_from"],
    "activeTo": json["active_to"] == null ? void 0 : json["active_to"],
    "appId": json["app_id"] == null ? void 0 : json["app_id"],
    "content": json["content"] == null ? void 0 : json["content"],
    "createdAt": json["created_at"] == null ? void 0 : json["created_at"],
    "id": json["id"] == null ? void 0 : json["id"],
    "metadata": json["metadata"] == null ? void 0 : json["metadata"],
    "relativeStanding": json["relative_standing"] == null ? void 0 : RelativeStandingConfigFromJSON(json["relative_standing"]),
    "scope": json["scope"] == null ? void 0 : MemoryResponseScopeFromJSON(json["scope"]),
    "updatedAt": json["updated_at"] == null ? void 0 : json["updated_at"]
  };
}
function StepTraceFromJSON(json) {
  return StepTraceFromJSONTyped(json, false);
}
function StepTraceFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "durationMs": json["duration_ms"] == null ? void 0 : json["duration_ms"],
    "error": json["error"] == null ? void 0 : json["error"],
    "input": json["input"] == null ? void 0 : json["input"],
    "output": json["output"] == null ? void 0 : json["output"],
    "resultCount": json["result_count"] == null ? void 0 : json["result_count"],
    "stepName": json["step_name"] == null ? void 0 : json["step_name"]
  };
}
function StageTraceFromJSON(json) {
  return StageTraceFromJSONTyped(json, false);
}
function StageTraceFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "durationMs": json["duration_ms"] == null ? void 0 : json["duration_ms"],
    "error": json["error"] == null ? void 0 : json["error"],
    "input": json["input"] == null ? void 0 : json["input"],
    "output": json["output"] == null ? void 0 : json["output"],
    "resultCount": json["result_count"] == null ? void 0 : json["result_count"],
    "stageName": json["stage_name"] == null ? void 0 : json["stage_name"],
    "steps": json["steps"] == null ? void 0 : json["steps"].map(StepTraceFromJSON)
  };
}
function TraceFromJSON(json) {
  return TraceFromJSONTyped(json, false);
}
function TraceFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "stages": json["stages"] == null ? void 0 : json["stages"].map(StageTraceFromJSON),
    "totalMs": json["total_ms"] == null ? void 0 : json["total_ms"]
  };
}
function CreateMemoryResponseFromJSON(json) {
  return CreateMemoryResponseFromJSONTyped(json, false);
}
function CreateMemoryResponseFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "explainTrace": json["explain_trace"] == null ? void 0 : TraceFromJSON(json["explain_trace"]),
    "explicitSkip": json["explicit_skip"] == null ? void 0 : json["explicit_skip"],
    "factsExtracted": json["facts_extracted"] == null ? void 0 : json["facts_extracted"],
    "memories": json["memories"] == null ? void 0 : json["memories"].map(MemoryResponseFromJSON),
    "skippedCount": json["skipped_count"] == null ? void 0 : json["skipped_count"],
    "updatedCount": json["updated_count"] == null ? void 0 : json["updated_count"]
  };
}
function DocumentCreateScopeToJSON(json) {
  return DocumentCreateScopeToJSONTyped(json, false);
}
function DocumentCreateScopeToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "document_identifier": value["documentIdentifier"]
  };
}
function DocumentCreateRequestToJSON(json) {
  return DocumentCreateRequestToJSONTyped(json, false);
}
function DocumentCreateRequestToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "content": value["content"],
    "entity_extraction_overrides": EntityExtractionOverridesToJSON(value["entityExtractionOverrides"]),
    "fact_extraction_overrides": FactExtractionOverridesToJSON(value["factExtractionOverrides"]),
    "metadata": value["metadata"],
    "persona_extraction_overrides": PersonaExtractionConfigToJSON(value["personaExtractionOverrides"]),
    "relative_standing": RelativeStandingConfigToJSON(value["relativeStanding"]),
    "scope": DocumentCreateScopeToJSON(value["scope"])
  };
}
function DocumentViewFromJSON(json) {
  return DocumentViewFromJSONTyped(json, false);
}
function DocumentViewFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "contentOmitted": json["content_omitted"] == null ? void 0 : json["content_omitted"],
    "documentId": json["document_id"] == null ? void 0 : json["document_id"],
    "documentIdentifier": json["document_identifier"] == null ? void 0 : json["document_identifier"],
    "kind": json["kind"] == null ? void 0 : json["kind"],
    "state": json["state"] == null ? void 0 : json["state"],
    "storageUrl": json["storage_url"] == null ? void 0 : json["storage_url"]
  };
}
function IngestionJobStatusFromJSON(json) {
  return IngestionJobStatusFromJSONTyped(json, false);
}
function IngestionJobStatusFromJSONTyped(json, ignoreDiscriminator) {
  return json;
}
function IngestionJobHandleFromJSON(json) {
  return IngestionJobHandleFromJSONTyped(json, false);
}
function IngestionJobHandleFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "jobId": json["job_id"],
    "status": IngestionJobStatusFromJSON(json["status"])
  };
}
function MemoryFilterScopeToJSON(json) {
  return MemoryFilterScopeToJSONTyped(json, false);
}
function MemoryFilterScopeToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "document_id": value["documentId"],
    "source_type": value["sourceType"]
  };
}
function PublicIngestionJobViewFromJSON(json) {
  return PublicIngestionJobViewFromJSONTyped(json, false);
}
function PublicIngestionJobViewFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "document": json["document"] == null ? void 0 : DocumentViewFromJSON(json["document"]),
    "documentId": json["document_id"],
    "error": json["error"] == null ? void 0 : json["error"],
    "jobId": json["job_id"],
    "result": json["result"] == null ? void 0 : CreateMemoryResponseFromJSON(json["result"]),
    "retryable": json["retryable"] == null ? void 0 : json["retryable"],
    "status": IngestionJobStatusFromJSON(json["status"])
  };
}
function RerankerTypeToJSON(value) {
  return value;
}
function SearchMemoryResultFromJSON(json) {
  return SearchMemoryResultFromJSONTyped(json, false);
}
function SearchMemoryResultFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "activeFrom": json["active_from"] == null ? void 0 : json["active_from"],
    "activeTo": json["active_to"] == null ? void 0 : json["active_to"],
    "content": json["content"] == null ? void 0 : json["content"],
    "id": json["id"] == null ? void 0 : json["id"],
    "metadata": json["metadata"] == null ? void 0 : json["metadata"],
    "scope": json["scope"] == null ? void 0 : MemoryResponseScopeFromJSON(json["scope"])
  };
}
function SearchMemoryResponseFromJSON(json) {
  return SearchMemoryResponseFromJSONTyped(json, false);
}
function SearchMemoryResponseFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "memory": json["memory"] == null ? void 0 : SearchMemoryResultFromJSON(json["memory"]),
    "score": json["score"] == null ? void 0 : json["score"]
  };
}
function SearchMemoriesResponseFromJSON(json) {
  return SearchMemoriesResponseFromJSONTyped(json, false);
}
function SearchMemoriesResponseFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "explainTrace": json["explain_trace"] == null ? void 0 : TraceFromJSON(json["explain_trace"]),
    "memories": json["memories"] == null ? void 0 : json["memories"].map(SearchMemoryResponseFromJSON)
  };
}
function SearchMethodToJSON(value) {
  return value;
}
function SearchMemoryRequestToJSON(json) {
  return SearchMemoryRequestToJSONTyped(json, false);
}
function SearchMemoryRequestToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "from_time": value["fromTime"],
    "graph_depth": value["graphDepth"],
    "limit": value["limit"],
    "metadata_filter": value["metadataFilter"],
    "method": SearchMethodToJSON(value["method"]),
    "query": value["query"],
    "reranker_type": RerankerTypeToJSON(value["rerankerType"]),
    "scope": MemoryFilterScopeToJSON(value["scope"]),
    "speaker_actor_id": value["speakerActorId"],
    "to_time": value["toTime"],
    "valid_at": value["validAt"]
  };
}
var SDKDocumentApi = class extends BaseAPI {
  /**
   * Creates request options for sdkCreateDocument without sending the request
   */
  async sdkCreateDocumentRequestOpts(requestParameters) {
    if (requestParameters["xAppID"] == null) {
      throw new RequiredError(
        "xAppID",
        'Required parameter "xAppID" was null or undefined when calling sdkCreateDocument().'
      );
    }
    if (requestParameters["request"] == null) {
      throw new RequiredError(
        "request",
        'Required parameter "request" was null or undefined when calling sdkCreateDocument().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (requestParameters["xAppID"] != null) {
      headerParameters["X-App-ID"] = String(requestParameters["xAppID"]);
    }
    if (this.configuration && this.configuration.apiKey) {
      headerParameters["X-API-Key"] = await this.configuration.apiKey("X-API-Key");
    }
    let urlPath = `/api/v1/sdk/documents`;
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: DocumentCreateRequestToJSON(requestParameters["request"])
    };
  }
  /**
   * Save a document and create its memories with quota and rate limit enforcement
   * Create a document
   */
  async sdkCreateDocumentRaw(requestParameters, initOverrides) {
    const requestOptions = await this.sdkCreateDocumentRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => IngestionJobHandleFromJSON(jsonValue));
  }
  /**
   * Save a document and create its memories with quota and rate limit enforcement
   * Create a document
   */
  async sdkCreateDocument(requestParameters, initOverrides) {
    const response = await this.sdkCreateDocumentRaw(requestParameters, initOverrides);
    return await response.value();
  }
};
var SDKIngestionJobApi = class extends BaseAPI {
  /**
   * Creates request options for getIngestionJob without sending the request
   */
  async getIngestionJobRequestOpts(requestParameters) {
    if (requestParameters["xAppID"] == null) {
      throw new RequiredError(
        "xAppID",
        'Required parameter "xAppID" was null or undefined when calling getIngestionJob().'
      );
    }
    if (requestParameters["id"] == null) {
      throw new RequiredError(
        "id",
        'Required parameter "id" was null or undefined when calling getIngestionJob().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (requestParameters["xAppID"] != null) {
      headerParameters["X-App-ID"] = String(requestParameters["xAppID"]);
    }
    if (this.configuration && this.configuration.apiKey) {
      headerParameters["X-API-Key"] = await this.configuration.apiKey("X-API-Key");
    }
    let urlPath = `/api/v1/sdk/ingestion-jobs/{id}`;
    urlPath = urlPath.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters["id"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Get the coarse state of an ingestion job; a failed job carries a customer-safe error and a retryable flag
   * Get an ingestion job
   */
  async getIngestionJobRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getIngestionJobRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PublicIngestionJobViewFromJSON(jsonValue));
  }
  /**
   * Get the coarse state of an ingestion job; a failed job carries a customer-safe error and a retryable flag
   * Get an ingestion job
   */
  async getIngestionJob(requestParameters, initOverrides) {
    const response = await this.getIngestionJobRaw(requestParameters, initOverrides);
    return await response.value();
  }
};
var SDKMemoryApi = class extends BaseAPI {
  /**
   * Creates request options for createMemory without sending the request
   */
  async createMemoryRequestOpts(requestParameters) {
    if (requestParameters["xAppID"] == null) {
      throw new RequiredError(
        "xAppID",
        'Required parameter "xAppID" was null or undefined when calling createMemory().'
      );
    }
    if (requestParameters["request"] == null) {
      throw new RequiredError(
        "request",
        'Required parameter "request" was null or undefined when calling createMemory().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (requestParameters["xAppID"] != null) {
      headerParameters["X-App-ID"] = String(requestParameters["xAppID"]);
    }
    if (this.configuration && this.configuration.apiKey) {
      headerParameters["X-API-Key"] = await this.configuration.apiKey("X-API-Key");
    }
    let urlPath = `/api/v1/sdk/memories`;
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: CreateMemoryRequestToJSON(requestParameters["request"])
    };
  }
  /**
   * Create a new memory with quota and rate limit enforcement
   * Create memory (SDK)
   */
  async createMemoryRaw(requestParameters, initOverrides) {
    const requestOptions = await this.createMemoryRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => IngestionJobHandleFromJSON(jsonValue));
  }
  /**
   * Create a new memory with quota and rate limit enforcement
   * Create memory (SDK)
   */
  async createMemory(requestParameters, initOverrides) {
    const response = await this.createMemoryRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for deleteMemory without sending the request
   */
  async deleteMemoryRequestOpts(requestParameters) {
    if (requestParameters["xAppID"] == null) {
      throw new RequiredError(
        "xAppID",
        'Required parameter "xAppID" was null or undefined when calling deleteMemory().'
      );
    }
    if (requestParameters["memoryId"] == null) {
      throw new RequiredError(
        "memoryId",
        'Required parameter "memoryId" was null or undefined when calling deleteMemory().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (requestParameters["xAppID"] != null) {
      headerParameters["X-App-ID"] = String(requestParameters["xAppID"]);
    }
    if (this.configuration && this.configuration.apiKey) {
      headerParameters["X-API-Key"] = await this.configuration.apiKey("X-API-Key");
    }
    let urlPath = `/api/v1/sdk/memories/{memory_id}`;
    urlPath = urlPath.replace(`{${"memory_id"}}`, encodeURIComponent(String(requestParameters["memoryId"])));
    return {
      path: urlPath,
      method: "DELETE",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Delete a memory by ID with rate limit enforcement
   * Delete memory (SDK)
   */
  async deleteMemoryRaw(requestParameters, initOverrides) {
    const requestOptions = await this.deleteMemoryRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new VoidApiResponse(response);
  }
  /**
   * Delete a memory by ID with rate limit enforcement
   * Delete memory (SDK)
   */
  async deleteMemory(requestParameters, initOverrides) {
    await this.deleteMemoryRaw(requestParameters, initOverrides);
  }
  /**
   * Creates request options for getMemory without sending the request
   */
  async getMemoryRequestOpts(requestParameters) {
    if (requestParameters["xAppID"] == null) {
      throw new RequiredError(
        "xAppID",
        'Required parameter "xAppID" was null or undefined when calling getMemory().'
      );
    }
    if (requestParameters["memoryId"] == null) {
      throw new RequiredError(
        "memoryId",
        'Required parameter "memoryId" was null or undefined when calling getMemory().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (requestParameters["xAppID"] != null) {
      headerParameters["X-App-ID"] = String(requestParameters["xAppID"]);
    }
    if (this.configuration && this.configuration.apiKey) {
      headerParameters["X-API-Key"] = await this.configuration.apiKey("X-API-Key");
    }
    let urlPath = `/api/v1/sdk/memories/{memory_id}`;
    urlPath = urlPath.replace(`{${"memory_id"}}`, encodeURIComponent(String(requestParameters["memoryId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Get a single memory by ID with rate limit enforcement
   * Get memory by ID (SDK)
   */
  async getMemoryRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getMemoryRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => MemoryResponseFromJSON(jsonValue));
  }
  /**
   * Get a single memory by ID with rate limit enforcement
   * Get memory by ID (SDK)
   */
  async getMemory(requestParameters, initOverrides) {
    const response = await this.getMemoryRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for searchMemories without sending the request
   */
  async searchMemoriesRequestOpts(requestParameters) {
    if (requestParameters["xAppID"] == null) {
      throw new RequiredError(
        "xAppID",
        'Required parameter "xAppID" was null or undefined when calling searchMemories().'
      );
    }
    if (requestParameters["request"] == null) {
      throw new RequiredError(
        "request",
        'Required parameter "request" was null or undefined when calling searchMemories().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (requestParameters["xAppID"] != null) {
      headerParameters["X-App-ID"] = String(requestParameters["xAppID"]);
    }
    if (this.configuration && this.configuration.apiKey) {
      headerParameters["X-API-Key"] = await this.configuration.apiKey("X-API-Key");
    }
    let urlPath = `/api/v1/sdk/memories/search`;
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: SearchMemoryRequestToJSON(requestParameters["request"])
    };
  }
  /**
   * Search memories with quota and rate limit enforcement
   * Search memories (SDK)
   */
  async searchMemoriesRaw(requestParameters, initOverrides) {
    const requestOptions = await this.searchMemoriesRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => SearchMemoriesResponseFromJSON(jsonValue));
  }
  /**
   * Search memories with quota and rate limit enforcement
   * Search memories (SDK)
   */
  async searchMemories(requestParameters, initOverrides) {
    const response = await this.searchMemoriesRaw(requestParameters, initOverrides);
    return await response.value();
  }
};
var DECAY_PARAMETERS = ["ratePerDay", "zeroAfterDays", "scaleDays"];
var OWN_PARAMETER = /* @__PURE__ */ new Map([
  ["none", null],
  ["exponential", "ratePerDay"],
  ["linear", "zeroAfterDays"],
  ["gaussian", "scaleDays"]
]);
function validateDecay(decay) {
  if (decay === void 0) {
    return;
  }
  if (typeof decay !== "object" || decay === null) {
    throw new TypeError("decay must be an object with a function");
  }
  const record = decay;
  const fn = record.function;
  if (typeof fn !== "string" || !OWN_PARAMETER.has(fn)) {
    throw new TypeError(
      `unknown decay function ${JSON.stringify(fn) ?? String(fn)}: expected none, exponential, linear or gaussian`
    );
  }
  const own = OWN_PARAMETER.get(fn) ?? null;
  if (own !== null) {
    const value = record[own];
    if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
      throw new TypeError(`decay function '${fn}' requires ${own} to be a finite number greater than 0`);
    }
  }
  for (const name of DECAY_PARAMETERS) {
    if (name !== own && record[name] !== void 0) {
      throw new TypeError(`decay function '${fn}' does not take the parameter ${name}`);
    }
  }
}
var DEFAULT_TIMEOUT_MS = 1e4;
function combineSignals(timeoutSignal, callerSignal) {
  if (!callerSignal) {
    return timeoutSignal;
  }
  if (typeof AbortSignal.any === "function") {
    return AbortSignal.any([timeoutSignal, callerSignal]);
  }
  const controller = new AbortController();
  if (callerSignal.aborted) {
    controller.abort(callerSignal.reason);
    return controller.signal;
  }
  const onCallerAbort = () => controller.abort(callerSignal.reason);
  callerSignal.addEventListener("abort", onCallerAbort, { once: true });
  timeoutSignal.addEventListener(
    "abort",
    () => {
      callerSignal.removeEventListener("abort", onCallerAbort);
      controller.abort(timeoutSignal.reason);
    },
    { once: true }
  );
  return controller.signal;
}
function createDefaultFetch(timeoutMs, baseFetch) {
  return (input, init) => {
    const signal = combineSignals(AbortSignal.timeout(timeoutMs), init?.signal);
    return (baseFetch ?? globalThis.fetch)(input, { ...init, signal });
  };
}
var SmriteaError = class extends Error {
  httpStatus;
  code;
  body;
  retryable;
  /** Server request ID: the body `request_id`, else the `X-Request-ID` response header. */
  requestId;
  constructor(message, httpStatus, code, body, retryable = false, requestId) {
    super(message);
    this.name = "SmriteaError";
    this.httpStatus = httpStatus;
    this.code = code ?? "INTERNAL_ERROR";
    this.body = body;
    this.retryable = retryable;
    this.requestId = requestId;
    Object.setPrototypeOf(this, new.target.prototype);
  }
};
var SmriteaUnauthorizedError = class extends SmriteaError {
  constructor(message, httpStatus, code, body, retryable = false, requestId) {
    super(message, httpStatus ?? 401, code, body, retryable, requestId);
    this.name = "SmriteaUnauthorizedError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
};
var SmriteaNotFoundError = class extends SmriteaError {
  constructor(message, httpStatus, code, body, retryable = false, requestId) {
    super(message, httpStatus ?? 404, code, body, retryable, requestId);
    this.name = "SmriteaNotFoundError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
};
var SmriteaBadRequestError = class extends SmriteaError {
  constructor(message, httpStatus, code, body, retryable = false, requestId) {
    super(message, httpStatus ?? 400, code, body, retryable, requestId);
    this.name = "SmriteaBadRequestError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
};
var SmriteaPaymentRequiredError = class extends SmriteaError {
  constructor(message, httpStatus, code, body, retryable = false, requestId) {
    super(message, httpStatus ?? 402, code, body, retryable, requestId);
    this.name = "SmriteaPaymentRequiredError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
};
var SmriteaTooManyRequestsError = class extends SmriteaError {
  retryAfter;
  constructor(message, httpStatus, retryAfter, code, body, retryable = true, requestId) {
    super(message, httpStatus ?? 429, code, body, retryable, requestId);
    this.name = "SmriteaTooManyRequestsError";
    this.retryAfter = retryAfter;
    Object.setPrototypeOf(this, new.target.prototype);
  }
};
var SmriteaForbiddenError = class extends SmriteaError {
  constructor(message, httpStatus, code, body, retryable = false, requestId) {
    super(message, httpStatus ?? 403, code, body, retryable, requestId);
    this.name = "SmriteaForbiddenError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
};
var SmriteaConflictError = class extends SmriteaError {
  constructor(message, httpStatus, code, body, retryable = false, requestId) {
    super(message, httpStatus ?? 409, code, body, retryable, requestId);
    this.name = "SmriteaConflictError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
};
var SmriteaUnprocessableError = class extends SmriteaError {
  constructor(message, httpStatus, code, body, retryable = false, requestId) {
    super(message, httpStatus ?? 422, code, body, retryable, requestId);
    this.name = "SmriteaUnprocessableError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
};
function toWireDecay(decay) {
  if (decay === void 0) {
    return void 0;
  }
  switch (decay.function) {
    case "none":
      return { _function: DecayConfigFunctionEnum.None };
    case "exponential":
      return { _function: DecayConfigFunctionEnum.Exponential, ratePerDay: decay.ratePerDay };
    case "linear":
      return { _function: DecayConfigFunctionEnum.Linear, zeroAfterDays: decay.zeroAfterDays };
    case "gaussian":
      return { _function: DecayConfigFunctionEnum.Gaussian, scaleDays: decay.scaleDays };
  }
}
function toWireRelativeStanding(standing) {
  if (standing === void 0) {
    return void 0;
  }
  return {
    importance: standing.importance,
    decay: toWireDecay(standing.decay)
  };
}
var RETRY_CAP_MS = 3e4;
var TRACE_ID_PATTERN = /^[A-Za-z0-9._:-]{8,100}$/;
var TRACE_ID_ERROR_MESSAGE = "trace_id must be 8-100 characters of A-Z, a-z, 0-9, dot, underscore, colon or hyphen";
var SmriteaClient = class {
  appId;
  api;
  documentApi;
  ingestionJobApi;
  maxRetries;
  constructor(config) {
    this.appId = config.appId;
    this.maxRetries = Math.max(0, config.maxRetries ?? 2);
    if (config.traceId !== void 0 && !TRACE_ID_PATTERN.test(config.traceId)) {
      throw new TypeError(TRACE_ID_ERROR_MESSAGE);
    }
    const configuration = new Configuration({
      basePath: config.baseUrl?.replace(/\/$/, "") ?? "https://api-us.smritea.ai",
      apiKey: config.apiKey,
      fetchApi: config.fetch ?? createDefaultFetch(DEFAULT_TIMEOUT_MS),
      headers: config.traceId !== void 0 ? { "X-Trace-ID": config.traceId } : void 0
    });
    this.api = new SDKMemoryApi(configuration);
    this.documentApi = new SDKDocumentApi(configuration);
    this.ingestionJobApi = new SDKIngestionJobApi(configuration);
  }
  /**
   * Save one document. Calls POST /documents and returns an ingestion job handle (not the document id).
   * A new document gets its own queued job. A duplicate returns the handle of its latest job.
   * A duplicate with no job throws `SmriteaConflictError` (code `DUPLICATE_DOCUMENT`).
   */
  async add(content, options) {
    validateDecay(options?.relativeStanding?.decay);
    this.validateMetadata(options?.metadata);
    return this.withRetry(
      () => this.documentApi.sdkCreateDocument({
        xAppID: this.appId,
        request: {
          content,
          scope: options?.documentIdentifier !== void 0 ? { documentIdentifier: options.documentIdentifier } : void 0,
          metadata: options?.metadata,
          relativeStanding: toWireRelativeStanding(options?.relativeStanding)
        }
      })
    );
  }
  /**
   * Save a conversation. Calls POST /memories and returns an ingestion job handle.
   * A new document gets its own queued job. A duplicate returns the handle of its latest job.
   * A duplicate with no job throws `SmriteaConflictError` (code `DUPLICATE_DOCUMENT`).
   */
  async addConversation(messages, options) {
    if (!Array.isArray(messages) || messages.length === 0) {
      throw new SmriteaBadRequestError("messages must be a non-empty list", 400);
    }
    validateDecay(options?.relativeStanding?.decay);
    this.validateMetadata(options?.metadata);
    return this.withRetry(
      () => this.api.createMemory({
        xAppID: this.appId,
        request: {
          messages: messages.map((message) => ({
            actorId: message.actorId,
            actorType: message.actorType,
            content: message.content,
            actorName: message.actorName,
            eventOccurredAt: message.eventOccurredAt
          })),
          scope: options?.documentIdentifier !== void 0 ? { documentIdentifier: options.documentIdentifier } : void 0,
          metadata: options?.metadata,
          relativeStanding: toWireRelativeStanding(options?.relativeStanding)
        }
      })
    );
  }
  async search(query, options) {
    const response = await this.withRetry(
      () => this.api.searchMemories({
        xAppID: this.appId,
        request: {
          query,
          speakerActorId: options?.speakerActorId,
          scope: options?.scope ? {
            documentId: options.scope.documentId,
            sourceType: options.scope.sourceType
          } : void 0,
          limit: options?.limit,
          graphDepth: options?.graphDepth,
          fromTime: options?.fromTime,
          toTime: options?.toTime,
          validAt: options?.validAt,
          method: options?.method,
          rerankerType: options?.rerankerType,
          metadataFilter: options?.metadataFilter
        }
      })
    );
    return response.memories ?? [];
  }
  async get(memoryId) {
    return this.withRetry(() => this.api.getMemory({ xAppID: this.appId, memoryId }));
  }
  /**
   * Read the state of one ingestion job. Calls GET /ingestion-jobs/{id} once and returns the job view.
   * It does not wait: poll it until `status` is `completed` or `failed`.
   */
  async getIngestionJob(jobId) {
    return this.withRetry(() => this.ingestionJobApi.getIngestionJob({ xAppID: this.appId, id: jobId }));
  }
  async delete(memoryId) {
    await this.withRetry(async () => {
      const response = await this.api.deleteMemoryRaw({ xAppID: this.appId, memoryId });
      await response.raw.arrayBuffer();
    });
  }
  async getAll(options) {
    throw new Error(
      "getAll() is not yet available. The list memories endpoint is pending dashboard testing. Use search() to find specific memories."
    );
  }
  // ------------------------------------------------------------------
  // Private helpers
  // ------------------------------------------------------------------
  /** Reject metadata that is not a plain object, before any network call. */
  validateMetadata(metadata) {
    if (metadata !== void 0 && (typeof metadata !== "object" || metadata === null || Array.isArray(metadata))) {
      throw new SmriteaBadRequestError("metadata must be a plain object (dictionary)", 400);
    }
  }
  /**
   * Execute fn, retrying on HTTP 429 up to maxRetries times.
   *
   * Sleep strategy per attempt:
   * 1. Retry-After header value (seconds), capped at 30 s.
   * 2. Exponential backoff (1 s, 2 s, 4 s, …) with ±25 % jitter, capped at 30 s.
   *
   * After all retries are exhausted the 429 is re-raised as SmriteaTooManyRequestsError
   * with retryAfter populated from the final response header if available.
   */
  async withRetry(fn) {
    for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
      try {
        return await fn();
      } catch (err) {
        if (err instanceof ResponseError && err.response.status === 429 && attempt < this.maxRetries) {
          await new Promise(
            (resolve) => setTimeout(resolve, this.retryDelayMs(attempt, this.parseRetryAfter(err.response)))
          );
          continue;
        }
        await this.handleError(err);
      }
    }
    throw new Error("unreachable");
  }
  /** Calculate sleep duration in milliseconds for a retry attempt. */
  retryDelayMs(attempt, retryAfterSeconds) {
    if (retryAfterSeconds !== void 0 && retryAfterSeconds > 0) {
      return Math.min(retryAfterSeconds * 0.9 * 1e3, RETRY_CAP_MS);
    }
    const baseMs = Math.min(1e3 * Math.pow(2, attempt), RETRY_CAP_MS);
    const jitter = baseMs * (0.75 + 0.5 * Math.random());
    return Math.min(jitter, RETRY_CAP_MS);
  }
  /** Extract the Retry-After header value in seconds, or undefined. */
  parseRetryAfter(response) {
    const header = response.headers.get("Retry-After");
    if (header === null) return void 0;
    const parsed = parseInt(header, 10);
    return isNaN(parsed) ? void 0 : parsed;
  }
  async handleError(err) {
    if (err instanceof ResponseError) {
      const status = err.response.status;
      const errorData = await this.extractErrorData(err.response);
      const message = errorData.message || err.message;
      const code = errorData.code;
      const body = errorData.body;
      const retryable = errorData.retryable;
      const requestId = this.extractRequestId(err.response, body);
      switch (status) {
        case 400:
          throw new SmriteaBadRequestError(message, status, code, body, retryable, requestId);
        case 401:
          throw new SmriteaUnauthorizedError(message, status, code, body, retryable, requestId);
        case 402:
          throw new SmriteaPaymentRequiredError(message, status, code, body, retryable, requestId);
        case 403:
          throw new SmriteaForbiddenError(message, status, code, body, retryable, requestId);
        case 404:
          throw new SmriteaNotFoundError(message, status, code, body, retryable, requestId);
        case 409:
          throw new SmriteaConflictError(message, status, code, body, retryable, requestId);
        case 422:
          throw new SmriteaUnprocessableError(message, status, code, body, retryable, requestId);
        case 429:
          throw new SmriteaTooManyRequestsError(message, status, this.parseRetryAfter(err.response), code, body, true, requestId);
        default:
          throw new SmriteaError(message, status, code, body, retryable, requestId);
      }
    }
    throw new SmriteaError(String(err));
  }
  /**
   * Resolve the server request ID: the non-empty body `request_id` string, else the
   * `X-Request-ID` response header. `Headers.get` is case-insensitive by the Fetch spec.
   */
  extractRequestId(response, body) {
    if (body && typeof body === "object") {
      const bodyRequestId = body.request_id;
      if (typeof bodyRequestId === "string" && bodyRequestId) {
        return bodyRequestId;
      }
    }
    return response.headers.get("X-Request-ID") || void 0;
  }
  /** Attempt to extract error data ("message", "code", and "retryable" fields) from the response body JSON. */
  async extractErrorData(response) {
    try {
      const body = await response.clone().json();
      if (body && typeof body === "object") {
        const message = body.message;
        const code = body.code;
        const retryable = body.retryable;
        if (typeof message === "string" && message) {
          return {
            message,
            code: typeof code === "string" ? code : void 0,
            retryable: typeof retryable === "boolean" ? retryable : void 0,
            body
          };
        }
      }
      return { message: "", body };
    } catch {
    }
    return { message: "" };
  }
};

// scripts/context-hook.js
var PLUGIN_TRACE_ORIGIN = "smritea-plugin";
var PLUGIN_TRACE_ID = (0, import_config2.buildTraceId)(/* @__PURE__ */ new Date(), PLUGIN_TRACE_ORIGIN);
async function main() {
  const { memoryBaseUrl, selectedAppAPIKey, selectedAppId, projectName } = resolveConfig();
  if (!selectedAppId) {
    console.log("[smritea] No app selected. Run `smritea-mcp configure` to set an app.");
    process.exit(0);
  }
  if (!selectedAppAPIKey) {
    console.log("[smritea] Not configured. Run `smritea-mcp login` to set up.");
    process.exit(0);
  }
  const client = new SmriteaClient({
    apiKey: selectedAppAPIKey,
    appId: selectedAppId,
    baseUrl: memoryBaseUrl,
    traceId: PLUGIN_TRACE_ID
  });
  const searchOptions = {};
  if (projectName) {
    searchOptions.metadataFilter = { project_name: projectName };
  }
  const results = await client.search("session context relevant memories", searchOptions);
  const context = formatContext(results);
  if (context) {
    console.log(context);
  }
}
main().catch((err) => {
  process.stderr.write(`[smritea] Warning: failed to load session context: ${err.message}
`);
  process.exit(0);
});
