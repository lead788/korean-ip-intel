export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface GetIpIntelInput {
	/** 조회할 IP 주소입니다. IPv4·IPv6 모두 받습니다. 예: `8.8.8.8`, `2001:4860:4860::8888`. `address`라는 이름으로 보내도 됩니다. */
	ip: string;
}
/** IP 평판 통합 조회 */
export function getIpIntel(input: GetIpIntelInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	getIpIntel(input: GetIpIntelInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof getIpIntel;
export default main;
