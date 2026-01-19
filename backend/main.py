from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Set

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PipelineRequest(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]

def is_dag(nodes, edges) -> bool:
    graph = {node["id"]: [] for node in nodes}

    for edge in edges:
        graph[edge["source"]].append(edge["target"])

    visited: Set[str] = set()
    stack: Set[str] = set()

    def dfs(node):
        if node in stack:
            return False  # cycle found
        if node in visited:
            return True

        visited.add(node)
        stack.add(node)

        for neighbor in graph[node]:
            if not dfs(neighbor):
                return False

        stack.remove(node)
        return True

    for node_id in graph:
        if node_id not in visited:
            if not dfs(node_id):
                return False

    return True

@app.post("/pipelines/parse")
async def parse_pipeline(request: PipelineRequest):
    return {
        "num_nodes": len(request.nodes),
        "num_edges": len(request.edges),
        "is_dag": is_dag(request.nodes, request.edges),
    }
