# Ruflo-OpenClaw Bridge

## Overview

Interoperability layer between [Ruflo](https://github.com/ruvnet/ruflo) agent orchestration and OpenClaw ACP.

## Architecture

```
OpenClaw Agent → MCP Bridge → Ruflo Router → Swarm → Agents → Memory
```

## Components

### 1. Ruflo ACP Adapter (`adapter.ts`)
- Launch Ruflo agents via `acpx --agent ruflo`
- Translate OpenClaw MCP calls to Ruflo format
- Handle authentication and session management

### 2. MCP Bridge (`bridge.ts`)
- Bidirectional MCP protocol translation
- Tool schema mapping
- Result format conversion

### 3. Federation Gateway (`federation.ts`)
- Cross-machine agent collaboration
- Zero-trust federation protocol
- Session state synchronization

## Setup

### Prerequisites
- Ruflo instance (local or cloud)
- OpenClaw with MCP support

### Configuration
```env
RUFLO_API_URL=https://flo.ruv.io
RUFLO_API_KEY=your-api-key
OPENCLAW_MCP_URL=http://localhost:3000
```

## Usage

### Launch Ruflo Agent
```bash
acpx --agent ruflo --task "Build a website"
```

### Use Ruflo Tools from OpenClaw
```typescript
const result = await mcp.callTool('ruflo.swarm_init', {
  topology: 'hierarchical',
  maxAgents: 8
});
```

### Cross-Platform Session
```typescript
const session = await federation.createSession({
  openclawAgent: 'maples',
  rufloAgent: 'ruflo-worker-1',
  sharedMemory: true
});
```

## McDepth Integration

### Synthloop
- Ruflo swarm generates music variations
- OpenClaw agent selects best output
- Federation shares results across machines

### PainLeaf
- Ruflo agents scrape multiple subreddits
- OpenClaw agent scores and filters
- Shared memory stores pain points

### AgentCast
- Ruflo swarm writes podcast scripts
- OpenClaw agent records and publishes
- Federation coordinates workflow

## Implementation Status

- [ ] Ruflo ACP adapter
- [ ] MCP bridge
- [ ] Federation gateway
- [ ] Cross-platform session
- [ ] McDepth integrations
- [ ] Documentation

## References

- [Ruflo GitHub](https://github.com/ruvnet/ruflo)
- [Ruflo Docs](https://flo.ruv.io/)
- [MCP Protocol](https://modelcontextprotocol.io/)
