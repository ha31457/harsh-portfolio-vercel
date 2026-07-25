"use client";

import React, { useState } from "react";
import { GlassCard } from "../ui/GlassCard";
import { SectionHeader } from "../ui/SectionHeader";
import { Badge } from "../ui/Badge";
import { Database, Layers, Radio, ShieldCheck, HelpCircle } from "lucide-react";

// Inline SVG Icon components to prevent bundle/export resolution errors
const GithubIcon: React.FC<{ size?: number; className?: string }> = ({ size = 16, className = "" }) => (
  <svg
    height={size}
    width={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

interface NodeDescriptor {
  name: string;
  role: string;
  tradeoff: string;
}

export const ProjectsSection: React.FC = () => {
  const [activeProjectTab, setActiveProjectTab] = useState<"intellishop" | "linkify">("intellishop");
  const [activeSubTab, setActiveSubTab] = useState<string>("overview");
  const [selectedNode, setSelectedNode] = useState<NodeDescriptor | null>(null);

  // System design documentation maps
  const intelliShopNodes: Record<string, NodeDescriptor> = {
    security: {
      name: "Spring Security & JWT",
      role: "Secures client APIs with stateless JWT tokens (15-min rotation), DB-backed refresh token sessions with unique UUID identities, and strict Role-Based Access Control (RBAC) enforcement.",
      tradeoff: "Eliminates database lookup overhead for every individual request, but requires active scheduler routines to clean up expired sessions from the persistence layer."
    },
    redis: {
      name: "Redis Locking & Caching",
      role: "Provides low-latency concurrency control using atomic SETNX + Lua release tokens for inventory locks, and sliding-window rate limiters via Redis Sorted Sets (ZSET) to prevent API abuse.",
      tradeoff: "Protects inventory tables from concurrent worker collisions and dirty reads, but adds infrastructure dependency on Redis cluster state."
    },
    kafka: {
      name: "Apache Kafka Pipeline",
      role: "Processes order transactions asynchronously using Kafka brokers to decouple user request flows from slow database writes, allowing orders to return immediately in PENDING state.",
      tradeoff: "Drastically improves write throughput and decouples service execution paths, but introduces the complexity of managing eventual consistency."
    },
    postgres: {
      name: "PostgreSQL Database",
      role: "Guarantees strong ACID transaction boundaries for consolidated order and credit metadata, utilizing Hibernate caching and cascading cache invalidations (@CacheEvict).",
      tradeoff: "Secures reliable transactional accounting, but requires persistent query optimization and fetching mode profiling to prevent N+1 query loops."
    }
  };

  const linkifyNodes: Record<string, NodeDescriptor> = {
    idgen: {
      name: "Base62 & Snowflake Gen",
      role: "Computes globally unique, collision-free short URL codes using a custom Base62 encoder backed by a Snowflake-style distributed ID generator.",
      tradeoff: "Eliminates database-level sequencing locks and handles massive scales, but requires managing cluster machine IDs for the Snowflake generator."
    },
    redis: {
      name: "Redis Write-Through Cache",
      role: "Implements write-through caching strategies for popular/hot URL redirects, servicing client lookups in sub-millisecond durations.",
      tradeoff: "Drastically limits PostgreSQL read load on direct request paths, but requires active synchronization logic during URL mappings deletions or updates."
    },
    kafka: {
      name: "Kafka Analytics Engine",
      role: "Decouples analytical click-event tracking from the redirection flow. Click events are ingested asynchronously without blocking client redirects.",
      tradeoff: "Analytics writes never interfere with direct redirection performance, but analytics statistics reports are eventually consistent."
    },
    postgres: {
      name: "PostgreSQL Database",
      role: "Primary persistent store mapping short codes to long URLs, hosting user configurations, and housing aggregated analytics metrics.",
      tradeoff: "Ensures durability and reliable indexing for long-term metadata, but high-throughput clicks must bypass direct DB writes via Kafka."
    }
  };

  const handleNodeClick = (nodeKey: string, project: "intellishop" | "linkify") => {
    const map = project === "intellishop" ? intelliShopNodes : linkifyNodes;
    setSelectedNode(map[nodeKey] || null);
  };

  return (
    <section id="projects" className="py-20 bg-slate-950/20 relative">
      <div className="absolute inset-0 bg-dot-grid pointer-events-none radial-mask" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeader
          method="POST"
          path="/api/v1/projects"
          subtitle="Explore the portfolio projects and click directly on the interactive system architecture nodes below to analyze my engineering decisions, structural design decisions, and system trade-offs."
        />

        {/* Project Selector Tabs */}
        <div className="flex border-b border-slate-800/80 mb-10 justify-center">
          <button
            onClick={() => {
              setActiveProjectTab("intellishop");
              setSelectedNode(null);
              setActiveSubTab("overview");
            }}
            className={`pb-4 px-6 font-mono text-sm font-bold border-b-2 transition-all ${
              activeProjectTab === "intellishop"
                ? "text-brand-blue border-brand-blue"
                : "text-slate-500 border-transparent hover:text-slate-300"
            }`}
          >
            01 // IntelliShop (Completed)
          </button>
          <button
            onClick={() => {
              setActiveProjectTab("linkify");
              setSelectedNode(null);
              setActiveSubTab("overview");
            }}
            className={`pb-4 px-6 font-mono text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeProjectTab === "linkify"
                ? "text-brand-blue border-brand-blue"
                : "text-slate-500 border-transparent hover:text-slate-300"
            }`}
          >
            02 // Linkify (Active)
            <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan animate-pulse"></span>
          </button>
        </div>

        {/* Project Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch text-left">
          
          {/* Project Details (Left Panel) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <GlassCard className="bg-slate-900/30 p-8 flex flex-col h-full justify-between" hoverEffect={false}>
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-bold text-white font-sans">
                    {activeProjectTab === "intellishop" ? "IntelliShop" : "Linkify"}
                  </h3>
                  <div className="flex gap-2">
                    {activeProjectTab === "intellishop" ? (
                      <Badge text="Completed" variant="green" />
                    ) : (
                      <Badge text="Currently Building" variant="cyan" pulse={true} />
                    )}
                  </div>
                </div>

                {/* Sub Tab selection for detailed specs */}
                {activeProjectTab === "intellishop" ? (
                  <div className="flex flex-wrap border-b border-slate-800/80 mb-5 font-mono text-[10px] gap-1">
                    <button
                      onClick={() => setActiveSubTab("overview")}
                      className={`pb-2 px-2.5 font-bold border-b-2 transition-all ${
                        activeSubTab === "overview" ? "text-brand-blue border-brand-blue" : "text-slate-500 border-transparent hover:text-slate-300"
                      }`}
                    >
                      OVERVIEW
                    </button>
                    <button
                      onClick={() => setActiveSubTab("pipelines")}
                      className={`pb-2 px-2.5 font-bold border-b-2 transition-all ${
                        activeSubTab === "pipelines" ? "text-brand-blue border-brand-blue" : "text-slate-500 border-transparent hover:text-slate-300"
                      }`}
                    >
                      PIPELINES & LOCKING
                    </button>
                    <button
                      onClick={() => setActiveSubTab("security")}
                      className={`pb-2 px-2.5 font-bold border-b-2 transition-all ${
                        activeSubTab === "security" ? "text-brand-blue border-brand-blue" : "text-slate-500 border-transparent hover:text-slate-300"
                      }`}
                    >
                      SECURITY & LIMITING
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap border-b border-slate-800/80 mb-5 font-mono text-[10px] gap-1">
                    <button
                      onClick={() => setActiveSubTab("overview")}
                      className={`pb-2 px-2.5 font-bold border-b-2 transition-all ${
                        activeSubTab === "overview" ? "text-brand-blue border-brand-blue" : "text-slate-500 border-transparent hover:text-slate-300"
                      }`}
                    >
                      OVERVIEW
                    </button>
                    <button
                      onClick={() => setActiveSubTab("caching")}
                      className={`pb-2 px-2.5 font-bold border-b-2 transition-all ${
                        activeSubTab === "caching" ? "text-brand-blue border-brand-blue" : "text-slate-500 border-transparent hover:text-slate-300"
                      }`}
                    >
                      ID GEN & CACHING
                    </button>
                    <button
                      onClick={() => setActiveSubTab("analytics")}
                      className={`pb-2 px-2.5 font-bold border-b-2 transition-all ${
                        activeSubTab === "analytics" ? "text-brand-blue border-brand-blue" : "text-slate-500 border-transparent hover:text-slate-300"
                      }`}
                    >
                      ANALYTICS & LIMITS
                    </button>
                  </div>
                )}

                {/* Descriptions based on selected project */}
                {activeProjectTab === "intellishop" ? (
                  <div className="space-y-3.5 text-xs md:text-sm text-slate-300 leading-relaxed font-sans max-h-[300px] overflow-y-auto pr-2">
                    {activeSubTab === "overview" && (
                      <div className="space-y-3">
                        <h4 className="text-sm font-mono font-bold text-slate-300 uppercase tracking-wide">
                          Distributed E-Commerce Backend System
                        </h4>
                        <p>
                          IntelliShop is a production-grade distributed e-commerce backend architecture built to process concurrent order placements safely and scale under high request load.
                        </p>
                        <div className="bg-slate-950/80 border border-slate-800 rounded p-3 font-mono text-[10px] space-y-1">
                          <div className="text-slate-500">RUNTIME_SPECIFICATION:</div>
                          <div><span className="text-slate-400">Language:</span> Java 21</div>
                          <div><span className="text-slate-400">Framework:</span> Spring Boot 3.5.3 / Spring Security</div>
                          <div><span className="text-slate-400">Persistence:</span> PostgreSQL (JPA / Hibernate)</div>
                          <div><span className="text-slate-400">Caching & Messaging:</span> Redis, Apache Kafka, Docker (WSL)</div>
                        </div>
                      </div>
                    )}

                    {activeSubTab === "pipelines" && (
                      <div className="space-y-2.5">
                        <div>
                          <strong className="text-white block font-mono text-[11px] uppercase tracking-wide">Event-Driven Order Processing</strong>
                          <p className="text-xs mt-0.5">Architected an event-driven order processing pipeline using Apache Kafka, decoupling order placement from slow database transactions. Client requests return immediately with a `PENDING` state, guaranteeing high write throughput.</p>
                        </div>
                        <div>
                          <strong className="text-white block font-mono text-[11px] uppercase tracking-wide">Transactional Outbox Guarantees</strong>
                          <p className="text-xs mt-0.5">Engineered outbox-style event publishing using Spring's `TransactionSynchronizationManager` to ensure Kafka broker events are published only after database transactions commit, preventing data propagation inconsistencies.</p>
                        </div>
                        <div>
                          <strong className="text-white block font-mono text-[11px] uppercase tracking-wide">Custom Redis Distributed Locking</strong>
                          <p className="text-xs mt-0.5">Built a custom locking service utilizing atomic Redis `SETNX` commands with Lua-scripted lock release tokens, preventing race conditions and inventory corruption across concurrent worker threads.</p>
                        </div>
                      </div>
                    )}

                    {activeSubTab === "security" && (
                      <div className="space-y-2.5">
                        <div>
                          <strong className="text-white block font-mono text-[11px] uppercase tracking-wide">AOP Rate Limiting & Caching</strong>
                          <p className="text-xs mt-0.5">Designed a sliding-window rate limiter using Redis Sorted Sets (ZSET) coupled with Spring AOP via a custom `@RateLimit` annotation. Implemented cascading cache invalidation (`@CacheEvict`) to resolve dirty-reads, reducing PostgreSQL read load by ~40%.</p>
                        </div>
                        <div>
                          <strong className="text-white block font-mono text-[11px] uppercase tracking-wide">Stateless JWT Authentication</strong>
                          <p className="text-xs mt-0.5">Secured client APIs with short-lived JWT tokens (15-min rotation), DB-backed refresh token session stores with unique UUID identities, automated expired token garbage collection, and strict RBAC enforcement across 3 roles.</p>
                        </div>
                        <div>
                          <strong className="text-white block font-mono text-[11px] uppercase tracking-wide">Environment Containerization</strong>
                          <p className="text-xs mt-0.5">Containerized the Apache Kafka brokers and other dependencies using Docker (WSL) to replicate a multi-service distributed environment locally and test system durability under load.</p>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3.5 text-xs md:text-sm text-slate-300 leading-relaxed font-sans max-h-[300px] overflow-y-auto pr-2">
                    {activeSubTab === "overview" && (
                      <div className="space-y-3">
                        <h4 className="text-sm font-mono font-bold text-slate-300 uppercase tracking-wide">
                          Distributed URL Shortening Service
                        </h4>
                        <p>
                          Linkify is a low-latency distributed URL shortener designed to support high-throughput redirection clicks, collision-free code generation, and non-blocking click-analytics ingestion.
                        </p>
                        <div className="bg-slate-950/80 border border-slate-800 rounded p-3 font-mono text-[10px] space-y-1">
                          <div className="text-slate-500">RUNTIME_SPECIFICATION:</div>
                          <div><span className="text-slate-400">Language:</span> Java 21</div>
                          <div><span className="text-slate-400">Framework:</span> Spring Boot 4.1.0 / Spring MVC</div>
                          <div><span className="text-slate-400">Persistence:</span> PostgreSQL</div>
                          <div><span className="text-slate-400">Caching & Messaging:</span> Redis, Apache Kafka</div>
                        </div>
                      </div>
                    )}

                    {activeSubTab === "caching" && (
                      <div className="space-y-2.5">
                        <div>
                          <strong className="text-white block font-mono text-[11px] uppercase tracking-wide">Snowflake-Style ID Generator</strong>
                          <p className="text-xs mt-0.5">Designed a custom Base62 encoder backed by a Snowflake-style distributed ID generator. This guarantees globally unique, collision-free short codes across horizontally scaled nodes without requiring DB coordination.</p>
                        </div>
                        <div>
                          <strong className="text-white block font-mono text-[11px] uppercase tracking-wide">Redis Write-Through Caching</strong>
                          <p className="text-xs mt-0.5">Reduced HTTP redirect latency to sub-milliseconds by implementing a Redis write-through caching strategy for hot URL mappings, minimizing PostgreSQL read IOPS on critical redirect paths.</p>
                        </div>
                      </div>
                    )}

                    {activeSubTab === "analytics" && (
                      <div className="space-y-2.5">
                        <div>
                          <strong className="text-white block font-mono text-[11px] uppercase tracking-wide">Kafka Analytics Ingestion</strong>
                          <p className="text-xs mt-0.5">Decoupled the click-analytics pipeline from the redirect path using Apache Kafka. Events are ingested asynchronously with at-least-once guarantees, ensuring analytics writes never block user-facing redirections.</p>
                        </div>
                        <div>
                          <strong className="text-white block font-mono text-[11px] uppercase tracking-wide">Idempotency & Limits</strong>
                          <p className="text-xs mt-0.5">Implemented idempotent shortening APIs and a Redis-backed sliding-window rate limiter to prevent API abuse and ensure consistent behavior under concurrent spikes.</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4 pt-6 border-t border-slate-800/80 mt-6">
                <a
                  href={activeProjectTab === "intellishop" ? "https://github.com/ha31457/IntelliShop-BE" : "https://github.com/ha31457/Linkify"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-slate-900 border border-slate-700 hover:border-slate-500 rounded font-mono text-xs font-semibold text-slate-200 hover:text-white flex items-center gap-1.5 transition-all hover:scale-105"
                >
                  <GithubIcon size={14} />
                  Code Repository
                </a>
                <button
                  onClick={() => setSelectedNode(null)}
                  className="px-4 py-2 border border-slate-800 rounded font-mono text-xs font-semibold text-slate-400 hover:text-white transition-all"
                >
                  Reset Info
                </button>
              </div>

            </GlassCard>
          </div>

          {/* Interactive Architecture Visualizer (Right Panel) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <GlassCard className="bg-slate-900/20 border-slate-800/80 p-6 flex flex-col h-full" hoverEffect={false}>
              
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">
                  System Architecture Map
                </span>
                <div className="flex items-center gap-1 text-[10px] text-slate-600 font-mono">
                  <HelpCircle size={10} />
                  <span>Click components to inspect design details</span>
                </div>
              </div>

              {/* Diagrams Wrapper */}
              <div className="w-full min-w-0 bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col justify-center items-center relative overflow-x-auto overflow-y-hidden md:overflow-hidden select-none h-64 scrollbar-thin scrollbar-thumb-slate-800">
                <div className="min-w-[480px] md:min-w-0 w-full flex justify-center items-center h-full">
                  {activeProjectTab === "intellishop" ? (
                    /* IntelliShop flow diagram */
                    <div className="grid grid-cols-4 gap-4 w-full justify-items-center items-center">
                      
                      {/* Security */}
                      <button
                        onClick={() => handleNodeClick("security", "intellishop")}
                        className={`px-3 py-2 border rounded font-mono text-[9px] w-full flex flex-col items-center gap-1 shadow cursor-pointer transition-all hover:scale-105 ${
                          selectedNode?.name.includes("Security")
                            ? "bg-brand-blue/10 border-brand-blue text-brand-light"
                            : "bg-slate-900/90 border-slate-700 text-slate-200"
                        }`}
                      >
                        <ShieldCheck size={12} className="text-brand-blue" />
                        <span>Security JWT</span>
                      </button>

                      {/* Redis Lock */}
                      <button
                        onClick={() => handleNodeClick("redis", "intellishop")}
                        className={`px-3 py-2 border rounded font-mono text-[9px] w-full flex flex-col items-center gap-1 shadow cursor-pointer transition-all hover:scale-105 ${
                          selectedNode?.name.includes("Locking")
                            ? "bg-brand-cyan/10 border-brand-cyan text-brand-cyan"
                            : "bg-slate-900/90 border-slate-700 text-slate-200"
                        }`}
                      >
                        <Layers size={12} className="text-brand-cyan" />
                        <span>Redis Lock</span>
                      </button>

                      {/* Kafka Broker */}
                      <button
                        onClick={() => handleNodeClick("kafka", "intellishop")}
                        className={`px-3 py-2 border rounded font-mono text-[9px] w-full flex flex-col items-center gap-1 shadow cursor-pointer transition-all hover:scale-105 ${
                          selectedNode?.name.includes("Kafka")
                            ? "bg-brand-purple/10 border-brand-purple text-purple-300"
                            : "bg-slate-900/90 border-slate-700 text-slate-200"
                        }`}
                      >
                        <Radio size={12} className="text-brand-purple animate-pulse" />
                        <span>Kafka queue</span>
                      </button>

                      {/* Postgres */}
                      <button
                        onClick={() => handleNodeClick("postgres", "intellishop")}
                        className={`px-3 py-2 border rounded font-mono text-[9px] w-full flex flex-col items-center gap-1 shadow cursor-pointer transition-all hover:scale-105 ${
                          selectedNode?.name.includes("PostgreSQL")
                            ? "bg-emerald-500/10 border-emerald-500 text-emerald-400"
                            : "bg-slate-900/90 border-slate-700 text-slate-200"
                        }`}
                      >
                        <Database size={12} className="text-emerald-400" />
                        <span>Postgres DB</span>
                      </button>

                      {/* Decorative connection info lines */}
                      <div className="col-span-4 text-[8px] font-mono text-slate-600 mt-2 pointer-events-none select-none">
                        CONNECTOR: REST_CLIENT + DOCKER_WSL | LATENCY_GAP: &lt;10ms
                      </div>
                    </div>
                  ) : (
                    /* Linkify flow diagram */
                    <div className="grid grid-cols-4 gap-4 w-full justify-items-center items-center">
                      
                      {/* ID Gen */}
                      <button
                        onClick={() => handleNodeClick("idgen", "linkify")}
                        className={`px-3 py-2 border rounded font-mono text-[9px] w-full flex flex-col items-center gap-1 shadow cursor-pointer transition-all hover:scale-105 ${
                          selectedNode?.name.includes("Base62")
                            ? "bg-brand-blue/10 border-brand-blue text-brand-light"
                            : "bg-slate-900/90 border-slate-700 text-slate-200"
                        }`}
                      >
                        <Radio size={12} className="text-brand-blue" />
                        <span>Base62 Gen</span>
                      </button>

                      {/* Redis Cache */}
                      <button
                        onClick={() => handleNodeClick("redis", "linkify")}
                        className={`px-3 py-2 border rounded font-mono text-[9px] w-full flex flex-col items-center gap-1 shadow cursor-pointer transition-all hover:scale-105 ${
                          selectedNode?.name.includes("Caching")
                            ? "bg-brand-cyan/10 border-brand-cyan text-brand-cyan"
                            : "bg-slate-900/90 border-slate-700 text-slate-200"
                        }`}
                      >
                        <Layers size={12} className="text-brand-cyan" />
                        <span>Redis Cache</span>
                      </button>

                      {/* Kafka Queue */}
                      <button
                        onClick={() => handleNodeClick("kafka", "linkify")}
                        className={`px-3 py-2 border rounded font-mono text-[9px] w-full flex flex-col items-center gap-1 shadow cursor-pointer transition-all hover:scale-105 ${
                          selectedNode?.name.includes("Kafka")
                            ? "bg-brand-purple/10 border-brand-purple text-purple-300"
                            : "bg-slate-900/90 border-slate-700 text-slate-200"
                        }`}
                      >
                        <Radio size={12} className="text-brand-purple animate-pulse" />
                        <span>Kafka events</span>
                      </button>

                      {/* Postgres */}
                      <button
                        onClick={() => handleNodeClick("postgres", "linkify")}
                        className={`px-3 py-2 border rounded font-mono text-[9px] w-full flex flex-col items-center gap-1 shadow cursor-pointer transition-all hover:scale-105 ${
                          selectedNode?.name.includes("PostgreSQL")
                            ? "bg-emerald-500/10 border-emerald-500 text-emerald-400"
                            : "bg-slate-900/90 border-slate-700 text-slate-200"
                        }`}
                      >
                        <Database size={12} className="text-emerald-400" />
                        <span>Postgres DB</span>
                      </button>

                      {/* Decorative connection info lines */}
                      <div className="col-span-4 text-[8px] font-mono text-slate-600 mt-2 pointer-events-none select-none">
                        CONNECTOR: REST_CLIENT + KAFKA_STREAM | LATENCY_GAP: &lt;15ms
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Node Inspection description (Bottom of right panel) */}
              <div className="mt-6 border-t border-slate-800/80 pt-4 text-left min-h-[110px]">
                {selectedNode ? (
                  <div className="space-y-1.5 animate-fadeIn">
                    <span className="text-[10px] font-mono text-brand-sky font-bold uppercase tracking-widest">
                      Node Spec: {selectedNode.name}
                    </span>
                    <p className="text-xs text-slate-300 font-sans leading-relaxed">
                      {selectedNode.role}
                    </p>
                    <div className="pt-1.5 flex gap-1 items-start text-[10px] font-mono text-amber-400">
                      <span className="font-bold uppercase tracking-widest text-slate-500">Trade-off:</span>
                      <span className="italic leading-normal">{selectedNode.tradeoff}</span>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-xs font-mono text-slate-500 italic py-6">
                    💡 Click on any component node in the diagram above to inspect how I designed the service layers and database integrations.
                  </div>
                )}
              </div>

            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
};
