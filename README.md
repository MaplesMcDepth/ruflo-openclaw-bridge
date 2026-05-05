# Ruflo-OpenClaw Bridge

## Overview

Interoperability layer between [Ruflo](https://github.com/ruvnet/ruflo) agent orchestration and OpenClaw ACP.

## Status: ✅ Working

Bridge server runs as MCP server, exposes Ruflo tools to OpenClaw agents.

## Architecture

```
OpenClaw Agent → MCP Bridge → Ruflo Router → Swarm → Agents → Memory
```

## Components

### 1. MCP Bridge Server (`server.ts`)
- Runs as stdio MCP server
- Exposes 5 Ruflo tools to OpenClaw
- Handles tool calls and returns formatted results

### 2. Tools Available
- `ruflo_swarm_init` - Initialize agent swarm
- `ruflo_agent_spawn` - Spawn a Ruflo agent
- `ruflo_memory_store` - Store data in shared memory
- `ruflo_memory_retrieve` - Retrieve from shared memory
- `ruflo_federation_connect` - Connect to federated agent

## Setup

### Prerequisites
- Node.js 18+
- OpenClaw with MCP support

### Install
```bash
git clone https://github.com/MaplesMcDepth/ruflo-openclaw-bridge.git
cd ruflo-openclaw-bridge
npm install
npm run build
```

### Environment
```env
RUFLO_API_URL=https://flo.ruv.io
RUFLO_API_KEY=your-api-key
```

## Usage

### Run Bridge
```bash
npm start
# or
node dist/server.js
```

### From OpenClaw
```typescript
// Initialize swarm
const result = await mcp.callTool('ruflo_swarm_init', {
  topology: 'hierarchical',
  maxAgents: 8,
  strategy: 'specialized'
});

// Spawn agent
const agent = await mcp.callTool('ruflo_agent_spawn', {
  name: 'worker-1',
  role: 'worker',
  skills: ['coding', 'testing']
});

// Store memory
await mcp.callTool('ruflo_memory_store', {
  key: 'project_status',
  value: 'in_progress',
  namespace: 'synthloop'
});

// Connect federation
await mcp.callTool('ruflo_federation_connect', {
  endpoint: 'https://flo.ruv.io',
  agentId: 'remote-worker-1',
  trustToken: 'abc123'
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

- [x] MCP bridge server
- [x] Tool definitions (5 tools)
- [x] Swarm initialization
- [x] Agent spawning
- [x] Memory store/retrieve
- [x] Federation connect
- [ ] Real Ruflo API integration
- [ ] Bidirectional tool execution
- [ ] Session federation
- [ ] McDepth integrations
- [ ] Documentation

## Next Steps

1. **Real Ruflo API:** Connect to actual Ruflo instance
2. **Bidirectional:** OpenClaw tools available to Ruflo agents
3. **Federation:** Cross-machine session sharing
4. **Memory Bridge:** HNSW vector memory integration

## References

- [Ruflo GitHub](https://github.com/ruvnet/ruflo)
- [Ruflo Docs](https://flo.ruv.io/)
- [MCP Protocol](https://modelcontextprotocol.io/)
