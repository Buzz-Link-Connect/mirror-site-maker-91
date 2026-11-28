import { describe, expect, it } from "vitest";
import { SUBURB_PRICE_JOBS } from "./pricing";

describe("suburb page price ranges", () => {
  it("reuses the pricing page figures for the common jobs", () => {
    expect(Object.fromEntries(SUBURB_PRICE_JOBS.map((j) => [j.job, j.price]))).toEqual({
      "Blocked drain (standard)": "$250 – $420",
      "Drain jetting + CCTV": "$370 – $945",
      "Hot water unit replacement": "$1,900 – $4,800",
      "Toilet suite replacement": "$420 – $945",
      "Hot water service repair": "$180 – $550",
      "Leak detection (non-invasive)": "$330 – $660",
      "Burst pipe repair": "$210 – $840",
    });
  });
});
