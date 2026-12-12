---
title: "Foundational papers"
description: "A grouped reading list of original foundational papers."
sidebar:
  order: 1
---

## Storage and databases

- [The Google File System](https://research.google/pubs/the-google-file-system/) — Google, 2003.
- [Dynamo: Amazon’s Highly Available Key-value Store](https://www.amazon.science/publications/dynamo-amazons-highly-available-key-value-store) — Amazon, 2007.
- [Amazon DynamoDB: A Scalable, Predictably Performant, and Fully Managed NoSQL Database Service](https://www.usenix.org/conference/atc22/presentation/elhemali) — Amazon, 2022.
- [Bigtable: A Distributed Storage System for Structured Data](https://research.google/pubs/bigtable-a-distributed-storage-system-for-structured-data/) — Google, 2006.
- [Spanner: Google’s Globally-Distributed Database](https://www.usenix.org/conference/osdi12/technical-sessions/presentation/corbett) — Google, 2012.
- [Megastore: Providing Scalable, Highly Available Storage for Interactive Services](https://research.google/pubs/megastore-providing-scalable-highly-available-storage-for-interactive-services/) — Google, 2011.
- [TAO: Facebook’s Distributed Data Store for the Social Graph](https://www.usenix.org/conference/atc13/technical-sessions/presentation/bronson) — Facebook, 2013.
- [Finding a Needle in Haystack: Facebook’s Photo Storage](https://www.usenix.org/conference/osdi10/finding-needle-haystack-facebooks-photo-storage) — Facebook, 2010.
- [Cassandra: A Decentralized Structured Storage System](https://doi.org/10.1145/1773912.1773922) — Avinash Lakshman and Prashant Malik, 2010.
- [The Log-Structured Merge-Tree (LSM-Tree)](https://doi.org/10.1007/s002360050048) — Patrick O’Neil et al., 1996.
- [Dremel: Interactive Analysis of Web-Scale Datasets](https://research.google/pubs/dremel-interactive-analysis-of-web-scale-datasets-2/) — Google, 2010.
- [Amazon Aurora: Design Considerations for High Throughput Cloud-Native Relational Databases](https://www.amazon.science/publications/amazon-aurora-design-considerations-for-high-throughput-cloud-native-relational-databases) — Amazon, 2017.
- [The Design and Implementation of a Log-Structured File System](https://web.stanford.edu/~ouster/cgi-bin/papers/lfs.pdf) — Mendel Rosenblum and John K. Ousterhout, 1992.

## Consensus, coordination, and correctness

- [Time, Clocks, and the Ordering of Events in a Distributed System](https://lamport.azurewebsites.net/pubs/time-clocks.pdf) — Leslie Lamport, 1978.
- [Paxos Made Simple](https://lamport.azurewebsites.net/pubs/paxos-simple.pdf) — Leslie Lamport, 2001.
- [In Search of an Understandable Consensus Algorithm](https://www.usenix.org/conference/atc14/technical-sessions/presentation/ongaro) — Diego Ongaro and John Ousterhout, 2014.
- [Impossibility of Distributed Consensus with One Faulty Process](https://doi.org/10.1145/3149.214121) — Michael J. Fischer, Nancy A. Lynch, and Michael S. Paterson, 1985.
- [The Chubby Lock Service for Loosely-Coupled Distributed Systems](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/) — Google, 2006.
- [ZooKeeper: Wait-free Coordination for Internet-scale Systems](https://www.usenix.org/conference/usenix-atc-10/zookeeper-wait-free-coordination-internet-scale-systems) — Patrick Hunt et al., 2010.
- [Viewstamped Replication Revisited](https://dspace.mit.edu/entities/publication/80846d94-fcd3-40e6-87fb-8d91fe99a5d1) — Barbara Liskov and James Cowling, 2012.
- [Consensus in the Presence of Partial Synchrony](https://doi.org/10.1145/42282.42283) — Cynthia Dwork, Nancy Lynch, and Larry Stockmeyer, 1988.

## Data processing, streaming, and compute

- [MapReduce: Simplified Data Processing on Large Clusters](https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/) — Jeffrey Dean and Sanjay Ghemawat, 2004.
- [Kafka: a Distributed Messaging System for Log Processing](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf) — Jay Kreps, Neha Narkhede, and Jun Rao, 2011.
- [Resilient Distributed Datasets: A Fault-Tolerant Abstraction for In-Memory Cluster Computing](https://www.usenix.org/conference/nsdi12/technical-sessions/presentation/zaharia) — Matei Zaharia et al., 2012.
- [Dryad: Distributed Data-Parallel Programs from Sequential Building Blocks](https://www.microsoft.com/en-us/research/publication/dryad-distributed-data-parallel-programs-from-sequential-building-blocks/) — Microsoft Research, 2007.
- [The Dataflow Model: A Practical Approach to Balancing Correctness, Latency, and Cost in Massive-Scale, Unbounded, Out-of-Order Data Processing](https://research.google/pubs/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cost-in-massive-scale-unbounded-out-of-order-data-processing/) — Google, 2015.
- [MillWheel: Fault-Tolerant Stream Processing at Internet Scale](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/) — Google, 2013.
- [Pregel: A System for Large-Scale Graph Processing](https://research.google/pubs/pregel-a-system-for-large-scale-graph-processing/) — Google, 2010.
- [Naiad: A Timely Dataflow System](https://www.microsoft.com/en-us/research/publication/naiad-a-timely-dataflow-system-2/) — Microsoft Research, 2013.
- [TensorFlow: A System for Large-Scale Machine Learning](https://www.usenix.org/conference/osdi16/technical-sessions/presentation/abadi) — Martín Abadi et al., 2016.

## Operating systems, runtimes, and resource management

- [Large-scale Cluster Management at Google with Borg](https://research.google/pubs/large-scale-cluster-management-at-google-with-borg/) — Google, 2015.
- [Omega: Flexible, Scalable Schedulers for Large Compute Clusters](https://research.google/pubs/omega-flexible-scalable-schedulers-for-large-compute-clusters/) — Google, 2013.
- [Mesos: A Platform for Fine-Grained Resource Sharing in the Data Center](https://www.usenix.org/conference/nsdi11/mesos-platform-fine-grained-resource-sharing-data-center) — Benjamin Hindman et al., 2011.
- [SEDA: An Architecture for Well-Conditioned, Scalable Internet Services](https://www.sosp.org/2001/papers/welsh.pdf) — Matt Welsh, David Culler, and Eric Brewer, 2001.
- [Xen and the Art of Virtualization](https://www.cl.cam.ac.uk/research/srg/netos/papers/2003-xensosp.pdf) — Paul Barham et al., 2003.
- [seL4: Formal Verification of an OS Kernel](https://doi.org/10.1145/1629575.1629596) — Gerwin Klein et al., 2009.
- [The UNIX Time-Sharing System](https://doi.org/10.1145/361011.361061) — Dennis M. Ritchie and Ken Thompson, 1974.

## Networking and infrastructure

- [End-to-End Arguments in System Design](https://doi.org/10.1145/357401.357402) — J. H. Saltzer, D. P. Reed, and D. D. Clark, 1984.
- [Data Center TCP (DCTCP)](https://www.microsoft.com/en-us/research/publication/data-center-tcp-dctcp/) — Mohammad Alizadeh et al., 2010.
- [CONGA: Distributed Congestion-Aware Load Balancing for Datacenters](https://doi.org/10.1145/2619239.2626316) — Mohammad Alizadeh et al., 2014.
- [Maglev: A Fast and Reliable Software Network Load Balancer](https://research.google/pubs/maglev-a-fast-and-reliable-software-network-load-balancer/) — Google, 2016.
- [B4: Experience with a Globally-Deployed Software Defined WAN](https://research.google/pubs/b4-experience-with-a-globally-deployed-software-defined-wan/) — Google, 2013.
- [Consistent Hashing and Random Trees: Distributed Caching Protocols for Relieving Hot Spots on the World Wide Web](https://doi.org/10.1145/258533.258660) — David Karger et al., 1997.

## Reliability, performance, and observability

- [The Tail at Scale](https://research.google/pubs/the-tail-at-scale/) — Jeffrey Dean and Luiz André Barroso, 2013.
- [Dapper, a Large-Scale Distributed Systems Tracing Infrastructure](https://research.google/pubs/dapper-a-large-scale-distributed-systems-tracing-infrastructure/) — Google, 2010.
- [On Designing and Deploying Internet-Scale Services](https://www.usenix.org/legacy/event/lisa07/tech/full_papers/hamilton/hamilton.pdf) — James Hamilton, 2007.
- [Why Do Computers Stop and What Can Be Done About It?](https://jimgray.azurewebsites.net/papers/TandemTR85.7_WhyDoComputersStop.pdf) — Jim Gray, 1985.
- [Fail-Slow at Scale: Evidence of Hardware Performance Faults in Large Production Systems](https://www.usenix.org/conference/fast18/presentation/gunawi) — Haryadi S. Gunawi et al., 2018.
- [Simple Testing Can Prevent Most Critical Failures: An Analysis of Production Failures in Distributed Data-Intensive Systems](https://www.usenix.org/conference/osdi14/technical-sessions/presentation/yuan) — Ding Yuan et al., 2014.
- [Scaling Memcache at Facebook](https://www.usenix.org/conference/nsdi13/technical-sessions/presentation/nishtala) — Rajesh Nishtala et al., 2013.
