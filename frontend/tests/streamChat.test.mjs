import assert from "node:assert/strict";
import { test } from "node:test";
import { streamChat } from "../.stream-tests/streamChat.js";

class FakeEventSource {
  static current;
  listeners = new Map();
  closed = 0;
  constructor(url) { this.url = url; FakeEventSource.current = this; }
  addEventListener(name, callback) { this.listeners.set(name, callback); }
  close() { this.closed++; }
  emit(name, content) { this.raw(name, JSON.stringify({ content })); }
  raw(name, data) { this.listeners.get(name)?.({ data }); }
}
globalThis.EventSource = FakeEventSource;

test("streams tokens, metadata, and the fallback final answer", async () => {
  const tokens = [], thinking = [], tools = [], completed = [];
  const result = streamChat("/stream", {
    onToken: x => tokens.push(x), onThinking: x => thinking.push(x),
    onTool: x => tools.push(x), onComplete: x => completed.push(x)
  });
  const source = FakeEventSource.current;
  source.emit("thinking", "searching"); source.emit("tool", "documents");
  source.emit("token", "Hello "); source.emit("token", "world"); source.emit("complete", "");
  assert.equal(await result, "Hello world");
  assert.deepEqual(tokens, ["Hello ", "world"]); assert.deepEqual(thinking, ["searching"]);
  assert.deepEqual(tools, ["documents"]); assert.deepEqual(completed, ["Hello world"]);
  assert.equal(source.closed, 1);
});

test("final answer overrides tokens and late events are ignored", async () => {
  const tokens = [], errors = [];
  const result = streamChat("/stream", { onToken: x => tokens.push(x), onError: x => errors.push(x) });
  const source = FakeEventSource.current;
  source.emit("token", "draft"); source.emit("complete", "final");
  source.emit("token", "late"); source.emit("complete", "again"); source.onerror();
  assert.equal(await result, "final"); assert.deepEqual(tokens, ["draft"]);
  assert.deepEqual(errors, []); assert.equal(source.closed, 1);
});

for (const name of ["token", "thinking", "tool", "complete", "stream-error"]) {
  test("malformed JSON in " + name + " rejects and closes", async () => {
    const errors = [];
    const result = streamChat("/stream", { onToken() {}, onError: x => errors.push(x) });
    const source = FakeEventSource.current;
    source.raw(name, "{");
    await assert.rejects(result, SyntaxError);
    source.onerror();
    assert.equal(errors.length, 1); assert.equal(source.closed, 1);
  });
}

for (const payload of [null, {}, { content: 12 }, { content: {} }]) {
  test("invalid payload " + JSON.stringify(payload) + " rejects", async () => {
    const result = streamChat("/stream", { onToken() {} });
    const source = FakeEventSource.current;
    source.raw("token", JSON.stringify(payload));
    await assert.rejects(result, /expected string content/); assert.equal(source.closed, 1);
  });
}

test("server errors preserve the message and close once", async () => {
  const errors = [];
  const result = streamChat("/stream", { onToken() {}, onError: x => errors.push(x) });
  const source = FakeEventSource.current;
  source.emit("stream-error", "Model unavailable"); source.onerror();
  await assert.rejects(result, /Model unavailable/);
  assert.deepEqual(errors, ["Model unavailable"]); assert.equal(source.closed, 1);
});

test("network errors settle even when the error subscriber throws", async () => {
  const result = streamChat("/stream", { onToken() {}, onError() { throw new Error("UI failed"); } });
  const source = FakeEventSource.current;
  assert.doesNotThrow(() => source.onerror());
  await assert.rejects(result, /Streaming connection failed/); assert.equal(source.closed, 1);
});

for (const name of ["token", "complete"]) {
  test("a " + name + " callback exception rejects and closes", async () => {
    const fail = () => { throw new Error("Render failed"); };
    const result = streamChat("/stream", { onToken: fail, onComplete: fail });
    const source = FakeEventSource.current;
    source.emit(name, "hello");
    await assert.rejects(result, /Render failed/); assert.equal(source.closed, 1);
  });
}
