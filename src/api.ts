import axios from "axios";

import type { MessageKey, Params } from "./i18n";

const API_URL = "https://protopedia.net/v2/api/prototype/list";

export const TOKEN_KEY = "api_token";
export const PROTOTYPE_ID_KEY = "prototype_id";

// the token is 32 hex letters
export const isValidToken = (token: string) => /[a-f0-9]{32}/.test(token);

// the failure of a fetch: the text is made where it is shown (language of the user)
export type FetchError = {
  severity: "warning" | "error";
  key: MessageKey;
  params: Params;
};

export type FetchResult =
  { ok: true; results: PrototypeRawData[] } | ({ ok: false } & FetchError);

// Fetch a prototype from ProtoPedia API Ver 2.0. Never throws: the failure is returned
// with the message for the user.
export const fetchPrototype = async (
  token: string,
  prototypeId: number,
): Promise<FetchResult> => {
  try {
    console.debug(`sending requesting to ${API_URL}`);
    const res = await axios.get<PrototypeListResponse>(API_URL, {
      params: { prototypeId },
      headers: { Authorization: `Bearer ${token}` },
    });
    console.debug("raw response: ", res);

    // NOTE: "results" does not exist when count is 0
    const results = res.data.results ?? [];
    if (results.length === 0) {
      return {
        ok: false,
        severity: "warning",
        key: "error.noPrototype",
        params: { id: prototypeId },
      };
    }
    return { ok: true, results };
  } catch (error) {
    console.log(error);
    // no response (network, CORS ...) -> status 0
    const status: number = axios.isAxiosError(error)
      ? (error.response?.status ?? 0)
      : 0;
    if (status === 401 || status === 403) {
      return {
        ok: false,
        severity: "error",
        key: "error.denied",
        params: { status },
      };
    }
    if (status > 0) {
      return {
        ok: false,
        severity: "error",
        key: "error.http",
        params: { id: prototypeId, status },
      };
    }
    return {
      ok: false,
      severity: "error",
      key: "error.network",
      params: {
        message: error instanceof Error ? error.message : String(error),
      },
    };
  }
};
