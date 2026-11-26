import axios from "axios";

const API_URL = "https://protopedia.net/v2/api/prototype/list";

export const TOKEN_KEY = "api_token";
export const PROTOTYPE_ID_KEY = "prototype_id";

// the token is 32 hex letters
export const isValidToken = (token: string) => /[a-f0-9]{32}/.test(token);

export type FetchResult =
  | { ok: true; results: PrototypeRawData[] }
  | { ok: false; severity: "warning" | "error"; msg: string };

// Fetch a prototype from ProtoPedia API Ver 2.0. Never throws: the failure is returned
// with a message for the user.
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
        msg: `No prototype-${prototypeId} in ProtoPedia-API`,
      };
    }
    return { ok: true, results };
  } catch (error) {
    console.log(error);
    // no response (network, CORS ...) -> status 0
    const status: number = axios.isAxiosError(error)
      ? (error.response?.status ?? 0)
      : 0;
    const msg =
      status === 401 || status === 403
        ? `Access denied (${status}): check the access token`
        : status > 0
          ? `Fail to fetch prototype-${prototypeId} (HTTP ${status})`
          : `Network error: ${error instanceof Error ? error.message : error}`;
    return { ok: false, severity: "error", msg };
  }
};
