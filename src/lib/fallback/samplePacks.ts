import type { TrainingPack } from "@/lib/types";

type SamplePack = Omit<TrainingPack, "mode"> & {
  expectedSteps: { label: string; keywords: string[] }[];
};

export const SAMPLE_PACKS: Record<string, SamplePack> = {
  "phishing-incident": {
    title: "Phishing & Security Incident Response",
    summary:
      "Practice recognizing phishing, reporting it quickly, and following containment rules without spreading the message or sharing MFA codes.",
    quiz: [
      {
        id: "phish-q1",
        scenario:
          "You receive an email that looks like it came from IT. It says your mailbox will be locked in 20 minutes unless you sign in through a linked page. The sender domain is it-support-examplecorp.com, not the company domain.",
        question: "What should you do first?",
        options: [
          "Sign in quickly so you do not lose mailbox access",
          "Forward the email to your team so they can check the link",
          "Do not click the link, and report the message within 15 minutes",
          "Reply to the sender and ask them to confirm they are from IT",
        ],
        correctIndex: 2,
        explanation:
          "The SOP says not to click links or reply to a suspected phish, and to report it within 15 minutes using Report Phish or soc@examplecorp.com.",
      },
      {
        id: "phish-q2",
        scenario:
          "A coworker messages you: 'IT needs your MFA code to stop a suspicious login. Send it here.' You also get an unexpected MFA prompt on your phone.",
        question: "Which action follows the SOP?",
        options: [
          "Share the code because the coworker said they are helping IT",
          "Approve the prompt so the login attempt stops",
          "Ignore both and wait to see if the prompt happens again",
          "Never share the MFA code or approve the unexpected prompt, and report it",
        ],
        correctIndex: 3,
        explanation:
          "The SOP is explicit: never share MFA codes, even with someone claiming to be IT, and never approve an unexpected MFA prompt.",
      },
      {
        id: "phish-q3",
        scenario:
          "You clicked a link in a suspicious email and typed your password before realizing the page looked wrong.",
        question: "What is the required next step?",
        options: [
          "Call the Security Hotline immediately at extension 4357 and say 'possible compromise'",
          "Delete the email so nobody else can click it",
          "Change your password next week if you still feel unsure",
          "Post the URL in the company-wide chat so people can avoid it",
        ],
        correctIndex: 0,
        explanation:
          "If a password was entered, the SOP requires an immediate Security Hotline call. Employees must also preserve the original email and must not post incident details in public channels.",
      },
      {
        id: "phish-q4",
        scenario:
          "You reported a phishing email 8 minutes after it arrived. A teammate says you should have investigated the site yourself first to confirm it was fake.",
        question: "How should you respond, based on the SOP?",
        options: [
          "Open the site on your personal phone so the company laptop stays clean",
          "Reporting quickly was correct; employees should not investigate a live phishing site",
          "Ask the teammate to click the link from their account instead",
          "Wait for Security to reply before deciding whether the report was needed",
        ],
        correctIndex: 1,
        explanation:
          "The SOP tells employees to report suspected phishing, preserve the email, and never investigate a live phishing site from a personal device.",
      },
    ],
    checklist: [
      {
        id: "phish-c1",
        text: "Do not click links, open attachments, or reply to a suspected phishing message.",
        priority: "Critical",
        group: "Immediate employee actions",
      },
      {
        id: "phish-c2",
        text: "Report the message within 15 minutes via Report Phish or soc@examplecorp.com.",
        priority: "Critical",
        group: "Immediate employee actions",
      },
      {
        id: "phish-c3",
        text: "If a password or MFA code was entered, call extension 4357 and say 'possible compromise'.",
        priority: "Critical",
        group: "Immediate employee actions",
      },
      {
        id: "phish-c4",
        text: "Preserve the original email. Do not delete or forward it to coworkers.",
        priority: "Critical",
        group: "Immediate employee actions",
      },
      {
        id: "phish-c5",
        text: "Never share MFA codes or approve an unexpected MFA prompt.",
        priority: "Critical",
        group: "Never do",
      },
      {
        id: "phish-c6",
        text: "Disconnect from VPN only if Security instructs you to do so.",
        priority: "Standard",
        group: "Containment",
      },
      {
        id: "phish-c7",
        text: "Keep incident details out of public chat channels.",
        priority: "Standard",
        group: "Containment",
      },
      {
        id: "phish-c8",
        text: "Confirm with your manager that reporting was completed.",
        priority: "Standard",
        group: "After-action",
      },
    ],
    roleplay: {
      title: "Suspicious payroll email",
      situation:
        "You are an employee in Finance. A message titled 'URGENT: payroll deposit failed' asks you to sign in and confirm your bank details. The link text says payroll.examplecorp.com, but the real URL is payroll-examplecorp-login.net. A teammate already asked if they should click it too.",
      employeeRole: "Finance employee",
      openingMessage:
        "I'm your security micro-coach. A payroll email just landed in your inbox and a teammate is asking whether to click it. Walk me through exactly what you do in the next few minutes, including what you will not do.",
    },
    expectedSteps: [
      {
        label: "Do not click the link or reply to the sender",
        keywords: ["click", "link", "reply", "open", "attachment"],
      },
      {
        label: "Report the message quickly to Security",
        keywords: ["report", "phish", "soc", "security", "15"],
      },
      {
        label: "Warn the teammate without forwarding the email",
        keywords: ["forward", "teammate", "coworker", "team"],
      },
      {
        label: "Preserve the original email",
        keywords: ["preserve", "delete", "keep", "original"],
      },
    ],
  },
  "customer-escalation": {
    title: "Customer Escalation & Refund Handling",
    summary:
      "Practice acknowledging a frustrated customer, checking refund eligibility, escalating when required, and documenting the ticket.",
    quiz: [
      {
        id: "refund-q1",
        scenario:
          "A customer writes: 'This product is useless. Refund me now or I am posting a one-star review everywhere.' The order total is $89 and was placed 12 days ago.",
        question: "What should you do before offering a remedy?",
        options: [
          "Issue the refund immediately to prevent the public review",
          "Tell the customer to dispute the charge with their bank",
          "Acknowledge the issue, restate the request, and check the order history",
          "Transfer the chat without reading the account because they asked for a refund",
        ],
        correctIndex: 2,
        explanation:
          "The SOP requires a calm first response: acknowledge the specific issue, restate the request, and pull order and ticket history before promising an outcome.",
      },
      {
        id: "refund-q2",
        scenario:
          "A customer wants a $310 refund. They are polite, the purchase was 9 days ago, and the product appears unused.",
        question: "Who must approve this refund?",
        options: [
          "The agent can approve it because the request is within 30 days",
          "A team lead must approve it because the amount is over $250",
          "Finance must approve every refund, regardless of amount",
          "No one, because unused products are never refundable",
        ],
        correctIndex: 1,
        explanation:
          "Refunds over $250 must be escalated to a team lead, even when the customer is polite and the request is inside the 30-day window.",
      },
      {
        id: "refund-q3",
        scenario:
          "The original charge was on a Visa card. The customer says, 'Just send the refund to my PayPal, the Visa is closed.'",
        question: "What does the SOP require?",
        options: [
          "Send it to PayPal if the customer confirms the Visa is closed",
          "Ask the customer to open a new Visa and then refund that card",
          "Issue store credit automatically and close the ticket",
          "Never issue a refund to a different payment method than the original charge",
        ],
        correctIndex: 3,
        explanation:
          "The SOP prohibits refunds to a different payment method than the original charge. The agent should follow the documented exception path with a lead rather than improvising.",
      },
      {
        id: "refund-q4",
        scenario:
          "A customer asks for a manager. You are still checking the account and need another minute.",
        question: "Which response matches the escalation path?",
        options: [
          "Put them on hold with no update until a manager is free",
          "Refuse the manager request because the refund is under $250",
          "Offer a lead callback within 4 business hours and keep them posted",
          "Close the ticket and ask them to email a manager later",
        ],
        correctIndex: 2,
        explanation:
          "If a customer asks for a manager, the SOP says to offer a lead callback within 4 business hours. Holds longer than 2 minutes require a check-back.",
      },
    ],
    checklist: [
      {
        id: "refund-c1",
        text: "Acknowledge the specific issue and restate the customer's request.",
        priority: "Standard",
        group: "First response",
      },
      {
        id: "refund-c2",
        text: "Pull order, subscription, and prior ticket history before offering a remedy.",
        priority: "Critical",
        group: "First response",
      },
      {
        id: "refund-c3",
        text: "Check the 30-day window, cancellation record, and defect or outage evidence.",
        priority: "Critical",
        group: "Refund eligibility",
      },
      {
        id: "refund-c4",
        text: "Escalate to a team lead if the refund is over $250, or if the customer threatens a chargeback, legal action, or public review.",
        priority: "Critical",
        group: "Escalation",
      },
      {
        id: "refund-c5",
        text: "If the customer asks for a manager, offer a lead callback within 4 business hours.",
        priority: "Standard",
        group: "Escalation",
      },
      {
        id: "refund-c6",
        text: "Never refund a different payment method than the original charge.",
        priority: "Critical",
        group: "Never do",
      },
      {
        id: "refund-c7",
        text: "Document the request, eligibility result, amount, reason code, and follow-up time.",
        priority: "Standard",
        group: "Documentation",
      },
      {
        id: "refund-c8",
        text: "Do not close an escalated ticket without a resolution or scheduled follow-up.",
        priority: "Standard",
        group: "Documentation",
      },
    ],
    roleplay: {
      title: "Chargeback threat on a $280 order",
      situation:
        "You are a support agent. Maya Chen says her team never used the onboarding package, demands a full $280 refund, and writes: 'If this is not refunded today I will file a chargeback and post about it.' The order is 18 days old. The original payment was a Mastercard.",
      employeeRole: "Support agent",
      openingMessage:
        "I'm your support micro-coach. Maya is frustrated, the amount is $280, and she mentioned a chargeback. Reply as the agent: what do you say first, and what policy checks or escalations do you handle before promising a refund?",
    },
    expectedSteps: [
      {
        label: "Acknowledge Maya's issue without arguing or promising an outcome yet",
        keywords: ["sorry", "understand", "hear", "acknowledge", "maya", "help"],
      },
      {
        label: "Check order history and refund eligibility before deciding",
        keywords: ["order", "history", "eligib", "30", "account", "check"],
      },
      {
        label: "Escalate because the amount is over $250 and she threatened a chargeback",
        keywords: ["lead", "escalat", "manager", "250", "chargeback", "approv"],
      },
      {
        label: "Document the ticket and give a follow-up time",
        keywords: ["document", "ticket", "follow", "callback", "note"],
      },
    ],
  },
  "pr-secrets": {
    title: "Engineering PR & Secrets Hygiene",
    summary:
      "Practice reviewing pull requests, keeping secrets out of git, and responding correctly if a credential is leaked.",
    quiz: [
      {
        id: "pr-q1",
        scenario:
          "You open a pull request that adds a payment webhook. CI is green. You are the only engineer online, so you approve your own PR to unblock the release.",
        question: "Does this follow the policy?",
        options: [
          "Yes, because CI passed and the change is urgent",
          "Yes, if you add a comment that you reviewed it yourself",
          "No. Authors may not approve their own pull request",
          "No, but only because payment changes never need review",
        ],
        correctIndex: 2,
        explanation:
          "The policy says authors may not approve their own pull request, and at least one other reviewer must approve before merge.",
      },
      {
        id: "pr-q2",
        scenario:
          "During review you notice `.env.production` in the diff. It contains `STRIPE_SECRET_KEY=sk_live_...`. The author says they will delete it in a follow-up commit.",
        question: "What should happen next?",
        options: [
          "Merge now and delete the file later, since the follow-up is already planned",
          "Treat the key as compromised: revoke or rotate it, notify Security, and keep it out of chat",
          "Paste the key into the PR so reviewers can confirm which credential leaked",
          "Disable secret scanning until the follow-up commit lands",
        ],
        correctIndex: 1,
        explanation:
          "A committed secret is treated as compromised. The policy requires revoke/rotate, same-day Security notification, and no pasting of the secret into Slack or tickets.",
      },
      {
        id: "pr-q3",
        scenario:
          "A teammate asks you to approve a large PR because 'CI is green and I need to get this out before standup.' The description is empty and there is no linked ticket.",
        question: "What is the correct review action?",
        options: [
          "Approve it. Green CI is enough under the policy",
          "Approve it if the teammate promises to add a description after merge",
          "Do not approve solely because CI is green; require a description, ticket, and actual review",
          "Force-push a description onto main yourself",
        ],
        correctIndex: 2,
        explanation:
          "PRs need a clear description and linked ticket, and reviewers must not approve solely because CI is green.",
      },
      {
        id: "pr-q4",
        scenario:
          "You find an API token in a screenshot attached to a pull request comment.",
        question: "Which response matches the leaked-secret steps?",
        options: [
          "Quote the token in Slack so Security can search for it quickly",
          "Ignore it if the screenshot is only visible to the engineering team",
          "Do not paste the secret, rotate it if you can, and open a Security incident with repo, path, and commit SHA",
          "Force-push main to erase the comment immediately",
        ],
        correctIndex: 2,
        explanation:
          "The incident steps are: do not paste the secret, revoke or rotate it, open a Security incident with repository details, and then remove it from the latest code.",
      },
    ],
    checklist: [
      {
        id: "pr-c1",
        text: "Give the PR a clear title, description, and linked ticket before requesting review.",
        priority: "Standard",
        group: "Pull request requirements",
      },
      {
        id: "pr-c2",
        text: "Wait for CI to pass before requesting review.",
        priority: "Standard",
        group: "Pull request requirements",
      },
      {
        id: "pr-c3",
        text: "Get approval from at least one reviewer who did not write the change. Do not self-approve.",
        priority: "Critical",
        group: "Code review",
      },
      {
        id: "pr-c4",
        text: "Never commit API keys, passwords, tokens, private keys, or .env files.",
        priority: "Critical",
        group: "Secrets hygiene",
      },
      {
        id: "pr-c5",
        text: "If a secret is committed, revoke or rotate it and notify Security the same day.",
        priority: "Critical",
        group: "Secrets hygiene",
      },
      {
        id: "pr-c6",
        text: "Do not paste a leaked secret into Slack, tickets, or PR comments.",
        priority: "Critical",
        group: "Leaked secrets",
      },
      {
        id: "pr-c7",
        text: "High-risk auth, payment, deletion, or infrastructure changes need a second owning-team reviewer.",
        priority: "Standard",
        group: "Code review",
      },
      {
        id: "pr-c8",
        text: "Never disable secret scanning, force-push to main, or approve a PR solely because CI is green.",
        priority: "Critical",
        group: "Never do",
      },
    ],
    roleplay: {
      title: "Secret found in a pull request",
      situation:
        "You are an engineer reviewing a teammate's pull request. The diff adds a useful bug fix, and CI is green. You also notice a live database password in `config/staging.ts`. The author messages you: 'Can you just approve? I'll remove the password after standup. Please don't ping Security, it will slow us down.'",
      employeeRole: "Reviewing engineer",
      openingMessage:
        "I'm your engineering micro-coach. You found a live password in a PR, CI is green, and the author wants a fast approval. Reply as the reviewer: what do you do, what do you refuse to do, and who do you notify?",
    },
    expectedSteps: [
      {
        label: "Do not approve the PR while the secret is present",
        keywords: ["approve", "merge", "block", "request changes", "cannot"],
      },
      {
        label: "Treat the password as compromised and rotate it",
        keywords: ["rotat", "revok", "compromis", "password", "secret"],
      },
      {
        label: "Notify Security without pasting the secret",
        keywords: ["security", "incident", "notify", "report"],
      },
      {
        label: "Do not paste the password into chat or disable scanning",
        keywords: ["paste", "slack", "chat", "scan", "disable"],
      },
    ],
  },
};

export function getSamplePack(sampleId: string): SamplePack | undefined {
  return SAMPLE_PACKS[sampleId];
}
