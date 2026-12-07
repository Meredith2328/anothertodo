import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import React from "react";
import { render, cleanup } from "ink-testing-library";
import { afterEach, describe, expect, it } from "vitest";

import { setConfigValue } from "../src/core/config.js";
import { parseTask } from "../src/core/task.js";
import { Store } from "../src/storage/store.js";
import { TuiApp, type TuiTestSignals } from "../src/tui/app.js";

const createSignals = () => {
  let resolveReady: (() => void) | undefined;
  let resolveData: (() => void) | undefined;
  let readyFired = false;
  let dataFired = false;
  const signals: TuiTestSignals = {
    onReady: () => { readyFired = true; resolveReady?.(); },
    onDataReady: () => { dataFired = true; resolveData?.(); },
  };
  return {
    signals,
    ready: () => readyFired ? Promise.resolve() : new Promise<void>((r) => { resolveReady = r; }),
    data: () => dataFired ? Promise.resolve() : new Promise<void>((r) => { resolveData = r; }),
  };
};

const isoDay = (offset: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

// Strip ANSI escapes, mask the live wall-clock HH:MM and dynamic reminder MM-DD so snapshots
// remain deterministic on any date while strictly verifying borders, alignment, and layout.
const normalizeFrame = (frame: string): string =>
  frame
    .replace(/\u001b\[[0-9;]*m/g, "")
    .split("\n")
    .map((line) =>
      line
        .replace(/[ \t]+$/g, "")
        .replace(/(进行中 \d+\s+)\d{2}:\d{2}$/u, "$115:30")
        .replace(/\d{1,2}月\d{1,2}日 周[日一二三四五六]  \d{2}:\d{2}/u, "12月7日 周一  15:30")
        .replace(/◷\d{2}-\d{2} (\d{2}:\d{2})/gu, "◷MM-DD $1"),
    )
    .join("\n");

const seedShowcaseStore = async (): Promise<Store> => {
  const dir = await mkdtemp(join(tmpdir(), "atd-snap-"));
  const store = new Store(dir);
  await setConfigValue("ui.lang", "zh", dir);
  const samples = [
    { id: "00000001", title: "提交季度复盘报告", due: `${isoDay(-2)}T18:00`, priority: "高", tags: ["工作"], project: "Q4", notes: "附上核心指标对比图" },
    { id: "00000002", title: "产品评审例会", due: `${isoDay(0)}T14:00`, end: `${isoDay(0)}T15:00`, status: "meeting" as const, tags: ["meeting"], project: "产品", reminders: [{ at: `${isoDay(0)}T13:45`, hooks: ["toast"], fired: false }] },
    { id: "00000003", title: "准备技术分享幻灯片", due: `${isoDay(0)}T18:30`, priority: "高", tags: ["分享"], notes: "重点讲 CRDT 合并" },
    { id: "00000004", title: "晨间英语听力", due: `${isoDay(1)}T08:30`, tags: ["学习"], recur: { kind: "daily" as const, interval: 1 } },
    { id: "00000005", title: "整理发布说明", due: `${isoDay(2)}T10:00`, tags: ["dev"], project: "anothertodo" },
    { id: "00000006", title: "发布新版本", due: `${isoDay(2)}T18:00`, tags: ["dev"], project: "anothertodo", dependsOn: ["00000005"] },
    { id: "00000007", title: "等待设计稿评审反馈", status: "waiting" as const, wait: isoDay(7), tags: ["设计"] },
    { id: "00000008", title: "深入理解计算机系统", kind: "project" as const },
    { id: "00000009", title: "阅读第 1 章：计算机系统漫游", parent: "00000008", order: 0 },
    { id: "00000010", title: "阅读第 2 章：信息的表示和处理", parent: "00000008", order: 1 },
  ];
  for (const s of samples) {
    await store.save(parseTask({
      id: s.id,
      title: s.title,
      status: s.status ?? "todo",
      ...(s.kind ? { kind: s.kind } : {}),
      ...(s.due ? { due: s.due } : {}),
      ...(s.end ? { end: s.end } : {}),
      ...(s.priority ? { priority: s.priority } : {}),
      tags: s.tags ?? [],
      ...(s.project ? { project: s.project } : {}),
      ...(s.wait ? { wait: s.wait } : {}),
      ...(s.parent ? { parent: s.parent } : {}),
      ...(s.order !== undefined ? { order: s.order } : {}),
      ...(s.dependsOn ? { dependsOn: s.dependsOn } : {}),
      ...(s.notes ? { notes: s.notes } : {}),
      ...(s.recur ? { recur: s.recur } : {}),
      reminders: s.reminders ?? [],
      entry: "2026-08-20T10:00:00Z",
      modified: "2026-08-20T10:00:00Z",
    }));
  }
  return store;
};

describe("TUI layout snapshots", () => {
  afterEach(() => {
    cleanup();
  });

  it("matches the default bordered table + full ASCII banner layout", async () => {
    const store = await seedShowcaseStore();
    const signals = createSignals();
    const app = render(<TuiApp store={store} testSignals={signals.signals} terminalRows={30} />);
    await signals.ready();
    await signals.data();

    const frame = normalizeFrame(app.lastFrame() ?? "");
    expect(frame.split("\n").length).toBeLessThanOrEqual(30);
    expect(frame).toMatchSnapshot();
  });

  it("matches the compact terminal fallback layout without overflowing", async () => {
    const store = await seedShowcaseStore();
    const signals = createSignals();
    const app = render(<TuiApp store={store} testSignals={signals.signals} terminalRows={20} />);
    await signals.ready();
    await signals.data();

    const frame = normalizeFrame(app.lastFrame() ?? "");
    expect(frame.split("\n").length).toBeLessThanOrEqual(20);
    expect(frame).toMatchSnapshot();
  });
});
