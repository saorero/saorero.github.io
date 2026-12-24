/** The engineer-view shell: a pure function from a command to output lines, so it can be unit tested. */
export type Tone = 'out' | 'head' | 'dim' | 'ok' | 'accent' | 'err' | 'echo';
export interface Line {
  text: string;
  tone: Tone;
}

const L = (text: string, tone: Tone = 'out'): Line => ({ text, tone });

export const PROMPT = 'visitor@shidmer:~$';

export const BOOT: Line[] = [
  L('shidmer-os v1.0 · Nairobi, Kenya · up since 2025', 'dim'),
  L("Hi! I'm Shidmer, a platform engineer who builds security in, not on.", 'head'),
  L('Type help to see what you can ask me, or tap a command below.', 'dim'),
];

export const SUGGESTED = [
  'help',
  'whoami',
  'experience',
  'projects',
  'skills',
  'certs',
  'community',
  'contact',
  'sudo hire-shidmer',
  'clear',
];

const COMMANDS: Record<string, () => Line[]> = {
  help: () => [
    L('Available commands', 'head'),
    L('  whoami        who I am, in one breath'),
    L('  ls            look around'),
    L('  experience    where I work and what I ship'),
    L('  projects      things I have built'),
    L('  skills        my stack, as a tree'),
    L('  certs         degrees and certificates'),
    L('  community     teaching and volunteering'),
    L('  contact       how to reach me'),
    L('  cv            download my CV'),
    L('  clear         wipe the screen'),
    L('  …and maybe a hidden one or two.', 'dim'),
  ],
  whoami: () => [
    L('Shidmer Akeyo Orero', 'head'),
    L('role      Platform Engineer & Backend Developer @ Savannah Informatics'),
    L('based     Nairobi, Kenya'),
    L('degree    BSc Computer Science, First Class Honours (University of Nairobi)'),
    L('off-duty  learning the piano, one practice at a time'),
    L(
      'mission   no one using a digital service should have to wonder if their data is safe.',
      'accent',
    ),
  ],
  ls: () => [
    L(
      'about.txt   experience/   projects/   skills.json   certs/   community/   contact.md   shidmer_cv.pdf',
      'ok',
    ),
  ],
  'cat about.txt': () => [
    L(
      'I work where cloud infrastructure meets healthcare. Behind every insurance claim a nurse processes',
    ),
    L(
      "there is a database, a network policy and a trust assumption. Trust isn't automatic: someone has to build it in.",
    ),
    L('That someone is me.', 'accent'),
  ],
  experience: () => [
    L('[2025 → now]  Savannah Informatics · Platform Engineer & Backend Developer', 'head'),
    L('  ├─ gitops     Helm + ArgoCD across 4 Kubernetes clusters (staging/prod × 2 apps)'),
    L(
      '  ├─ ci/cd      GitLab CI: image builds, Semgrep + Trivy scans, canary releases, 3+ deploys/week',
    ),
    L('  ├─ iac        Terraform on AWS: security groups, RBAC, least privilege, autoscaling'),
    L('  ├─ tls        HTTPS on CloudFront, certificate lifecycle across APISIX + NGINX'),
    L('  ├─ migration  2 insurers on-prem → AWS (PostgreSQL), 1-hour midnight cutover'),
    L('  ├─ observe    OpenTelemetry → Prometheus → Grafana, faster incident resolution'),
    L('  └─ backend    Python features, secure API handling'),
    L('[2024]        eProd Solutions · Junior Software Developer (intern)', 'head'),
    L('  └─ Delphi bug fixes, designed a supply-chain traceability module'),
  ],
  projects: () => [
    L('NAME                  WHAT                                       STACK', 'dim'),
    L(
      'smart-farming         thesis: LSTM forecast + crop recommender   random forest · tensorflow · django',
      'ok',
    ),
    L(
      'wenani                SMS scam detector, 85% accuracy            django · naive bayes',
      'ok',
    ),
    L(
      'pamoja                safe reporting app for GBV survivors       un millennium fellowship',
      'ok',
    ),
    L(
      'iot-intruder          motion-sensing alarm with event logs       tinkercad · pir · mcu',
      'ok',
    ),
    L('secure-results-db     RBAC + triggers + audit logs               sql', 'ok'),
    L('→ case studies at /work · code at github.com/saorero', 'accent'),
  ],
  skills: () => [
    L('skills/', 'head'),
    L('├── cloud/          aws (eks ecs lambda s3 api-gw) · azure · linux'),
    L('├── platform/       kubernetes · docker · helm · argocd · terraform · ansible'),
    L('├── ci-cd/          gitlab ci · github actions · testing · canary releases'),
    L(
      '├── security/       semgrep · trivy · vpc design · security groups · tls · kali · wireshark',
    ),
    L('├── observability/  opentelemetry · prometheus · grafana'),
    L(
      '├── data-ml/        bigquery · airflow · superset · postgres · mysql · tensorflow · scikit-learn',
    ),
    L('└── languages/      python · bash · c++ · sql · typescript'),
  ],
  certs: () => [
    L('2026  Cloud Computing & DevOps            Open University of Kenya'),
    L('2025  Becoming a Cloud Practitioner       AWS Skills Center'),
    L(
      '2025  BSc Computer Science, First Class   University of Nairobi · top 10% · best female student',
    ),
    L('2024  Ethical Hacker                      Cisco Networking Academy'),
    L('2023  Introduction to Cybersecurity       Cisco Networking Academy'),
  ],
  community: () => [
    L('coding tutor          Njiru Primary · ~23 junior high students · Scratch · 2025 → now'),
    L(
      'ds instructor         Computer Science Academy Africa · 130+ learners from 7 countries · 2025',
    ),
    L('student ambassador    Microsoft Learn · Azure + Git workshops · 2021–2025'),
    L('millennium fellow     UNAI + MCN · Pamoja + anti-lead campaign · 2022'),
  ],
  contact: () => [
    L('email     akeyoshidmer@gmail.com', 'ok'),
    L('linkedin  linkedin.com/in/akeyoorero', 'ok'),
    L('github    github.com/saorero', 'ok'),
  ],
  cv: () => [L('downloading shidmer_akeyo_cv.pdf … ██████████ 100%', 'ok')],
  'sudo hire-shidmer': () => [
    L('[sudo] password for recruiter: ********', 'dim'),
    L('✓ access granted. Excellent decision.', 'head'),
    L('initialising onboarding … email akeyoshidmer@gmail.com to finish the handshake.', 'accent'),
  ],
  exit: () => [L('logout. Head back with the Human switch at the top.', 'dim')],
};
COMMANDS['cat contact.md'] = COMMANDS.contact;
COMMANDS['ls projects'] = COMMANDS.projects;
COMMANDS['cat skills.json'] = COMMANDS.skills;

export interface Result {
  lines: Line[];
  clear?: boolean;
  action?: 'download-cv';
}

export function run(input: string): Result {
  const raw = input.trim();
  const cmd = raw.toLowerCase().replace(/\s+/g, ' ');
  if (!cmd) return { lines: [] };
  if (cmd === 'clear') return { lines: [], clear: true };
  const echo = L(`${PROMPT} ${raw}`, 'echo');
  const handler = COMMANDS[cmd];
  if (handler)
    return { lines: [echo, ...handler()], action: cmd === 'cv' ? 'download-cv' : undefined };
  if (cmd.startsWith('echo ')) return { lines: [echo, L(raw.slice(5))] };
  if (cmd.startsWith('sudo'))
    return { lines: [echo, L('nice try. only sudo hire-shidmer works here ;)', 'accent')] };
  return { lines: [echo, L(`command not found: ${cmd.slice(0, 40)}. Type help.`, 'err')] };
}
