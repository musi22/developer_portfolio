---
slug: understanding-backpressure-in-event-driven-systems
title: Understanding Backpressure in Event-Driven WebSocket Systems
summary: Why unbounded fan-out queues break streaming gateways, and how StreamAlpha isolates slow WebSocket clients using bounded asyncio queues and oldest-tick eviction.
publishedAt: 2026-11-18
category: Distributed Systems
attributionScope: Personal project engineering — verified against musi22/StreamAlpha
tags: [Python, FastAPI, WebSockets, Backpressure, Prometheus]
---

When building a real-time market analytics service, the hardest reliability problem is rarely reading from Kafka or Redpanda. The failure mode that takes down a WebSocket gateway in production is **asymmetric consumer speed**: one stalled client tab stops draining its socket while the upstream tick producer keeps broadcasting.

## Why Unbounded Queues Fail Quietly

In a naive WebSocket hub, broadcasting an event means looping through connected clients and awaiting `websocket.send_json(payload)` sequentially, or pushing onto an unbounded queue per client:

- **Sequential `await send_json`:** One slow client with a full TCP send buffer stalls the broadcast coroutine for every fast client behind it (head-of-line blocking).
- **Unbounded in-memory queues:** The broadcast loop stays fast, but memory grows monotonically until the container hits its OOM limit.

## Bounded Per-Client Queues in StreamAlpha

In [StreamAlpha](https://github.com/musi22/StreamAlpha), `WebSocketManager` decouples ingestion from network delivery by giving every `ClientConnection` an explicit `asyncio.Queue(maxsize=1000)` paired with a dedicated `_outbound_sender` coroutine.

When a tick matches a client's symbol subscription:

1. If `conn.queue.full()` is true, `broadcast_tick` pops and discards the **oldest** queued tick via `conn.queue.get_nowait()`.
2. It increments both the per-connection `messages_dropped` counter and the Prometheus counter `websocket_messages_dropped_total`.
3. It immediately enqueues the newest tick with `put_nowait()` and updates `websocket_queue_depth`.

```python
if conn.queue.full():
    try:
        conn.queue.get_nowait()
        conn.messages_dropped += 1
        MESSAGES_DROPPED.inc()
    except asyncio.QueueEmpty:
        pass
```

## Choosing Drop-Oldest vs Disconnect

For real-time price ticks, stale quotes are worse than missing quotes—when a temporarily throttled client catches up, it wants the latest bid/ask rather than a 30-second-old backlog.

Drop-oldest eviction keeps memory strictly bounded (`O(clients * maxsize)`) while preserving fast clients. The key operational trade-off is observability: because `websocket_messages_dropped_total` and `websocket_queue_depth` are exported to Prometheus, slow consumers show up immediately in Grafana rather than failing silently.
