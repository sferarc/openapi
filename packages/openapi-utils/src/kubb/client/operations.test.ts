import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createKubb } from "kubb";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { createConfig } from "../index";
import spec from "./fixtures/params.json" with { type: "json" };

const FETCHER = `
export type FetcherConfig = { fetchImpl: (url: string, init: RequestInit) => Promise<Response>; baseUrl?: string };
export type ErrorWrapper<T> = { status: number; payload: T };

export default async function client({ url, method, queryParams, headers, body, fetchImpl, baseUrl = "https://api.test" }: any) {
	const search = new URLSearchParams();
	for (const [key, value] of Object.entries(queryParams ?? {})) {
		if (value == null) continue;
		for (const item of Array.isArray(value) ? value : [value]) search.append(key, String(item));
	}
	const query = search.toString();
	const response = await fetchImpl(\`\${baseUrl}\${url}\${query ? \`?\${query}\` : ""}\`, { method, headers, body });
	return response.json();
}
`;

type Operation = (params?: Record<string, unknown>) => Promise<unknown>;

let root: string;
let source: string;
let types: string;
let operations: Record<
	| "getMember"
	| "deletePolicy"
	| "getHealth"
	| "listZones"
	| "uploadScript"
	| "inviteMember"
	| "uploadLogo"
	| "createScimUser"
	| "produceMessages",
	Operation
>;

beforeAll(async () => {
	root = mkdtempSync(join(tmpdir(), "openapi-utils-operations-"));
	writeFileSync(join(root, "fetcher.ts"), FETCHER);

	const config = createConfig({ outputPath: "./gen", importPath: "../fetcher", skipZod: true });
	const { diagnostics } = await createKubb({ ...config, root, input: spec }).safeBuild();
	expect(diagnostics.filter((diagnostic) => diagnostic.severity === "error")).toEqual([]);

	source = readFileSync(join(root, "gen/components.ts"), "utf8");
	types = readFileSync(join(root, "gen/types.ts"), "utf8");
	operations = await import(join(root, "gen/components.ts"));
}, 60_000);

afterAll(() => {
	rmSync(root, { recursive: true, force: true });
});

function fakeFetch() {
	return vi.fn(async (_url: string, _init: RequestInit) => Response.json({ ok: true }));
}

