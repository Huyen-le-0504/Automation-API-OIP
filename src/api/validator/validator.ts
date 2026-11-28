import { expect } from "@playwright/test";
import { AxiosResponse } from "axios";
import { Utils } from "../../common/utils/utils";

export class ApiValidator {
    // ===== INTERNAL HELPER =====
    static getValueByPath(obj: any, path: string): any {
        if (!obj || !path) return undefined;

        const normalizedPath = path
            .replace(/^\$\./, "")
            .replace(/^\$/, "")
            .replace(/\[(\d+)\]/g, ".$1");

        const keys = normalizedPath.split(".").filter(Boolean);

        return keys.reduce((current, key) => {
            if (current == null) return undefined;
            return current[key];
        }, obj);
    }

    // ===== STATUS CODE =====
    static statusCode(response: AxiosResponse, expected: number) {
        expect(response.status).toBe(expected);
    }

    // ===== FULL JSON COMPARE =====
    static matchJsonFile(actual: any, fileName: string) {
        const expected = Utils.loadResponsePayload(fileName);
        expect(actual).toStrictEqual(expected);
    }

    // ===== PARTIAL JSON (dot path) =====
    // static matchPartialJson(actual: any, partial: Record<string, any>) {
    //     for (const key in partial) {
    //         const actualValue = this.getValueByPath(actual, key);
    //         expect(actualValue).toEqual(partial[key]);
    //     }
    // }

    // ===== BODY CONTAINS TEXT =====
    static bodyContains(actual: any, text: string) {
        const json = JSON.stringify(actual);
        expect(json).toContain(text);
    }

    // ===== BODY CONTAINS JSON PATH VALUES =====
    static containsJson(body: any, expected: Record<string, any>) {
        Object.entries(expected).forEach(([path, value]) => {
            const actual = this.getValueByPath(body, path);
            expect(actual).toEqual(value);
        });
    }

    // ===== ARRAY LENGTH =====
    static arrayLength(obj: any, path: string, expectedLength: number) {
        const arr = this.getValueByPath(obj, path);
        expect(Array.isArray(arr)).toBeTruthy();
        expect(arr.length).toBe(expectedLength);
    }

    static expectArrayLengthGreaterThan(body: any, path: string, minLength: number) {
        const arr = this.getValueByPath(body, path);
        expect(Array.isArray(arr)).toBeTruthy();
        expect(arr.length).toBeGreaterThan(minLength);
    }

    static expectArrayLengthLessThan(body: any, path: string, maxLength: number) {
        const arr = this.getValueByPath(body, path);
        expect(Array.isArray(arr)).toBeTruthy();
        expect(arr.length).toBeLessThan(maxLength);
    }
    static verifyServiceLatency(body: any, expectedService: any, threshold: number = 1000) {
        console.log("Array.isArray(body):", Array.isArray(body));
        console.log("body:", JSON.stringify(body, null, 2));

        if (!Array.isArray(body)) {
            throw new Error(`Expected body to be an array. Actual type: ${typeof body}`);
        }

        const actualService = body.find((item: any) => item.serviceName === expectedService.serviceName);

        expect(actualService).toBeTruthy();

        const expectedApis = expectedService.apiLatencies;

        for (const expectedApi of expectedApis) {
            const actualApi = actualService.apiLatencies.find((a: any) => a.apiEndpoint === expectedApi.apiEndpoint);

            if (!actualApi) {
                throw new Error(`
Service: ${expectedService.serviceName}

API not found: ${expectedApi.apiEndpoint}
`);
            }

            const diff = Math.abs(Number(actualApi.latencyMs) - Number(expectedApi.latencyMs));

            console.log(`
Service: ${expectedService.serviceName}
API: ${expectedApi.apiEndpoint}
Expected latency: ${expectedApi.latencyMs}
Actual latency: ${actualApi.latencyMs}
Diff: ${diff}
`);

            if (diff > threshold) {
                throw new Error(`
Service: ${expectedService.serviceName}
API: ${expectedApi.apiEndpoint}

Expected diff: <= ${threshold}
Actual diff: ${diff}

Expected latency: ${expectedApi.latencyMs}
Actual latency: ${actualApi.latencyMs}
`);
            }
        }
    }
    static verifyP95P99FromJson(actualBody: any, expectedBody: any, threshold: number = 2000) {
        const actualSummary = actualBody?.current?.summary;
        const expectedSummary = expectedBody?.current?.summary;

        const actualSeries = actualBody?.timeSeries || [];
        const expectedSeries = expectedBody?.timeSeries || [];

        if (!actualSummary || !expectedSummary) {
            throw new Error(`Missing current.summary in actual or expected data`);
        }

        const actualP95 = Number(actualSummary.p95?.value);
        const actualP99 = Number(actualSummary.p99?.value);

        const expectedP95 = Number(expectedSummary.p95?.value);
        const expectedP99 = Number(expectedSummary.p99?.value);

        const p95Diff = Math.abs(actualP95 - expectedP95);
        const p99Diff = Math.abs(actualP99 - expectedP99);

        console.log(`
P95:
Expected (JSON): ${expectedP95}
Actual (API):    ${actualP95}
Diff:            ${p95Diff}

P99:
Expected (JSON): ${expectedP99}
Actual (API):    ${actualP99}
Diff:            ${p99Diff}
    `);

        const maxLen = Math.max(actualSeries.length, expectedSeries.length);

        for (let i = 0; i < maxLen; i++) {
            const a = actualSeries[i];
            const e = expectedSeries[i];

            const timestamp = a?.timestamp || e?.timestamp;

            const actualP95Day = Number(a?.p95 ?? 0);
            const actualP99Day = Number(a?.p99 ?? 0);

            const expectedP95Day = Number(e?.p95 ?? 0);
            const expectedP99Day = Number(e?.p99 ?? 0);

            const diffP95 = Math.abs(actualP95Day - expectedP95Day);
            const diffP99 = Math.abs(actualP99Day - expectedP99Day);

            console.log(`
${timestamp}
P95 Expected: ${expectedP95Day} | Actual: ${actualP95Day} | Diff: ${diffP95}
P99 Expected: ${expectedP99Day} | Actual: ${actualP99Day} | Diff: ${diffP99}
        `);

            if (diffP95 > threshold || diffP99 > threshold) {
                console.log(`FAILED ${timestamp}`);
            }
        }

        if (p95Diff > threshold) {
            throw new Error(`P95 mismatch. Expected=${expectedP95}, Actual=${actualP95}, Diff=${p95Diff}`);
        }

        if (p99Diff > threshold) {
            throw new Error(`P99 mismatch. Expected=${expectedP99}, Actual=${actualP99}, Diff=${p99Diff}`);
        }
    }
}
