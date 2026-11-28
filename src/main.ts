import { randomUUID } from "node:crypto";
import { homedir } from "node:os";
import { join } from "node:path";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { isReadOnly, loadConfig } from "./config.js";
import { createAdsClient, GOOGLE_ADS_BASE_URL } from "./google/ads-client.js";
import { createServiceAccountTokenProvider } from "./google/auth.js";
import { createServer } from "./server.js";

const config = loadConfig(process.env);

serveStdio(() =>
	createServer({
		config,
		readOnly: isReadOnly(process.env),
		connect: ({ keyFile }) => {
			const getToken = createServiceAccountTokenProvider(keyFile);
			return {
				getToken,
				ads: createAdsClient({ baseUrl: GOOGLE_ADS_BASE_URL, fetch: globalThis.fetch, getToken }),
			};
		},
		changes: {
			historyFile: join(homedir(), ".adsmart", "historico.jsonl"),
			now: Date.now,
			newId: randomUUID,
		},
	}),
);