describe("generated operations", () => {
	it("reads non-identifier path parameters with bracket access", () => {
		expect(source).toContain('pathParams["team-id"]');
		expect(source).not.toContain("pathParams.team-id");
	});

	it("types parameters with the plugin-ts types, refs and unions included", () => {
		expect(source).toContain("pathParams: GetMemberPath;");
		expect(source).toContain("headers?: Partial<GetMemberHeaders>;");
		expect(source).not.toMatch(/: unknown\b/);

		expect(types).toContain("cursor?: (Cursor | null) | undefined;");
		expect(types).toContain("status?: (GetMemberStatusKey | number) | undefined;");
	});

	it("requires queryParams only when the operation has a required query parameter", () => {
		expect(source).toContain("queryParams: GetMemberQuery;");
		expect(types).toContain("fields: string;");
		expect(source).toContain("queryParams?: Partial<ListZonesQuery>;");
	});

	it("requires headers only when the operation has a required header parameter", () => {
		expect(source).toContain("headers: DeletePolicyHeaders;");
		expect(types).toMatch(/["']If-Match["']: string;/);
		expect(source).toContain("headers?: Partial<GetMemberHeaders>;");
	});

	it("sends a required header param", async () => {
		const fetchImpl = fakeFetch();
		await operations.deletePolicy({
			pathParams: { id: "p1" },
			headers: { "If-Match": '"3"' },
			config: { fetchImpl },
		});

		const [url, init] = fetchImpl.mock.calls[0]!;
		expect(url).toBe("https://api.test/policies/p1");
		expect(init).toMatchObject({ method: "DELETE", headers: { "If-Match": '"3"' } });
	});

	it("encodes path parameters, keeps a falsy value and forwards query and header params", async () => {
		const fetchImpl = fakeFetch();
		await operations.getMember({
			pathParams: { "team-id": "a/b c", member_id: 0 },
			queryParams: { fields: "id,name", limit: undefined },
			headers: { "X-Trace-Id": "trace-1" },
			config: { fetchImpl },
		});

		expect(fetchImpl).toHaveBeenCalledOnce();
		const [url, init] = fetchImpl.mock.calls[0]!;
		expect(url).toBe("https://api.test/teams/a%2Fb%20c/members/0?fields=id%2Cname");
		expect(init).toMatchObject({ method: "GET", headers: { "X-Trace-Id": "trace-1" } });
	});

	it("lets a call's header params override config headers, unless left undefined", async () => {
		const fetchImpl = fakeFetch();
		const call = (traceId: string | undefined) =>
			operations.getMember({
				pathParams: { "team-id": "t", member_id: 1 },
				queryParams: { fields: "id" },
				headers: { "X-Trace-Id": traceId },
				config: { fetchImpl, headers: { "X-Trace-Id": "from-config", "X-Other": "kept" } },
			});

		await call("from-call");
		await call(undefined);

		expect(fetchImpl.mock.calls[0]![1].headers).toEqual({
			"X-Trace-Id": "from-call",
			"X-Other": "kept",
		});
		expect(fetchImpl.mock.calls[1]![1].headers).toEqual({
			"X-Trace-Id": "from-config",
			"X-Other": "kept",
		});
	});

	it.each([
		["a missing parameter", { pathParams: { member_id: 1 } }, "team-id"],
		["an empty parameter", { pathParams: { "team-id": "t", member_id: "" } }, "member_id"],
		["omitted pathParams", {}, "team-id"],
	])("rejects %s before calling fetch", async (_, params, field) => {
		const fetchImpl = fakeFetch();
		await expect(operations.getMember({ ...params, config: { fetchImpl } })).rejects.toThrow(
			`Missing required path parameter: ${field}`,
		);
		expect(fetchImpl).not.toHaveBeenCalled();
	});

	it("types responses that are not application/json from their own media type", () => {
		expect(types).toMatch(/export type DownloadExportStatus200 = Blob;?/);
		expect(types).toMatch(/export type DownloadExportStatus404 = string;?/);
		expect(types).toMatch(/export type CreateScimUserStatus201 = \{\s*id\?: string/);
		// The fetchers return a multipart body from response.text(), whatever its schema says.
		expect(types).toMatch(/export type GetSnippetContentStatus200 = string;?/);
	});

	it("joins non-exploded array query params and repeats exploded ones", async () => {
		const fetchImpl = fakeFetch();
		await operations.listZones({
			queryParams: { type: ["full", "partial"], "filter.ids": [1, 2], tag: ["a", "b"], name: "x" },
			config: { fetchImpl },
		});
		expect(fetchImpl.mock.calls[0]![0]).toBe(
			"https://api.test/zones?type=full%2Cpartial&filter.ids=1%7C2&tag=a&tag=b&name=x",
		);
		expect(source).not.toContain("queryParams.name.join");

		await operations.listZones({ config: { fetchImpl } });
		expect(fetchImpl.mock.calls[1]![0]).toBe("https://api.test/zones");
	});

	it("calls the x-server-url of inlinePathServers, filling its variables from path params", async () => {
		const fetchImpl = fakeFetch();
		await operations.produceMessages({
			pathParams: { stream_id: "a1 b", stream: "orders" },
			body: { value: "x" },
			config: { fetchImpl, baseUrl: "https://api.other" },
		});
		expect(fetchImpl.mock.calls[0]![0]).toBe(
			"https://a1%20b.streams.test/v1/streams/orders/messages",
		);
		expect(types).toMatch(/export type ProduceMessagesPath = \{[^}]*stream_id: string;/);

		await expect(
			operations.produceMessages({
				pathParams: { stream: "orders" },
				body: {},
				config: { fetchImpl },
			}),
		).rejects.toThrow("Missing required path parameter: stream_id");
	});

	it("calls an operation without parameters", async () => {
		const fetchImpl = fakeFetch();
		await expect(operations.getHealth({ config: { fetchImpl } })).resolves.toEqual({ ok: true });
		expect(fetchImpl.mock.calls[0]![0]).toBe("https://api.test/health");
	});

	it("keeps a */ in a spec summary or description inside the generated JSDoc", () => {
		const jsDoc = source.match(
			/\/\*\*\n((?: \*.*\n)*?) \*\/\nexport async function getHealth\(/,
		)?.[1];
		expect(jsDoc).toContain(" * @summary Health of the /v1/* / routes\n");
		expect(jsDoc).toContain(
			" * @description Matches routes like /v1/* /status. * / globalThis.closedJsDoc = true; /*\n",
		);
		expect(Reflect.has(globalThis, "closedJsDoc")).toBe(false);
	});

	it("sends array items as repeated parts and objects as JSON in a multipart body", async () => {
		const fetchImpl = fakeFetch();
		const worker = new Blob(["export default {}"], { type: "application/javascript+module" });
		await operations.uploadScript({
			pathParams: { name: "app" },
			body: {
				files: [worker, worker],
				metadata: { main_module: "worker.js" },
				tags: ["a", "b"],
				size: 3,
				draft: false,
				note: null,
			},
			config: { fetchImpl },
		});

		const form = fetchImpl.mock.calls[0]![1].body;
		expect(form).toBeInstanceOf(FormData);
		if (!(form instanceof FormData)) return;
		expect(form.getAll("files")).toHaveLength(2);
		expect(form.get("metadata")).toBe('{"main_module":"worker.js"}');
		expect(form.getAll("tags")).toEqual(["a", "b"]);
		expect(form.get("size")).toBe("3");
		expect(form.get("draft")).toBe("false");
		expect(form.has("note")).toBe(false);
	});

	it("sends a url-encoded body as form fields with its content type", async () => {
		const fetchImpl = fakeFetch();
		await operations.inviteMember({
			pathParams: { org: "acme" },
			body: {
				email: "a+b@example.com",
				roles: ["admin", "billing"],
				profile: { firstName: "Ada" },
				notify: false,
				note: null,
			},
			config: { fetchImpl },
		});

		const init = fetchImpl.mock.calls[0]![1];
		expect(init.headers).toMatchObject({ "Content-Type": "application/x-www-form-urlencoded" });
		expect(init.body).toBeInstanceOf(URLSearchParams);
		expect(String(init.body)).toBe(
			"email=a%2Bb%40example.com&roles=admin&roles=billing&profile=%7B%22firstName%22%3A%22Ada%22%7D&notify=false",
		);
	});

	it("refuses a file in a url-encoded body instead of sending it as text", async () => {
		const fetchImpl = fakeFetch();
		await expect(
			operations.inviteMember({
				pathParams: { org: "acme" },
				body: { email: "a@example.com", avatar: new Blob(["png"]) },
				config: { fetchImpl },
			}),
		).rejects.toThrow("Cannot send the file in field avatar as application/x-www-form-urlencoded");
		expect(fetchImpl).not.toHaveBeenCalled();
	});

	it("sends a url-encoded body with a binary field as multipart", async () => {
		const fetchImpl = fakeFetch();
		const image = new Blob(["png"], { type: "image/png" });
		await operations.uploadLogo({
			pathParams: { org: "acme" },
			body: { image, tag: "brand" },
			config: { fetchImpl },
		});

		const init = fetchImpl.mock.calls[0]![1];
		expect(init.headers).toMatchObject({ "Content-Type": "multipart/form-data" });
		const form = init.body as FormData;
		expect(form).toBeInstanceOf(FormData);
		expect(await (form.get("image") as Blob).text()).toBe("png");
		expect(form.get("tag")).toBe("brand");
	});

	it("types a JSON response with an ndjson variant as the JSON body or an array of lines", () => {
		expect(types).toMatch(/export type RunCommandStatus200XNdjson = \{[^}]*\}\[\];?/);
		expect(types).toContain(
			"export type RunCommandStatus200 = RunCommandStatus200Json | RunCommandStatus200XNdjson",
		);
	});

	it("sends a JSON suffix body as JSON with its content type", async () => {
		const fetchImpl = fakeFetch();
		await operations.createScimUser({
			pathParams: { org: "acme" },
			body: { userName: "ada@example.com", active: true },
			config: { fetchImpl },
		});

		const init = fetchImpl.mock.calls[0]![1];
		expect(init).toMatchObject({
			method: "POST",
			headers: { "Content-Type": "application/scim+json" },
			body: '{"userName":"ada@example.com","active":true}',
		});
	});

	it("sends a JSON suffix body given as text or bytes as is", async () => {
		const fetchImpl = fakeFetch();
		const text = '{ "userName": "ada@example.com" }';
		const bytes = new TextEncoder().encode(text);
		await operations.createScimUser({
			pathParams: { org: "acme" },
			body: text,
			config: { fetchImpl },
		});
		await operations.createScimUser({
			pathParams: { org: "acme" },
			body: bytes,
			config: { fetchImpl },
		});

		expect(fetchImpl.mock.calls[0]![1].body).toBe(text);
		expect(fetchImpl.mock.calls[1]![1].body).toBe(bytes);
		expect(source).toMatch(
			/export async function createScimUser\([^)]*body: CreateScimUserBody \| Blob \| ArrayBuffer \| Uint8Array \| ReadableStream \| string;/,
		);
	});
});
