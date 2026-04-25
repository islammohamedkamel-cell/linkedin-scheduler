// ============================================================
//  LinkedAI — Monthly Post Scheduler
//  By Eslam Salah | Defined Solutions
//  30 Educational Posts: Platform Migration Frameworks
//  Schedule: Daily at 7:00 PM starting May 1, 2026
//
//  HOW TO RUN:
//  1. Add LINKEDIN_ACCESS_TOKEN and LINKEDIN_PROFILE_ID to .env
//  2. Run: node monthly-scheduler.js
//  3. Keep terminal open — closing stops the scheduler
// ============================================================

import cron from "node-cron";
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const ACCESS_TOKEN = process.env.LINKEDIN_ACCESS_TOKEN;
const PROFILE_ID   = process.env.LINKEDIN_PROFILE_ID;

const CONFIG = {
  startDate:   "2026-05-01", // Day 1 date (YYYY-MM-DD)
  postHour:    19,           // 19 = 7:00 PM (24hr)
  postMinute:  0,
};

// ============================================================
//  30 POSTS — Platform Migration Frameworks Series
// ============================================================

const POSTS = [

  {
    day: 1,
    topic: "Understanding the Assessment Phase - Why It Matters",
    content: `The Assessment phase is foundational to any migration project. This week, we start a 5-part educational series on platform migrations based on industry best practices.

What is the Assessment Phase?
The assessment phase involves:
• Discovering current-state infrastructure (hardware, applications, databases)
• Identifying dependencies between systems
• Documenting technical and business risks
• Establishing performance baselines

Why It Matters:
According to the Microsoft Cloud Adoption Framework, organizations that conduct thorough assessments reduce post-migration incidents by up to 70% and significantly shorten stabilization periods.

Key Reference:
Microsoft Cloud Adoption Framework - Assess Phase
https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migrate/assess

The assessment typically requires 4-8 weeks depending on environment complexity and should involve both technical teams and business stakeholders.

In the coming posts, we will explore:
• Dependency mapping methodologies
• Workload classification frameworks
• Risk identification approaches
• Performance baseline techniques
• Assessment documentation standards

#Assessment #Migration #CloudAdoption #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 2,
    topic: "Dependency Mapping - Understanding Application Relationships",
    content: `Dependency mapping is one of the most critical skills in migration assessment. It reveals how systems connect and communicate.

What is Dependency Mapping?
Dependency mapping identifies:
• Application-to-application relationships
• Application-to-database connections
• Synchronous vs. asynchronous communication patterns
• External system integrations
• Data flow directions

Industry Standards:
TOGAF (The Open Group Architecture Framework) emphasizes dependency analysis as a core component of enterprise architecture and migration planning.

Mapping Techniques:
1. Automated Discovery — Use tools like Microsoft Dependency Agent or CloudMapper to analyze network traffic
2. Manual Documentation — Interview application owners and review documentation
3. Network Traffic Analysis — Identify connections from live traffic patterns

Why This Matters:
Incorrect dependency mapping is a leading cause of migration failures. Dependencies discovered mid-migration create unexpected downtime and require rapid remediation.

Best Practice:
Create a matrix documenting: Source application, Dependent application, Type of dependency (database, API, file-based), and Criticality level.

Reference: TOGAF Framework
https://www.opengroup.org/togaf

#DependencyMapping #Migration #Assessment #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 3,
    topic: "Workload Classification Framework - Categorizing Applications",
    content: `Not all applications have equal business impact. Workload classification is a framework for prioritizing migrations based on risk and impact.

AWS Application Portfolio Categorization — The Six Rs:
• Rehost (Lift and Shift) — Move as-is to new environment
• Replatform (Lift, Tinker and Shift) — Optimize for new platform
• Refactor/Re-architect — Rebuild application for cloud
• Repurchase — Switch to SaaS alternative
• Retire — Decommission application
• Retain — Keep in current environment

Criticality Classification (Gartner best practices):

Tier 1: Mission-Critical
- Zero to minimal downtime tolerance
- Examples: Payment systems, customer-facing applications

Tier 2: Important
- Hours of downtime acceptable
- Examples: Internal tools, reporting systems

Tier 3: Non-Critical
- Days of downtime acceptable
- Examples: Development systems, legacy tools

This classification shapes your entire migration strategy, timeline, and resource allocation.

Reference: AWS Migration Accelerator Program
https://aws.amazon.com/migration/

Reference: ITIL Service Management Framework
https://www.axelos.com/certifications/itil-foundation

#WorkloadClassification #Assessment #Migration #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 4,
    topic: "Risk Identification Framework - Systematic Risk Assessment",
    content: `Risk identification is a structured process. The NIST Cybersecurity Framework provides guidance for systematic risk assessment during migration planning.

Types of Risks in Migrations:

Technical Risks:
- Undocumented system configurations
- Outdated or unsupported software versions
- Single points of failure in infrastructure
- Incompatible software dependencies
- Data consistency issues

Operational Risks:
- Staff skills gaps in new technology
- Inadequate testing procedures
- Vendor lock-in concerns

Business Risks:
- Revenue loss during cutover
- Customer dissatisfaction
- Regulatory compliance issues
- SLA violations

Risk Assessment Methodology (ISO 31000):
1. Risk Identification — Interview teams, review incidents, analyze documentation
2. Risk Analysis — Probability x Impact = Risk Score
3. Risk Response — Mitigate, Avoid, Accept, or Transfer

Create a Risk Register documenting: Risk ID, Category, Probability, Impact, Mitigation strategies, and Residual risk after mitigation.

Reference: ISO 31000 Risk Management Standard
https://www.iso.org/iso-31000-risk-management.html

Reference: NIST Risk Management Framework
https://csrc.nist.gov/publications/detail/sp/800-39/final

#RiskManagement #Assessment #Migration #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 5,
    topic: "Performance Baseline Methodology - Measuring Current State",
    content: `Establishing performance baselines is essential for validating migration success. Without baselines, you cannot measure whether performance degraded, improved, or remained the same.

Key Performance Indicators (KPIs) for Assessment:

Application-Level Metrics:
- Response time (latency)
- Throughput (requests per second)
- Error rate (percentage of failed requests)
- Transaction completion rate

Infrastructure Metrics:
- CPU utilization (%)
- Memory utilization (%)
- Disk I/O operations per second (IOPS)
- Network throughput (Mbps)

Database Metrics:
- Query execution time
- Transaction rate
- Cache hit ratio

Best Practices for Baseline Collection:
1. Capture metrics for minimum 2 weeks, including peak and off-peak hours
2. Use 95th percentile values, not just averages
3. Align baselines with SLA requirements
4. Document measurement tools, settings, and methodology

Post-migration, performance must meet or exceed these baseline values.

Reference: ITIL Performance Measurement Framework
https://www.axelos.com/certifications/itil-foundation

Reference: Apache JMeter Load Testing
https://jmeter.apache.org/

#PerformanceBaseline #Assessment #Migration #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 6,
    topic: "Assessment Documentation Standards",
    content: `The assessment phase concludes with a comprehensive Assessment Report — the foundation document for all subsequent migration phases.

Assessment Report Components:

1. Executive Summary
- Migration scope and objectives
- Key findings and recommendations
- Risk summary and mitigation approach
- Recommended timeline and resources

2. Infrastructure Inventory
- Complete application inventory
- Hardware, software, and database components
- Network topology documentation
- Current performance baselines

3. Dependency Map
- Application interdependencies
- Data flows and integration points
- External system connections
- Critical path analysis

4. Risk Register
- Identified risks with probability and impact scores
- Mitigation strategies per risk
- Residual risk after mitigation
- Risk owner assignments

5. Migration Readiness Assessment
- Readiness score per application
- Blockers requiring resolution before migration
- Recommended migration sequence
- Timeline and resource estimates

According to TOGAF, architecture documentation should be clear, consistent, and accessible to both technical and business stakeholders.

Reference: Microsoft Cloud Adoption Framework
https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/

#Documentation #Assessment #Migration #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 7,
    topic: "Migration Planning Framework - Building the Execution Roadmap",
    content: `The Planning phase translates assessment findings into an actionable migration roadmap. This is where strategy becomes execution.

Migration Planning Framework (PRINCE2 and PMI):

Step 1: Define Migration Strategy
Choose your approach per application:
- Big Bang: Migrate everything at once (higher risk, faster completion)
- Phased/Wave: Migrate in groups (lower risk, longer timeline)
- Parallel Run: Run both systems simultaneously (highest cost, lowest risk)

Step 2: Sequence the Migration
- Start with non-critical systems to build team confidence
- Group applications with shared dependencies
- Schedule mission-critical systems last for maximum preparation

Step 3: Define Success Criteria
- Technical: Performance, uptime, data integrity
- Operational: Support readiness, runbook completion
- Business: User satisfaction, zero revenue impact

Step 4: Identify Key Milestones
- Assessment complete and signed off
- Design approved by all stakeholders
- Test environment ready and validated
- Pilot migration complete
- Production cutover
- Stabilization achieved

Reference: PMI Migration Project Management
https://www.pmi.org/

Reference: PRINCE2 Planning Methodology
https://www.axelos.com/certifications/prince2-foundation

#MigrationPlanning #Strategy #ProjectManagement #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 8,
    topic: "Migration Wave Strategy - Reducing Risk Through Sequencing",
    content: `Wave-based migration is the industry standard approach for complex migrations. Forrester research shows wave-based migrations experience 35% fewer incidents than big-bang approaches.

What is a Migration Wave?
A wave is a group of applications migrated together in a single cutover event:
- Wave 1: Non-critical, low-complexity applications (proof of concept)
- Wave 2: Medium-criticality applications with moderate complexity
- Wave 3+: Mission-critical, complex applications with maximum preparation

Wave Composition Principles:
1. Group by dependency — Dependent applications move together
2. Sequence by criticality — Low-risk first, high-risk last
3. Size appropriately — 5-15 applications per wave for manageable scope
4. Allow stabilization — 2-4 weeks between waves minimum

Wave Planning Documentation (per wave):
- Applications included and their dependencies
- Cutover window date and duration
- Pre-migration requirements and validation checklist
- Success criteria and validation approach
- Rollback triggers and procedures
- Resource allocation by role

Benefits of Wave Approach:
- Builds team confidence through early successes
- Identifies process improvements before mission-critical cutover
- Reduces blast radius if issues occur
- Allows lessons learned integration between waves

Reference: AWS Migration Accelerator Program
https://aws.amazon.com/migration/

#WaveMigration #MigrationPlanning #RiskReduction #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 9,
    topic: "Rollback Strategy and Contingency Planning",
    content: `Every migration plan must include a tested rollback strategy. Gartner research shows organizations without tested rollback procedures experience 3x longer incident resolution times and 2x higher recovery costs.

Rollback Trigger Conditions:

Automatic triggers (immediate rollback):
- Data corruption or integrity validation failures
- Performance degradation greater than 20% vs baseline
- Critical system unavailability exceeding RTO
- Security vulnerabilities discovered post-cutover

Manual decision triggers:
- User complaints affecting more than 20% of user base
- Customer impact with confirmed revenue loss risk
- Undiscovered critical dependencies found mid-migration

Four-Step Rollback Procedure:

Step 1: Preserve Source Systems
- Maintain source systems in stable, unchanged state during migration window
- Freeze all changes until migration success is confirmed
- Keep validated backups ready for rapid restoration

Step 2: Plan Data Rollback
- Prepare data reversal procedures (SQL rollback scripts, database snapshots)
- Identify critical data changed after migration
- Test data integrity validation procedures

Step 3: Service Restoration
- Reactivate DNS and routing to source systems
- Restore user traffic to source environment
- Notify stakeholders of rollback decision immediately

Step 4: Post-Rollback
- Estimate rollback duration upfront (typically 1-4 hours)
- Plan 4-hour stabilization period after rollback
- Document root cause for next attempt

Key Requirement: Test rollback procedures BEFORE production cutover — never for the first time during a real incident.

Reference: ITIL Service Transition - Change Management
https://www.axelos.com/certifications/itil-foundation

#Rollback #ContingencyPlanning #RiskManagement #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 10,
    topic: "Resource Planning and Budgeting for Migrations",
    content: `Resource planning determines whether you have sufficient staff, budget, and time to execute migration successfully. Under-resourcing is a top cause of migration failures.

Typical Team Composition (medium migration):
- Enterprise Architects: 2-4 people
- Migration Engineers: 4-8 people
- Data Engineers: 2-3 people
- QA/Testing Specialists: 3-5 people
- Operations/Support Staff: 2-4 people
- Project Manager: 1-2 people

According to PMI, migration projects typically require:
- 40-60% capacity from technical staff
- 20-30% from operations and support
- 10-20% from business and project management

Budget Breakdown (Forrester research):
- Infrastructure: 40-50% (new systems, licensing)
- Labor: 30-40% (staff, contractors, consultants)
- Tools and Software: 10-15%
- Contingency: 10-20% risk buffer — never skip this

Timeline by Scale:
- Small migration (10-30 apps): 4-6 months
- Medium migration (30-100 apps): 6-12 months
- Large migration (100+ apps): 12-24 months

Top 3 Resource Planning Mistakes:
1. Under-estimating team size — leads to burnout and quality degradation
2. Insufficient contingency buffer — causes timeline and budget overruns
3. Part-time resource commitment — context switching extends timelines significantly

Reference: PMI Guide to Project Management
https://www.pmi.org/

Reference: ITIL Resource Management
https://www.axelos.com/certifications/itil-foundation

#ResourcePlanning #Budget #ProjectManagement #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 11,
    topic: "Communication Planning - Stakeholder Strategy",
    content: `Migration success depends on clear, consistent communication with all stakeholders. Poor communication is cited in 40% of failed migrations (Gartner research).

Stakeholder Communication Needs:

Executive Leadership — Business impact, timeline, budget, risks, success criteria

Technical Leadership — Technical approach, architecture decisions, risks, integration points

Operations Team — Operational procedures, runbooks, training requirements, post-migration responsibilities

End Users — Timeline, expected impact on their work, access changes, training schedules, support contacts

Communication Plan Framework:

1. Define Cadence
- Executive steering committee: Monthly
- Technical working group: Weekly
- Operations team: Bi-weekly
- Crisis and escalation calls: As needed

2. Define Channels
- Email for formal announcements and status reports
- Slack/Teams for daily operational updates
- Video calls for complex technical discussions
- Town halls for all-hands communication

3. Escalation Procedures
- Define clear escalation triggers and thresholds
- Identify decision authorities at each level
- Document maximum escalation response times

Measuring Communication Effectiveness:
- Email open rates target: greater than 80%
- Town hall attendance target: greater than 70%
- Escalation response time target: less than 2 hours
- Stakeholder satisfaction survey target: greater than 4 out of 5

Reference: PRINCE2 Communication Management
https://www.axelos.com/certifications/prince2-foundation

#Communication #StakeholderManagement #ProjectManagement #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 12,
    topic: "Migration Plan Deliverables - The Execution Blueprint",
    content: `The Planning phase produces the Migration Plan — a comprehensive document that serves as the execution blueprint and the formal contract between project team and stakeholders.

Migration Plan Core Components:

1. Executive Summary — Project overview, key assumptions, timeline summary, budget, top risks

2. Migration Roadmap — Detailed timeline with milestones, wave-by-wave breakdown, critical path analysis, resource scheduling

3. Wave Planning Detail (per wave):
- Applications included with dependencies documented
- Cutover window date, duration, and schedule
- Pre-cutover checklist and validation steps
- Success criteria and sign-off requirements

4. Rollback Plan — Decision criteria, rollback procedures per application, data reversal steps, estimated rollback duration

5. Resource Plan — Staffing by role and phase, budget breakdown, escalation matrix, decision authority table

6. Risk and Issue Management — Risk register from assessment, response strategies, change control procedures

7. Success Criteria — Technical, operational, and business success measures with defined sign-off requirements

Migration Plan Quality Checklist (minimum before approval):
- All applications and dependencies documented
- Wave sequencing validated with stakeholders
- Resource requirements realistic and approved
- Timeline includes 20-30% contingency buffers
- Rollback procedures documented and tested
- Budget fully resourced and approved

Reference: PMBOK Guide — https://www.pmi.org/
Reference: PRINCE2 Official Guide — https://www.axelos.com/certifications/prince2-foundation

#MigrationPlanning #ProjectManagement #Documentation #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 13,
    topic: "Design Phase Fundamentals - Preparing the Migration Architecture",
    content: `The Design phase transforms the migration plan into technical specifications. This is where you answer the critical question: How will we build the target environment?

Design Phase Objectives (Microsoft Cloud Adoption Framework):
- Define target-state architecture in full detail
- Create step-by-step implementation procedures
- Develop comprehensive testing and validation strategies
- Plan monitoring, alerting, and observability
- Finalize cutover and rollback procedures

Architecture Design Components (TOGAF Framework — Four Domains):
1. Business Architecture — Business processes, requirements, and value streams
2. Information Architecture — Data structures, flows, and governance
3. Application Architecture — Application structure, APIs, and dependencies
4. Technology Architecture — Infrastructure, platforms, cloud services, and networks

Design Documentation Required (minimum):
- Target architecture diagrams: network, application, and data layers
- Migration procedure documentation with step-by-step runbooks
- Testing plan with detailed test cases and expected results
- Monitoring and alerting specifications
- Contingency and rollback procedures

Key Principle: Design before you build.
According to IEEE, catching issues during design costs 10% of fixing them in production. Every hour spent in design review saves 10 hours of production incident response.

Reference: Microsoft CAF — https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/
Reference: TOGAF Standard — https://www.opengroup.org/togaf

#Design #Architecture #Migration #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 14,
    topic: "Target Architecture Design - Building the Future State",
    content: `Target architecture is your opportunity to improve systems, not just replicate them. This is where you eliminate technical debt and build for the future.

Architecture Design Principles (TOGAF):
1. Modularity — Loosely coupled, independently deployable services
2. Scalability — Auto-scaling capabilities with elastic infrastructure
3. Resilience — High availability, disaster recovery, and fault tolerance
4. Security — Zero-trust architecture, encryption, and access controls
5. Observability — Comprehensive monitoring, logging, and distributed tracing

Cloud Architecture Best Practices (AWS Well-Architected — Five Pillars):
1. Operational Excellence — Automation, runbooks, continuous improvement
2. Security — IAM, encryption, network controls, compliance
3. Reliability — Multi-AZ deployment, automated backup, tested recovery
4. Performance Efficiency — Right-sizing, auto-scaling, caching
5. Cost Optimization — Reserved instances, utilization monitoring, resource cleanup

Common Architecture Anti-Patterns to Avoid:
- Lift-and-shift without optimization (missed improvement opportunity)
- Single points of failure (no high availability design)
- Missing monitoring and observability (blind operations)
- Over-engineering with unnecessary complexity
- Under-engineering with insufficient resilience

Architecture Review Process:
Draft architecture — Peer technical review — Security review — Stakeholder approval — Finalize and document

Reference: AWS Well-Architected Framework
https://aws.amazon.com/architecture/well-architected/

Reference: TOGAF Architecture Principles
https://www.opengroup.org/togaf

#TargetArchitecture #CloudDesign #Migration #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 15,
    topic: "Data Migration Strategy - Moving Data Safely",
    content: `Data is the most critical asset in any migration. Data loss or corruption can be catastrophic and in many cases irreversible. A solid data migration strategy is non-negotiable.

Data Migration Approaches:

1. Big Bang Data Migration
- Copy all data in a single operation with one cutover
- Advantage: Simpler execution, faster completion
- Risk: Long downtime window
- Best for: Small datasets or low-criticality systems

2. Incremental and Continuous Migration
- Sync data continuously, final cutover is delta-only
- Advantage: Minimal downtime
- Risk: Complex synchronization logic required
- Best for: Large datasets or mission-critical systems

3. Parallel Run
- Both source and target systems run simultaneously with live data sync
- Advantage: Near-zero downtime
- Risk: Highest cost and technical complexity
- Best for: Zero-downtime requirements on financial systems

Data Migration Process (DAMA Framework):
1. Data Discovery — Understand data structures, volumes, and quality
2. Data Mapping — Source to target field mapping with transformation rules
3. Data Cleansing — Fix quality issues before migration, not after
4. Data Migration — Execute transfer with real-time validation
5. Data Validation — Verify completeness, accuracy, and integrity
6. Data Cutover — Switch target as system of record

Data Validation Checklist (100% must pass):
- Record counts match between source and target
- Data integrity constraints verified
- Business rule validation passed
- Performance testing on migrated data completed

Reference: DAMA Data Governance Framework — https://www.dama.org/
Reference: ISO 27001 Data Security — https://www.iso.org/standard/54534.html

#DataMigration #DataGovernance #Migration #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 16,
    topic: "Testing Strategy and Quality Assurance in Migration",
    content: `Comprehensive testing is the difference between successful migrations and production disasters. Organizations that skip thorough testing experience 3x more post-migration incidents.

Five Testing Levels Required Before Cutover:

1. Unit Testing
- Test individual components in target environment
- Verify all configuration settings migrated correctly
- Validate network connectivity between components

2. Integration Testing
- Test application-to-application connections end-to-end
- Verify all API endpoints and data flows
- Test all third-party integrations

3. User Acceptance Testing (UAT)
- Business stakeholders validate real-world functionality
- Test actual business scenarios, not just technical functionality
- Confirm all SLA requirements are met

4. Performance Testing
- Load testing at normal and peak traffic volumes
- Stress testing beyond peak to find breaking points
- Compare all results against established baselines

5. Security Testing
- Penetration testing on target environment
- Vulnerability scanning and remediation
- Access control validation for all user roles

Testing Exit Criteria (minimum for production cutover):
- Zero critical or high-severity defects open
- Performance within 10% of pre-migration baseline
- UAT signed off by authorized business stakeholders
- Security testing passed with no high-severity findings

Best Practice: Test in an environment identical to production using production-representative data volumes.

Reference: ITIL Service Transition Testing
https://www.axelos.com/certifications/itil-foundation

#Testing #QualityAssurance #Migration #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 17,
    topic: "Monitoring and Observability - Seeing Everything Post-Migration",
    content: `You cannot manage what you cannot measure. Monitoring and observability are critical for post-migration operational success. Blind operations lead to prolonged incidents.

The Three Pillars of Observability (CNCF Whitepaper):
1. Metrics — Quantitative measurements: CPU, memory, latency, error rates, throughput
2. Logs — Detailed event records for diagnosis, audit, and compliance
3. Traces — Request flows through distributed systems for root cause analysis

Monitoring Strategy by Layer:

Infrastructure Monitoring:
- CPU, memory, disk, and network utilization trending
- Server availability and uptime (with alerting)
- Resource capacity forecasting

Application Monitoring:
- Response time and latency (vs baseline)
- Error rates and exception tracking with stack traces
- Transaction success and failure rates

Business Monitoring:
- Transaction volumes compared to pre-migration baseline
- Revenue-impacting process completion rates
- Customer-facing KPI tracking

Alerting Best Practices (Google SRE):
- Alert on user-visible symptoms, not internal causes
- Every alert must be immediately actionable
- Set thresholds based on SLA requirements, not arbitrary values
- Document a runbook for every alert category
- Establish clear escalation paths and on-call rotation

Popular Monitoring Tools:
- Open source: Prometheus plus Grafana
- Commercial: Datadog, New Relic, Dynatrace
- Cloud-native: AWS CloudWatch, Azure Monitor

Reference: CNCF Observability Whitepaper — https://www.cncf.io/
Reference: Google SRE Handbook — https://sre.google/

#Monitoring #Observability #DevOps #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 18,
    topic: "Design Review and Validation - Consensus Before Build",
    content: `Design review is one of the highest-ROI activities in migration. According to IEEE standards, catching issues during design costs only 10% of what it costs to fix them in production.

Design Review Objectives (IEEE Review Standards):
- Verify design meets all stated requirements
- Identify technical risks and mitigation strategies
- Confirm technical feasibility and resource requirements
- Validate all assumptions before build begins

Design Review Participants (all required):
- Enterprise and solution architects
- Technical leads from each affected system
- Operations and infrastructure teams
- Security and compliance representatives
- Database and network architects

Design Review Checklist:

Architecture:
- Target architecture documented clearly with diagrams
- Architecture aligns with all business requirements
- Scalability, performance, and HA approach defined
- Security architecture reviewed and approved

Data:
- Data migration approach fully documented
- Validation procedures defined with pass/fail criteria
- Rollback data procedures planned and tested in lab
- Compliance requirements addressed and verified

Testing and Operations:
- Test strategy covers all critical business scenarios
- UAT plan includes authorized business stakeholders
- Monitoring and alerting designed for all layers
- Runbooks created for common operational procedures

Approval Gates (formal sign-off required from each):
- Architecture: CTO or Chief Architect
- Security: CISO or Security Lead
- Operations: VP or Head of Operations
- Business: Executive Project Sponsor

Reference: IEEE Standard for Software Design Documentation
https://standards.ieee.org/

#DesignReview #QualityAssurance #Architecture #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 19,
    topic: "Migration Execution - The Cutover Window",
    content: `Cutover is where all planning becomes reality. Execution discipline — following the plan precisely and making fast decisions — separates successful migrations from costly failures.

Cutover Command Center Setup (ITIL Change Management):
- Establish dedicated war room (physical or virtual bridge)
- Gather all critical technical and business resources
- Real-time communication capability throughout cutover
- Decision authority present with clear authority boundaries
- Escalation paths defined and communicated to all

Pre-Cutover Gate Criteria (100% required before starting):
- All pre-cutover tasks completed and verified
- Testing signed off by all stakeholders
- Backups validated, tested, and accessible
- Rollback procedures rehearsed and documented
- All team members present, briefed, and ready
- Stakeholders notified of cutover window

Cutover Execution Sequence:
1. Announce cutover window to all users
2. Freeze source systems — no new changes allowed
3. Execute final pre-migration validation and checksums
4. Perform data migration with real-time monitoring
5. Validate data integrity — all validation checks must pass
6. Switch DNS and routing to target system
7. Monitor system health and user experience continuously
8. Stand by for rollback at defined decision points
9. Document all activities, issues, and decisions
10. Declare cutover complete with formal stakeholder sign-off

During Cutover: Log everything. Every action, every issue, every decision. This becomes the post-mortem record.

Reference: ITIL Change Management
https://www.axelos.com/certifications/itil-foundation

#Cutover #Migration #Execution #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 20,
    topic: "Post-Cutover Validation and Stabilization",
    content: `Post-cutover is NOT the end of the migration — it is the beginning of the critical stabilization period. This phase determines whether the migration truly succeeded.

Immediate Post-Cutover (Hours 1-4):
- Smoke testing: basic functionality verification across all systems
- User access verification for all user groups and roles
- Critical business transaction testing end-to-end
- Performance baseline validation against pre-migration metrics
- Error monitoring: no spike above pre-migration levels

Short-Term Stabilization (Days 1-7):
- Support ticket volume monitoring with trend analysis
- Performance issue identification and rapid resolution
- Data consistency cross-validation across all integrated systems
- Integration verification with all connected third-party systems
- Query optimization for any slow database operations

Medium-Term Stabilization (Weeks 1-4):
- Complete business process validation by business owners
- Staff confidence building through training and knowledge transfer
- Process documentation updates to reflect new environment
- Completion of all knowledge transfer sessions

Stabilization Success Criteria (migration declared stable when ALL met):
- Zero critical unplanned incidents for 7 consecutive days
- Performance meets or exceeds pre-migration baselines
- User satisfaction survey score greater than 4 out of 5
- Support ticket trend consistently declining
- Operations team fully confident managing systems independently

Post-Migration Review (PRINCE2 Closing Process):
- Lessons learned retrospective within 2 weeks
- Document successes, improvements, and unexpected challenges
- Update organizational knowledge base and playbooks

Reference: PRINCE2 Project Closure — https://www.axelos.com/certifications/prince2-foundation

#Stabilization #PostMigration #Validation #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 21,
    topic: "Performance Optimization - Realizing Business Benefits",
    content: `Migration completes the technical move. Optimization realizes the business benefits that justified the migration in the first place. Many organizations stop too early and leave significant value on the table.

Optimization Focus Areas:

Performance Optimization:
- Database query analysis and tuning (5-10x improvement possible with proper indexing)
- Caching strategy implementation (Redis, Memcached, CDN)
- Infrastructure right-sizing to eliminate over-provisioning
- Application code optimization for new platform capabilities
- Connection pooling and resource efficiency improvements

Cost Optimization:
- Reserved instance and committed use purchases (20-40% savings vs on-demand)
- Auto-scaling policies to match actual demand patterns
- Resource consolidation to eliminate redundancies
- Storage tiering and optimization
- Identification and elimination of zombie resources

Operational Optimization:
- Process automation to reduce manual toil
- Tool consolidation to reduce complexity and licensing costs
- Team skill development to maximize platform capabilities
- Documentation currency maintenance

Optimization Timeline:
- Month 1: Quick wins — low effort, high impact improvements
- Months 2-3: Medium complexity architectural tuning
- Month 3 onwards: Strategic platform-native capability adoption

Success Metrics to Track:
- Latency reduction percentage vs pre-migration baseline
- Monthly cost savings vs pre-migration spend
- Resource utilization improvement percentage
- Automation coverage percentage

Reference: AWS Cost Optimization Whitepaper
https://aws.amazon.com/cost-optimization/

#Optimization #CostSavings #Performance #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 22,
    topic: "Lessons Learned - Capturing Knowledge for Future Success",
    content: `Every migration teaches lessons. PMI research shows organizations that formally capture and apply lessons learned see 40-50% improvements in the performance of subsequent migrations.

Lessons Learned Process (PMI Best Practices):
- Conduct retrospective sessions within 2 weeks of migration completion
- Document findings while experience is still fresh
- Identify root causes, not just symptoms
- Share learnings across the full organization, not just the project team
- Update processes, playbooks, and templates based on findings

What to Capture:

What Went Well (replicate in every future migration):
- Processes that worked efficiently and should be standardized
- Tools that performed as expected and should be adopted organization-wide
- Team collaboration approaches that worked

What Could Improve (specific action for next time):
- Processes that were slow, manual, or inefficient
- Tools that underperformed or created friction
- Communication gaps or misalignments identified

Unexpected Challenges (plan proactively for next time):
- Dependencies discovered late in the process
- Environment differences not anticipated in assessment
- Resource constraints that appeared during execution

Knowledge Transfer Artifacts (must be created):
- Updated playbooks and procedures with lessons incorporated
- Improved risk checklist with new risk categories added
- Effort estimation model updated with actual vs. planned data
- Lessons learned database entry for future team reference

Reference: PMI Lessons Learned Management
https://www.pmi.org/

#LessonsLearned #KnowledgeManagement #ContinuousImprovement #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 23,
    topic: "Organizational Change Management - The Human Side",
    content: `Technical migration is only half the challenge. Organizational change management ensures people successfully adapt to new systems. Technical failures are fixable. People failures — resistance, poor adoption, lack of training — are much harder and more costly to recover from.

Change Management Principles (Prosci ADKAR Model):
- Awareness — People understand WHY the change is happening and why it matters
- Desire — People WANT to participate and support the change
- Knowledge — People understand HOW to work in the new environment
- Ability — People can PRACTICE and develop real competence
- Reinforcement — Sustained support REINFORCES the change over time

Reference: Prosci Change Management — https://www.prosci.com/

Change Management Activities:

1. Stakeholder Engagement:
- Visible, active executive sponsorship (not just name on email)
- Meaningful user involvement in UAT and pilot testing
- Regular, two-way feedback mechanisms
- Consistent and transparent communication

2. Training and Development:
- System training for end users well before cutover date
- Operations training for support staff before go-live
- Leadership briefings on new capabilities and benefits
- Just-in-time refresher training close to cutover

3. Resistance Management:
- Proactively identify sources of resistance before they become problems
- Address concerns directly, transparently, and with respect
- Celebrate early wins to build momentum and confidence
- Provide robust hypercare support during transition period

4. Measurement:
- User satisfaction surveys before, during, and after migration
- Training effectiveness assessments with follow-up
- Adoption rate metrics by department and user group
- Business outcome correlation with adoption rates

Reference: Change Management Institute — https://www.changemanagement.org/

#ChangeManagement #OrganizationalDevelopment #Migration #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 24,
    topic: "Migration Health Metrics - Measuring True Success",
    content: `How do you know if a migration is truly successful? Define and consistently track health metrics across three dimensions throughout the entire project lifecycle.

Technical Health Metrics:
- Uptime and availability: target greater than 99.9%
- Performance vs baseline: target within 5% of pre-migration
- Error rates: target less than 0.1%
- Data integrity validation: target 100% pass rate

Operational Health Metrics:
- Support ticket volume trend: consistently declining week-over-week
- Incident resolution time: target less than 2 hours for P1/P2
- Change request volume: stable, not increasing
- Operations team confidence score: survey target greater than 4 out of 5

Business Health Metrics:
- Revenue impact: zero revenue loss during transition period
- Customer satisfaction: NPS and CSAT trending positively post-migration
- User adoption rate: target greater than 90% active users within 30 days
- ROI realization: on track vs. original business case projections

Executive Dashboard Components (weekly reporting):
- Overall migration status: on-track, at-risk, or off-track with trend
- Key metric trends: week-over-week for all three health dimensions
- Budget variance: actual vs. planned spend with forecast
- Schedule variance: days ahead or behind with impact assessment
- Top 3 open risks with current mitigation status

Composite Health Score Formula:
Overall Health = (Technical Health x 40%) + (Operational Health x 35%) + (Business Health x 25%)

Report Frequency: Weekly during migration, bi-weekly during stabilization, monthly post-stabilization.

Reference: Balanced Scorecard Framework — https://www.balancedscorecard.org/

#Metrics #ProjectManagement #MigrationSuccess #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 25,
    topic: "Optimization Focus Areas - Maximizing Migration Value",
    content: `The optimization phase moves migrations from working to excellent. Most organizations stop at working and miss 30-40% of the total potential value from their migration investment.

Key Optimization Domains:

1. Performance Optimization:
- APM tool analysis to identify precise bottlenecks
- Database indexing and query optimization (5-10x gains common)
- Caching layer implementation with Redis or Memcached
- CDN deployment for static content and global users
- Connection pooling and thread optimization

2. Cost Optimization:
- Resource utilization analysis, target 70-80% average utilization
- Right-size all over-provisioned compute, memory, and storage
- Implement auto-scaling to match actual demand patterns
- Purchase reserved or committed use instances for stable workloads
- Identify and immediately terminate zombie and unused resources

3. Reliability Optimization:
- Implement circuit breakers to prevent cascade failures
- Add retry logic with exponential backoff for transient errors
- Improve DR targets: better RTO and RPO vs original design
- Chaos engineering tests to validate resilience assumptions

4. Security Optimization:
- Implement least-privilege access across all services
- Enable comprehensive security logging with SIEM integration
- Automated vulnerability scanning with remediation workflow
- Zero-trust network segmentation implementation

Optimization Prioritization Formula:
Priority = (Business Impact x Effort Savings) divided by Implementation Complexity

Always start with high-impact, low-complexity items for immediate, visible wins.

Reference: AWS Well-Architected Framework — https://aws.amazon.com/architecture/well-architected/

#Optimization #CloudOptimization #Migration #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 26,
    topic: "Long-term Operations - Sustaining Migration Success",
    content: `Post-migration, the operations team owns the systems permanently. Planning for sustainable long-term operations is critical to preserving and growing migration benefits over time.

Operational Readiness Requirements:

1. Documentation (must be current and accessible):
- System architecture documentation updated post-migration
- Runbooks for all common and emergency procedures
- Troubleshooting guides with decision trees
- Escalation procedures with current contact lists
- On-call schedules and rotation coverage

2. Monitoring and Alerting:
- Comprehensive monitoring stack validated and operational
- Alerting thresholds calibrated based on production observations
- Alert routing configured by severity and team ownership
- Incident response procedures documented and rehearsed

3. Capacity Planning:
- Baseline capacity metrics established from post-stabilization period
- Monthly growth trend analysis with 12-month forecasting
- Scaling procedures documented, tested, and automated where possible
- Annual technology refresh planning and budget allocation

4. Patch and Update Management:
- Regular patching schedule with maintenance windows established
- Testing procedures for patches in staging before production
- Rollback plans for failed patches or updates
- Vendor support contracts current and accessible

5. Continuous Improvement Program:
- Quarterly optimization reviews with documented findings
- Monthly cost optimization analysis with action items
- Annual architecture reviews to identify modernization opportunities

Reference: ITIL Continuous Service Improvement
https://www.axelos.com/certifications/itil-foundation

#Operations #OperationalExcellence #Sustainability #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 27,
    topic: "Disaster Recovery Planning - Protecting the Migrated Environment",
    content: `Migration must not compromise disaster recovery capabilities. DR and business continuity plans must be fully updated and tested for the target environment before declaring migration complete.

DR Planning Core Elements:

1. RTO — Recovery Time Objective: How long can systems be down?
- Mission-critical systems: Target zero downtime with active-active architecture
- Important systems: 1-4 hours acceptable with active-passive failover
- Non-critical systems: Up to 24 hours acceptable with backup restoration

2. RPO — Recovery Point Objective: How much data loss is acceptable?
- Financial and transactional systems: Zero data loss using synchronous replication
- Operational systems: 1-4 hours using asynchronous replication
- Non-critical systems: Up to 24 hours using daily backup restoration

3. DR Testing Schedule (mandatory minimums):
- Full DR failover test: Quarterly, with documented results
- Partial failover test: Monthly, rotating systems
- Backup restoration test: Weekly, automated with alerting on failure
- All test results must be documented with gap analysis

4. BC/DR Documentation Requirements:
- Emergency contact lists current and accessible offline
- Step-by-step recovery procedures tested by operations team
- Alternative work location setup documented and tested
- Stakeholder communication plan for outage scenarios
- Regulatory notification procedures documented

5. DR Metrics to Track Monthly:
- Actual RTO vs target from test results
- Actual RPO vs target from replication lag monitoring
- Backup success rate: target 100%, alert on any failure

Reference: ISO 22301 Business Continuity Management
https://www.iso.org/standard/50038.html

#DisasterRecovery #BusinessContinuity #Migration #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 28,
    topic: "Security in Migration - Maintaining Protection Throughout",
    content: `Migration creates a uniquely vulnerable security window. The transition period — when systems are in motion and configurations are changing — is when organizations are most exposed to security breaches.

Security Validation Across Four Domains:

1. Access Control (verify completely in target environment):
- Identity management working correctly for all user types
- Role-based access control validated for every role
- Multi-factor authentication enforced without exceptions
- Privileged access management controls in place
- Complete user permission audit completed and documented

2. Data Security:
- Encryption in transit: TLS 1.2 minimum for all communications
- Encryption at rest: AES-256 for all sensitive and regulated data
- Data masking applied during migration process to protect PII
- Secure deletion procedures for source data post-migration
- Data classification labels maintained in target environment

3. Network Security:
- All network segmentation preserved and validated
- Firewall rules fully migrated and independently verified
- VPN and bastion host configurations verified and tested
- DDoS protection active and tested
- Intrusion detection and prevention systems operational

4. Compliance Validation (formal pre-cutover checklist):
- All regulatory requirements verified: HIPAA, PCI-DSS, SOC 2 as applicable
- Audit logging enabled, tested, and retention configured
- Data residency requirements satisfied and documented
- Penetration testing completed with all high findings remediated
- Third-party compliance assessment scheduled post-migration

Reference: NIST Cybersecurity Framework — https://www.nist.gov/
Reference: ISO 27001 Information Security — https://www.iso.org/standard/54534.html

#Security #CyberSecurity #Migration #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 29,
    topic: "Building Migration Excellence - Center of Excellence",
    content: `Organizations conducting multiple migrations can build a Center of Excellence (CoE) to systematically improve outcomes, reduce costs, and build competitive advantage through migration capability.

CoE Components:

1. Methodology:
- Standardized migration process documented end-to-end
- Phase-by-phase playbooks with detailed checklists
- Reusable templates: project plans, runbooks, test scripts
- Lessons learned repository that is searchable and actively maintained

2. Tools and Automation:
- Assessment tools: automated discovery and dependency mapping
- Migration tools: data migration, application migration, configuration management
- Testing tools: automation frameworks, performance testing, security scanning
- Monitoring tools: comprehensive observability stack from day one

3. Team Development:
- Certified architects with migration track record
- Experienced migration engineers who have run cutovers
- QA specialists trained in migration testing patterns
- Program managers who know how to manage migration risk

4. Knowledge Management:
- Lessons learned database, searchable and kept current
- Risk checklist updated after every migration with new findings
- Effort estimation models calibrated from actual historical data
- Tool selection guide based on real-world experience

5. Governance:
- Migration standards with defined quality gates
- Mandatory security review checkpoints
- Budget and resource approval workflows
- Post-migration review and sign-off process
- Exception management process

CoE Maturity Stages:
Level 1: Ad-hoc — Level 2: Documented — Level 3: Managed — Level 4: Quantified — Level 5: Optimizing

Target Level 3 by your third migration and Level 4 by your fifth.

Reference: Capability Maturity Model — https://cmmc.nist.gov/

#CenterOfExcellence #OrganizationalCapability #Migration #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

  {
    day: 30,
    topic: "The Complete Migration Framework - Final Summary",
    content: `Over 30 days, we have explored the complete migration framework based on industry-leading standards and best practices. Here is the comprehensive summary of everything covered in this series.

The Five-Phase Migration Framework:

Phase 1: ASSESSMENT
- Discover current-state environment completely
- Map all dependencies and classify by criticality
- Identify risks and constraints with mitigation plans
- Establish performance baselines across all layers
- Deliverable: Assessment Report with full inventory and risk register

Phase 2: PLANNING
- Define migration strategy and wave sequencing
- Develop detailed timeline, budget, and resource plan
- Plan tested rollback and contingency procedures
- Establish communication plan for all stakeholders
- Deliverable: Migration Plan document — the execution contract

Phase 3: DESIGN
- Design target-state architecture across all four TOGAF domains
- Plan data migration approach with validation procedures
- Create comprehensive test strategy covering all five testing levels
- Design monitoring and observability for all layers
- Deliverable: Design specification documents and approved architecture

Phase 4: MIGRATION
- Execute with full command center and decision authority present
- Validate post-migration results against defined success criteria
- Manage issues with clear rollback triggers ready
- Conduct post-migration review within two weeks
- Deliverable: Migration execution records, validation sign-off

Phase 5: OPTIMIZATION AND STABILIZATION
- Optimize performance (5-10x improvements achievable)
- Reduce costs (20-40% savings typical with focused effort)
- Stabilize operations over 4-8 weeks
- Capture and share lessons learned organization-wide
- Deliverable: Optimized, stable, documented production system

Seven Key Success Factors:
1. Thorough assessment and planning — prevents 70% of issues
2. Design before building — 10x cheaper to fix in design than production
3. Comprehensive testing — reduces production incidents by 3x
4. Clear communication — prevents 40% of migration failures
5. Experienced and dedicated team — prevents the most costly mistakes
6. Tested rollback procedures — 3x faster incident resolution when needed
7. Post-migration optimization — realizes 30-40% additional value

Industry Standards Referenced in This 30-Day Series:
Microsoft Cloud Adoption Framework, AWS Migration Accelerator Program, AWS Well-Architected Framework, TOGAF, ITIL, PRINCE2, PMI PMBOK, ISO 31000, ISO 22301, ISO 27001, NIST Cybersecurity Framework, Google SRE, CNCF, Prosci ADKAR, Gartner, Forrester

Thank you for following this Platform Migration Frameworks series. I hope it provides practical, standards-based insights for your migration journey.

References:
- Microsoft CAF: https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/
- AWS Migration: https://aws.amazon.com/migration/
- TOGAF: https://www.opengroup.org/togaf
- ITIL: https://www.axelos.com/certifications/itil-foundation
- PMI: https://www.pmi.org/
- NIST: https://www.nist.gov/
- ISO: https://www.iso.org/

#Migration #BestPractices #FrameworkLearning #ContinuousImprovement #DefinedSolutions #EslamSalah



*This post is generated and Published by AI Tools*`,
  },

];

// ============================================================
//  ENGINE — No need to edit below this line
// ============================================================

async function publishToLinkedIn(content) {
  await axios.post(
    "https://api.linkedin.com/v2/ugcPosts",
    {
      author: `urn:li:person:${PROFILE_ID}`,
      lifecycleState: "PUBLISHED",
      specificContent: {
        "com.linkedin.ugc.ShareContent": {
          shareCommentary: { text: content },
          shareMediaCategory: "NONE",
        },
      },
      visibility: { "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC" },
    },
    {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        "Content-Type": "application/json",
        "X-Restli-Protocol-Version": "2.0.0",
      },
    }
  );
}

function getScheduledDate(dayOffset) {
  const date = new Date(CONFIG.startDate + "T00:00:00");
  date.setDate(date.getDate() + dayOffset);
  date.setHours(CONFIG.postHour, CONFIG.postMinute, 0, 0);
  return date;
}

function buildCronExpr(date) {
  return `${date.getSeconds()} ${date.getMinutes()} ${date.getHours()} ${date.getDate()} ${date.getMonth() + 1} *`;
}

function formatDate(date) {
  return date.toLocaleString("en-US", {
    weekday: "short", year: "numeric", month: "short",
    day: "numeric", hour: "2-digit", minute: "2-digit",
  });
}

function main() {
  if (!ACCESS_TOKEN || !PROFILE_ID) {
    console.error("\n❌  Missing credentials in .env file!");
    console.error("    Add these two lines to C:\\linkedin-claude-app\\.env:");
    console.error("    LINKEDIN_ACCESS_TOKEN=your_token_here");
    console.error("    LINKEDIN_PROFILE_ID=your_profile_id_here\n");
    process.exit(1);
  }

  const now = new Date();
  const jobs = [];
  let skipped = 0;
  let scheduled = 0;

  console.log("\n╔══════════════════════════════════════════════════════════════╗");
  console.log("║   LinkedAI Monthly Scheduler  |  By Eslam Salah             ║");
  console.log("║   Platform Migration Frameworks — 30-Day Series             ║");
  console.log("╚══════════════════════════════════════════════════════════════╝\n");

  for (const post of POSTS) {
    const schedDate = getScheduledDate(post.day - 1);

    if (schedDate <= now) {
      console.log(`⏭️   Day ${String(post.day).padStart(2, "0")} — [PAST]  ${formatDate(schedDate)}`);
      skipped++;
      continue;
    }

    const task = cron.schedule(buildCronExpr(schedDate), async () => {
      try {
        console.log(`\n🚀  Publishing Day ${post.day}: "${post.topic}"...`);
        await publishToLinkedIn(post.content.trim());
        console.log(`✅  Day ${post.day} published successfully at ${new Date().toLocaleTimeString()}`);
      } catch (err) {
        console.error(`❌  Day ${post.day} FAILED:`, err.response?.data?.message || err.message);
      }
    });

    jobs.push({ day: post.day, task, schedDate });
    console.log(`✅  Day ${String(post.day).padStart(2, "0")} — ${formatDate(schedDate)} — "${post.topic}"`);
    scheduled++;
  }

  console.log("\n──────────────────────────────────────────────────────────────");
  console.log(`📊  Summary:`);
  console.log(`    ✅ Scheduled : ${scheduled} posts`);
  console.log(`    ⏭️  Skipped   : ${skipped} posts (past dates)`);
  console.log(`    📅 Start     : ${CONFIG.startDate}`);
  console.log(`    🕖 Time      : 7:00 PM daily`);
  console.log(`    📅 End       : ${formatDate(getScheduledDate(29))}`);
  console.log("──────────────────────────────────────────────────────────────");

  if (scheduled === 0) {
    console.log("\n⚠️  No upcoming posts found.");
    console.log("    Update CONFIG.startDate to a future date and re-run.\n");
    process.exit(0);
  }

  const next = jobs[0];
  const msUntil = next.schedDate - now;
  const h = Math.floor(msUntil / 1000 / 60 / 60);
  const m = Math.floor((msUntil / 1000 / 60) % 60);

  console.log(`\n⏰  Next post  : Day ${next.day} — "${POSTS[next.day - 1].topic}"`);
  console.log(`    Publishes  : in ${h}h ${m}m (${formatDate(next.schedDate)})`);
  console.log(`\n💡  Keep this terminal open — closing it stops the scheduler.`);
  console.log(`    See MONTHLY-README.md to run as a Windows background service.\n`);
}

main();
