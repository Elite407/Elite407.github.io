// Project data for the portfolio. Points and stories hold small, hand-written HTML (<b>, <code>, <em>).

export const PROJECTS = [
    {
        color: 'var(--wind)',
        title: 'MySlate', real: '1-on-1 AI tutor for children aged 4–9 · Java 21 · Spring Boot · Python · React · PostgreSQL',
        slug: 'myslate',
        line: "AI tutor for children aged 4–9. I made its v1 catalog 65× faster.",
        result: {"label": "Catalog API p95, v1", "before": "7.7 s", "after": "118 ms"},
        summary: ['In MySlate’s first version, a course platform built by a team, the catalog endpoints took 6 s (median) to 13 s (p95) under k6 load.', 'Traced it to an N+1 query pattern of about 25 queries per request, replaced it with 3 batched JPQL queries, then added a shared Caffeine cache. A 566-test backend suite was the safety net.', 'Catalog p95 fell from 7.7 s to 118 ms (65×) and throughput rose from 3 to 290 req/s. MySlate has since grown into an adaptive AI tutor for reading, writing and arithmetic.'],
        trace: true,
        metric: ['7.7s → 118ms', 'v1 catalog p95 under load'],
        tags: ['Java 21', 'Spring Boot', 'Spring Security', 'Hibernate · JPQL', 'PostgreSQL (Neon)', 'Flyway', 'Redis', 'Caffeine', 'Python · Flask', 'Google Gemini', 'React 19', 'Docker', 'k6', 'JUnit · Mockito'],
        links: [['Repo', 'https://github.com/Elite407/MySlate'], ['Benchmark report', 'https://github.com/Elite407/MySlate/blob/main/benchmarks/results/OPTIMIZATION-REPORT.md']],
        metrics: [['118 ms', 'v1 catalog p95, from 7.7 s'], ['65×', 'latency improvement'], ['3 → 290', 'req/s throughput'], ['566', 'backend tests at the fix'], ['4–9', 'learner ages · reading, writing, maths']],
        story: 'MySlate started as a full-stack course platform built by a student team, with student, instructor and admin roles on a Spring Boot REST API, Neon PostgreSQL and a React frontend. My work included user management, instructor approvals and course governance for admins, security fixes, backend tests, and the CI/CD pipeline. The part I learned the most from was making it fast: under k6 load the catalog endpoints took 6 s (median) to 13 s (p95), and the work was finding out why, then proving the fix with numbers. That version is now archived. I have since turned MySlate into a 1-on-1 AI tutor that helps children aged 4–9 learn to read, write and do arithmetic, with a Spring Boot API, a Python AI service and a React frontend in the same repository.',
        points: [
            '<b>Adaptive practice.</b> IRT/ELO-style knowledge tracing tracks each child’s ability per skill, schedules spaced-repetition review, and switches to a focused practice mode on a subtopic after repeated misses, with a plain-English summary of strengths and gaps.',
            '<b>Deterministic diagnosis first, LLM second.</b> A Python Flask service recognises common K–3 mistakes without calling an LLM (borrowing and carrying errors, place value, off-by-one, b/d and p/q reversals, silent e, digraphs) and falls back to Gemini only for errors it can’t classify.',
            '<b>Child-safety guardrails.</b> HMAC-authenticated calls between services, PII scrubbing with COPPA in mind, prompt-injection defences, and checks that block hints which give the answer away. A parent must give consent before a child profile can be created.',
            '<b>v1: diagnosed an N+1 query pattern</b> behind the slow catalog. One request ran about 25 queries, one after another, against a remote database, so most of the time went on round trips rather than on the queries themselves.',
            '<b>v1: fixed it in two steps.</b> <b>3 batched JPQL queries</b> cut p95 from 7.7 s to 1.1 s, and a <b>Caffeine cache</b> with explicit invalidation took it to 118 ms. The cache holds only shared catalog data, so <b>per-user access is still checked on every request</b>.',
            '<b>v1 result:</b> catalog <b>p95 fell from 7.7 s to 118 ms (65×)</b> and throughput rose from <b>3 to 290 req/s</b> in a 20-client benchmark. In a separate k6 test ramping to 100 virtual users, p95 went from <b>13 s to 6.5 ms</b>. Caveats: it ran on one laptop with a remote database, cache misses cost about 0.5–0.7 s, and k6 p99 (495 ms) still missed its 300 ms target.',
            '<b>v1 tests and delivery:</b> helped grow the backend suite from 37 to <b>566 tests</b> (JUnit 5, Mockito, MockMvc). JaCoCo measured <b>94% instruction and 90% branch coverage</b> at 541 tests, just before the performance work. Set up path-filtered CI with a Postgres service container and a CD workflow publishing containers to GHCR.',
        ],
    },
    {
        color: 'var(--azure)',
        title: 'Retail Sales Forecasting', real: 'End-to-end demand forecasting + GenAI analyst',
        slug: 'retail-forecasting',
        line: "Demand forecasting on 3.4M rows with SHAP explanations and an LLM analyst.",
        result: {"label": "Forecast error against SARIMA (MAE)", "before": "86.6k", "after": "43.9k"},
        summary: ["Classical models forecast national totals well, but they can’t plan stock at the store × product level.", "Trained LightGBM across 1,782 store × family series on 3.4M rows, summed them bottom-up, explained them with SHAP and shipped a Streamlit dashboard with an LLM analyst.", "5.42% national MAPE on a 16-day holdout, with 49.3% lower MAE than the SARIMA baseline."],
        metric: ['5.42% MAPE', 'bottom-up national aggregate'],
        tags: ['Python', 'LightGBM', 'Streamlit', 'SHAP', 'Google Gemini', 'RAG', 'Statsmodels'],
        links: [['Repo', 'https://github.com/Elite407/sales-forecasting'], ['Live demo', 'https://sales-forecasting-v001.streamlit.app']],
        metrics: [['5.42%', 'national MAPE (4.81% SMAPE)'], ['43,947', 'national MAE (−49.3% vs SARIMA)'], ['1,782', 'store × family series'], ['7', 'Streamlit dashboard tabs'], ['5', 'grounded LLM tools']],
        story: 'Retail demand forecasting is a high-stakes operational problem — overstocking wastes capital; stockouts forfeit revenue. I analyzed a 3.4 million-row dataset spanning 54 stores and 33 product families from Ecuadorian retailer Corporación Favorita. The core engineering insight was resolving the granularity mismatch: classical statistical models excel at national aggregates but fail operational sku-level demands, whereas bottom-up summation of granular LightGBM predictions cuts aggregate baseline error in half while remaining fully explainable through SHAP and an autonomous GenAI copilot.',
        points: [
            'Cleaned, preprocessed and ran <b>exploratory data analysis</b> on the 3.4M-row dataset: isolated a <b>+14.8% biweekly payday lift</b>, proved resilient staple sales during the 2014–15 crude oil collapse, and captured emergency demand spikes following the April 2016 7.8M earthquake.',
            'Benchmarked <b>ARIMA, SARIMA, Prophet and LightGBM</b>; resolved the granularity mismatch by aggregating 1,782 store×family LightGBM series bottom-up, achieving <b>5.42% MAPE / 4.81% SMAPE (43,947 MAE)</b> on the 16-day holdout — cutting SARIMA baseline error (86,618 MAE) by <b>49.3%</b>.',
            'Applied <b>SHAP TreeExplainer</b> across 1,782 series to explain per-anomaly demand drivers at the row level; identified 7-day lag, promotions, and 14-day rolling mean as dominant global drivers, and built local waterfall decompositions for anomalous spikes.',
            'Built and deployed an enterprise <b>7-tab Streamlit dashboard</b> for store-level forecasting, multi-category macro trends, classical model diagnostics, and SHAP explainability.',
            'Shipped an autonomous GenAI analyst tab with <b>LLM function-calling (5 grounded tools)</b> and a <b>TF-IDF RAG pipeline</b> for natural-language queries over forecasts, anomalies and model metrics.',
            '<b>Documented limitations:</b> Evaluated on a single 16-day holdout; row-level SMAPE is 70.33% on sparse zero-heavy series (national 4.81% SMAPE benefits from residual cancellation under summation); earthquake shock captured from training data rather than predicted a priori.',
        ],
        shots: [
            {
                src: 'images/projects/dashboard_overview.png',
                alt: 'Streamlit dashboard executive overview displaying KPI telemetry, national daily trends, and historical timeline of macroeconomic shocks',
                caption: 'Executive Overview: KPI telemetry, national daily trends, and historical timeline of macroeconomic shocks.',
                width: 1920,
                height: 1080
            },
            {
                src: 'images/projects/dashboard_model_comparison.png',
                alt: 'Master benchmark matrix comparing LightGBM, SARIMA, Prophet, and ARIMA across holdout MAE and MAPE metrics',
                caption: 'Model Comparison: Benchmark matrix proving bottom-up LightGBM (43,947 MAE) achieves 49.3% error reduction over SARIMA.',
                width: 1920,
                height: 1080
            },
            {
                src: 'images/projects/dashboard_shap_explainer.png',
                alt: 'SHAP Explainable AI tab with global TreeExplainer feature importance beeswarm and local anomaly waterfall breakdown',
                caption: 'SHAP Explainability: Side-by-side global feature ranking (lags, promotions) and local causal waterfall attribution.',
                width: 1920,
                height: 1080
            },
            {
                src: 'images/projects/dashboard_genai_analyst.png',
                alt: 'Autonomous GenAI decision copilot interface with Gemini function-calling and 5 grounded tools',
                caption: 'GenAI Analyst: Conversational decision copilot using 5 grounded tools to query forecasts and explain anomalies.',
                width: 1920,
                height: 1080
            }
        ],
    },
    {
        color: 'var(--violet)',
        title: 'sDAC: Semantic Digital-Analog Converter', real: 'Research reproduction & extension · IEEE Trans. Commun.',
        slug: 'sdac',
        line: "Reproduced an IEEE semantic-communication paper and sped up its codebook lookup.",
        result: {"label": "Codebook lookup", "before": "O(M)", "after": "O(log M)"},
        summary: ["The sDAC paper’s codebook lookup is brute force: O(M) work for every symbol.", "Reproduced the framework in PyTorch and replaced the lookup with a k-d tree nearest-neighbour search.", "O(log M) lookup, 16×–256× faster at 4–8 bits per symbol, across BPSK, QPSK and 16-QAM without retraining."],
        metric: ['16× – 256×', 'faster codebook lookup'],
        tags: ['PyTorch', 'Deep Learning', 'k-d Trees'],
        links: [['Paper', 'https://drive.google.com/file/d/11Z90m7VgisbUDpVEJi-DuzZS2pU539mb/view?usp=sharing']],
        metrics: [['O(log M)', 'per query'], ['256×', 'max speedup'], ['3', 'modulations, no retrain']],
        story: 'Modern communication systems — 5G, IoT, satellite links — need to transmit meaning, not just bits. The sDAC framework learns a semantic encoder that works with any modulation scheme, but its brute-force codebook lookup was a bottleneck. I replaced it with a k-d tree search, turning an O(M) operation into O(log M): the difference between "works in a lab" and "deployable in real-time systems". The hardest part was understanding how stop-gradient training lets you backpropagate through discrete quantization.',
        points: [
            'Reproduced and extended the <b>sDAC</b> framework (IEEE Trans. Commun., vol. 73, Nov. 2025), a DNN-based semantic encoder bridging deep-learning compression with real digital infrastructure.',
            'Proposed and implemented a <b>k-d tree nearest-neighbour search</b> for codebook lookup (<b>O(log M)</b> per query), achieving <b>16×–256× speedup</b> over brute force at q = 4 to 8 bits/symbol.',
            'Analyzed how a <b>Binary Symmetric Channel</b> abstraction and stop-gradient training enable end-to-end optimization despite discrete quantization — deployable across <b>BPSK, QPSK and 16-QAM</b> without retraining.',
        ],
    },
    {
        color: 'var(--gold)',
        title: 'StockVault', real: 'Portfolio management database system',
        slug: 'stockvault',
        line: "Brokerage database: 14 BCNF tables, triggers for the whole trade lifecycle.",
        result: {"label": "Indexed reads at 1M rows", "after": "up to 900× faster"},
        summary: ["A trading ledger has to settle orders, holdings and balances together without ever going inconsistent.", "Designed a 14-table BCNF PostgreSQL schema, 9 PL/pgSQL triggers for the trade lifecycle and 19 targeted indexes.", "Up to 900× faster reads at 1M rows (EXPLAIN ANALYZE), covered by a 7-module SQL test suite."],
        metric: ['900×', 'read speedup at 1M rows'],
        tags: ['PostgreSQL', 'PL/pgSQL', 'SQL'],
        links: [['Repo', 'https://github.com/Elite407/StockVault---Portfolio-Management-system']],
        metrics: [['14', 'BCNF tables'], ['9', 'PL/pgSQL triggers'], ['19', 'targeted indexes'], ['900×', 'speedup']],
        story: 'Every brokerage runs on a database that must atomically execute trades, update holdings, settle balances and log audits without ever losing a rupee. StockVault simulates exactly that: a production-grade database where a single missing constraint or poorly-ordered trigger could corrupt the entire ledger. The challenge was enforcing BCNF across 14 interrelated tables while keeping queries fast enough for real-time dashboards — solved with 19 targeted indexes validated through EXPLAIN ANALYZE at 1M-row scale.',
        points: [
            'Designed a <b>BCNF-normalized PostgreSQL database (14 tables, 7 views, 30 queries)</b> with ISA supertype–subtype hierarchies, check constraints and partial indexes; authored formal BCNF proofs.',
            'Engineered <b>9 PL/pgSQL triggers</b> automating the full trade lifecycle — order validation, weighted-average holdings upsert, balance settlement and audit logging.',
            'Optimized reads with <b>19 targeted indexes</b>, achieving up to <b>900× speedup at 1M-row scale</b>, validated via EXPLAIN ANALYZE.',
            'Built a <b>7-module SQL test suite</b> with an automated bash runner, owning the full lifecycle from schema design to testing.',
        ],
    },
    {
        color: 'var(--crimson)',
        title: 'Real-Time TCP Auction System', real: 'Multi-threaded auction server in pure C',
        slug: 'tcp-auction',
        line: "Real-time auction server in pure C with its own binary protocol.",
        result: {"label": "Concurrency, no frameworks", "after": "5 threads"},
        summary: ["A live auction needs many bidders at once with no races, no lost bids and no ghost clients.", "Built a multi-threaded server in pure C with a packed binary protocol, mutex and condition-variable synchronisation, and a PING/PONG heartbeat.", "Dead clients are evicted after a 10 s timeout, and the server shuts down cleanly on SIGINT and SIGPIPE."],
        metric: ['5 pthreads', 'mutex + condvar sync · heartbeat eviction'],
        tags: ['C', 'POSIX Threads', 'TCP Sockets', 'Linux'],
        links: [['Repo', 'https://github.com/Elite407/tcp-auction-system']],
        metrics: [['5', 'thread roles'], ['3-byte', 'TLV header'], ['10 s', 'heartbeat timeout'], ['6', 'message types']],
        story: 'Building a real-time auction system from scratch in pure C — no frameworks, nothing beyond POSIX — forced me to confront every low-level concurrency pitfall head-on: race conditions, deadlocks, network byte-order mismatches and partial TCP reads. This is the kind of system behind trading floors and live bidding platforms, where a single race condition means lost transactions. The hardest part was designing the inactivity detection and heartbeat system that evicts dead clients without false positives.',
        points: [
            'Architected a server handling <b>6 concurrent clients</b> with <b>5 pthreads</b> (admin, timer, inactivity monitor, client handlers) synchronized with mutexes and condition variables, plus <b>C11 _Atomic</b> flags for simple shared state. Tested with 6 concurrent clients.',
            'Designed a <b>3-byte packed TLV binary protocol</b> with 6 message types, using htons/ntohs serialization and <b>MSG_WAITALL</b> for reliable TCP stream framing.',
            'Implemented a sequence-number-guarded <b>inactivity countdown</b> (7s idle → 3-step sale finalization) and <b>PING/PONG heartbeat</b> (3s interval, 10s timeout) for dead-client eviction.',
            'Added <b>SIGPIPE/SIGINT</b> handling for crash-safe shutdown, path-traversal-safe input sanitization, and macro logging with __func__ introspection.',
        ],
    },
    {
        color: 'var(--flame)',
        title: 'Fault-Tolerant File Distribution', real: 'Topic-based binary file server in C · POSIX sockets + pthreads · team of 6',
        slug: 'file-distribution',
        line: "Binary file server in C that resumes transfers after dropped connections. Team of 6.",
        result: {"label": "Throughput at 2% injected faults", "before": "0.05 MB/s", "after": "1.34 MB/s"},
        summary: ["TCP can’t recover a transfer once the connection drops, and restarting from byte zero collapses under faults.", "My part: the 9-byte framed protocol, the multi-threaded server, the multi-node test harness, CI, and a fix for a resume bug caused by unordered readdir().", "At 2% injected faults, byte-offset resume kept 1.34 MB/s where restart-from-zero fell to 0.05 MB/s."],
        role: 'My part: 9-byte protocol design · multi-threaded server · multi-node test harness · CI/CD · resume fix · README',
        metric: ['1.34 vs 0.05 MB/s', 'resume vs restart-from-zero at 2% faults'],
        tags: ['C', 'POSIX Sockets', 'POSIX Threads', 'Protocol Design', 'GitHub Actions'],
        links: [['Repo', 'https://github.com/Elite407/resilient-stream']],
        metrics: [
            ['26.8×', 'session-resume vs stateless at 2% faults'],
            ['0.05 → 1.34 MB/s', 'stateless vs resume at 2% faults'],
            ['4.86×', 'concurrency speedup (4 parallel streams vs 1)'],
            ['9 B', 'binary frame header'],
            ['12', 'protocol message types']
        ],
        story: 'TCP guarantees in-order byte delivery within an active connection, but offers zero recovery once that connection drops mid-transfer. This IT305 Computer Networks project designs the resilience layer above TCP: a custom framed application protocol in C for distributing topic-organized binary files under synthetic per-chunk fault injection. The evaluation compares recovery paradigms directly. A stateless implementation wipes the destination directory and restarts from byte zero on every disconnect, causing total throughput collapse as faults scale. A stateful session server paired with an fsync-checkpointing client resumes transfers at the exact byte offset via a dedicated reconnect handshake. An enhanced variant partitions files across parallel worker streams with modulo hashing. Built as a team-of-six collaboration (merged Groups 100 and 113).',
        points: [
            '<b>The readdir() non-deterministic resume bug:</b> During checkpoint recovery testing, clients resuming after dropped connections occasionally received corrupted or mismatched files. Root cause: the server traversed topic directories using unordered <code>readdir()</code>, whose return order is filesystem-dependent and varied across reconnects, shifting file indices. I resolved this by refactoring enumeration to sorted <code>scandir()</code> for deterministic indexing across restarts, added strict bounds checks on topic and payload headers, and backported the patch across all server variants.',
            '<b>Wire protocol & server engine:</b> Architected the <b>9-byte binary framed protocol</b> (1-byte type, 4-byte transaction ID, 4-byte payload length) in <code>protocol.h</code>, with atomic <code>send_all</code>/<code>recv_all</code> loops to survive partial I/O and <code>EINTR</code>, and <code>MSG_NOSIGNAL</code> to prevent process death on <code>SIGPIPE</code>. Designed the multi-threaded listener loop delegating clients to detached POSIX threads.',
            '<b>Stateful resumption & parallel streaming:</b> Case 1 simulates stateless drops with recursive directory wipes. Case 2 maintains an in-memory <b>mutex-guarded session table</b> (64-bit session ID, file cursor, topic name); the client advances checkpoints only after disk <code>fwrite</code>, initiating a <code>RECONNECT_REQ</code> handshake that resumes via server <code>fseek</code>. Case 2 Enhanced distributes files across N parallel TCP connections via <code>index mod N</code> partitioning.',
            '<b>Empirical benchmark results (committed CSV data):</b> Under 2% per-chunk fault injection (<code>Part2_throughput.csv</code>), the stateless pipeline collapses to <b>0.05 MB/s</b>, while stateful session resumption sustains <b>1.34 MB/s (a 26.8× throughput advantage)</b>, widening from 3.9× at 1% faults. In the parallel streaming suite (<code>Part2_Enhanced_throughput.csv</code>), scaling from 1 to 4 connections increased throughput from <b>0.42 to 2.04 MB/s (4.86× speedup)</b>.',
            '<b>Saturation analysis & limitations:</b> In multi-client scaling (<code>Part1_throughput.csv</code>), throughput doubles near-linearly from 1 to 2 clients (<b>52.61 → 102.65 MB/s</b>), but plateaus at 4 and 8 clients (<b>102.26 → 112.16 MB/s</b>), indicating saturation at the link or disk I/O rather than the thread pool. <em>These are small lab runs, not a rigorous benchmark:</em> data reflects single runs per configuration without variance error bars, and the stateless baseline was permitted to spin on reconnects rather than backing off.',
            '<b>CI/CD & documentation:</b> Configured GitHub Actions CI workflows (<code>build.yml</code>, <code>ci.yml</code>) compiling all four modules with <code>-Wall -Wextra</code> and running the end-to-end integration test suite (15/15 checks green on <code>main</code>). Authored the comprehensive <b>880+ line wire-protocol specification and run guide</b> in the project README.',
        ],
        shots: [
            {
                src: 'images/projects/ftfd_part2_cases_throughput.png',
                alt: 'Benchmark plot comparing Case 1 stateless throughput collapse vs Case 2 session resumption under 0% to 2% fault injection',
                caption: 'Case 1 vs Case 2 Throughput: Stateless collapses from 63.5 MB/s to 0.05 MB/s at 2% faults, while session resumption sustains 1.34 MB/s (26.8× advantage).',
                width: 2820,
                height: 1619
            },
            {
                src: 'images/projects/ftfd_part2_enhanced_throughput.png',
                alt: 'Benchmark plot showing throughput scaling across 1, 2, 4, and 8 parallel TCP worker connections',
                caption: 'Parallel Streaming Concurrency: 4 worker connections achieve 2.04 MB/s vs 0.42 MB/s single-stream (4.86× speedup) using modulo file partitioning.',
                width: 2655,
                height: 1619
            },
            {
                src: 'images/projects/ftfd_terminal_session_resume.png',
                alt: 'Dual-pane terminal capture of Part 2 Case 2 server and client performing handshake and byte-offset resumption',
                caption: 'Session Resumption: Client reconnects with session ID and resumes exactly from byte offset with zero redundant chunk retransmissions.',
                width: 1520,
                height: 860
            },
            {
                src: 'images/projects/ftfd_terminal_case1_failover.png',
                alt: 'Dual-pane terminal capture of Part 2 Case 1 stateless disconnect and directory wipe',
                caption: 'Stateless Failover: Connection drop detected, client unlinks partial directory, and transfer restarts from byte zero.',
                width: 1520,
                height: 860
            }
        ],
    },
];

// Display order: strongest evidence first.
export const ORDER = ['myslate', 'retail-forecasting', 'file-distribution', 'stockvault', 'sdac', 'tcp-auction'];
