export type Job = {
  title: string;
  organisation: string;
  href: string;
  period: string;
  location?: string;
  description: string;
  /** Fills the timeline dot. */
  current?: boolean;
};

const MAXIM = {
  organisation: "Maxim",
  href: "https://www.maxim-group.com/",
};

export const EXPERIENCE: Job[] = [
  {
    ...MAXIM,
    title: "Forward Deployed Software Engineer",
    period: "Current role",
    current: true,
    description:
      "Working alongside client operations to integrate, ship and run the platforms they depend on every day, from APIs and event pipelines to RFID devices and the infrastructure underneath. I also automate order processing with n8n, bringing in orders from different customers so teams spend less time on manual, repetitive work.",
  },
  {
    ...MAXIM,
    title: "Associate Software Engineer",
    period: "From March 2024",
    location: "Homagama",
    description:
      "Full stack work across mobile and web: Go microservices, NestJS APIs, Angular front ends, Flutter apps, and RabbitMQ and MQTT messaging for connected devices.",
  },
  {
    ...MAXIM,
    title: "Software Engineer Intern",
    period: "September 2023 to March 2024",
    location: "Athurugiriya",
    description:
      "Learned microservices, Flutter, NestJS and MongoDB on production projects, and was promoted within the first year.",
  },
];

export const EDUCATION: Job[] = [
  {
    title: "Bachelor of Information Technology",
    organisation: "University of Moratuwa",
    href: "https://uom.lk/",
    period: "From 2021",
    location: "Katubedda",
    description:
      "Data structures and algorithms, cloud computing, networking, database management and software engineering.",
  },
  {
    title: "GCE Advanced Level, Engineering Technology",
    organisation: "Ananda Central College",
    href: "https://en.wikipedia.org/wiki/Ananda_Central_College",
    period: "2017 to 2019",
    location: "Galle",
    description: "Including Information and Communication Technology.",
  },
];

export const RESULTS = [
  {
    figure: "50,000+",
    label: "transactions a day",
    detail: "on data platforms holding 99.9% uptime",
  },
  {
    figure: "6s to 2s",
    label: "on report retrieval",
    detail: "after query tuning, indexing and stored procedures",
  },
  {
    figure: "200+",
    label: "connected devices",
    detail: "over RabbitMQ and MQTT, with 75% lower latency",
  },
  {
    figure: "5+",
    label: "client systems integrated",
    detail: "with integration time cut by 60%",
  },
  {
    figure: "2,000+",
    label: "people a day",
    detail: "using the Flutter apps I work on",
  },
];

export const WRITING = [
  {
    title: "I built a web server from scratch in Go",
    detail: "What actually happens beneath an HTTP framework",
    href: "https://www.linkedin.com/pulse/i-built-web-server-from-scratch-go-here-what-actually-sadeesha-w00oc/",
  },
  {
    title: "Monorepos explained",
    detail: "How large teams manage millions of lines of code",
    href: "https://www.linkedin.com/pulse/monorepos-explained-smart-way-big-tech-manages-lines-code-sadeesha-f3kec/",
  },
];
